# 🚀 Cómo Subir tu Proyecto a GitHub

## ✅ Tu proyecto está 100% listo y verificado

Todos los archivos están en su lugar:
- ✅ Frontend React completo
- ✅ Widget de Free Fire
- ✅ Bot de Discord
- ✅ Configuración de Netlify
- ✅ Documentación

---

## 📋 Pasos para subir a GitHub

### **OPCIÓN 1: Desde tu computadora local (RECOMENDADO)**

#### 1️⃣ Descarga el proyecto

Como el proyecto está en este sandbox, necesitas descargarlo primero:

```bash
# Si tienes acceso a los archivos, cópialos a tu computadora
# O descarga el ZIP desde esta plataforma
```

#### 2️⃣ Instala las herramientas necesarias

**Windows:**
```powershell
# Instalar Git
winget install Git.Git

# Instalar GitHub CLI
winget install GitHub.cli
```

**Mac:**
```bash
# Instalar Git
brew install git

# Instalar GitHub CLI
brew install gh
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install git gh
```

#### 3️⃣ Autentícate con GitHub

```bash
# Iniciar sesión en GitHub CLI
gh auth login

# Selecciona:
# - GitHub.com
# - HTTPS
# - Login with browser
# Sigue las instrucciones del navegador
```

#### 4️⃣ Navega a la carpeta del proyecto

```bash
cd ruta/a/tu/proyecto/pagina-juega-con-danilo-ff
```

#### 5️⃣ Inicializa Git y sube a GitHub

```bash
# Inicializar repositorio
git init

# Añadir todos los archivos
git add .

# Primer commit
git commit -m "🎮 Página Juega con Danilo FF - Versión inicial"

# Crear rama principal
git branch -M main

# Crear repositorio en GitHub (público)
gh repo create pagina-juega-con-danilo-ff --public --source=. --push

# O si prefieres hacerlo manualmente:
git remote add origin https://github.com/TU-USUARIO/pagina-juega-con-danilo-ff.git
git push -u origin main
```

#### 6️⃣ ¡Listo! Tu repo estará en:
```
https://github.com/TU-USUARIO/pagina-juega-con-danilo-ff
```

---

### **OPCIÓN 2: Usar el script automático**

Si ya tienes GitHub CLI y Netlify CLI instalados:

```bash
# Instalar dependencias
npm install

# Ejecutar el script de despliegue automático
npm run deploy
```

Este script hará todo automáticamente:
- ✅ Crear el repo en GitHub
- ✅ Subir todos los archivos
- ✅ Desplegar a Netlify

---

### **OPCIÓN 3: Subir manualmente desde GitHub.com**

1. Ve a https://github.com/new
2. Nombre del repositorio: `pagina-juega-con-danilo-ff`
3. Descripción: `⚡ Página oficial Juega con Danilo FF - LegionVillarFF`
4. Selecciona: **Public**
5. **NO** marques "Initialize with README"
6. Click en **Create repository**
7. Sigue las instrucciones que te da GitHub para subir los archivos

---

## 🚀 Después de subir a GitHub

### Desplegar a Netlify

1. Ve a https://app.netlify.com
2. Click en **"Add new site"** → **"Import an existing project"**
3. Selecciona **GitHub**
4. Autoriza Netlify
5. Busca el repositorio `pagina-juega-con-danilo-ff`
6. Netlify detectará automáticamente la configuración
7. Click en **"Deploy site"**

¡En 2-3 minutos tu página estará en línea!

---

## 🔧 Configuración Post-Despliegue

### Variables de entorno en Netlify

Ve a tu sitio en Netlify → **Site configuration** → **Environment variables**

Añade:
```
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/TU-WEBHOOK-AQUI
```

### Configurar el Bot de Discord

```bash
# En tu computadora local
cd discord-bot
npm install

# Crear archivo .env
cp .env.example .env

# Editar .env y añadir tu token
# DISCORD_TOKEN=tu_token_aqui

# Ejecutar el bot
npm start
```

---

## 📝 Comandos útiles

```bash
# Ver estado del repositorio
git status

# Ver commits
git log

# Subir cambios después de editar
git add .
git commit -m "Descripción del cambio"
git push

# Ver URLs de Netlify
netlify status
```

---

## 🎯 URLs que obtendrás

- **GitHub**: `https://github.com/TU-USUARIO/pagina-juega-con-danilo-ff`
- **Web**: `https://pagina-juega-con-danilo-ff.netlify.app`
- **Discord**: `https://discord.com/users/1100617641632223353`

---

## ❓ Problemas comunes

### "Permission denied (publickey)"
```bash
# Configurar SSH con GitHub
ssh-keygen -t ed25519 -C "tu-email@ejemplo.com"
cat ~/.ssh/id_ed25519.pub
# Copia la clave y añádela en GitHub → Settings → SSH and GPG keys
```

### "fatal: remote origin already exists"
```bash
# Cambiar el remote
git remote set-url origin https://github.com/TU-USUARIO/pagina-juega-con-danilo-ff.git
```

### "Everything up-to-date"
Significa que ya subiste todo. Si hiciste cambios:
```bash
git add .
git commit -m "Nuevos cambios"
git push
```

---

## ✅ Checklist final

- [ ] Repositorio creado en GitHub
- [ ] Todos los archivos subidos
- [ ] Sitio desplegado en Netlify
- [ ] Variables de entorno configuradas
- [ ] Bot de Discord ejecutándose
- [ ] Widget de Free Fire funcionando
- [ ] ¡Compartir con la comunidad!

---

**¡Listo! Tu página estará en línea y lista para que todos jueguen contigo 🎮**
