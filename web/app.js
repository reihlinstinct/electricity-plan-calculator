import { TARIFFS } from './tariffs-data.js';
import { parseCsv, summarize, rankPlans, cheapestSupplierSignup, buildInsights, validateCustomPlan, customPlanLabel } from './calc.js';
import { t, applyI18n, amountLocale } from './i18n.js';
import { buildXlsx, pngFromCanvas, downloadXlsx } from './xlsx.js';

applyI18n();

const $ = id => document.getElementById(id);
const nis = v => `${Math.round(v).toLocaleString(amountLocale())} ₪`;
const catalogNote = () => TARIFFS.comparison_note_key ? t(TARIFFS.comparison_note_key, { date: TARIFFS.retrieved }) : '';

function showFileName() {
  const f = $('csv').files[0];
  $('fileName').textContent = f ? t('ui.file_chosen', { name: f.name }) + ' · ' : '';
}

$('csv').addEventListener('change', () => { $('go').disabled = !$('csv').files.length; showFileName(); });

// Big obvious dropzone: drag & drop lands in the same hidden file input.
{
  const dz = $('dropzone');
  dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('dragover'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
  dz.addEventListener('drop', e => {
    e.preventDefault();
    dz.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
      $('csv').files = e.dataTransfer.files;
      $('go').disabled = false;
      showFileName();
    }
  });
}

let lastIntervals = null;
let lastRanked = null;
let lastErrorNoRows = false;
let customPlan = null;
let customError = null;
const customValue = ':custom-plan';
const customErrorFields = { name: ['customName'], amount: ['customAmount'], fixed: ['customFixed'],
  window: ['customStart', 'customEnd'], outside: ['customOutside'] };
const customFieldHelp = { customAmount: 'customExplanation customNumberHint', customFixed: 'customExplanation customNumberHint',
  customStart: 'customWindowHint', customEnd: 'customWindowHint', customOutside: 'customNumberHint customWindowHint' };

function customTermsRows(p) {
  if (!p) return [];
  const { terms } = p;
  const clock = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
  const rule = { always: 'always', all: 'every_day', 'sun-thu': 'sun_thu', 'fri-sat': 'fri_sat' }[terms.dayRule];
  const usesTaoz = terms.mode === 'taoz_discount';
  const price = usesTaoz ? [t('custom.taoz_discount'), terms.amount] : [t('custom.rate'), terms.effectiveRate];
  const rows = [[t('custom.title'), terms.name], price,
    [t('custom.fixed_total_value'), terms.monthlyFixed], [t('custom.days'), t('custom.' + rule)]];
  if (terms.mode === 'discount') rows.push([t('custom.discount'), terms.amount]);
  if (terms.window) {
    const outside = usesTaoz && terms.effectiveOutsideRate === null
      ? [t('custom.outside_basis'), t('custom.taoz_undiscounted')]
      : [t('custom.outside_effective'), terms.effectiveOutsideRate];
    rows.push([t('custom.start'), clock(terms.window.start)], [t('custom.end'), clock(terms.window.end)], outside);
    if (terms.dayRule !== 'fri-sat' && terms.window.start > terms.window.end) {
      rows.push([t('custom.window_hint'), null]);
    }
  }
  return rows;
}


// (re)populate the current-plan select in the active language, keeping the
// chosen plan (by position - labels change with the language)
function populatePlanSelect() {
  const sel = $('currentPlan');
  const idx = sel.selectedIndex;
  const placeholder = sel.querySelector('option[value=""]');
  const labels = [t('plan.flat_label'), t('plan.taoz_label'),
    ...TARIFFS.supplier_plans.map(p => `${p.supplier} - ${p.plan}`)];
  sel.replaceChildren();
  if (placeholder) sel.appendChild(placeholder);
  for (const l of labels) { const o = document.createElement('option'); o.value = l; o.textContent = l; sel.appendChild(o); }
  if (customPlan) {
    const o = document.createElement('option');
    o.value = customValue; o.textContent = customPlanLabel(customPlan); sel.appendChild(o);
  }
  sel.selectedIndex = idx >= 0 && idx < sel.children.length ? idx : 0;
}
populatePlanSelect();

function axis(ctx, w, h, pad) {
  ctx.strokeStyle = '#999'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(pad, 10); ctx.lineTo(pad, h - pad); ctx.lineTo(w - 10, h - pad); ctx.stroke();
}

function barChart(canvas, labels, values, color) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height, pad = 40;
  ctx.clearRect(0, 0, w, h); axis(ctx, w, h, pad);
  const max = Math.max(...values, 0.001);
  const bw = (w - pad - 20) / values.length;
  values.forEach((v, i) => {
    const bh = (v / max) * (h - pad - 20);
    ctx.fillStyle = color;
    ctx.fillRect(pad + i * bw + 1, h - pad - bh, bw - 2, bh);
  });
  ctx.fillStyle = '#333'; ctx.font = '11px sans-serif'; ctx.textAlign = 'center';
  labels.forEach((l, i) => { if (l !== null) ctx.fillText(l, pad + i * bw + bw / 2, h - pad + 14); });
  ctx.textAlign = 'right';
  ctx.fillText(max.toFixed(1), pad - 4, 20);
}

function plansChart(canvas, plans, currentLabel) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height, pad = 8, labelW = 250;
  ctx.clearRect(0, 0, w, h);
  const max = Math.max(...plans.map(p => p.annual));
  const bh = Math.min(20, (h - 10) / plans.length - 4);
  ctx.font = '12px sans-serif';
  plans.forEach((p, i) => {
    const y = 8 + i * (bh + 4);
    const bwv = (p.annual / max) * (w - labelW - 80);
    ctx.fillStyle = i === 0 ? '#2e7d32' : (p.label === currentLabel ? '#0b6bcb' : '#90a4ae');
    ctx.fillRect(w - 8 - bwv, y, bwv, bh); // RTL: bars grow leftward
    ctx.fillStyle = '#333'; ctx.textAlign = 'right';
    ctx.fillText(p.label.length > 32 ? p.label.slice(0, 31) + '…' : p.label, w - 10 - bwv - 6, y + bh - 6);
    ctx.textAlign = 'left';
    ctx.fillText(nis(p.annual), 4, y + bh - 6);
  });
}

function renderAnalysis(intervals) {
    const sum = summarize(intervals);

    $('summaryCard').style.display = '';
    const sumEl = $('summary');
    sumEl.innerHTML = '';
    const daysB = document.createElement('b');
    daysB.textContent = t('app.days_measured', { days: sum.days });
    sumEl.appendChild(daysB);
    sumEl.appendChild(document.createTextNode(t('app.summary_line', {
      total: sum.total.toFixed(1), avg: (sum.total / sum.days).toFixed(2),
      annual: Math.round(sum.total / sum.days * 365).toLocaleString(amountLocale()) })));
    barChart($('chHourly'), [...Array(24).keys()].map(h => h % 2 ? null : `${h}:00`),
      [...sum.hourlyAvg], '#0b6bcb');
    const days = [...sum.daily.keys()].sort();
    barChart($('chDaily'), days.map((d, i) => i % Math.ceil(days.length / 12) ? null : d.slice(5)),
      days.map(d => sum.daily.get(d)), '#00897b');

    const opts = {
      phase: $('phase').value,
      smartMeter: $('smartMeter').checked,
      gasCustomer: $('gasCustomer').checked,
      hotCustomer: $('hotCustomer').checked,
    };
    const selection = $('currentPlan').value;
    const ranked = rankPlans(intervals, { ...opts, customPlan, currentLabel: selection });
    const current = selection === customValue ? ranked.find(p => p.kind === 'custom')
      : selection ? ranked.find(p => p.kind !== 'custom' && p.label === selection) : null;
    const currentLabel = current?.label ?? null;

    $('plansCard').style.display = '';
    plansChart($('chPlans'), ranked.slice(0, 14), currentLabel);
    const tbl = $('plansTable');
    tbl.innerHTML = '';
    const head = tbl.insertRow();
    for (const h of ['#', t('app.col_plan'), t('app.col_annual'), t('app.col_saving')]) {
      const th = document.createElement('th'); th.textContent = h; head.appendChild(th);
    }
    ranked.forEach((p, i) => {
      const row = tbl.insertRow();
      if (i === 0) row.className = 'best';
      if (p === current) row.className += ' current';
      row.insertCell().textContent = String(i + 1);
      row.insertCell().textContent =
        p.label + (i === 0 ? t('app.best_marker') : '') + (p === current ? t('app.current_marker') : '');
      row.insertCell().textContent = nis(p.annual);
      row.insertCell().textContent = nis(p.saving);
    });
    const note = $('currentPlanNote');
    note.innerHTML = '';
    if (current) {
      const b = document.createElement('b');
      b.textContent = current === ranked[0]
        ? t('app.current_is_best', { label: current.label })
        : t('app.switch_saves', { best: ranked[0].label, amount: nis(current.annual - ranked[0].annual), label: current.label });
      const p = document.createElement('p'); p.appendChild(b); note.appendChild(p);
    }
    $('plansNote').textContent = t('app.plans_note');
    $('catalogTerms').hidden = !TARIFFS.comparison_note_key;
    $('catalogTermsNote').textContent = catalogNote();
    const manual = $('customReport');
    const terms = customTermsRows(ranked.find(p => p.kind === 'custom'));
    manual.hidden = !terms.length;
    const describe = new Intl.NumberFormat(amountLocale(), { maximumFractionDigits: 8 });
    manual.textContent = terms.map(([label, value]) => value === null ? label
      : `${label}: ${typeof value === 'number' ? describe.format(value) : value}`).join(' · ');

    // Single verified signup link for the cheapest available supplier only.
    const signupEl = $('signupLink');
    signupEl.innerHTML = '';
    const best = cheapestSupplierSignup(ranked);
    if (best) {
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.href = best.plan.signup_url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = t('app.signup_link', { label: best.label });
      p.appendChild(a);
      const span = document.createElement('span');
      span.className = 'muted';
      span.textContent = ' ' + t('app.signup_note');
      p.appendChild(span);
      signupEl.appendChild(p);
    }
    lastRanked = ranked;

    // insights: observations only, from the CSV alone
    const ins = buildInsights(intervals);
    const HEDAY = [0,1,2,3,4,5,6].map(i => t('app.day_' + i));
    const fmtD = iso => iso.slice(8, 10) + '.' + iso.slice(5, 7);
    const baseAnnual = ins.nightBaseKw * 24 * 365 * TARIFFS.regulated.flat_rate_per_kwh;
    $('insightsCard').style.display = '';
    const insText = $('insightsText');
    insText.replaceChildren();
    const addP = build => {
      const p = document.createElement('p');
      build(p);
      insText.appendChild(p);
    };
    addP(p => {
      if (ins.coversFullYear) {
        p.textContent = t('app.coverage_full', { days: ins.days, first: fmtD(ins.first), last: fmtD(ins.last) });
      } else {
        const b = document.createElement('b');
        b.textContent = t('app.coverage_partial_days', { days: ins.days });
        p.appendChild(b);
        p.append(t('app.coverage_partial_note'));
      }
    });
    addP(p => {
      p.textContent = t('app.peak_line', {
        hours: ins.peakHours.map(([h, v]) => `${String(h).padStart(2, '0')}:00 (${v.toFixed(2)})`).join(', '),
        weekday: ins.weekdayAvg.toFixed(2), weekend: ins.weekendAvg.toFixed(2),
        watts: Math.round(ins.nightBaseKw * 1000), nis: Math.round(baseAnnual).toLocaleString(amountLocale()) });
    });
    if (ins.shabbatCount) {
      addP(p => {
        p.textContent = t('app.shabbat_line', {
          count: ins.shabbatCount, avg: ins.shabbatAvgKwh.toFixed(1),
          shabbat: Math.round(ins.shabbatNightBaseKw * 1000), base: Math.round(ins.nightBaseKw * 1000) });
      });
    }
    if (ins.observance) {
      const ob = ins.observance;
      const pct = Math.round((ob.baseRatio - 1) * 100);
      const baseTxt = t('app.obs_base', { pct });
      const applTxt = t('app.obs_appl', { starts: ob.shabbatStarts, count: ob.shabbatCount, rate: ob.weekdayRate.toFixed(1) });
      const detail = ob.confidence === 'high' ? baseTxt + t('app.obs_join') + applTxt
        : ob.signals.includes('base') ? baseTxt + t('app.obs_base_note') : applTxt;
      const level = ob.confidence === 'high' ? t('app.level_high') : t('app.level_medium');
      const lead = ob.confidence === 'high' ? t('app.obs_lead_high') : t('app.obs_lead_medium');
      addP(p => {
        p.textContent = t('app.obs_line', { lead, level, detail });
      });
    }
    if (ins.notableDays.length) {
      addP(p => { p.textContent = t('app.notable_days', { days: ins.notableDays.map(fmtD).join(', ') }); });
    }
    addP(p => {
      p.textContent = t('app.taoz_peak', { kwh: ins.taozPeakKwh.toFixed(0), pct: (ins.taozPeakCostShare * 100).toFixed(0) });
    });
    const renderEfficiency = () => {
      if (!ins.efficiency || !ins.efficiency.length) return;
      const headP = document.createElement('p');
      const hb = document.createElement('b');
      hb.textContent = t('app.eff_header');
      headP.appendChild(hb);
      appText.appendChild(headP);
      const ul = document.createElement('ul');
      for (const n of ins.efficiency) {
        const li = document.createElement('li');
        li.textContent = n.text + ` (${CONF[n.confidence]})` +
          (n.annualNis != null ? t('app.eff_annual', { nis: Math.round(n.annualNis).toLocaleString(amountLocale()) }) : '');
        ul.appendChild(li);
      }
      appText.appendChild(ul);
      const srcP = document.createElement('p');
      srcP.textContent = t('app.eff_sources');
      appText.appendChild(srcP);
    };
    const KINDS = { washing_machine: t('app.kind_washing_machine'), oven: t('app.kind_oven'),
      sustained_high: t('app.kind_sustained_high') };
    const CONF = { high: t('app.confidence_high'), medium: t('app.confidence_medium'), low: t('app.confidence_low') };
    const fmtT = d => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const appText = $('applianceText');
    appText.replaceChildren();
    if (ins.appliances.length) {
      const headB = document.createElement('b');
      headB.textContent = t('app.appliances_header');
      const headP = document.createElement('p');
      headP.appendChild(headB);
      appText.appendChild(headP);
      const ul = document.createElement('ul');
      for (const [kind, label] of Object.entries(KINDS)) {
        const evs = ins.appliances.filter(e => e.kind === kind);
        if (!evs.length) continue;
        const confs = {};
        evs.forEach(e => { confs[e.confidence] = (confs[e.confidence] || 0) + 1; });
        const li = document.createElement('li');
        li.textContent = t('app.appliance_line', { label, count: evs.length, confs: Object.entries(confs).map(([c, n]) => t('app.appliance_conf_part', { n, conf: CONF[c] })).join(', ') });
        const sub = document.createElement('ul');
        for (const e of evs.slice().sort((x, y) => y.excessKwh - x.excessKwh).slice(0, 2)) {
          const ex = document.createElement('li');
          ex.textContent = t('app.appliance_example', {
            day: HEDAY[e.start.getDay()],
            date: String(e.start.getDate()).padStart(2, '0') + '.' + String(e.start.getMonth() + 1).padStart(2, '0'),
            start: fmtT(e.start), end: fmtT(e.end), kwh: e.excessKwh.toFixed(1), conf: CONF[e.confidence], pattern: e.pattern });
          sub.appendChild(ex);
        }
        li.appendChild(sub);
        ul.appendChild(li);
      }
      appText.appendChild(ul);
    }
    renderEfficiency();
}

function renderCustomControls() {
  const mode = $('customMode').value;
  $('customAmountLabel').textContent = t('custom.' + mode);
  $('customTaozHint').hidden = mode !== 'taoz_discount';
  $('customStartField').hidden = $('customEndField').hidden = $('customOutsideField').hidden = $('customDays').value === 'always';
  $('customRemove').hidden = !customPlan;
  $('customWindowHint').hidden = $('customDays').value === 'always';
  $('customWindowHint').textContent = t($('customDays').value === 'fri-sat' ?
    'custom.weekend_hint' : 'custom.window_hint');
  const fields = customErrorFields[customError] ?? [];
  for (const id of Object.values(customErrorFields).flat()) {
    const el = $(id);
    const invalid = fields.includes(id);
    const description = [customFieldHelp[id], invalid ? 'customStatus' : ''].filter(Boolean).join(' ');
    if (description) el.setAttribute('aria-describedby', description);
    else el.removeAttribute('aria-describedby');
    if (invalid) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  }
  const messages = [];
  if (customError) {
    const key = customError === 'window' && $('customDays').value === 'fri-sat' ? 'weekend' : customError;
    messages.push(t('custom.error_' + key));
  }
  if (customPlan) messages.push(t(customError ? 'custom.still_applied' : 'custom.applied', { name: customPlan.name }));
  $('customStatus').textContent = messages.join(' ');
}
function clearCustomError() { customError = null; renderCustomControls(); }
$('customMode').addEventListener('change', () => { $('customAmount').value = ''; clearCustomError(); });
for (const id of ['customDays', 'customFixedMode']) $(id).addEventListener('change', clearCustomError);
for (const id of Object.values(customErrorFields).flat()) $(id).addEventListener('input', () => {
  if (customErrorFields[customError]?.includes(id)) clearCustomError();
});
$('customUse').addEventListener('click', () => {
  const next = validateCustomPlan({ name: $('customName').value, mode: $('customMode').value,
    amount: $('customAmount').value, fixed: $('customFixed').value, fixedMode: $('customFixedMode').value, days: $('customDays').value,
    start: $('customStart').value, end: $('customEnd').value, outside: $('customOutside').value });
  customError = next.error ?? null;
  if (customError) {
    renderCustomControls();
    const field = customError === 'window' && $('customStart').value ? 'customEnd' : customErrorFields[customError][0];
    $(field).focus();
    return;
  }
  customPlan = next;
  populatePlanSelect();
  renderCustomControls();
  if (lastIntervals) renderAnalysis(lastIntervals);
});
$('customRemove').addEventListener('click', () => {
  customPlan = customError = null;
  for (const id of ['customName', 'customAmount', 'customFixed', 'customStart', 'customEnd', 'customOutside']) $(id).value = '';
  $('customMode').value = 'rate'; $('customDays').value = 'always'; $('customFixedMode').value = 'extra';
  populatePlanSelect();
  renderCustomControls();
  $('customUse').focus();
  if (lastIntervals) renderAnalysis(lastIntervals);
});
$('currentPlan').addEventListener('change', () => { if (lastIntervals) renderAnalysis(lastIntervals); });

$('exportPdf').addEventListener('click', () => window.print());

$('exportXlsx').addEventListener('click', () => {
  if (!lastIntervals || !lastRanked) return;
  const sum = summarize(lastIntervals);
  const n = v => Math.round(v * 100) / 100;
  const summaryRows = [
    [t('export.col_item'), t('export.col_value')],
    [t('app.days_measured', { days: sum.days }).trim(), null],
    [t('app.summary_line', { total: sum.total.toFixed(1), avg: (sum.total / sum.days).toFixed(2),
      annual: Math.round(sum.total / sum.days * 365).toLocaleString(amountLocale()) }).trim(), null],
    [t('app.col_plan'), lastRanked[0].label],
    [t('app.col_annual'), n(lastRanked[0].annual)],
    [t('app.col_saving'), n(lastRanked[0].saving)],
    [t('app.plans_note'), null],
    ...(catalogNote() ? [[catalogNote(), null]] : []),
    ...customTermsRows(lastRanked.find(p => p.kind === 'custom')),
  ];
  const hourlyRows = [[t('export.col_hour'), t('export.col_avg_kwh')],
    ...[...Array(24).keys()].map(h => [`${String(h).padStart(2, '0')}:00`, n(sum.hourlyAvg[h])])];
  const days = [...sum.daily.keys()].sort();
  const dailyRows = [[t('export.col_date'), t('export.col_kwh')],
    ...days.map(d => [d, n(sum.daily.get(d))])];
  const planRows = [[t('export.col_rank'), t('app.col_plan'), t('app.col_annual'), t('app.col_saving')],
    ...lastRanked.map((p, i) => [i + 1, p.label, n(p.annual), n(p.saving)])];
  const img = id => Object.assign(pngFromCanvas($(id)), { row: hourlyRows.length + 2 });
  const sheets = [
    { name: t('export.sheet_summary'), rows: summaryRows },
    { name: t('export.sheet_hourly'), rows: hourlyRows, image: img('chHourly') },
    { name: t('export.sheet_daily'), rows: dailyRows, image: Object.assign(pngFromCanvas($('chDaily')), { row: dailyRows.length + 2 }) },
    { name: t('export.sheet_plans'), rows: planRows, image: Object.assign(pngFromCanvas($('chPlans')), { row: planRows.length + 2 }) },
  ];
  downloadXlsx(buildXlsx(sheets), 'electricity-report.xlsx');
});

$('go').addEventListener('click', async () => {
  const err = $('err'); err.style.display = 'none';
  try {
    const file = $('csv').files[0];
    // IEC exports are small text files; a hard cap keeps a wrong huge file
    // from freezing the tab before parsing even starts.
    if (file.size > 10 * 1024 * 1024) throw new Error(t('calc.err_too_large'));
    const text = await file.text();
    lastIntervals = parseCsv(text);
    lastErrorNoRows = false;
    renderAnalysis(lastIntervals);
    $('status').textContent = '';
  } catch (e) {
    lastIntervals = null;
    lastErrorNoRows = e.message === t('calc.err_no_rows');
    err.textContent = e.message; err.style.display = 'block';
    for (const id of ['summaryCard', 'plansCard', 'insightsCard']) $(id).style.display = 'none';
    $('status').textContent = '';
  }
});

// Language switch re-renders every dynamically built string (select options,
// results, tables, insights, a visible validation error) - applyI18n handles
// the static markup; this event covers the rest.
document.addEventListener('iec:langchange', () => {
  populatePlanSelect();
  renderCustomControls();
  showFileName();
  if (lastIntervals) renderAnalysis(lastIntervals);
  else if (lastErrorNoRows) $('err').textContent = t('calc.err_no_rows');
});
