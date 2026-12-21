module.exports = {
  name: 'ready',
  once: true,
  execute(client) {
    console.log(`✅ Bot conectado como ${client.user.tag}`);
    console.log(`📡 Servidores: ${client.guilds.cache.size}`);

    // Estado del bot
    client.user.setPresence({
      activities: [{ name: '!ayuda | LegionVillarFF', type: 0 }],
      status: 'online'
    });
  }
};
