// Copia la compilación de dist/ a la raíz, que es lo que Hostinger publica por Git.
import {cpSync, existsSync, readdirSync, rmSync} from 'node:fs';

if (!existsSync('dist/index.html')) throw new Error('Falta dist/index.html. Ejecuta antes la compilación.');

// Carpetas que solo contienen archivos generados; se vacían para no conservar versiones antiguas.
for (const folder of ['assets', 'icons', 'images', 'api']) rmSync(folder, {recursive: true, force: true});

// content/ ya vive en la raíz y es el origen de los datos.
for (const entry of readdirSync('dist')) {
  if (entry !== 'content') cpSync(`dist/${entry}`, entry, {recursive: true});
}
console.log('Raíz actualizada con la última compilación.');
