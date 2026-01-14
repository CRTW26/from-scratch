const modules = import.meta.glob('../../weeks/**/src/web.ts');

export type WeekModule = {
  default: (container: HTMLElement) => void;
};

export async function loadWeekModule(week: string): Promise<WeekModule> {
  const prefix = `week-${week}-`;
  const match = Object.entries(modules).find(([path]) => path.includes(`/weeks/${prefix}`));

  if (!match) {
    throw new Error(`No web entry found for week ${week}.`);
  }

  const loader = match[1];
  const mod = await loader();
  return mod as WeekModule;
}
