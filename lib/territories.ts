import catalog from './franchise-cities.json';

const raw = catalog as Record<string, string[]>;

export const territories: Record<string, string[]> = Object.fromEntries(
  Object.keys(raw)
    .sort((a, b) => a.localeCompare(b, 'es-MX'))
    .map(state => [state, [...raw[state]].sort((a, b) => a.localeCompare(b, 'es-MX'))]),
);

export function validTerritory(state: string, city: string) {
  return !!territories[state]?.includes(city);
}
