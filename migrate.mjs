/**
 * Migrates recipe .md files from the Obsidian vault to Astro content format.
 * Run once: node migrate.mjs
 * Re-run anytime to sync new recipes from the vault.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, basename } from 'path';

const VAULT_DIR = join('..', 'KitchenBangerzz', 'recetas');
const OUT_DIR = join('src', 'content', 'recetas');

const files = readdirSync(VAULT_DIR).filter(f => f.endsWith('.md'));

let migrated = 0;
let skipped = 0;

for (const file of files) {
  const src = join(VAULT_DIR, file);
  const raw = readFileSync(src, 'utf-8').trim();

  if (!raw) {
    console.log(`  skip (empty): ${file}`);
    skipped++;
    continue;
  }

  // Extract title from first H1: "# Title 🔥" → "Title"
  const titleMatch = raw.match(/^#\s+(.+)/m);
  if (!titleMatch) {
    console.log(`  skip (no title): ${file}`);
    skipped++;
    continue;
  }
  // Remove trailing emoji characters
  const title = titleMatch[1].replace(/[\u{1F300}-\u{1FFFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '').trim();

  // Extract bold fields
  const boldField = (key) => {
    const re = new RegExp(`\\*\\*${key}:\\*\\*\\s*(.+)`, 'i');
    const m = raw.match(re);
    return m ? m[1].trim() : '';
  };

  const tipo = boldField('Tipo') || 'otro';
  const dificultad = boldField('Dificultad') || 'media';
  const adjetivo = boldField('Adjetivo Banger') || '';
  const video = boldField('Vídeo') || boldField('Video') || '';
  const instagram = boldField('Instagram') || '';

  if (!adjetivo) {
    console.log(`  warn (no adjetivo): ${file}`);
  }

  // Build clean body: remove the H1 line and the bold metadata lines + the --- separator
  const bodyLines = raw.split('\n');
  const cleanLines = bodyLines.filter(line => {
    if (/^#\s+/.test(line)) return false;              // H1
    if (/^\*\*(Tipo|Dificultad|Adjetivo Banger|Vídeo|Video|Instagram):\*\*/i.test(line)) return false;
    return true;
  });

  // Remove leading blank lines and leading ---
  let body = cleanLines.join('\n').replace(/^\s*---\s*\n/, '').trimStart();

  // Build frontmatter
  const fm = [
    '---',
    `title: "${title.replace(/"/g, '\\"')}"`,
    `tipo: "${tipo}"`,
    `dificultad: "${dificultad}"`,
    `adjetivo: "${adjetivo.replace(/"/g, '\\"')}"`,
    video ? `video: "${video}"` : null,
    instagram ? `instagram: "${instagram}"` : null,
    '---',
  ].filter(Boolean).join('\n');

  const output = `${fm}\n\n${body}\n`;
  const dest = join(OUT_DIR, file);
  writeFileSync(dest, output, 'utf-8');
  console.log(`  ✓ ${file}`);
  migrated++;
}

console.log(`\nDone: ${migrated} migrated, ${skipped} skipped.`);
