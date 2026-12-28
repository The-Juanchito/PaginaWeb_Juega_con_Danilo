#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');

const REPO_NAME = 'pagina-juega-con-danilo-ff';
const REPO_DESCRIPTION = '⚡ Página oficial Juega con Danilo FF - LegionVillarFF';

const COLORS = {
  reset: '\x1b[0m', cyan: '\x1b[36m', green: '\x1b[32m',
  yellow: '\x1b[33m', red: '\x1b[31m', blue: '\x1b[34m', magenta: '\x1b[35m'
};
const log = (c, m) => console.log(`${c}${m}${COLORS.reset}`);
const run = (cmd, silent = false) => {
  try {
    return execSync(cmd, { stdio: silent ? 'pipe' : 'inherit' }).toString().trim();
  } catch (e) {
    if (!silent) log(COLORS.red, `❌ Error: ${e.message}`);
    throw e;
  }
};

console.log('\n' + '='.repeat(60));
log(COLORS.cyan, '⚡  DESPLIEGUE AUTOMÁTICO — PÁGINA JUEGA CON DANILO FF');
console.log('='.repeat(60) + '\n');

// 1. Verificar dependencias
try { run('git --version', true); log(COLORS.green, '✅ Git instalado'); }
catch { log(COLORS.red, '❌ Instala Git: https://git-scm.com'); process.exit(1); }

try { run('gh --version', true); log(COLORS.green, '✅ GitHub CLI instalado'); }
catch {
  log(COLORS.red, '❌ Instala GitHub CLI: https://cli.github.com');
  process.exit(1);
}

try { run('netlify --version', true); log(COLORS.green, '✅ Netlify CLI instalado'); }
catch {
  log(COLORS.yellow, '📦 Instalando Netlify CLI...');
  run('npm install -g netlify-cli');
}

// 2. Autenticación
try { run('gh auth status', true); log(COLORS.green, '✅ GitHub autenticado'); }
catch {
  log(COLORS.yellow, '🔐 Autenticando GitHub...');
  run('gh auth login');
}

// 3. Inicializar git
if (!fs.existsSync('.git')) {
  log(COLORS.cyan, '\n📁 Inicializando repositorio...');
  run('git init');
  run('git branch -M main');
  log(COLORS.green, '✅ Repo git creado');
} else {
  log(COLORS.green, '✅ Repo git ya existe');
}

// 4. Crear repo en GitHub con el nombre específico
const remotes = run('git remote', true);
if (!remotes.includes('origin')) {
  log(COLORS.cyan, '\n🐙 Creando repositorio en GitHub...');
  log(COLORS.magenta, `   Nombre: ${REPO_NAME}`);
  try {
    run(`gh repo create "${REPO_NAME}" --public --source=. --push --description "${REPO_DESCRIPTION}"`);
    const user = run('gh api user -q .login', true);
    log(COLORS.green, `✅ Repo creado: https://github.com/${user}/${REPO_NAME}`);
  } catch {
    log(COLORS.yellow, '⚠️  El repo ya existe. Continuando...');
    const user = run('gh api user -q .login', true);
    run(`git remote add origin https://github.com/${user}/${REPO_NAME}.git`);
  }
} else {
  log(COLORS.green, '✅ Remote origin ya configurado');
}

// 5. Commit y push
log(COLORS.cyan, '\n📤 Subiendo cambios a GitHub...');
run('git add .');
const timestamp = new Date().toLocaleString('es-ES');
run(`git commit -m "⚡ Deploy automático — ${timestamp}" || echo "Sin cambios"`);
try {
  run('git push -u origin main');
  log(COLORS.green, '✅ Push a GitHub completado');
} catch {
  log(COLORS.yellow, '⚠️  Push falló. Intentando con --set-upstream...');
  run('git push --set-upstream origin main');
}

// 6. Desplegar a Netlify
log(COLORS.cyan, '\n🚀 Desplegando a Netlify...');
try {
  run('netlify status', true);
} catch {
  log(COLORS.yellow, '🔐 Autenticando Netlify...');
  run('netlify login');
}

try {
  run('npm run build');
  run('netlify deploy --prod --dir=dist');
  log(COLORS.green, '\n✅ ¡DESPLIEGUE COMPLETADO!');
} catch {
  log(COLORS.yellow, '⚠️  Primera vez en Netlify. Ejecuta: netlify init');
  log(COLORS.yellow, '   Luego: npm run deploy');
  process.exit(0);
}

// 7. Mostrar URLs
try {
  const url = run('netlify status -j', true);
  const data = JSON.parse(url);
  const siteUrl = data.site_info?.ssl_url || data.site_info?.url || 'tu-site.netlify.app';
  const user = run('gh api user -q .login', true);
  
  console.log('\n' + '='.repeat(60));
  log(COLORS.green, '🎉 ¡TODO LISTO! Tu proyecto está en:');
  console.log('='.repeat(60));
  log(COLORS.cyan, `🌐 Web:        ${siteUrl}`);
  log(COLORS.cyan, `📦 GitHub:     https://github.com/${user}/${REPO_NAME}`);
  log(COLORS.magenta, `\n📋 PRÓXIMOS PASOS:`);
  log(COLORS.reset, `   1. Añade las variables de entorno en Netlify`);
  log(COLORS.reset, `   2. Configura el bot de Discord (ver README.md)`);
  log(COLORS.reset, `   3. ¡Disfruta tu página!`);
  console.log('='.repeat(60) + '\n');
} catch {
  log(COLORS.green, '\n🎉 ¡Desplegado! Revisa: https://app.netlify.com');
}
