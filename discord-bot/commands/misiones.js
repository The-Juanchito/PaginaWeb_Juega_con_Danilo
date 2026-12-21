const { EmbedBuilder } = require('discord.js');

module.exports = {
  data: { name: 'misiones' },
  async execute(message, args, client) {
    try {
      const response = await fetch('https://juegacondanilo.netlify.app/.netlify/functions/admin-missions');
      const data = await response.json();

      if (!data.missions || data.missions.length === 0) {
        const embed = new EmbedBuilder()
          .setColor(0x00A8FF)
          .setTitle('🎯 Misiones PROGRAMAFF')
          .setDescription('No hay misiones activas en este momento.\n\n¡Mantente atento a las notificaciones!')
          .setTimestamp();
        return await message.reply({ embeds: [embed] });
      }

      const embed = new EmbedBuilder()
        .setColor(0x00E5FF)
        .setTitle('🎯 Misiones PROGRAMAFF Activas')
        .setDescription('Estas son las misiones actuales del clan LegionVillar:')
        .setTimestamp();

      data.missions.forEach((mission, index) => {
        const deadline = new Date(mission.deadline);
        const now = new Date();
        const diff = deadline - now;
        let timeLeft = 'Expirada';
        if (diff > 0) {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          timeLeft = `${days}d ${hours}h restantes`;
        }
        embed.addFields({
          name: `${index + 1}. ${mission.title}`,
          value: `🎁 **Recompensa:** ${mission.reward || 'Especial'}\n⏰ **Tiempo:** ${timeLeft}`,
          inline: false
        });
      });

      embed.setFooter({ text: 'LegionVillarFF — Juega con Danilo' });
      await message.reply({ embeds: [embed] });
    } catch (error) {
      console.error('Error cargando misiones:', error);
      await message.reply('❌ Error al cargar las misiones. Intenta más tarde.');
    }
  }
};
