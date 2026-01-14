import './style.css';
import { loadWeekModule } from './loader';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Missing #app element.');
}

const title = document.createElement('h1');
const status = document.createElement('p');
const controls = document.createElement('div');
const select = document.createElement('select');
const button = document.createElement('button');
const output = document.createElement('div');

controls.className = 'controls';
output.className = 'output';

title.textContent = 'From First Principles Web Runner';
button.textContent = 'Load';

for (let i = 1; i <= 12; i += 1) {
  const option = document.createElement('option');
  option.value = String(i).padStart(2, '0');
  option.textContent = `Week ${option.value}`;
  select.append(option);
}

const initialWeek = import.meta.env.VITE_WEEK ?? '01';
select.value = initialWeek;

controls.append(select, button);
app.append(title, status, controls, output);

async function loadSelectedWeek(week: string): Promise<void> {
  status.textContent = `Loading week ${week}...`;
  output.innerHTML = '';

  try {
    const mod = await loadWeekModule(week);
    status.textContent = `Week ${week} loaded.`;
    mod.default(output);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error.';
    status.textContent = `Error loading week ${week}.`;
    output.innerHTML = `<p class="error">${message}</p>`;
  }
}

button.addEventListener('click', () => {
  loadSelectedWeek(select.value);
});

void loadSelectedWeek(select.value);
