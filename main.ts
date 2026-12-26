// BotArena — entrypoint for the make.fun BotArena bounty.
// Node 22, standard library only. Copies game/ and screenshots/ beside this file
// into the output directory (/output, or MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json with the vendored make.fun library, byte for byte as buildDossier
// generates it. Running twice produces identical bytes: no timestamps, no random
// values, and the copy step overwrites the same files with the same content.
// The game itself is a single offline page (game/index.html): a deterministic
// sealed-bid duel arena with six reference bots, replay, league table, version
// comparison and a developer view. Open game/index.html in a desktop browser.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('BotArena dossier written to', join(out, 'dossier.json'));
} catch (err) {
  if (err instanceof DossierError) {
    console.error('dossier refused:', err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
