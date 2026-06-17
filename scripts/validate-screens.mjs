import fs from 'node:fs';
const manifest = JSON.parse(fs.readFileSync(new URL('../src/config/screen-manifest.json', import.meta.url)));
const expected = { admin: 37, doctor: 17, patient: 35, receptionist: 13 };
const counts = {};
const ids = new Set();
for (const screen of manifest.screens) {
  counts[screen.role] = (counts[screen.role] ?? 0) + 1;
  const key = `${screen.role}/${screen.id}`;
  if (ids.has(key)) throw new Error(`Duplicate screen: ${key}`);
  ids.add(key);
}
for (const [role, count] of Object.entries(expected)) {
  if (counts[role] !== count) throw new Error(`${role}: expected ${count}, got ${counts[role]}`);
}
const routes = [];
for (const screen of manifest.screens) {
  if (screen.primary?.route) routes.push(screen.primary.route);
  if (screen.secondary?.route) routes.push(screen.secondary.route);
  if (screen.itemRoute) routes.push(screen.itemRoute);
  for (const action of screen.actions ?? []) routes.push(action.route);
}
for (const route of routes) {
  const [role, id] = route.split('/').filter(Boolean);
  if (!ids.has(`${role}/${id}`)) throw new Error(`Broken route reference: ${route}`);
}
console.log('Screen manifest valid:', counts, 'total', manifest.screens.length, 'route references', routes.length);
