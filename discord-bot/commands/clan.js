const { EmbedBuilder } = require('discord.js');

module.exports = {
  data: { name: 'clan' },
  async execute(message, args, client) {
    try {
      const response = await fetch('https://juegacondanilo.netlify.app/.netlify/functions/admin-missions?type=clan');
      const data = await response.json();

      if (!data.members || data.members.length === 0) {
        const embed = new EmbedBuilder()
          .setColor(0xFFD700)
          .setTitle('🏆 Clan LegionVillar')
          .setDescription('Aún no hay miembros registrados en el ranking.\n\n¡Sé el primero en aportar!')
          .setTimestamp();
        return await message.reply({ embeds: [embed] });
      }

      const sorted = data.members.sort((a, b) => b.points - a.points);
      const top10 = sorted.slice(0, 10);

      const embed = new EmbedBuilder()
        .setColor(0xFFD700)
        .setTitle('🏆 Top 10 LegionVillar')
        .setDescription('Los miembros más fieles y activos del clan:')
        .setTimestamp();

      const medals = ['🥇', '🥈', '🥉'];
      top10.forEach((member, index) => {
        const medal = medals[index] || `${index + 1}.`;
        embed.addFields({
          name: `${medal} ${member.name}`,
          value: `**Rol:** ${member.role}\n**Aportes:** ${member.contribution}\n**Puntos:** ⭐ ${member.points}`,
          inline: index < 3
        });
      });

      embed.setFooter({ text: 'LegionVillarFF — Juega con Danilo' });
      await message.reply({ embeds: [embed] });
    } catch (error) {
      console.error('Error cargando clan:', error);
      await message.reply('❌ Error al cargar el ranking del clan.');
    }
  }
};
