const { EmbedBuilder } = require('discord.js');

module.exports = {
  data: { name: 'ayuda' },
  async execute(message, args, client) {
    const embed = new EmbedBuilder()
      .setColor(0x00A8FF)
      .setTitle('🤖 Comandos del Bot')
      .setDescription('Bienvenido al bot oficial de **LegionVillarFF**')
      .addFields(
        { name: '🎯 !misiones', value: 'Ver misiones activas de PROGRAMAFF', inline: false },
        { name: '🏆 !clan', value: 'Ver ranking top del clan LegionVillar', inline: false },
        { name: '🎮 !id', value: 'Obtener el ID de Free Fire de Danilo', inline: false },
        { name: '❓ !ayuda', value: 'Mostrar esta ayuda', inline: false }
      )
      .addFields(
        { name: '🌐 Página web', value: '[juegacondanilo.netlify.app](https://juegacondanilo.netlify.app)', inline: false },
        { name: '💬 Soporte', value: 'Contacta a Danilo en el servidor', inline: false }
      )
      .setFooter({ text: 'LegionVillarFF — Juega con Danilo' })
      .setTimestamp();

    await message.reply({ embeds: [embed] });
  }
};
