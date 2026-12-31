// Copies the shared frontend (with the original member artwork
// already in avatars/ sns/ wallpapers/) into www/, the folder
// Tauri and Capacitor bundle. No manual image copying needed.
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
rmSync('www', { recursive: true, force: true });
mkdirSync('www', { recursive: true });
for (const f of ['index.html', 'app.js', 'app.css', 'offline-backend.js', 'data.json', 'avatars', 'sns', 'wallpapers']) {
  if (existsSync(f)) cpSync(f, 'www/' + f, { recursive: true });
}
console.log('www/ synced (original avatars / SNS icons / wallpapers included)');
