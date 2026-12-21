const { EmbedBuilder } = require('discord.js');

module.exports = {
  data: { name: 'id' },
  async execute(message, args, client) {
    const embed = new EmbedBuilder()
      .setColor(0xFFD700)
      .setTitle('🎮 Jugar con Danilo')
      .setDescription('¡Agrega a Danilo en Free Fire y juguemos juntos!')
      .addFields(
        { name: '📱 ID de Free Fire', value: '```2833149137```', inline: false },
        { name: '📋 Cómo agregarme', value: '1. Abre Free Fire\n2. Ve a **Amigos** → **Agregar**\n3. Pega el ID: **2833149137**\n4. ¡Envía solicitud!', inline: false },
        { name: '⏰ Horarios activos', value: '6PM - 12AM (hora España)', inline: true },
        { name: '🎯 Modos preferidos', value: 'Ranked, Clash Squad, Custom', inline: true }
      )
      .setFooter({ text: 'LegionVillarFF — Juega con Danilo' })
      .setTimestamp();

    await message.reply({ embeds: [embed] });
  }
};
