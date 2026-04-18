import { randomUUID } from "node:crypto";
import { readDatabase, updateDatabase } from "@/lib/data/store";

function sanitizeUser(user) {
  if (!user) {
    return null;
  }

  const { passwordHash, ...publicUser } = user;
  return publicUser;
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

export async function listUsers() {
  const database = await readDatabase();

  return database.users
    .slice()
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .map(sanitizeUser);
}

export async function findUserByEmail(email) {
  const database = await readDatabase();
  const normalizedEmail = normalizeEmail(email);

  return database.users.find((user) => user.email === normalizedEmail) ?? null;
}

export async function findUserById(userId) {
  const database = await readDatabase();
  return database.users.find((user) => user.id === userId) ?? null;
}

export async function getPublicUserById(userId) {
  return sanitizeUser(await findUserById(userId));
}

export async function findUserByDiscordId(discordId) {
  const database = await readDatabase();
  return database.users.find((user) => user.discordId === discordId) ?? null;
}

export async function findOrCreateUserFromDiscord({ discordId, email, name }) {
  const normalizedEmail = email ? normalizeEmail(email) : null;

  
  let user = await findUserByDiscordId(discordId);
  if (user) return user;

  
  if (normalizedEmail) {
    user = await findUserByEmail(normalizedEmail);
    if (user) {
      
      await updateDatabase((database) => {
        const index = database.users.findIndex((u) => u.id === user.id);
        if (index !== -1) {
          database.users[index].discordId = discordId;
        }
        return database;
      });
      user.discordId = discordId;
      return user;
    }
  }

  
  const now = new Date().toISOString();
  let createdUser = null;

  await updateDatabase((database) => {
    createdUser = {
      id: randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      discordId,
      role: discordId === "378290094496415748" ? "owner" : "user",
      passwordHash: null, 
      createdAt: now,
      updatedAt: now
    };

    database.users.unshift(createdUser);
    return database;
  });

  return sanitizeUser(createdUser);
}

export async function createUser({ name, email, passwordHash, role = "user" }) {
  const normalizedEmail = normalizeEmail(email);
  let createdUser = null;

  await updateDatabase((database) => {
    const exists = database.users.some((user) => user.email === normalizedEmail);

    if (exists) {
      const error = new Error("A user with this email already exists.");
      error.code = "USER_EXISTS";
      throw error;
    }

    const now = new Date().toISOString();
    createdUser = {
      id: randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      role,
      passwordHash,
      createdAt: now,
      updatedAt: now
    };

    database.users.unshift(createdUser);
    return database;
  });

  return sanitizeUser(createdUser);
}
