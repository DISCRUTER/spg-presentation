import { writeFileSync } from 'node:fs';

const W = 2520, H = 1080;
const INK = '#0a0a0a', PAPER = '#fafaf8', IKB = '#002FA7';

let seed = 20261126;
const rnd = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

/* ---------- 1 · input → engine → output ---------- */
const AX = 540;
const noise = Array.from({ length: 96 }, () => {
  const x = 1120 + rnd() * 330;
  const y = 230 + rnd() * 620;
  const len = 22 + rnd() * 74;
  const ang = (rnd() - 0.5) * 1.9;
  return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + Math.cos(ang) * len).toFixed(1)}" y2="${(y + Math.sin(ang) * len).toFixed(1)}" stroke="${INK}" stroke-width="2.6" opacity="${(0.24 + rnd() * 0.5).toFixed(2)}"/>`;
}).join('\n');

const engine = (() => {
  let out = '';
  const cols = 8, rows = 6, s = 58, gap = 15;
  const x0 = 1570, y0 = AX - (rows * s + (rows - 1) * gap) / 2;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * (s + gap), y = y0 + r * (s + gap);
      const filled = (r * cols + c) % 2 === 0 || (r === 2 && c === 4) || (r === 1 && c === 6);
      out += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${filled ? IKB : 'none'}" stroke="${INK}" stroke-width="1.6" opacity="${filled ? 1 : 0.55}"/>`;
    }
  }
  return out;
})();

const output = Array.from({ length: 30 }, (_, i) => {
  const x = 2200 + i * 10;
  const h = i % 5 === 0 ? 470 : 350;
  return `<line x1="${x}" y1="${AX - h / 2}" x2="${x}" y2="${AX + h / 2}" stroke="${INK}" stroke-width="${i % 5 === 0 ? 2.6 : 1.3}" opacity="${i % 5 === 0 ? 0.9 : 0.5}"/>`;
}).join('\n');

const v1 = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${PAPER}"/>
<line x1="1010" y1="${AX}" x2="2470" y2="${AX}" stroke="${INK}" stroke-width="1" opacity=".26"/>
${noise}
${engine}
${output}
<rect x="1002" y="${AX - 10}" width="20" height="20" fill="${INK}"/>
<rect x="2454" y="${AX - 10}" width="20" height="20" fill="${INK}"/>
<line x1="1470" y1="${AX}" x2="1552" y2="${AX}" stroke="${INK}" stroke-width="1" opacity=".4"/>
<line x1="2180" y1="${AX}" x2="2196" y2="${AX}" stroke="${INK}" stroke-width="1" opacity=".4"/>
</svg>`;

/* ---------- 2 · polished document ---------- */
const SX = 1150, SY = 190, SW = 1000, SH = 700;
const sheetRules = Array.from({ length: 15 }, (_, i) => {
  const y = SY + 130 + i * 32;
  const w = i === 0 ? 430 : 780 - (i % 4 === 0 ? 0 : 90 + (i % 3) * 60);
  return `<line x1="${SX + 110}" y1="${y}" x2="${SX + 110 + w}" y2="${y}" stroke="#d4d4d2" stroke-width="${i === 0 ? 8 : 4}"/>`;
}).join('');

const v2 = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="#141414"/>
<g opacity=".14" stroke="${PAPER}" stroke-width="1">
${Array.from({ length: 12 }, (_, i) => `<line x1="${160 + i * 200}" y1="0" x2="${160 + i * 200}" y2="${H}"/>`).join('')}
</g>
<rect x="${SX}" y="${SY}" width="${SW}" height="${SH}" fill="${PAPER}"/>
${sheetRules}
<rect x="${SX + SW - 40}" y="${SY}" width="40" height="300" fill="${IKB}"/>
<line x1="${SX}" y1="${SY + SH}" x2="${SX + SW}" y2="${SY + SH}" stroke="${IKB}" stroke-width="3"/>
<path d="M${SX + 80} ${SY + 630} L${SX + 230} ${SY + 580} L${SX + 310} ${SY + 610} L${SX + 440} ${SY + 510} L${SX + 570} ${SY + 558} L${SX + 720} ${SY + 478} L${SX + 890} ${SY + 516}" fill="none" stroke="${INK}" stroke-width="3" opacity=".62"/>
<rect x="${SX + SW - 80}" y="${SY + SH - 70}" width="34" height="34" fill="none" stroke="${IKB}" stroke-width="3"/>
</svg>`;

/* ---------- 3 · human gates ---------- */
const gates = [1290, 1550, 1810, 2070].map((x, i) => `
<rect x="${x}" y="360" width="8" height="500" fill="${PAPER}" opacity="${i === 2 ? 1 : 0.62}"/>
<rect x="${x - 22}" y="352" width="52" height="8" fill="${PAPER}" opacity="${i === 2 ? 1 : 0.62}"/>
<rect x="${x - 22}" y="860" width="52" height="8" fill="${PAPER}" opacity="${i === 2 ? 1 : 0.62}"/>`).join('');

const v3 = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${INK}"/>
<g opacity=".16" stroke="${PAPER}" stroke-width="1">
${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${180 + i * 120}" x2="${W}" y2="${180 + i * 120}"/>`).join('')}
</g>
<line x1="1080" y1="830" x2="2340" y2="830" stroke="${PAPER}" stroke-width="1" opacity=".35"/>
${gates}
<rect x="1140" y="796" width="64" height="64" fill="${PAPER}"/>
<rect x="2180" y="680" width="150" height="150" fill="${IKB}"/>
<rect x="1040" y="800" width="80" height="3" fill="${IKB}"/>
<rect x="1230" y="740" width="8" height="180" fill="${IKB}" opacity=".9"/>
</svg>`;

const wrap = (svg) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;width:${W}px;height:${H}px;overflow:hidden;background:#fafaf8}svg{display:block}</style></head><body>${svg}</body></html>`;
writeFileSync('/tmp/opencode/v1.html', wrap(v1));
writeFileSync('/tmp/opencode/v2.html', wrap(v2));
writeFileSync('/tmp/opencode/v3.html', wrap(v3));
console.log('written');
