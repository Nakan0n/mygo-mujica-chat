// android/ and ios/ native projects are not shipped in the pack;
// generate the requested one on first use (cap add), no-op after.
import { existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
const platform = process.argv[2];
if (!['android', 'ios'].includes(platform)) {
  console.error('usage: node scripts/ensure-platform.mjs android|ios');
  process.exit(1);
}
if (!existsSync(platform)) {
  console.log(platform + '/ not found, running: npx cap add ' + platform);
  execSync('npx cap add ' + platform, { stdio: 'inherit' });
}
