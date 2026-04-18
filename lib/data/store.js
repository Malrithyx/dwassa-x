import { access, mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

const dataDirectory = path.join(process.cwd(), "data");
const databaseFile = path.join(dataDirectory, "users.json");
const emptyDatabase = { users: [] };
let writeQueue = Promise.resolve();

async function ensureDatabaseFile() {
  await mkdir(dataDirectory, { recursive: true });

  try {
    await access(databaseFile);
  } catch {
    await writeFile(databaseFile, JSON.stringify(emptyDatabase, null, 2), "utf8");
  }
}

async function readDatabaseUnsafe() {
  await ensureDatabaseFile();
  const raw = await readFile(databaseFile, "utf8");

  if (!raw.trim()) {
    return structuredClone(emptyDatabase);
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      users: Array.isArray(parsed.users) ? parsed.users : []
    };
  } catch {
    await writeFile(databaseFile, JSON.stringify(emptyDatabase, null, 2), "utf8");
    return structuredClone(emptyDatabase);
  }
}

async function writeDatabaseUnsafe(database) {
  const tempFile = `${databaseFile}.tmp`;

  await writeFile(tempFile, JSON.stringify(database, null, 2), "utf8");
  await rename(tempFile, databaseFile);

  return database;
}

export async function readDatabase() {
  await writeQueue.catch(() => {});
  return readDatabaseUnsafe();
}

export async function updateDatabase(updater) {
  const task = async () => {
    const current = await readDatabaseUnsafe();
    const draft = JSON.parse(JSON.stringify(current));
    const next = await updater(draft);
    return writeDatabaseUnsafe(next);
  };

  writeQueue = writeQueue.then(task, task);
  return writeQueue;
}
