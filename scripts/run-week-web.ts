import { spawn } from 'node:child_process';

const args = process.argv.slice(2);
const raw = args[0];
const weekNumber = Number(raw);

if (!raw || Number.isNaN(weekNumber) || !Number.isInteger(weekNumber)) {
  console.error('Usage: npm run week:web -- <number>');
  process.exit(1);
}

if (weekNumber < 1 || weekNumber > 12) {
  console.error('Week number must be between 1 and 12.');
  process.exit(1);
}

const week = String(weekNumber).padStart(2, '0');
const child = spawn('vite', ['--config', 'web/vite.config.ts'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    VITE_WEEK: week,
  },
});

console.log(`Starting web runner for week ${week} at http://localhost:5173`);

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
