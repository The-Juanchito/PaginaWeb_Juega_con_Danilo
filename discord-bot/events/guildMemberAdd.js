const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member, client) {
    const channel = member.guild.systemChannel;
    if (!channel) return;

    const embed = new EmbedBuilder()
      .setColor(0x00E5FF)
      .setTitle('🎉 ¡Bienvenido a LegionVillarFF!')
      .setDescription(`¡Hola ${member}! Bienvenido a la comunidad oficial de **Juega con Danilo**`)
      .addFields(
        { name: '🎮 ¿Quieres jugar con Danilo?', value: 'Usa el comando `!id` para obtener su ID de Free Fire', inline: false },
        { name: '🎯 Misiones activas', value: 'Usa `!misiones` para ver las misiones de PROGRAMAFF', inline: false },
        { name: '🏆 Ranking del clan', value: 'Usa `!clan` para ver el top de miembros', inline: false },
        { name: '❓ Ayuda', value: 'Usa `!ayuda` para ver todos los comandos', inline: false }
      )
      .setFooter({ text: 'LegionVillarFF — Juega con Danilo' })
      .setTimestamp();

    await channel.send({
      content: `¡Bienvenido ${member}! 🎮`,
      embeds: [embed]
    });
  }
};
