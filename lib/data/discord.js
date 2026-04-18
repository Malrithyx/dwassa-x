export async function getDiscordStats() {
  const botToken = process.env.DISCORD_BOT_TOKEN;
  const guildId = process.env.DISCORD_GUILD_ID;

  if (!botToken || !guildId) {
    return { total: 0, online: 0 };
  }

  try {
    
    
    const response = await fetch(`https://discord.com/api/v10/guilds/${guildId}?with_counts=true`, {
      headers: {
        Authorization: `Bot ${botToken}`
      },
      next: { revalidate: 60 } 
    });

    if (!response.ok) {
      console.error("[Discord Stats] Failed to fetch:", await response.text());
      return { total: 0, online: 0 };
    }

    const data = await response.json();
    return {
      total: data.approximate_member_count || 0,
      online: data.approximate_presence_count || 0
    };
  } catch (error) {
    console.error("[Discord Stats] Error:", error);
    return { total: 0, online: 0 };
  }
}
