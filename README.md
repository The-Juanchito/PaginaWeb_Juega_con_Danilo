# 🎮 Página Juega con Danilo FF

Página web oficial de **LegionVillarFF** - Juega con Danilo en Free Fire.

## 🚀 Características

- ✅ Widget flotante con ID de Free Fire
- ✅ Botón "Copiar ID" con feedback visual
- ✅ Botón "Abrir Free Fire" con deep link
- ✅ Sección completa "Jugar con Danilo"
- ✅ Instrucciones paso a paso
- ✅ Estadísticas de jugador (K/D, rango)
- ✅ Consejos y horarios
- ✅ Bot de Discord automatizado
- ✅ Integración con Discord webhooks
- ✅ Sin registro para usuarios

## 📁 Estructura del Proyecto

```
pagina-juega-con-danilo-ff/
├── src/
│   ├── App.tsx                    # Componente principal
│   ├── components/
│   │   ├── FFWidget.tsx          # Widget flotante Free Fire
│   │   └── PlayWithDanilo.tsx    # Sección jugar con Danilo
│   ├── main.tsx
│   └── index.css
├── public/
│   └── data/
│       └── games.json            # Datos de juegos (JSON)
├── discord-bot/                   # Bot de Discord
│   ├── bot.js
│   ├── commands/
│   │   ├── misiones.js
│   │   ├── clan.js
│   │   ├── id.js
│   │   └── ayuda.js
│   ├── events/
│   │   ├── ready.js
│   │   └── guildMemberAdd.js
│   ├── package.json
│   └── .env.example
├── netlify/
│   └── functions/
│       └── discord-webhook.js    # Webhook para Discord
├── netlify.toml                   # Configuración Netlify
├── package.json
├── vite.config.js
└── README.md
```

## 🛠️ Instalación

### Frontend (React + Vite)

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build para producción
npm run build
```

### Bot de Discord

```bash
cd discord-bot

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tu token de Discord

# Iniciar bot
npm start
```

## 🤖 Comandos del Bot de Discord

- `!id` - Ver ID de Free Fire de Danilo
- `!misiones` - Ver misiones activas de PROGRAMAFF
- `!clan` - Ver ranking del clan LegionVillar
- `!ayuda` - Mostrar ayuda

## 🚀 Despliegue en Netlify

### Opción 1: Despliegue automático desde GitHub

1. Sube el código a GitHub:
```bash
git init
git add .
git commit -m "🎮 Página Juega con Danilo FF - v1.0"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/pagina-juega-con-danilo-ff.git
git push -u origin main
```

2. Conecta tu repositorio en [Netlify](https://app.netlify.com):
   - Ve a "Add new site" → "Import an existing project"
   - Selecciona tu repositorio de GitHub
   - Netlify detectará automáticamente la configuración de `netlify.toml`
   - Haz clic en "Deploy site"

### Opción 2: Despliegue manual con Netlify CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Iniciar sesión
netlify login

# Desplegar
netlify deploy --prod
```

## 🔧 Configuración de Variables de Entorno en Netlify

Ve a tu sitio en Netlify → Site settings → Environment variables y añade:

```
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/TU_WEBHOOK
ADMIN_SECRET=una-clave-larga-que-solo-tu-conozcas
```

## 🎮 Configuración del Bot de Discord

1. Ve a [Discord Developer Portal](https://discord.com/developers/applications)
2. Crea una nueva aplicación
3. Ve a "Bot" → "Add Bot"
4. Copia el token y pégalo en `discord-bot/.env`
5. Invita el bot a tu servidor con los permisos necesarios:
   - Send Messages
   - Read Message History
   - Embed Links

## 📊 Flujo del Usuario

1. **Entra a la web** → Ve el widget flotante pulsante "¡JUGUEMOS!"
2. **Hace clic** → Se abre el panel con el ID y avatar
3. **Pulsa "Copiar ID"** → El ID `2833149137` se copia al portapapeles
4. **Abre Free Fire** → Sigue los 4 pasos simples
5. **Te agrega** → ¡Listo para jugar!

## 🎨 Tecnologías

- **React 18** + **TypeScript**
- **Vite** - Build tool
- **Tailwind CSS 4** - Estilos
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos
- **Discord.js** - Bot de Discord
- **Netlify Functions** - Backend serverless

## 📝 Licencia

MIT © Danilo - LegionVillarFF

## 💬 Contacto

- **Discord**: [Unirse al servidor](https://discord.gg/TU_INVITE)
- **GitHub**: [@juega-con-danilo](https://github.com/juega-con-danilo)
- **Email**: juegacondanilo@email.com

---

**Hecho con ❤️ por Danilo | LegionVillarFF**
