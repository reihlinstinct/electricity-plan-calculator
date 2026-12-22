import { applyI18n } from './i18n.js';
import { TARIFFS } from './tariffs-data.js';

applyI18n();
const list = document.getElementById('catalogSources');
const sources = new Map(TARIFFS.supplier_plans.filter(p => !p.current_only)
  .map(p => [p.supplier, p.signup_url ?? p.source]));
for (const [supplier, url] of sources) {
  const row = document.createElement('li');
  const link = document.createElement('a');
  link.href = url;
  link.textContent = supplier === 'ELECTRA POWER' ? 'Super Power (Electra Power)' : supplier;
  row.append(link);
  list.append(row);
}
