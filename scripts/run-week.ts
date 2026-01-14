import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const raw = args[0];
const weekNumber = Number(raw);

if (!raw || Number.isNaN(weekNumber) || !Number.isInteger(weekNumber)) {
  console.error('Usage: npm run week -- <number>');
  process.exit(1);
}

if (weekNumber < 1 || weekNumber > 12) {
  console.error('Week number must be between 1 and 12.');
  process.exit(1);
}

const weekPrefix = `week-${String(weekNumber).padStart(2, '0')}-`;
const weeksDir = path.resolve('weeks');

const entry = await resolveWeekEntrypoint(weeksDir, weekPrefix);
if (!entry) {
  console.error(`Could not find a week folder matching ${weekPrefix} in ${weeksDir}.`);
  process.exit(1);
}

if (!existsSync(entry)) {
  console.error(`Missing entrypoint: ${entry}`);
  process.exit(1);
}

const child = spawn('tsx', [entry], { stdio: 'inherit' });
child.on('exit', (code) => {
  process.exit(code ?? 0);
});

async function resolveWeekEntrypoint(weeksRoot: string, prefix: string): Promise<string | null> {
  const { readdir } = await import('node:fs/promises');
  const entries = await readdir(weeksRoot, { withFileTypes: true });
  const match = entries.find((entryItem) => entryItem.isDirectory() && entryItem.name.startsWith(prefix));
  if (!match) {
    return null;
  }

  return path.join(weeksRoot, match.name, 'src', 'index.ts');
}
