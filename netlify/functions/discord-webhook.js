// Envía notificaciones a Discord. Requiere el encabezado x-admin-secret
// con el mismo valor que la variable ADMIN_SECRET de Netlify.
export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const secret = process.env.ADMIN_SECRET;
  if (!secret || event.headers['x-admin-secret'] !== secret) {
    return { statusCode: 401, body: JSON.stringify({ error: 'No autorizado' }) };
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Falta DISCORD_WEBHOOK_URL' }) };
  }

  try {
    const { title, description, color, fields } = JSON.parse(event.body || '{}');

    const payload = {
      embeds: [{
        title: title || 'Notificación',
        description: description || '',
        color: color ? parseInt(color.replace('#', ''), 16) : 0x00A8FF,
        fields: fields || [],
        timestamp: new Date().toISOString(),
        footer: { text: 'LegionVillarFF — Juega con Danilo' }
      }]
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error('Error enviando a Discord');
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};
