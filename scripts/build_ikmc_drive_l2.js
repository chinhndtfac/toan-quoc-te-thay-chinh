// Build 40 Grade 3-4 (Level 2 Ecolier) IKMC questions from Google Drive PDFs (P1 + P2)
// 100% original crisp Vector SVG illustrations + verified step-by-step explanations.
// Inserts KANGAROO_SVG_BASE.drive_l2_p1p2 into kangaroo_data.js idempotently.

const fs = require('fs');
const path = require('path');

const FONT = "'Segoe UI', 'Nunito', Arial, sans-serif";

function svgWrap(w, h, inner) {
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto" font-family="${FONT}"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="16" fill="#FFFDF7" stroke="#E2E8F0" stroke-width="2"/>${inner}</svg>`;
}

function pill(cx, y, text, bg = '#EFF6FF', stroke = '#93C5FD', color = '#1E3A8A', fs = 12.5) {
  const pw = Math.max(96, text.length * (fs * 0.56) + 28);
  return `<rect x="${cx - pw / 2}" y="${y}" width="${pw}" height="26" rx="13" fill="${bg}" stroke="${stroke}" stroke-width="1.5"/><text x="${cx}" y="${y + 17.5}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${color}">${text}</text>`;
}

function card(x, y, w, h, fill = '#FFFFFF', stroke = '#CBD5E1', rx = 12) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.7"/>`;
}

// Helper shapes
function matchstick(x1, y1, x2, y2, color = '#FDE68A', tip = '#EF4444', dashed = false) {
  if (dashed) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94A3B8" stroke-width="4" stroke-dasharray="6,5" stroke-linecap="round"/>`;
  }
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const angle = Math.atan2(dy, dx) * 180 / Math.PI;
  const tx = x2 - ux * 3, ty = y2 - uy * 3;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#B45309" stroke-width="6.5" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="4.2" stroke-linecap="round"/><ellipse cx="${tx}" cy="${ty}" rx="5" ry="3.6" transform="rotate(${angle} ${tx} ${ty})" fill="${tip}" stroke="#991B1B" stroke-width="1.2"/>`;
}

function drawCactus(cx, cy, plant, pot, scale = 1) {
  // plant: 'tall' | 'round' | 'ears'
  // pot: 'blue' | 'gray' | 'white'
  const potStyles = {
    blue: { fill: '#3B82F6', stroke: '#1E3A8A', h: 18, wTop: 30, wBot: 22 },
    gray: { fill: '#94A3B8', stroke: '#475569', h: 14, wTop: 34, wBot: 26 },
    white: { fill: '#F8FAFC', stroke: '#64748B', h: 22, wTop: 26, wBot: 20 }
  };
  const ps = potStyles[pot];
  const py = cy + 28 - ps.h;
  let plantSvg = '';
  if (plant === 'tall') {
    plantSvg = `<g transform="translate(${cx},${py}) scale(${scale})">
      <rect x="-5" y="-34" width="10" height="36" rx="5" fill="#16A34A" stroke="#14532D" stroke-width="1.4"/>
      <path d="M-5,-18 C-14,-18 -14,-28 -10,-28 C-7,-28 -8,-22 -5,-22" fill="#16A34A" stroke="#14532D" stroke-width="1.3"/>
      <path d="M5,-14 C14,-14 14,-25 10,-25 C7,-25 8,-19 5,-19" fill="#16A34A" stroke="#14532D" stroke-width="1.3"/>
    </g>`;
  } else if (plant === 'round') {
    plantSvg = `<g transform="translate(${cx},${py}) scale(${scale})">
      <circle cx="0" cy="-13" r="14" fill="#22C55E" stroke="#14532D" stroke-width="1.4"/>
      <path d="M-7,-24 Q0,-13 -7,-2 M0,-27 L0,1 M7,-24 Q0,-13 7,-2" stroke="#15803D" stroke-width="1.1" fill="none"/>
      <circle cx="0" cy="-27" r="3" fill="#F472B6" stroke="#9D174D" stroke-width="1"/>
    </g>`;
  } else {
    // ears (nhiều tai)
    plantSvg = `<g transform="translate(${cx},${py}) scale(${scale})">
      <ellipse cx="0" cy="-10" rx="8" ry="12" fill="#15803D" stroke="#052E16" stroke-width="1.3"/>
      <ellipse cx="-10" cy="-22" rx="6" ry="9" transform="rotate(-25 -10 -22)" fill="#22C55E" stroke="#14532D" stroke-width="1.3"/>
      <ellipse cx="10" cy="-22" rx="6" ry="9" transform="rotate(25 10 -22)" fill="#22C55E" stroke="#14532D" stroke-width="1.3"/>
      <ellipse cx="0" cy="-29" rx="5" ry="7" fill="#4ADE80" stroke="#14532D" stroke-width="1.2"/>
    </g>`;
  }
  const potSvg = `<polygon points="${cx - ps.wTop / 2},${py} ${cx + ps.wTop / 2},${py} ${cx + ps.wBot / 2},${py + ps.h} ${cx - ps.wBot / 2},${py + ps.h}" fill="${ps.fill}" stroke="${ps.stroke}" stroke-width="1.5" stroke-linejoin="round"/>
    <rect x="${cx - ps.wTop / 2 - 2}" y="${py - 4}" width="${ps.wTop + 4}" height="5" rx="2" fill="${ps.fill}" stroke="${ps.stroke}" stroke-width="1.3"/>`;
  return plantSvg + potSvg;
}

function drawShape(cx, cy, shape, colorName) {
  const cMap = {
    red: ['#EF4444', '#991B1B'],
    blue: ['#3B82F6', '#1E3A8A'],
    yellow: ['#FACC15', '#A16207']
  };
  const [fill, stroke] = cMap[colorName];
  if (shape === 'circle') {
    return `<circle cx="${cx}" cy="${cy}" r="18" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>`;
  }
  if (shape === 'square') {
    return `<rect x="${cx - 17}" y="${cy - 17}" width="34" height="34" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>`;
  }
  // triangle
  return `<polygon points="${cx},${cy - 19} ${cx + 20},${cy + 16} ${cx - 20},${cy + 16}" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>`;
}

// ---------- Exhaustive verification for P2 Q16 (Rabbit 3x4 grid) ----------
const RABBIT_GRID = [
  [2, 5, 1, 2],
  [1, 0, 6, 2],
  [1, 2, 3, 5]
];
(function verifyRabbitGrid() {
  let maxSum = -1, bestPaths = [];
  function dfs(r, c, sum, p) {
    if (r === 2 && c === 3) {
      if (sum > maxSum) { maxSum = sum; bestPaths = [[...p]]; }
      else if (sum === maxSum) bestPaths.push([...p]);
      return;
    }
    if (c + 1 < 4) dfs(r, c + 1, sum + RABBIT_GRID[r][c + 1], [...p, RABBIT_GRID[r][c + 1]]);
    if (r + 1 < 3) dfs(r + 1, c, sum + RABBIT_GRID[r + 1][c], [...p, RABBIT_GRID[r + 1][c]]);
  }
  dfs(0, 0, RABBIT_GRID[0][0], [RABBIT_GRID[0][0]]);
  if (maxSum !== 22 || bestPaths.length !== 1) {
    throw new Error(`Rabbit grid check failed: maxSum=${maxSum}, bestPaths=${JSON.stringify(bestPaths)}`);
  }
  console.log('✓ P2 Q16 rabbit grid verified uniquely: max =', maxSum, 'path =', bestPaths[0].join(' → '));
})();

const ROUND_P1 = 'Đề Mới Drive • Làm Quen IKMC Level 2 (Khối 3-4) - Phần 1 [20 câu • 50 phút]';
const ROUND_P2 = 'Đề Mới Drive • Làm Quen IKMC Level 2 (Khối 3-4) - Phần 2 [20 câu • 50 phút]';

function makeQ({ part, num, topic, pts, text, svg, options, answer, explanation }) {
  const id = `IKMC26-DRV-L2-${part}-Q${String(num).padStart(2, '0')}`;
  return {
    id,
    questionUid: `IKMC26-DRV-L2-${part}::${id}`,
    exam: 'Kangaroo',
    level: 2,
    gradePair: '3-4',
    round: part === 'P1' ? ROUND_P1 : ROUND_P2,
    topic,
    number: num,
    points: pts,
    type: 'mc',
    text,
    image: null,
    svg,
    options,
    answer,
    acceptedAnswers: [answer, answer.toLowerCase()],
    explanation
  };
}

const QUESTIONS = [];

// ============================================================
// PHẦN 1 (20 CÂU)
// ============================================================

// P1 Q1: 3 gà mái đẻ 3 trứng trong 3 ngày → 6 gà, 9 ngày
QUESTIONS.push(makeQ({
  part: 'P1', num: 1, topic: 'Bài toán tỉ lệ & Quy luật thời gian', pts: 3,
  text: 'Biết 3 con gà mái đẻ được 3 quả trứng trong 3 ngày. Hỏi trong 9 ngày, 6 con gà sẽ đẻ được bao nhiêu quả trứng?',
  options: ['A) 18', 'B) 6', 'C) 9', 'D) 12', 'E) 15'],
  answer: 'A',
  svg: svgWrap(640, 210,
    pill(320, 14, '3 gà mái • 3 ngày = 3 quả trứng  ➜  6 gà mái • 9 ngày = ? quả', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.5) +
    card(44, 54, 240, 134, '#F0FDF4', '#86EFAC') +
    `<text x="164" y="80" text-anchor="middle" font-size="13.5" font-weight="800" fill="#166534">Dữ kiện ban đầu</text>
     <text x="164" y="114" text-anchor="middle" font-size="24">🐔 🐔 🐔</text>
     <text x="164" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#14532D">3 ngày ➜ 🥚 🥚 🥚 (3 quả)</text>
     <text x="164" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#15803D">Mỗi con gà: 3 ngày đẻ 1 quả</text>` +
    `<text x="320" y="130" text-anchor="middle" font-size="30" font-weight="900" fill="#2563EB">→</text>` +
    card(356, 54, 240, 134, '#FFFBEB', '#FCD34D') +
    `<text x="476" y="80" text-anchor="middle" font-size="13.5" font-weight="800" fill="#92400E">Cần tìm</text>
     <text x="476" y="112" text-anchor="middle" font-size="21">🐔🐔🐔🐔🐔🐔</text>
     <text x="476" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#78350F">9 ngày (3 đợt × 3 ngày)</text>
     <text x="476" y="171" text-anchor="middle" font-size="15" font-weight="900" fill="#B45309">? quả trứng</text>`
  ),
  explanation: 'Bước 1: 3 con gà đẻ 3 quả trong 3 ngày, nghĩa là cứ 3 ngày thì mỗi con gà đẻ 1 quả.\nBước 2: Trong 3 ngày, 6 con gà đẻ được 6 quả trứng.\nBước 3: 9 ngày gồm 3 lần 3 ngày nên 6 con gà đẻ được: 6 + 6 + 6 = 18 (quả).\n⚠️ Bẫy: Thấy số gà tăng gấp đôi (3 → 6) mà quên số ngày cũng tăng (3 → 9) rồi chọn 6 hoặc 9.\nChọn A (18).'
}));

// P1 Q2: Bàn cờ vua 8x8 có bao nhiêu hình vuông
let chessInner = '';
for (let r = 0; r < 8; r++) {
  for (let c = 0; c < 8; c++) {
    const fill = (r + c) % 2 === 0 ? '#FEF3C7' : '#92400E';
    chessInner += `<rect x="${90 + c * 22}" y="${50 + r * 22}" width="22" height="22" fill="${fill}" stroke="#78350F" stroke-width="0.6"/>`;
  }
}
chessInner += `<rect x="90" y="50" width="176" height="176" fill="none" stroke="#78350F" stroke-width="2.4"/>`;
QUESTIONS.push(makeQ({
  part: 'P1', num: 2, topic: 'Đếm hình học trên lưới ô vuông', pts: 4,
  text: 'Một bàn cờ vua (8 × 8 ô vuông nhỏ) có tất cả bao nhiêu hình vuông?',
  options: ['A) 64', 'B) 128', 'C) 164', 'D) 186', 'E) 204'],
  answer: 'E',
  svg: svgWrap(640, 246,
    pill(320, 14, 'Bàn cờ vua 8 × 8 — Đếm TẤT CẢ hình vuông mọi kích thước!', '#FEF3C7', '#F59E0B', '#92400E', 12.5) +
    chessInner +
    `<text x="178" y="240" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350F">8 cột × 8 hàng</text>` +
    card(304, 54, 294, 170, '#F8FAFC', '#CBD5E1') +
    `<text x="451" y="80" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F172A">Gợi ý đếm theo cỡ k × k</text>
     <text x="330" y="106" font-size="13" font-weight="700" fill="#334155">• Cỡ 1 × 1:  8 × 8 = 64</text>
     <text x="330" y="128" font-size="13" font-weight="700" fill="#334155">• Cỡ 2 × 2:  7 × 7 = 49</text>
     <text x="330" y="150" font-size="13" font-weight="700" fill="#334155">• Cỡ 3 × 3:  6 × 6 = 36</text>
     <text x="330" y="172" font-size="13" font-weight="700" fill="#64748B">• ... tiếp tục tới cỡ 8 × 8:  1 × 1 = 1</text>
     <text x="451" y="206" text-anchor="middle" font-size="14" font-weight="900" fill="#2563EB">Tổng = 64 + 49 + 36 + ... + 1 = ?</text>`
  ),
  explanation: 'Đếm hình vuông theo từng kích thước:\n• 1×1: 64  |  2×2: 49  |  3×3: 36  |  4×4: 25\n• 5×5: 16  |  6×6: 9   |  7×7: 4   |  8×8: 1\nTổng cộng: 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204 (hình vuông).\n⚠️ Bẫy: Chỉ đếm các ô 1×1 rồi chọn 64.\nChọn E (204).'
}));

// P1 Q3: 9 chậu xương rồng 3x3
const cactusGrid = [
  [{ p: 'tall', c: 'blue' }, { q: 2 }, { p: 'round', c: 'gray' }],
  [{ q: 4 }, { p: 'tall', c: 'gray' }, { p: 'ears', c: 'blue' }],
  [{ p: 'ears', c: 'gray' }, { q: 8 }, { p: 'tall', c: 'white' }]
];
let cSvg = pill(340, 14, 'Mỗi hàng & mỗi cột có đủ 3 loại cây và 3 loại chậu — Tìm ô 2, 4, 8!', '#F0FDF4', '#86EFAC', '#166534', 12.2);
for (let r = 0; r < 3; r++) {
  for (let c = 0; c < 3; c++) {
    const x = 220 + c * 80, y = 50 + r * 66;
    const item = cactusGrid[r][c];
    if (item.q) {
      cSvg += `<rect x="${x}" y="${y}" width="74" height="60" rx="10" fill="#FFF1F2" stroke="#E11D48" stroke-width="2" stroke-dasharray="5,4"/>
               <text x="${x + 37}" y="${y + 37}" text-anchor="middle" font-size="22" font-weight="900" fill="#E11D48">${item.q}</text>`;
    } else {
      cSvg += `<rect x="${x}" y="${y}" width="74" height="60" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>` +
              drawCactus(x + 37, y + 27, item.p, item.c, 0.85);
    }
  }
}
const cOpts = [
  { l: 'A', items: [['ears', 'blue'], ['round', 'white'], ['round', 'gray']] },
  { l: 'B', items: [['round', 'white'], ['ears', 'white'], ['round', 'blue']] },
  { l: 'C', items: [['ears', 'white'], ['ears', 'blue'], ['round', 'gray']] },
  { l: 'D', items: [['ears', 'white'], ['round', 'white'], ['round', 'blue']] }
];
cSvg += `<line x1="28" y1="256" x2="652" y2="256" stroke="#CBD5E1" stroke-dasharray="6,5" stroke-width="1.5"/>`;
cOpts.forEach((o, i) => {
  const ox = 28 + i * 158;
  cSvg += card(ox, 268, 150, 82, '#FFFFFF', '#CBD5E1', 10);
  cSvg += `<text x="${ox + 75}" y="343" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1E293B">(${o.l})  ô 2 • 4 • 8</text>`;
  o.items.forEach(([p, c], j) => {
    cSvg += drawCactus(ox + 28 + j * 47, 299, p, c, 0.65);
  });
});
QUESTIONS.push(makeQ({
  part: 'P1', num: 3, topic: 'Quy luật ma trận Sudoku hình ảnh', pts: 4,
  text: 'Chín chậu cây xương rồng được sắp xếp theo quy luật: trong mỗi hàng và mỗi cột đều có đủ 3 loại cây (cao hai nhánh, tròn, nhiều tai) và đủ 3 loại chậu (xanh, xám thấp, trắng cao). Hỏi các chậu điền vào ô số 2, 4 và 8 lần lượt là phương án nào?',
  options: ['A) Hình A', 'B) Hình B', 'C) Hình C', 'D) Hình D'],
  answer: 'D',
  svg: svgWrap(680, 362, cSvg),
  explanation: '• Hàng 1 có cây cao (chậu xanh) & cây tròn (chậu xám) → Ô 2 là cây nhiều tai, chậu trắng.\n• Hàng 2 có cây cao (chậu xám) & cây nhiều tai (chậu xanh) → Ô 4 là cây tròn, chậu trắng.\n• Hàng 3 có cây nhiều tai (chậu xám) & cây cao (chậu trắng) → Ô 8 là cây tròn, chậu xanh.\nKiểm tra cả 3 cột đều đủ 3 loại cây và 3 loại chậu.\nChọn D.'
}));

// P1 Q4: Thi bơi 8 nước
QUESTIONS.push(makeQ({
  part: 'P1', num: 4, topic: 'Suy luận thứ tự & so sánh', pts: 3,
  text: 'Trong cuộc thi bơi giao hữu giữa 8 nước năm 2020, Mickey viết lại kết quả: Nga thắng Anh, Đức thắng Pháp, Mỹ thắng Hà Lan, Mỹ thắng Đức, Đức thắng Nga, Ý thắng Bỉ và Mỹ thắng Ý. Hỏi đội nào giành giải nhất?',
  options: ['A) Nga', 'B) Đức', 'C) Mỹ', 'D) Ý', 'E) Không đủ dữ kiện để xác định'],
  answer: 'C',
  svg: svgWrap(640, 220,
    pill(320, 14, 'Sơ đồ các trận thắng — Đội giải Nhất là đội KHÔNG thua ai!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    // Nodes: USA top, DE/IT/NL row 2, RU/FR/BE row 3, UK row 4
    `<line x1="320" y1="74" x2="180" y2="118" stroke="#2563EB" stroke-width="2.2"/>
     <line x1="320" y1="74" x2="320" y2="118" stroke="#2563EB" stroke-width="2.2"/>
     <line x1="320" y1="74" x2="460" y2="118" stroke="#2563EB" stroke-width="2.2"/>
     <line x1="180" y1="138" x2="120" y2="176" stroke="#64748B" stroke-width="2"/>
     <line x1="180" y1="138" x2="230" y2="176" stroke="#64748B" stroke-width="2"/>
     <line x1="320" y1="138" x2="320" y2="176" stroke="#64748B" stroke-width="2"/>
     <line x1="120" y1="192" x2="62" y2="192" stroke="#94A3B8" stroke-width="2"/>` +
    `<rect x="275" y="50" width="90" height="30" rx="15" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/><text x="320" y="70" text-anchor="middle" font-size="13.5" font-weight="900" fill="#92400E">🏆 Mỹ</text>` +
    `<rect x="140" y="114" width="80" height="28" rx="10" fill="#F1F5F9" stroke="#64748B" stroke-width="1.6"/><text x="180" y="133" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1E293B">Đức</text>` +
    `<rect x="280" y="114" width="80" height="28" rx="10" fill="#F1F5F9" stroke="#64748B" stroke-width="1.6"/><text x="320" y="133" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1E293B">Ý</text>` +
    `<rect x="420" y="114" width="86" height="28" rx="10" fill="#F1F5F9" stroke="#64748B" stroke-width="1.6"/><text x="463" y="133" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1E293B">Hà Lan</text>` +
    `<rect x="85" y="176" width="70" height="26" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/><text x="120" y="194" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Nga</text>` +
    `<rect x="195" y="176" width="70" height="26" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/><text x="230" y="194" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Pháp</text>` +
    `<rect x="285" y="176" width="70" height="26" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/><text x="320" y="194" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Bỉ</text>` +
    `<rect x="20" y="176" width="52" height="26" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/><text x="46" y="194" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Anh</text>` +
    `<text x="530" y="156" font-size="11.5" font-weight="700" fill="#475569">Mũi tên:</text>
     <text x="530" y="173" font-size="11.5" font-weight="700" fill="#475569">Trên thắng Dưới</text>`
  ),
  explanation: 'Các đội đã bị thua ít nhất 1 trận: Anh (thua Nga), Pháp (thua Đức), Hà Lan (thua Mỹ), Đức (thua Mỹ), Nga (thua Đức), Bỉ (thua Ý), Ý (thua Mỹ).\nChỉ còn Mỹ là bất bại và thắng gián tiếp/trực tiếp cả 7 đội còn lại.\n⚠️ Bẫy: Thấy Đức thắng Nga & Pháp mà quên Đức đã thua Mỹ.\nChọn C (Mỹ).'
}));

// P1 Q5: Số La Mã soi gương "XI" -> 9
QUESTIONS.push(makeQ({
  part: 'P1', num: 5, topic: 'Đối xứng gương & Hình học trực quan', pts: 3,
  text: 'Trong trò chơi tìm hoa, Tí nhìn qua gương thấy mảnh giấy trên lưng bạn ghi số La Mã như hình dưới đây ("XI"). Số đó là số bông hoa Tí cần tìm về. Hỏi Tí cần tìm bao nhiêu bông hoa?',
  options: ['A) 11', 'B) 9', 'C) 7', 'D) 5', 'E) 3'],
  answer: 'B',
  svg: svgWrap(600, 190,
    pill(300, 14, 'Gương phẳng luôn đổi chỗ TRÁI ↔ PHẢI', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.5) +
    card(74, 58, 178, 108, '#F8FAFC', '#64748B') +
    `<text x="163" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">Ảnh nhìn trong gương</text>
     <text x="163" y="136" text-anchor="middle" font-size="54" font-weight="900" fill="#2563EB">XI</text>` +
    `<line x1="300" y1="50" x2="300" y2="174" stroke="#0EA5E9" stroke-width="4" stroke-dasharray="7,5"/>
     <text x="300" y="185" text-anchor="middle" font-size="11" font-weight="800" fill="#0284C7">Trục gương</text>` +
    card(348, 58, 178, 108, '#FFFBEB', '#F59E0B') +
    `<text x="437" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#92400E">Số thật trên giấy</text>
     <text x="437" y="136" text-anchor="middle" font-size="54" font-weight="900" fill="#D97706">?</text>`
  ),
  explanation: 'Khi soi gương, vị trí Trái ↔ Phải bị đổi chỗ cho nhau. Chữ X và I có trục đối xứng nên giữ nguyên hình dạng, chỉ đổi thứ tự.\nẢnh thấy là "XI" → số thật trên mảnh giấy là "IX" = 9.\n⚠️ Bẫy: Đọc ngay "XI" = 11 mà quên đây là ảnh trong gương.\nChọn B (9).'
}));

// P1 Q6: 2 hình vuông que diêm (24 que) -> di chuyển ít nhất 3 que
let m6 = pill(320, 14, '2 hình vuông: lớn cạnh 4 que (16 que) + nhỏ cạnh 2 que (8 que)', '#FEF3C7', '#F59E0B', '#92400E', 12);
const ux = 110, uy = 54, s6 = 34;
for (let i = 0; i < 4; i++) {
  m6 += matchstick(ux + i * s6, uy, ux + (i + 1) * s6, uy);
  m6 += matchstick(ux + i * s6, uy + 4 * s6, ux + (i + 1) * s6, uy + 4 * s6);
  m6 += matchstick(ux, uy + i * s6, ux, uy + (i + 1) * s6);
  m6 += matchstick(ux + 4 * s6, uy + i * s6, ux + 4 * s6, uy + (i + 1) * s6);
}
// Inner square top-right 2x2
for (let i = 0; i < 2; i++) {
  m6 += matchstick(ux + (2 + i) * s6, uy, ux + (3 + i) * s6, uy, '#FDE68A', '#EF4444');
  m6 += matchstick(ux + (2 + i) * s6, uy + 2 * s6, ux + (3 + i) * s6, uy + 2 * s6, '#FCA5A5', '#DC2626');
  m6 += matchstick(ux + 2 * s6, uy + i * s6, ux + 2 * s6, uy + (i + 1) * s6, '#FDE68A', '#EF4444');
}
// Actually make it nested centered or corner — top-right overlapping shares top & right edges? No! Problem says 24 sticks total: big 4x4 (16) + small 2x2 (8) inside!
let m6b = pill(320, 14, '24 que diêm tạo 2 hình vuông (cạnh 4 & cạnh 2) → di chuyển để có 3 hình vuông', '#FEF3C7', '#F59E0B', '#92400E', 11.8);
const ox6 = 95, oy6 = 52, st = 36;
// Outer 4x4 (16 sticks)
for (let i = 0; i < 4; i++) {
  m6b += matchstick(ox6 + i * st, oy6, ox6 + (i + 1) * st, oy6);
  m6b += matchstick(ox6 + i * st, oy6 + 4 * st, ox6 + (i + 1) * st, oy6 + 4 * st);
  m6b += matchstick(ox6, oy6 + i * st, ox6, oy6 + (i + 1) * st);
  m6b += matchstick(ox6 + 4 * st, oy6 + i * st, ox6 + 4 * st, oy6 + (i + 1) * st);
}
// Inner 2x2 (8 sticks, at (1,1) to (3,3))
for (let i = 0; i < 2; i++) {
  m6b += matchstick(ox6 + (1 + i) * st, oy6 + st, ox6 + (2 + i) * st, oy6 + st);
  m6b += matchstick(ox6 + (1 + i) * st, oy6 + 3 * st, ox6 + (2 + i) * st, oy6 + 3 * st, '#FCA5A5', '#B91C1C');
  m6b += matchstick(ox6 + st, oy6 + (1 + i) * st, ox6 + st, oy6 + (2 + i) * st, i === 1 ? '#FCA5A5' : '#FDE68A', i === 1 ? '#B91C1C' : '#EF4444');
  m6b += matchstick(ox6 + 3 * st, oy6 + (1 + i) * st, ox6 + 3 * st, oy6 + (2 + i) * st);
}
m6b += card(295, 56, 305, 140, '#F8FAFC', '#CBD5E1') +
  `<text x="447" y="84" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F172A">Yêu cầu bài toán</text>
   <text x="315" y="112" font-size="12.5" font-weight="700" fill="#334155">• Ban đầu: 2 hình vuông (16 + 8 = 24 que)</text>
   <text x="315" y="136" font-size="12.5" font-weight="700" fill="#334155">• Mục tiêu: Thu được ĐÚNG 3 hình vuông</text>
   <text x="315" y="160" font-size="12.5" font-weight="700" fill="#DC2626">• Không có que diêm nào bị thừa!</text>
   <text x="447" y="185" text-anchor="middle" font-size="12" font-weight="700" fill="#64748B">(Di chuyển ÍT NHẤT mấy que?)</text>`;
QUESTIONS.push(makeQ({
  part: 'P1', num: 6, topic: 'Que diêm & Hình học tư duy', pts: 5,
  text: 'Hình dưới đây gồm 2 hình vuông (cạnh 4 que và cạnh 2 que ở chính giữa) xếp bởi 24 que diêm. Hỏi cần di chuyển ít nhất bao nhiêu que diêm để thu được 3 hình vuông, trong đó không có que nào thừa?',
  options: ['A) 3', 'B) 4', 'C) 5', 'D) 6', 'E) 7'],
  answer: 'A',
  svg: svgWrap(640, 218, m6b),
  explanation: 'Giữ nguyên hình vuông lớn 4×4 (16 que) và giữ cạnh trên (2 que) + cạnh phải (2 que) + que trên của cạnh trái hình vuông nhỏ.\nLấy đúng 3 que (2 que đáy và que dưới cạnh trái hình vuông nhỏ) xếp để nối dài:\n• 1 que nối cạnh phải xuống đáy → tạo khung hình vuông 3×3 (góc trên bên phải).\n• 1 que nối cạnh trên sang trái và 1 que ngang cắt tạo hình vuông 1×1.\nKết quả: đúng 3 hình vuông (cỡ 4×4, 3×3, 1×1), không thừa que nào!\nChọn A (3).'
}));

// P1 Q7: Chuỗi 59 viên ngọc (2 đen, 2 trắng) -> 30 đen
let pearlSvg = pill(320, 14, 'Chuỗi 59 viên ngọc: 2 Đen, 2 Trắng, 2 Đen, 2 Trắng, ...', '#F1F5F9', '#94A3B8', '#1E293B', 12.5);
pearlSvg += `<line x1="60" y1="100" x2="580" y2="100" stroke="#64748B" stroke-width="3"/>`;
const pColors = ['#0F172A', '#0F172A', '#FFFFFF', '#FFFFFF', '#0F172A', '#0F172A', '#FFFFFF', '#FFFFFF', '#0F172A', '#0F172A', '#FFFFFF', '#FFFFFF'];
pColors.forEach((col, i) => {
  const px = 82 + i * 36;
  pearlSvg += `<circle cx="${px}" cy="100" r="14" fill="${col}" stroke="#334155" stroke-width="2"/>`;
  if (i === 0 || i === 4) pearlSvg += `<rect x="${px - 18}" y="76" width="144" height="48" rx="10" fill="none" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="4,3"/>`;
});
pearlSvg += `<text x="536" y="106" font-size="22" font-weight="900" fill="#475569">...</text>
  <text x="154" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#2563EB">Nhóm 1 (4 viên)</text>
  <text x="298" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#2563EB">Nhóm 2 (4 viên)</text>
  <text x="320" y="176" text-anchor="middle" font-size="13.5" font-weight="900" fill="#B45309">Tổng 59 viên → có bao nhiêu viên ĐEN?</text>`;
QUESTIONS.push(makeQ({
  part: 'P1', num: 7, topic: 'Chuỗi quy luật lặp lại & Phép chia có dư', pts: 4,
  text: 'Một chuỗi vòng có 59 viên ngọc trai xâu theo quy luật: 2 viên đầu tiên màu đen, 2 viên tiếp theo màu trắng, cứ thế lặp lại. Hỏi tổng cộng chuỗi vòng có bao nhiêu viên ngọc trai màu đen?',
  options: ['A) 26', 'B) 27', 'C) 28', 'D) 29', 'E) 30'],
  answer: 'E',
  svg: svgWrap(640, 198, pearlSvg),
  explanation: 'Cứ 4 viên liên tiếp (2 đen, 2 trắng) tạo thành 1 nhóm lặp lại.\n59 : 4 = 14 (dư 3 viên).\n• 14 nhóm đầy đủ có: 14 × 2 = 28 (viên đen).\n• 3 viên thừa ở cuối lần lượt là: đen, đen, trắng → thêm 2 viên đen nữa.\nTổng cộng: 28 + 2 = 30 (viên đen).\n⚠️ Bẫy: Quên 3 viên thừa rồi chọn 28.\nChọn E (30).'
}));

// P1 Q8: 2018 người nói thật / nói dối -> 1009
QUESTIONS.push(makeQ({
  part: 'P1', num: 8, topic: 'Suy luận logic nâng cao', pts: 5,
  text: 'Có 2018 người xếp thành một hàng ngang. Mỗi người luôn nói thật hoặc luôn nói dối. Ai cũng nói: "Số người nói dối ở bên trái của tôi lớn hơn số người nói thật ở bên phải của tôi". Hỏi có bao nhiêu người nói thật?',
  options: ['A) 1', 'B) 2017', 'C) 2018', 'D) 1009', 'E) 0'],
  answer: 'D',
  svg: svgWrap(640, 192,
    pill(320, 14, '2018 người xếp hàng ngang — Bắt đầu xét từ 2 đầu mút!', '#EEF2FF', '#A5B4FC', '#3730A3', 12.2) +
    `<rect x="52" y="64" width="110" height="58" rx="12" fill="#FEE2E2" stroke="#EF4444" stroke-width="2"/>
     <text x="107" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#991B1B">Người #1</text>
     <text x="107" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#B91C1C">Bên trái = 0 → Dối!</text>` +
    `<text x="235" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#64748B">•  •  •</text>` +
    `<rect x="275" y="64" width="90" height="58" rx="12" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.6"/>
     <text x="320" y="92" text-anchor="middle" font-size="12.5" font-weight="800" fill="#334155">Bỏ 2 đầu</text>
     <text x="320" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">còn 2016 người</text>` +
    `<text x="405" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#64748B">•  •  •</text>` +
    `<rect x="448" y="64" width="140" height="58" rx="12" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
     <text x="518" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">Người #2018</text>
     <text x="518" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#15803D">Bên phải = 0 → Thật!</text>` +
    `<text x="320" y="158" text-anchor="middle" font-size="13" font-weight="800" fill="#1E293B">Mỗi lần bóc 2 đầu ngoài cùng: 1 Dối (trái) + 1 Thật (phải)</text>`
  ),
  explanation: '• Người đầu bên trái có 0 người bên trái → câu nói chắc chắn sai → là người nói dối.\n• Người cuối bên phải có 0 người bên phải, còn bên trái ít nhất 1 người nói dối (người #1) → câu nói đúng → là người nói thật.\n• Bỏ 2 người ngoài cùng đi, mỗi người ở giữa đều giảm 1 người nói dối bên trái và giảm 1 người nói thật bên phải nên tính đúng/sai không đổi.\nLặp lại 2018 : 2 = 1009 lần → có đúng 1009 người nói thật.\nChọn D (1009).'
}));

// P1 Q9: 4+8=1232, 6+12=1872, 8+16=24128, 10+20=?
QUESTIONS.push(makeQ({
  part: 'P1', num: 9, topic: 'Quy luật phép toán bí ẩn', pts: 4,
  text: 'Nếu:\n4 + 8 = 1232\n6 + 12 = 1872\n8 + 16 = 24128\nthì 10 + 20 = ?',
  options: ['A) 1020', 'B) 10200', 'C) 3020', 'D) 30200', 'E) 20200'],
  answer: 'D',
  svg: svgWrap(600, 232,
    pill(300, 14, 'Tìm quy luật nối số từ 3 phép tính mẫu!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.5) +
    card(120, 52, 360, 160, '#F8FAFC', '#CBD5E1') +
    `<text x="300" y="88" text-anchor="middle" font-size="22" font-weight="900" fill="#1E293B">4 + 8  =  <tspan fill="#2563EB">12</tspan><tspan fill="#DC2626">32</tspan></text>
     <text x="300" y="122" text-anchor="middle" font-size="22" font-weight="900" fill="#1E293B">6 + 12  =  <tspan fill="#2563EB">18</tspan><tspan fill="#DC2626">72</tspan></text>
     <text x="300" y="156" text-anchor="middle" font-size="22" font-weight="900" fill="#1E293B">8 + 16  =  <tspan fill="#2563EB">24</tspan><tspan fill="#DC2626">128</tspan></text>
     <line x1="150" y1="170" x2="450" y2="170" stroke="#CBD5E1" stroke-width="1.5"/>
     <text x="300" y="198" text-anchor="middle" font-size="24" font-weight="900" fill="#D97706">10 + 20  =  ?</text>`
  ),
  explanation: 'Quy luật: Ghép liền [TỔNG của hai số] và [TÍCH của hai số].\n• 4 + 8 = 12,  4 × 8 = 32  → 1232\n• 6 + 12 = 18, 6 × 12 = 72 → 1872\n• 8 + 16 = 24, 8 × 16 = 128 → 24128\nVậy 10 + 20: tổng = 30, tích = 200 → ghép lại được 30200.\nChọn D (30200).'
}));

// P1 Q10: 4 bạn gấp 4 hạc trong 4 phút -> 8 bạn, 12 phút
QUESTIONS.push(makeQ({
  part: 'P1', num: 10, topic: 'Bài toán tỉ lệ & Quy luật thời gian', pts: 3,
  text: '4 bạn gấp được 4 con hạc giấy trong 4 phút. Hỏi 8 bạn gấp trong 12 phút thì được bao nhiêu con hạc giấy? (Biết các bạn gấp nhanh như nhau.)',
  options: ['A) 12', 'B) 24', 'C) 32', 'D) 36', 'E) 48'],
  answer: 'B',
  svg: svgWrap(640, 200,
    pill(320, 14, '4 bạn • 4 phút = 4 hạc giấy  ➜  8 bạn • 12 phút = ? hạc', '#F0FDF4', '#86EFAC', '#166534', 12.2) +
    card(48, 54, 240, 122, '#F0FDF4', '#86EFAC') +
    `<text x="168" y="84" text-anchor="middle" font-size="13.5" font-weight="800" fill="#166534">Ban đầu</text>
     <text x="168" y="114" text-anchor="middle" font-size="15" font-weight="800" fill="#14532D">4 bạn trong 4 phút</text>
     <text x="168" y="144" text-anchor="middle" font-size="14" font-weight="900" fill="#15803D">= 4 con hạc giấy</text>
     <text x="168" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">(1 bạn / 4 phút = 1 con)</text>` +
    `<text x="320" y="124" text-anchor="middle" font-size="28" font-weight="900" fill="#2563EB">→</text>` +
    card(352, 54, 240, 122, '#FFFBEB', '#FCD34D') +
    `<text x="472" y="84" text-anchor="middle" font-size="13.5" font-weight="800" fill="#92400E">Cần tìm</text>
     <text x="472" y="114" text-anchor="middle" font-size="15" font-weight="800" fill="#78350F">8 bạn trong 12 phút</text>
     <text x="472" y="148" text-anchor="middle" font-size="18" font-weight="900" fill="#B45309">= ? con hạc giấy</text>`
  ),
  explanation: '4 bạn gấp 4 con trong 4 phút nghĩa là cứ 4 phút mỗi bạn gấp được 1 con.\nVậy trong 4 phút, 8 bạn gấp được 8 con hạc.\n12 phút = 3 lần 4 phút → 8 bạn gấp được: 8 × 3 = 24 (con hạc).\n⚠️ Bẫy: Chỉ để ý 4 phút → 12 phút rồi chọn 12.\nChọn B (24).'
}));

// P1 Q11: Tấm thảm 4x4 có bao nhiêu hình vuông -> 30
let rug = pill(320, 14, 'Tấm thảm lưới 4 × 4 — Có tất cả bao nhiêu hình vuông?', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.5);
for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 4; c++) {
    rug += `<rect x="${120 + c * 40}" y="${52 + r * 40}" width="40" height="40" fill="${(r + c) % 2 === 0 ? '#DBEAFE' : '#FFFFFF'}" stroke="#1E3A8A" stroke-width="2"/>`;
  }
}
rug += card(320, 56, 260, 152, '#F8FAFC', '#CBD5E1') +
  `<text x="450" y="84" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F172A">Gợi ý cộng theo cỡ</text>
   <text x="348" y="114" font-size="13" font-weight="700" fill="#334155">• Cỡ 1 × 1:  4 × 4 = 16</text>
   <text x="348" y="138" font-size="13" font-weight="700" fill="#334155">• Cỡ 2 × 2:  3 × 3 = 9</text>
   <text x="348" y="162" font-size="13" font-weight="700" fill="#334155">• Cỡ 3 × 3:  2 × 2 = 4</text>
   <text x="348" y="186" font-size="13" font-weight="700" fill="#334155">• Cỡ 4 × 4:  1 × 1 = 1</text>`;
QUESTIONS.push(makeQ({
  part: 'P1', num: 11, topic: 'Đếm hình học trên lưới ô vuông', pts: 3,
  text: 'Hình dưới đây là một tấm thảm gồm 4 hàng, mỗi hàng 4 ô vuông nhỏ. Hỏi trên tấm thảm có tất cả bao nhiêu hình vuông?',
  options: ['A) 16', 'B) 25', 'C) 30', 'D) 32', 'E) 36'],
  answer: 'C',
  svg: svgWrap(640, 228, rug),
  explanation: 'Tổng số hình vuông = 16 (cỡ 1×1) + 9 (cỡ 2×2) + 4 (cỡ 3×3) + 1 (cỡ 4×4) = 30 hình vuông.\n⚠️ Bẫy: Chỉ đếm 16 ô nhỏ.\nChọn C (30).'
}));

// P1 Q12: 9 ô vuông 3 hình x 3 màu
const mat12 = [
  [{ s: 'circle', c: 'red' }, { q: 2 }, { s: 'triangle', c: 'yellow' }],
  [{ s: 'square', c: 'yellow' }, { q: 5 }, { s: 'circle', c: 'blue' }],
  [{ q: 7 }, { s: 'circle', c: 'yellow' }, { s: 'square', c: 'red' }]
];
let m12Svg = pill(340, 14, 'Mỗi hàng & mỗi cột đủ 3 hình (● ■ ▲) và đủ 3 màu (Đỏ, Xanh, Vàng)!', '#FEF3C7', '#F59E0B', '#92400E', 12);
for (let r = 0; r < 3; r++) {
  for (let c = 0; c < 3; c++) {
    const x = 225 + c * 78, y = 50 + r * 66;
    const it = mat12[r][c];
    if (it.q) {
      m12Svg += `<rect x="${x}" y="${y}" width="72" height="60" rx="10" fill="#FFF1F2" stroke="#E11D48" stroke-width="2" stroke-dasharray="5,4"/>
                 <text x="${x + 36}" y="${y + 38}" text-anchor="middle" font-size="22" font-weight="900" fill="#E11D48">${it.q}</text>`;
    } else {
      m12Svg += `<rect x="${x}" y="${y}" width="72" height="60" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>` +
                drawShape(x + 36, y + 30, it.s, it.c);
    }
  }
}
const opts12 = [
  { l: 'A', items: [['square', 'blue'], ['triangle', 'blue'], ['triangle', 'red']] },
  { l: 'B', items: [['square', 'green'], ['triangle', 'red'], ['triangle', 'blue']] },
  { l: 'C', items: [['triangle', 'blue'], ['square', 'red'], ['triangle', 'blue']] },
  { l: 'D', items: [['square', 'yellow'], ['triangle', 'red'], ['triangle', 'blue']] },
  { l: 'E', items: [['square', 'blue'], ['triangle', 'red'], ['triangle', 'blue']] }
];
// Make B valid distractor with only red/blue/yellow colors
opts12[1].items = [['square', 'red'], ['triangle', 'blue'], ['triangle', 'yellow']];
m12Svg += `<line x1="20" y1="254" x2="660" y2="254" stroke="#CBD5E1" stroke-dasharray="6,5" stroke-width="1.5"/>`;
opts12.forEach((o, i) => {
  const ox = 16 + i * 130;
  m12Svg += card(ox, 266, 124, 78, '#FFFFFF', '#CBD5E1', 10);
  m12Svg += `<text x="${ox + 62}" y="336" text-anchor="middle" font-size="12" font-weight="900" fill="#1E293B">(${o.l}) ô 2•5•7</text>`;
  o.items.forEach(([s, c], j) => {
    m12Svg += `<g transform="translate(${ox + 22 + j * 40},294) scale(0.72)">${drawShape(0, 0, s, c)}</g>`;
  });
});
QUESTIONS.push(makeQ({
  part: 'P1', num: 12, topic: 'Quy luật ma trận Sudoku hình ảnh', pts: 4,
  text: 'Chín ô vuông được điền theo quy luật: trong mỗi hàng và mỗi cột đều có đủ 3 loại hình (tròn, vuông, tam giác) và đủ 3 màu (đỏ, xanh, vàng). Hỏi các hình ở ô số 2, 5 và 7 lần lượt là phương án nào?',
  options: ['A) Hình A', 'B) Hình B', 'C) Hình C', 'D) Hình D', 'E) Hình E'],
  answer: 'E',
  svg: svgWrap(680, 356, m12Svg),
  explanation: '• Hàng 1 có tròn đỏ (1) và tam giác vàng (3) → Ô 2 là vuông xanh.\n• Hàng 2 có vuông vàng (4) và tròn xanh (6) → Ô 5 là tam giác đỏ.\n• Hàng 3 có tròn vàng (8) và vuông đỏ (9) → Ô 7 là tam giác xanh.\nKiểm tra cả 3 cột đều đủ 3 hình và 3 màu.\n⚠️ Bẫy: Phương án (A) đúng hình nhưng bị đổi màu ô 5 và ô 7.\nChọn E.'
}));

// P1 Q13: 5 bạn chạy thi -> An thứ 3
QUESTIONS.push(makeQ({
  part: 'P1', num: 13, topic: 'Suy luận thứ tự & so sánh', pts: 3,
  text: 'Năm bạn An, Bình, Chi, Dũng và Hà chạy thi. Biết: An về trước Bình; Chi về sau Bình; Dũng về trước An; Hà về sau Dũng nhưng trước An. Không có hai bạn nào về cùng lúc. Hỏi bạn nào về đích thứ ba?',
  options: ['A) Hà', 'B) An', 'C) Bình', 'D) Dũng', 'E) Chi'],
  answer: 'B',
  svg: svgWrap(640, 186,
    pill(320, 14, 'Sắp xếp thứ tự về đích từ Hạng 1 đến Hạng 5', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    [1, 2, 3, 4, 5].map((n, i) =>
      `<rect x="${44 + i * 114}" y="62" width="96" height="66" rx="12" fill="${n === 3 ? '#FEF3C7' : '#F8FAFC'}" stroke="${n === 3 ? '#D97706' : '#94A3B8'}" stroke-width="${n === 3 ? '2.4' : '1.6'}"/>
       <text x="${92 + i * 114}" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="${n === 3 ? '#92400E' : '#64748B'}">Hạng ${n}</text>
       <text x="${92 + i * 114}" y="114" text-anchor="middle" font-size="18" font-weight="900" fill="${n === 3 ? '#B45309' : '#334155'}">${n === 3 ? '?' : '___'}</text>`
    ).join('') +
    `<text x="320" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">An &lt; Bình &lt; Chi  •  Dũng &lt; Hà &lt; An</text>`
  ),
  explanation: 'Ghép 2 chuỗi thứ tự:\n• An về trước Bình, Chi về sau Bình → An, Bình, Chi.\n• Dũng về trước Hà, Hà về trước An → Dũng, Hà, An.\nToàn bộ thứ tự: Dũng (1) → Hà (2) → An (3) → Bình (4) → Chi (5).\nVậy bạn về đích thứ ba là An.\nChọn B (An).'
}));

// P1 Q14: Số La Mã soi gương "IIV" -> VII = 7
QUESTIONS.push(makeQ({
  part: 'P1', num: 14, topic: 'Đối xứng gương & Hình học trực quan', pts: 4,
  text: 'Trong trò chơi tìm hoa qua gương, đến lượt của Sửu. Sửu nhìn qua gương thấy mảnh giấy ghi "IIV". Hỏi Sửu cần tìm bao nhiêu bông hoa?',
  options: ['A) 4', 'B) 6', 'C) 7', 'D) 8', 'E) 12'],
  answer: 'C',
  svg: svgWrap(600, 190,
    pill(300, 14, 'Gương phẳng đổi chỗ Trái ↔ Phải — Đừng nhìn nhầm!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    card(74, 58, 178, 108, '#F8FAFC', '#64748B') +
    `<text x="163" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">Ảnh nhìn trong gương</text>
     <text x="163" y="136" text-anchor="middle" font-size="52" font-weight="900" fill="#2563EB">IIV</text>` +
    `<line x1="300" y1="50" x2="300" y2="174" stroke="#0EA5E9" stroke-width="4" stroke-dasharray="7,5"/>` +
    card(348, 58, 178, 108, '#FFFBEB', '#F59E0B') +
    `<text x="437" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#92400E">Số thật trên giấy</text>
     <text x="437" y="136" text-anchor="middle" font-size="52" font-weight="900" fill="#D97706">?</text>`
  ),
  explanation: 'Chữ I và V đối xứng trái–phải nên giữ nguyên hình dạng, chỉ đảo ngược thứ tự.\nẢnh trong gương: "I I V" → số thật trên giấy là "V I I" = 5 + 1 + 1 = 7.\n⚠️ Bẫy: Chỉ nhìn "IV" rồi nhầm thành 4 hoặc 6.\nChọn C (7).'
}));

// P1 Q15: Đồng hồ soi gương chỉ 2 giờ -> thật ra 10 giờ
QUESTIONS.push(makeQ({
  part: 'P1', num: 15, topic: 'Đối xứng gương & Hình học trực quan', pts: 3,
  text: 'Bin nhìn chiếc đồng hồ treo tường qua một tấm gương và thấy kim phút chỉ số 12, kim giờ chỉ về phía vị trí số 2 (như hình). Hỏi lúc đó thật ra là mấy giờ?',
  options: ['A) 10 giờ', 'B) 2 giờ', 'C) 4 giờ', 'D) 8 giờ', 'E) 12 giờ'],
  answer: 'A',
  svg: svgWrap(600, 214,
    pill(300, 14, 'Nhìn đồng hồ qua gương — Giờ thật là mấy giờ?', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    `<circle cx="170" cy="126" r="68" fill="#FFFFFF" stroke="#334155" stroke-width="4"/>
     <text x="170" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">12</text>
     <text x="223" y="131" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">3</text>
     <text x="170" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">6</text>
     <text x="117" y="131" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">9</text>
     <line x1="170" y1="126" x2="170" y2="79" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round"/>
     <line x1="170" y1="126" x2="207" y2="105" stroke="#2563EB" stroke-width="5" stroke-linecap="round"/>
     <circle cx="170" cy="126" r="5" fill="#0F172A"/>
     <text x="170" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">Ảnh trong gương</text>` +
    `<line x1="300" y1="54" x2="300" y2="196" stroke="#0EA5E9" stroke-width="4" stroke-dasharray="7,5"/>` +
    `<circle cx="430" cy="126" r="68" fill="#FFFBEB" stroke="#D97706" stroke-width="4" stroke-dasharray="6,4"/>
     <text x="430" y="137" text-anchor="middle" font-size="38" font-weight="900" fill="#D97706">?</text>
     <text x="430" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">Đồng hồ thật</text>`
  ),
  explanation: 'Kim phút chỉ thẳng số 12 nên đồng hồ chỉ giờ chẵn.\nKim giờ nằm ở phía số 2 trong gương; lật đối xứng qua trục dọc 12–6 sẽ sang vị trí số 10 (12 − 2 = 10).\n⚠️ Bẫy: Đọc thẳng theo ảnh gương và chọn 2 giờ.\nChọn A (10 giờ).'
}));

// P1 Q16: 4 hình vuông nhỏ xếp bởi 12 que diêm -> bỏ ít nhất 2 que còn đúng 2 hình vuông
let m16 = pill(320, 14, '12 que diêm tạo 4 ô nhỏ (tổng 5 hình vuông) → Bỏ ít nhất mấy que còn ĐÚNG 2 hình vuông?', '#FEF3C7', '#F59E0B', '#92400E', 11.5);
const bx16 = 135, by16 = 56, s16 = 62;
for (let r = 0; r <= 2; r++) {
  for (let c = 0; c < 2; c++) {
    m16 += matchstick(bx16 + c * s16, by16 + r * s16, bx16 + (c + 1) * s16, by16 + r * s16);
  }
}
for (let r = 0; r < 2; r++) {
  for (let c = 0; c <= 2; c++) {
    m16 += matchstick(bx16 + c * s16, by16 + r * s16, bx16 + c * s16, by16 + (r + 1) * s16);
  }
}
m16 += card(320, 62, 265, 114, '#F8FAFC', '#CBD5E1') +
  `<text x="452" y="92" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F172A">Điều kiện</text>
   <text x="340" y="120" font-size="12.5" font-weight="700" fill="#334155">• Chỉ còn ĐÚNG 2 hình vuông</text>
   <text x="340" y="146" font-size="12.5" font-weight="700" fill="#DC2626">• KHÔNG còn que diêm nào thừa!</text>`;
QUESTIONS.push(makeQ({
  part: 'P1', num: 16, topic: 'Que diêm & Hình học tư duy', pts: 4,
  text: 'Hình dưới đây gồm 4 hình vuông nhỏ xếp bởi 12 que diêm. Hỏi cần bỏ đi ít nhất bao nhiêu que diêm để trên hình chỉ còn đúng 2 hình vuông và không còn que nào thừa?',
  options: ['A) 1', 'B) 2', 'C) 3', 'D) 4', 'E) 5'],
  answer: 'B',
  svg: svgWrap(640, 206, m16),
  explanation: 'Lưu ý ban đầu có 5 hình vuông (4 ô nhỏ + 1 hình vuông lớn bao quanh).\n• Bỏ 1 que vẫn còn ít nhất 3 hình vuông.\n• Bỏ 2 que bên trong (cạnh trên và cạnh phải của ô vuông nhỏ góc dưới trái) → 3 ô nhỏ biến mất, còn lại ĐÚNG 1 hình vuông lớn và 1 ô vuông nhỏ ở góc đối diện; không còn que nào thừa.\nChọn B (2).'
}));

// P1 Q17: 47 hạt (3 đỏ, 2 vàng) -> 29 đỏ
let bead17 = pill(320, 14, 'Chuỗi 47 hạt: 3 Đỏ, 2 Vàng, 3 Đỏ, 2 Vàng, ...', '#FEF2F2', '#FCA5A5', '#991B1B', 12.5);
bead17 += `<line x1="60" y1="100" x2="580" y2="100" stroke="#64748B" stroke-width="3"/>`;
const c17 = ['#EF4444', '#EF4444', '#EF4444', '#FACC15', '#FACC15', '#EF4444', '#EF4444', '#EF4444', '#FACC15', '#FACC15', '#EF4444', '#EF4444'];
c17.forEach((col, i) => {
  const px = 82 + i * 36;
  bead17 += `<circle cx="${px}" cy="100" r="14" fill="${col}" stroke="#475569" stroke-width="1.8"/>`;
  if (i === 0 || i === 5) bead17 += `<rect x="${px - 18}" y="76" width="180" height="48" rx="10" fill="none" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>`;
});
bead17 += `<text x="536" y="106" font-size="22" font-weight="900" fill="#475569">...</text>
  <text x="154" y="146" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Nhóm 1 (5 hạt)</text>
  <text x="334" y="146" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Nhóm 2 (5 hạt)</text>
  <text x="320" y="176" text-anchor="middle" font-size="13.5" font-weight="900" fill="#991B1B">Tổng 47 hạt → có bao nhiêu hạt ĐỎ?</text>`;
QUESTIONS.push(makeQ({
  part: 'P1', num: 17, topic: 'Chuỗi quy luật lặp lại & Phép chia có dư', pts: 4,
  text: 'Lan xâu một chuỗi vòng gồm 47 hạt theo quy luật: 3 hạt đỏ, 2 hạt vàng, 3 hạt đỏ, 2 hạt vàng, … Hỏi chuỗi vòng của Lan có bao nhiêu hạt màu đỏ?',
  options: ['A) 27', 'B) 28', 'C) 29', 'D) 30', 'E) 31'],
  answer: 'C',
  svg: svgWrap(640, 198, bead17),
  explanation: 'Cứ 5 hạt (3 đỏ, 2 vàng) là 1 nhóm lặp lại.\n47 : 5 = 9 (dư 2 hạt).\n• 9 nhóm đầy đủ có: 9 × 3 = 27 (hạt đỏ).\n• 2 hạt dư cuối đều là hạt đỏ (+2).\nTổng cộng: 27 + 2 = 29 (hạt đỏ).\n⚠️ Bẫy: Quên 2 hạt thừa rồi chọn 27.\nChọn C (29).'
}));

// P1 Q18: Dây cờ (xanh, đỏ, vàng...) 20 lá cờ đầu -> 7 đỏ
let flagSvg = pill(320, 14, 'Dây cờ lặp lại: Xanh – Đỏ – Vàng (20 lá cờ đầu tiên)', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2);
flagSvg += `<line x1="48" y1="68" x2="592" y2="68" stroke="#334155" stroke-width="3"/>`;
const fCols = ['#22C55E', '#EF4444', '#FACC15', '#22C55E', '#EF4444', '#FACC15', '#22C55E', '#EF4444', '#FACC15'];
fCols.forEach((col, i) => {
  const x = 68 + i * 50;
  flagSvg += `<polygon points="${x},68 ${x + 36},68 ${x + 18},118" fill="${col}" stroke="#1E293B" stroke-width="1.6"/>
              <text x="${x + 18}" y="138" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">${i + 1}</text>`;
});
flagSvg += `<text x="548" y="98" font-size="22" font-weight="900" fill="#475569">...</text>
  <text x="320" y="172" text-anchor="middle" font-size="13.5" font-weight="900" fill="#DC2626">Trong 20 lá cờ đầu tiên, có bao nhiêu lá cờ ĐỎ?</text>`;
QUESTIONS.push(makeQ({
  part: 'P1', num: 18, topic: 'Chuỗi quy luật lặp lại & Phép chia có dư', pts: 3,
  text: 'Một dây cờ được treo theo thứ tự: cờ xanh, cờ đỏ, cờ vàng, cờ xanh, cờ đỏ, cờ vàng, … Hỏi trong 20 lá cờ đầu tiên có bao nhiêu lá cờ màu đỏ?',
  options: ['A) 3', 'B) 4', 'C) 5', 'D) 6', 'E) 7'],
  answer: 'E',
  svg: svgWrap(640, 194, flagSvg),
  explanation: 'Cách 1: Liệt kê vị trí cờ đỏ: 2, 5, 8, 11, 14, 17, 20 → có 7 lá cờ đỏ.\nCách 2: 20 : 3 = 6 nhóm (dư 2 lá là xanh, đỏ) → 6 + 1 = 7 lá cờ đỏ.\n⚠️ Bẫy: Quên lá cờ đỏ ở nhóm dư cuối rồi chọn 6.\nChọn E (7).'
}));

// P1 Q19: An, Bình, Chi nói thật/dối -> Chỉ Bình
QUESTIONS.push(makeQ({
  part: 'P1', num: 19, topic: 'Suy luận logic nói thật – nói dối', pts: 4,
  text: 'Ba bạn An, Bình, Chi, mỗi bạn hoặc luôn nói thật, hoặc luôn nói dối.\n• An nói: "Bình nói dối."\n• Bình nói: "Chi nói dối."\n• Chi nói: "An và Bình đều nói dối."\nHỏi những bạn nào nói thật?',
  options: ['A) Chỉ Bình', 'B) Chỉ An', 'C) Chỉ Chi', 'D) An và Chi', 'E) Cả ba bạn'],
  answer: 'A',
  svg: svgWrap(640, 204,
    pill(320, 14, 'Ai là người NÓI THẬT?', '#EEF2FF', '#A5B4FC', '#3730A3', 13) +
    card(34, 58, 176, 114, '#EFF6FF', '#93C5FD') +
    `<text x="122" y="88" text-anchor="middle" font-size="16" font-weight="900" fill="#1E3A8A">An</text>
     <text x="122" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">"Bình nói dối."</text>` +
    card(232, 58, 176, 114, '#F0FDF4', '#86EFAC') +
    `<text x="320" y="88" text-anchor="middle" font-size="16" font-weight="900" fill="#166534">Bình</text>
     <text x="320" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">"Chi nói dối."</text>` +
    card(430, 58, 176, 114, '#FFFBEB', '#FCD34D') +
    `<text x="518" y="88" text-anchor="middle" font-size="16" font-weight="900" fill="#92400E">Chi</text>
     <text x="518" y="116" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">"An và Bình</text>
     <text x="518" y="136" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">đều nói dối."</text>`
  ),
  explanation: 'Giả sử Chi nói thật → An và Bình đều nói dối. Nhưng Bình nói dối thì câu "Chi nói dối" là sai → Chi nói thật (ok), còn An nói dối thì câu "Bình nói dối" là sai → Bình nói thật (mâu thuẫn!).\nVậy Chi chắc chắn NÓI DỐI.\n• Chi nói dối → câu của Bình ("Chi nói dối") ĐÚNG → Bình NÓI THẬT.\n• Bình nói thật → câu của An ("Bình nói dối") SAI → An NÓI DỐI.\nChọn A (Chỉ Bình).'
}));

// P1 Q20: 3+5=158, 2+6=128, 4+5=209 -> 7+3=?
QUESTIONS.push(makeQ({
  part: 'P1', num: 20, topic: 'Quy luật phép toán bí ẩn', pts: 4,
  text: 'Nếu:\n3 + 5 = 158\n2 + 6 = 128\n4 + 5 = 209\nthì 7 + 3 = ?',
  options: ['A) 1021', 'B) 2101', 'C) 1210', 'D) 2110', 'E) 10210'],
  answer: 'D',
  svg: svgWrap(600, 232,
    pill(300, 14, 'Cẩn thận ngược quy luật với bài trước!', '#FFF1F2', '#FDA4AF', '#9F1239', 12.5) +
    card(120, 52, 360, 160, '#F8FAFC', '#CBD5E1') +
    `<text x="300" y="88" text-anchor="middle" font-size="22" font-weight="900" fill="#1E293B">3 + 5  =  <tspan fill="#DC2626">15</tspan><tspan fill="#2563EB">8</tspan></text>
     <text x="300" y="122" text-anchor="middle" font-size="22" font-weight="900" fill="#1E293B">2 + 6  =  <tspan fill="#DC2626">12</tspan><tspan fill="#2563EB">8</tspan></text>
     <text x="300" y="156" text-anchor="middle" font-size="22" font-weight="900" fill="#1E293B">4 + 5  =  <tspan fill="#DC2626">20</tspan><tspan fill="#2563EB">9</tspan></text>
     <line x1="150" y1="170" x2="450" y2="170" stroke="#CBD5E1" stroke-width="1.5"/>
     <text x="300" y="198" text-anchor="middle" font-size="24" font-weight="900" fill="#D97706">7 + 3  =  ?</text>`
  ),
  explanation: 'Quy luật: Ghép liền [TÍCH của hai số] trước, rồi [TỔNG của hai số] sau!\n• 3 × 5 = 15, 3 + 5 = 8 → 158\n• 2 × 6 = 12, 2 + 6 = 8 → 128\n• 4 × 5 = 20, 4 + 5 = 9 → 209\nVậy 7 + 3: tích = 21, tổng = 10 → 2110.\n⚠️ Bẫy: Làm theo kiểu [Tổng][Tích] sẽ chọn nhầm 1021.\nChọn D (2110).'
}));

// ============================================================
// PHẦN 2 (20 CÂU)
// ============================================================

// P2 Q1: Chú cua đi đường C gặp cá xanh
QUESTIONS.push(makeQ({
  part: 'P2', num: 1, topic: 'Lần theo mê cung đường đi', pts: 3,
  text: 'Chú cua phải đi theo con đường nào (A, B, C hay D) để gặp được bạn cá màu xanh?',
  options: ['A) Đường A', 'B) Đường B', 'C) Đường C', 'D) Đường D', 'E) Không có đường nào'],
  answer: 'C',
  svg: svgWrap(640, 240,
    pill(320, 12, 'Lần theo từng đường A, B, C, D từ chú cua sang phải!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12) +
    `<text x="72" y="142" text-anchor="middle" font-size="38">🦀</text>
     <text x="72" y="168" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Chú cua</text>` +
    // 4 paths starting from x=112
    `<text x="118" y="72" font-size="13" font-weight="900" fill="#2563EB">A</text>
     <path d="M135,68 C230,68 230,176 340,176 C420,176 440,68 528,68" fill="none" stroke="#2563EB" stroke-width="3.2"/>
     <text x="118" y="112" font-size="13" font-weight="900" fill="#9333EA">B</text>
     <path d="M135,108 C220,108 260,206 360,206 C440,206 445,112 528,112" fill="none" stroke="#9333EA" stroke-width="3.2"/>
     <text x="118" y="152" font-size="13" font-weight="900" fill="#059669">C</text>
     <path d="M135,148 C250,148 250,62 355,62 C445,62 430,156 528,156" fill="none" stroke="#059669" stroke-width="3.2"/>
     <text x="118" y="192" font-size="13" font-weight="900" fill="#EA580C">D</text>
     <path d="M135,188 C210,188 260,118 355,118 C430,118 465,198 528,198" fill="none" stroke="#EA580C" stroke-width="3.2"/>` +
    `<text x="558" y="76" font-size="28">🐚</text><text x="598" y="74" font-size="11" font-weight="700" fill="#475569">Vỏ sò</text>
     <text x="558" y="120" font-size="28">🪼</text><text x="598" y="118" font-size="11" font-weight="700" fill="#475569">Con sứa</text>
     <text x="558" y="164" font-size="28">🐟</text><text x="598" y="162" font-size="11" font-weight="800" fill="#0284C7">Cá xanh</text>
     <text x="558" y="206" font-size="28">⭐</text><text x="598" y="204" font-size="11" font-weight="700" fill="#475569">Sao biển</text>`
  ),
  explanation: 'Lần theo từng đường:\n• Đường A → vỏ sò.\n• Đường B → con sứa.\n• Đường C → bạn cá màu xanh.\n• Đường D → ngôi sao biển.\nChọn C (Đường C).'
}));

// P2 Q2: Ngày sau của ngày mai là thứ Bảy -> hôm qua thứ Tư
QUESTIONS.push(makeQ({
  part: 'P2', num: 2, topic: 'Lịch & Suy luận ngày trong tuần', pts: 3,
  text: 'Ngày sau của ngày mai là thứ Bảy. Hỏi hôm qua là thứ mấy?',
  options: ['A) Thứ Hai', 'B) Thứ Ba', 'C) Thứ Tư', 'D) Thứ Năm', 'E) Thứ Sáu'],
  answer: 'C',
  svg: svgWrap(640, 178,
    pill(320, 14, 'Lùi từng ngày trên trục thời gian!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.5) +
    [
      { l: 'Hôm qua', v: '?', bg: '#FFFBEB', st: '#D97706', c: '#B45309' },
      { l: 'Hôm nay', v: '...', bg: '#F8FAFC', st: '#94A3B8', c: '#475569' },
      { l: 'Ngày mai', v: '...', bg: '#F8FAFC', st: '#94A3B8', c: '#475569' },
      { l: 'Ngày kia', v: 'Thứ Bảy', bg: '#DCFCE7', st: '#16A34A', c: '#166534' }
    ].map((d, i) =>
      `<rect x="${44 + i * 144}" y="60" width="124" height="78" rx="12" fill="${d.bg}" stroke="${d.st}" stroke-width="2"/>
       <text x="${106 + i * 144}" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">${d.l}</text>
       <text x="${106 + i * 144}" y="118" text-anchor="middle" font-size="17" font-weight="900" fill="${d.c}">${d.v}</text>` +
      (i < 3 ? `<text x="${178 + i * 144}" y="106" text-anchor="middle" font-size="20" font-weight="900" fill="#94A3B8">→</text>` : '')
    ).join('')
  ),
  explanation: 'Ngày sau của ngày mai là Thứ Bảy → Ngày mai là Thứ Sáu → Hôm nay là Thứ Năm → Hôm qua là Thứ Tư.\nChọn C (Thứ Tư).'
}));

// P2 Q3: Cắt 52716 thành 4 số có tổng nhỏ nhất -> 30
QUESTIONS.push(makeQ({
  part: 'P2', num: 3, topic: 'Cấu tạo số & Giá trị nhỏ nhất', pts: 4,
  text: 'Số 52716 được viết trên một mẩu giấy. Bin cắt mẩu giấy đó 3 lần (giữa hai chữ số) để nhận được 4 số rồi cộng lại. Hỏi tổng nhỏ nhất Bin nhận được là bao nhiêu?',
  options: ['A) 21', 'B) 30', 'C) 39', 'D) 66', 'E) 84'],
  answer: 'B',
  svg: svgWrap(600, 186,
    pill(300, 14, 'Cắt 3 lần giữa các chữ số để có 4 số với TỔNG NHỎ NHẤT', '#FEF3C7', '#F59E0B', '#92400E', 12) +
    ['5', '2', '7', '1', '6'].map((d, i) =>
      `<rect x="${135 + i * 68}" y="62" width="58" height="72" rx="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.4"/>
       <text x="${164 + i * 68}" y="110" text-anchor="middle" font-size="34" font-weight="900" fill="#0F172A">${d}</text>` +
      (i < 4 ? `<line x1="${198 + i * 68}" y1="54" x2="${198 + i * 68}" y2="142" stroke="#EF4444" stroke-width="2" stroke-dasharray="5,4"/>` : '')
    ).join('') +
    `<text x="300" y="166" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">4 cách cắt có 1 số hai chữ số: 52, 27, 71 hoặc 16</text>`
  ),
  explanation: 'Thử đủ 4 cách cắt:\n• 52 + 7 + 1 + 6 = 66\n• 5 + 27 + 1 + 6 = 39\n• 5 + 2 + 71 + 6 = 84\n• 5 + 2 + 7 + 16 = 30 (nhỏ nhất!).\nChọn B (30).'
}));

// P2 Q4: Đoạn đường 12m trồng cây cách 3m cả 2 đầu -> 5 cây
QUESTIONS.push(makeQ({
  part: 'P2', num: 4, topic: 'Bài toán trồng cây & khoảng cách', pts: 3,
  text: 'Một đoạn đường dài 12 m. Bạn Tí trồng cây ở cả hai đầu đường, hai cây liền nhau cách nhau 3 m. Hỏi Tí trồng được tất cả bao nhiêu cây?',
  options: ['A) 3', 'B) 4', 'C) 5', 'D) 6', 'E) 7'],
  answer: 'C',
  svg: svgWrap(640, 186,
    pill(320, 14, 'Đoạn đường 12 m • Trồng cả 2 đầu • Cách nhau 3 m', '#F0FDF4', '#86EFAC', '#166534', 12.2) +
    `<line x1="80" y1="126" x2="560" y2="126" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>` +
    [0, 1, 2, 3, 4].map(i =>
      `<text x="${80 + i * 120}" y="114" text-anchor="middle" font-size="30">🌳</text>` +
      (i < 4 ? `<text x="${140 + i * 120}" y="150" text-anchor="middle" font-size="12" font-weight="800" fill="#2563EB">3 m</text>` : '')
    ).join('') +
    `<text x="320" y="172" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">Tổng chiều dài: 12 m  •  Số cây = Số khoảng + 1</text>`
  ),
  explanation: 'Số khoảng cách giữa hai cây: 12 : 3 = 4 (khoảng).\nVì trồng cây ở cả hai đầu đường nên số cây là: 4 + 1 = 5 (cây).\nChọn C (5).'
}));

// P2 Q5: Cắm 6 cọc cách nhau 2m -> 10m
QUESTIONS.push(makeQ({
  part: 'P2', num: 5, topic: 'Bài toán trồng cây & khoảng cách', pts: 3,
  text: 'Bạn Lan cắm 6 cái cọc thành một hàng thẳng, hai cọc liền nhau cách nhau 2 m. Hỏi cọc đầu tiên cách cọc cuối cùng bao nhiêu mét?',
  options: ['A) 6 m', 'B) 8 m', 'C) 10 m', 'D) 12 m', 'E) 14 m'],
  answer: 'C',
  svg: svgWrap(640, 182,
    pill(320, 14, '6 cái cọc thẳng hàng • Hai cọc liền nhau cách 2 m', '#FFFBEB', '#FCD34D', '#92400E', 12.2) +
    `<line x1="70" y1="126" x2="570" y2="126" stroke="#94A3B8" stroke-width="3"/>` +
    [0, 1, 2, 3, 4, 5].map(i =>
      `<rect x="${65 + i * 100}" y="78" width="12" height="50" rx="3" fill="#D97706" stroke="#78350F" stroke-width="1.6"/>
       <text x="${71 + i * 100}" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#78350F">#${i + 1}</text>` +
      (i < 5 ? `<text x="${121 + i * 100}" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="#2563EB">2 m</text>` : '')
    ).join('') +
    `<text x="320" y="160" text-anchor="middle" font-size="13" font-weight="800" fill="#1E293B">Cọc #1 cách cọc #6 là ? m</text>`
  ),
  explanation: '6 cái cọc tạo ra: 6 − 1 = 5 khoảng cách.\nKhoảng cách từ cọc đầu đến cọc cuối: 5 × 2 = 10 (m).\nChọn C (10 m).'
}));

// P2 Q6: Cáo & Thỏ nói dối -> Thứ Năm
const days6 = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const fox6 = ['Dối', 'Dối', 'Dối', 'Thật', 'Thật', 'Thật', 'Thật'];
const rab6 = ['Thật', 'Thật', 'Thật', 'Dối', 'Dối', 'Dối', 'Thật'];
let t6 = pill(320, 12, 'Bảng ngày nói Thật / Dối — Ngày nào cả hai đều nói: "Hôm qua tôi nói dối"?', '#EEF2FF', '#A5B4FC', '#3730A3', 11.8);
t6 += `<rect x="44" y="52" width="100" height="34" fill="#E2E8F0" stroke="#94A3B8"/>`;
days6.forEach((d, i) => {
  t6 += `<rect x="${144 + i * 64}" y="52" width="64" height="34" fill="#E2E8F0" stroke="#94A3B8"/>
         <text x="${176 + i * 64}" y="74" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1E293B">${d}</text>`;
});
[
  { name: '🦊 Cáo', arr: fox6, y: 86 },
  { name: '🐰 Thỏ', arr: rab6, y: 128 }
].forEach(row => {
  t6 += `<rect x="44" y="${row.y}" width="100" height="42" fill="#FFFFFF" stroke="#94A3B8"/>
         <text x="94" y="${row.y + 26}" text-anchor="middle" font-size="13" font-weight="800" fill="#1E293B">${row.name}</text>`;
  row.arr.forEach((v, i) => {
    const isLie = v === 'Dối';
    t6 += `<rect x="${144 + i * 64}" y="${row.y}" width="64" height="42" fill="${isLie ? '#FEE2E2' : '#DCFCE7'}" stroke="#94A3B8"/>
           <text x="${176 + i * 64}" y="${row.y + 26}" text-anchor="middle" font-size="12" font-weight="800" fill="${isLie ? '#B91C1C' : '#166534'}">${v}</text>`;
  });
});
QUESTIONS.push(makeQ({
  part: 'P2', num: 6, topic: 'Suy luận logic nói thật – nói dối', pts: 5,
  text: 'Cáo luôn nói dối vào thứ Hai, Ba, Tư; các ngày khác nói thật. Thỏ luôn nói dối vào thứ Năm, Sáu, Bảy; các ngày khác nói thật. Hỏi ngày nào trong tuần cả Cáo và Thỏ đều nói: "Hôm qua tôi đã nói dối"?',
  options: ['A) Thứ Hai', 'B) Thứ Tư', 'C) Thứ Năm', 'D) Thứ Bảy', 'E) Chủ Nhật'],
  answer: 'C',
  svg: svgWrap(640, 194, t6),
  explanation: 'Một bạn nói "Hôm qua tôi đã nói dối" khi trạng thái hôm nay KHÁC hôm qua (Thật→Dối hoặc Dối→Thật):\n• Với Cáo: Thứ Hai (CN thật → T2 dối) và Thứ Năm (T4 dối → T5 thật).\n• Với Thỏ: Thứ Năm (T4 thật → T5 dối) và Chủ Nhật (T7 dối → CN thật).\nNgày chung của cả hai là Thứ Năm.\nChọn C (Thứ Năm).'
}));

// P2 Q7: Hệ phương trình hoa quả -> Nho = 4
QUESTIONS.push(makeQ({
  part: 'P2', num: 7, topic: 'Phương trình hình ảnh & Cân thăng bằng', pts: 3,
  text: 'Mỗi loại quả biểu thị một số giống nhau. Biết:\n🍎 + 🍎 = 10\n🍎 + 🍊 = 8\n🍊 + 🍇 = 7\nHỏi chùm nho biểu thị số nào?',
  options: ['A) 2', 'B) 3', 'C) 4', 'D) 5', 'E) 6'],
  answer: 'C',
  svg: svgWrap(560, 206,
    pill(280, 14, 'Giải từng dòng để tìm giá trị chùm nho!', '#F0FDF4', '#86EFAC', '#166534', 12.5) +
    card(120, 52, 320, 136, '#FFFFFF', '#CBD5E1') +
    `<text x="280" y="88" text-anchor="middle" font-size="22" font-weight="900" fill="#1E293B">🍎  +  🍎  =  10</text>
     <text x="280" y="128" text-anchor="middle" font-size="22" font-weight="900" fill="#1E293B">🍎  +  🍊  =  8</text>
     <text x="280" y="168" text-anchor="middle" font-size="22" font-weight="900" fill="#7E22CE">🍊  +  🍇  =  7   ➜   🍇 = ?</text>`
  ),
  explanation: '• 🍎 + 🍎 = 10 → Táo = 5.\n• 5 + 🍊 = 8 → Cam = 3.\n• 3 + 🍇 = 7 → Nho = 4.\nChọn C (4).'
}));

// P2 Q8: Táo Cam + Cam Táo = 66, Táo - Cam = 2 -> 42
QUESTIONS.push(makeQ({
  part: 'P2', num: 8, topic: 'Cấu tạo số & Phép tính ẩn số', pts: 4,
  text: 'Trong phép cộng dọc: (Táo)(Cam) + (Cam)(Táo) = 66, mỗi loại quả biểu thị một chữ số khác nhau. Biết Táo − Cam = 2. Hỏi số có hàng chục là Táo và hàng đơn vị là Cam là số nào?',
  options: ['A) 15', 'B) 24', 'C) 33', 'D) 42', 'E) 51'],
  answer: 'D',
  svg: svgWrap(560, 210,
    pill(280, 14, 'Biết 🍎 − 🍊 = 2  •  Tìm số hai chữ số [🍎 🍊]!', '#FFFBEB', '#FCD34D', '#92400E', 12.2) +
    card(170, 52, 220, 140, '#FFFFFF', '#CBD5E1') +
    `<text x="200" y="128" text-anchor="middle" font-size="28" font-weight="900" fill="#475569">+</text>
     <text x="280" y="92" text-anchor="middle" font-size="28">🍎  🍊</text>
     <text x="280" y="132" text-anchor="middle" font-size="28">🍊  🍎</text>
     <line x1="215" y1="144" x2="345" y2="144" stroke="#1E293B" stroke-width="3"/>
     <text x="280" y="178" text-anchor="middle" font-size="30" font-weight="900" fill="#2563EB">6    6</text>`
  ),
  explanation: 'Không có nhớ ở hàng chục và hàng đơn vị vì tổng 66 → Táo + Cam = 6.\nHai số có tổng bằng 6 và hiệu bằng 2 là:\n• Táo = (6 + 2) : 2 = 4\n• Cam = 4 − 2 = 2\nSố cần tìm là 42 (thử lại: 42 + 24 = 66).\nChọn D (42).'
}));

// P2 Q9: Lá dong gói bánh chưng (4 lá/bánh) -> lá thứ 30 gói bánh thứ 8
QUESTIONS.push(makeQ({
  part: 'P2', num: 9, topic: 'Chuỗi quy luật lặp lại & Phép chia có dư', pts: 3,
  text: 'Bà gói bánh chưng đón Tết. Mỗi chiếc bánh cần đúng 4 chiếc lá dong. Bà lấy lá lần lượt để gói chiếc bánh thứ nhất, rồi thứ hai, thứ ba,... Hỏi chiếc lá dong thứ 30 dùng để gói chiếc bánh thứ mấy?',
  options: ['A) 6', 'B) 7', 'C) 8', 'D) 9', 'E) 10'],
  answer: 'C',
  svg: svgWrap(640, 182,
    pill(320, 14, 'Mỗi bánh chưng dùng 4 lá dong — Lá thứ 30 thuộc bánh nào?', '#F0FDF4', '#86EFAC', '#166534', 12.2) +
    [
      { b: 'Bánh #1', r: 'lá 1–4' },
      { b: 'Bánh #2', r: 'lá 5–8' },
      { b: 'Bánh #7', r: 'lá 25–28' },
      { b: 'Bánh ?', r: 'lá 29–32' }
    ].map((x, i) => {
      const px = 48 + i * 144 + (i >= 2 ? 12 : 0);
      return `<rect x="${px}" y="62" width="120" height="82" rx="12" fill="${i === 3 ? '#FEF3C7' : '#DCFCE7'}" stroke="${i === 3 ? '#D97706' : '#16A34A'}" stroke-width="2"/>
              <text x="${px + 60}" y="94" text-anchor="middle" font-size="14" font-weight="900" fill="${i === 3 ? '#92400E' : '#166534'}">${x.b}</text>
              <text x="${px + 60}" y="122" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">${x.r}</text>` +
             (i === 1 ? `<text x="${px + 132}" y="110" text-anchor="middle" font-size="18" font-weight="900" fill="#64748B">...</text>` : '');
    }).join('')
  ),
  explanation: '7 chiếc bánh đầu dùng đúng: 7 × 4 = 28 (lá).\nChiếc bánh thứ 8 dùng các lá từ 29 đến 32.\nVậy chiếc lá thứ 30 dùng để gói chiếc bánh thứ 8.\nChọn C (8).'
}));

// P2 Q10: Chuỗi hạt (đỏ, vàng, vàng, xanh, tím) -> hạt thứ 23 = Vàng
let b10 = pill(320, 14, 'Chu kỳ 5 hạt: Đỏ – Vàng – Vàng – Xanh – Tím', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.5);
b10 += `<line x1="60" y1="100" x2="580" y2="100" stroke="#64748B" stroke-width="3"/>`;
const col10 = ['#EF4444', '#FACC15', '#FACC15', '#22C55E', '#A855F7', '#EF4444', '#FACC15', '#FACC15', '#22C55E', '#A855F7'];
col10.forEach((col, i) => {
  const px = 86 + i * 44;
  b10 += `<circle cx="${px}" cy="100" r="15" fill="${col}" stroke="#334155" stroke-width="1.8"/>
          <text x="${px}" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">${i + 1}</text>`;
});
b10 += `<text x="536" y="106" font-size="22" font-weight="900" fill="#475569">...</text>
  <text x="320" y="168" text-anchor="middle" font-size="13.5" font-weight="900" fill="#B45309">Hạt thứ 23 có màu gì?</text>`;
QUESTIONS.push(makeQ({
  part: 'P2', num: 10, topic: 'Chuỗi quy luật lặp lại & Phép chia có dư', pts: 3,
  text: 'Bạn Lan xâu hạt theo quy luật: đỏ, vàng, vàng, xanh, tím rồi lại đỏ, vàng, vàng, xanh, tím,... Hỏi hạt thứ 23 có màu gì?',
  options: ['A) Đỏ', 'B) Vàng', 'C) Xanh', 'D) Tím', 'E) Không xác định được'],
  answer: 'B',
  svg: svgWrap(640, 190, b10),
  explanation: 'Chu kỳ gồm 5 hạt (23 : 5 = 4 nhóm dư 3).\n• 20 hạt đầu vừa đủ 4 nhóm (hạt thứ 20 màu tím).\n• Hạt 21: Đỏ → Hạt 22: Vàng → Hạt 23: Vàng.\nChọn B (Vàng).'
}));

// P2 Q11: Quy luật số 4 góc -> 9
const sq11 = [
  { t: [6, 4], b: [1, 2], m: '7' },
  { t: [8, 5], b: [3, 4], m: '6' },
  { t: [9, 6], b: [2, 5], m: '8' },
  { t: [9, 8], b: [5, 3], m: '?' }
];
let s11 = pill(320, 14, 'Tìm số thích hợp điền vào dấu "?" ở hình vuông thứ 4!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2);
sq11.forEach((sq, i) => {
  const x = 36 + i * 148, y = 60, isQ = sq.m === '?';
  s11 += `<rect x="${x}" y="${y}" width="124" height="124" rx="14" fill="${isQ ? '#FFFBEB' : '#FFFFFF'}" stroke="${isQ ? '#D97706' : '#334155'}" stroke-width="2.2"/>
          <text x="${x + 28}" y="${y + 34}" text-anchor="middle" font-size="22" font-weight="800" fill="#1E293B">${sq.t[0]}</text>
          <text x="${x + 96}" y="${y + 34}" text-anchor="middle" font-size="22" font-weight="800" fill="#1E293B">${sq.t[1]}</text>
          <circle cx="${x + 62}" cy="${y + 62}" r="22" fill="${isQ ? '#FEF3C7' : '#DBEAFE'}" stroke="${isQ ? '#D97706' : '#2563EB'}" stroke-width="2"/>
          <text x="${x + 62}" y="${y + 70}" text-anchor="middle" font-size="22" font-weight="900" fill="${isQ ? '#B45309' : '#1E3A8A'}">${sq.m}</text>
          <text x="${x + 28}" y="${y + 108}" text-anchor="middle" font-size="22" font-weight="800" fill="#1E293B">${sq.b[0]}</text>
          <text x="${x + 96}" y="${y + 108}" text-anchor="middle" font-size="22" font-weight="800" fill="#1E293B">${sq.b[1]}</text>`;
});
QUESTIONS.push(makeQ({
  part: 'P2', num: 11, topic: 'Quy luật số & Bảng số', pts: 4,
  text: 'Các số trong mỗi hình vuông dưới đây được điền theo cùng một quy luật. Hỏi số thích hợp điền vào ô có dấu "?" là số nào?',
  options: ['A) 7', 'B) 8', 'C) 9', 'D) 10', 'E) 25'],
  answer: 'C',
  svg: svgWrap(640, 212, s11),
  explanation: 'Quy luật: Số ở giữa = (Tổng 2 số hàng trên) − (Tổng 2 số hàng dưới).\n• Hình 1: (6 + 4) − (1 + 2) = 10 − 3 = 7\n• Hình 2: (8 + 5) − (3 + 4) = 13 − 7 = 6\n• Hình 3: (9 + 6) − (2 + 5) = 15 − 7 = 8\n• Hình 4: (9 + 8) − (5 + 3) = 17 − 8 = 9.\nChọn C (9).'
}));

// P2 Q12: Chiếc bánh bị ăn (1 bạn nói thật) -> Chi
QUESTIONS.push(makeQ({
  part: 'P2', num: 12, topic: 'Suy luận logic nói thật – nói dối', pts: 4,
  text: 'Mẹ thấy miếng bánh trên bàn bị ăn mất. Một trong ba bạn An, Bình, Chi đã ăn bánh:\n• An: "Bình đã ăn bánh."\n• Bình: "Không phải tớ ăn."\n• Chi: "Không phải Chi ăn."\nBiết chỉ có ĐÚNG 1 bạn nói thật. Hỏi ai đã ăn bánh?',
  options: ['A) An', 'B) Bình', 'C) Chi', 'D) Cả An và Bình', 'E) Không xác định được'],
  answer: 'C',
  svg: svgWrap(640, 200,
    pill(320, 14, 'Chỉ có ĐÚNG 1 bạn nói thật — Ai đã ăn miếng bánh? 🍰', '#FFF1F2', '#FDA4AF', '#9F1239', 12.2) +
    card(34, 58, 176, 110, '#EFF6FF', '#93C5FD') +
    `<text x="122" y="88" text-anchor="middle" font-size="16" font-weight="900" fill="#1E3A8A">An</text>
     <text x="122" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">"Bình đã ăn bánh."</text>` +
    card(232, 58, 176, 110, '#F0FDF4', '#86EFAC') +
    `<text x="320" y="88" text-anchor="middle" font-size="16" font-weight="900" fill="#166534">Bình</text>
     <text x="320" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">"Không phải tớ ăn."</text>` +
    card(430, 58, 176, 110, '#FFFBEB', '#FCD34D') +
    `<text x="518" y="88" text-anchor="middle" font-size="16" font-weight="900" fill="#92400E">Chi</text>
     <text x="518" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">"Không phải Chi ăn."</text>`
  ),
  explanation: 'Thử từng trường hợp:\n• Nếu An ăn: Bình nói thật, Chi nói thật (2 bạn thật → loại).\n• Nếu Bình ăn: An nói thật, Chi nói thật (2 bạn thật → loại).\n• Nếu Chi ăn: An nói dối, Chi nói dối, chỉ có Bình nói thật (đúng 1 bạn thật → đúng!).\nVậy Chi đã ăn bánh.\nChọn C (Chi).'
}));

// P2 Q13: 5 bạn xếp hàng dọc -> giữa là Lan
QUESTIONS.push(makeQ({
  part: 'P2', num: 13, topic: 'Suy luận thứ tự & so sánh', pts: 3,
  text: 'Năm bạn Mai, Lan, Hoa, Cúc, Đào xếp thành một hàng dọc. Cúc đứng đầu hàng, Đào đứng cuối hàng. Mai đứng trước Lan, Hoa đứng sau Lan. Hỏi bạn nào đứng ở chính giữa hàng?',
  options: ['A) Mai', 'B) Lan', 'C) Hoa', 'D) Cúc', 'E) Đào'],
  answer: 'B',
  svg: svgWrap(640, 176,
    pill(320, 14, 'Sắp xếp 5 bạn từ đầu hàng (#1) đến cuối hàng (#5)', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    ['Cúc', '___', '?', '___', 'Đào'].map((t, i) =>
      `<rect x="${44 + i * 114}" y="60" width="96" height="68" rx="12" fill="${i === 2 ? '#FEF3C7' : (i === 0 || i === 4 ? '#DCFCE7' : '#F8FAFC')}" stroke="${i === 2 ? '#D97706' : (i === 0 || i === 4 ? '#16A34A' : '#94A3B8')}" stroke-width="2"/>
       <text x="${92 + i * 114}" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#64748B">Vị trí #${i + 1}</text>
       <text x="${92 + i * 114}" y="112" text-anchor="middle" font-size="18" font-weight="900" fill="${i === 2 ? '#B45309' : '#0F172A'}">${t}</text>`
    ).join('')
  ),
  explanation: 'Cúc đứng #1, Đào đứng #5. Ba vị trí giữa (2, 3, 4) theo đúng thứ tự Mai → Lan → Hoa.\nHàng dọc: Cúc, Mai, Lan, Hoa, Đào.\nVậy bạn đứng chính giữa hàng (#3) là Lan.\nChọn B (Lan).'
}));

// P2 Q14: Hôm nay thứ Ba -> 10 ngày nữa thứ Sáu
QUESTIONS.push(makeQ({
  part: 'P2', num: 14, topic: 'Lịch & Suy luận ngày trong tuần', pts: 3,
  text: 'Hôm nay là thứ Ba. Hỏi 10 ngày nữa là thứ mấy?',
  options: ['A) Thứ Tư', 'B) Thứ Năm', 'C) Thứ Sáu', 'D) Thứ Bảy', 'E) Chủ Nhật'],
  answer: 'C',
  svg: svgWrap(600, 174,
    pill(300, 14, '1 tuần = 7 ngày → cộng thêm 7 ngày thứ trong tuần lặp lại!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12) +
    `<rect x="64" y="64" width="136" height="68" rx="12" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
     <text x="132" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#1E3A8A">Hôm nay</text>
     <text x="132" y="118" text-anchor="middle" font-size="18" font-weight="900" fill="#1E3A8A">Thứ Ba</text>
     <text x="232" y="102" text-anchor="middle" font-size="15" font-weight="900" fill="#059669">+7 →</text>
     <rect x="262" y="64" width="110" height="68" rx="12" fill="#F0FDF4" stroke="#16A34A" stroke-width="2"/>
     <text x="317" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">7 ngày nữa</text>
     <text x="317" y="118" text-anchor="middle" font-size="17" font-weight="900" fill="#166534">Thứ Ba</text>
     <text x="404" y="102" text-anchor="middle" font-size="15" font-weight="900" fill="#D97706">+3 →</text>
     <rect x="434" y="64" width="106" height="68" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
     <text x="487" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#92400E">10 ngày nữa</text>
     <text x="487" y="118" text-anchor="middle" font-size="22" font-weight="900" fill="#B45309">?</text>`
  ),
  explanation: '10 ngày = 7 ngày + 3 ngày.\n7 ngày nữa vẫn là Thứ Ba; thêm 3 ngày nữa: Thứ Tư (+1), Thứ Năm (+2), Thứ Sáu (+3).\nChọn C (Thứ Sáu).'
}));

// P2 Q15: 1/12 thứ Hai -> 25/12 thứ Năm
QUESTIONS.push(makeQ({
  part: 'P2', num: 15, topic: 'Lịch & Suy luận ngày trong tuần', pts: 3,
  text: 'Ngày 1 tháng 12 là thứ Hai. Hỏi ngày 25 tháng 12 năm đó là thứ mấy?',
  options: ['A) Thứ Hai', 'B) Thứ Ba', 'C) Thứ Tư', 'D) Thứ Năm', 'E) Thứ Sáu'],
  answer: 'D',
  svg: svgWrap(640, 174,
    pill(320, 14, 'Cứ cộng thêm 7 ngày lại quay về Thứ Hai!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    ['1/12', '8/12', '15/12', '22/12', '25/12'].map((d, i) => {
      const isQ = i === 4;
      return `<rect x="${44 + i * 114}" y="62" width="96" height="72" rx="12" fill="${isQ ? '#FEF3C7' : '#DBEAFE'}" stroke="${isQ ? '#D97706' : '#2563EB'}" stroke-width="2"/>
              <text x="${92 + i * 114}" y="90" text-anchor="middle" font-size="14" font-weight="900" fill="${isQ ? '#92400E' : '#1E3A8A'}">${d}</text>
              <text x="${92 + i * 114}" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="${isQ ? '#B45309' : '#1E40AF'}">${isQ ? '?' : 'Thứ Hai'}</text>`;
    }).join('')
  ),
  explanation: 'Các ngày Thứ Hai trong tháng 12: 1, 8, 15, 22.\nTừ 22/12 đến 25/12 thêm 3 ngày: Thứ Ba (23), Thứ Tư (24), Thứ Năm (25).\nChọn D (Thứ Năm).'
}));

// P2 Q16: Thỏ đi trong lưới 3x4 lấy cà rốt -> max = 22 (verified uniquely above)
let r16 = pill(320, 12, 'Chỉ đi SANG PHẢI (→) hoặc XUỐNG DƯỚI (↓) — Tìm tổng lớn nhất!', '#F0FDF4', '#86EFAC', '#166534', 12);
for (let r = 0; r < 3; r++) {
  for (let c = 0; c < 4; c++) {
    const x = 180 + c * 70, y = 52 + r * 58;
    const isStart = r === 0 && c === 0;
    const isEnd = r === 2 && c === 3;
    const fill = isStart ? '#DBEAFE' : (isEnd ? '#FFEDD5' : (RABBIT_GRID[r][c] === 6 ? '#FEF3C7' : '#FFFFFF'));
    const stroke = isStart ? '#2563EB' : (isEnd ? '#EA580C' : '#64748B');
    r16 += `<rect x="${x}" y="${y}" width="64" height="52" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
            <text x="${x + 32}" y="${y + 34}" text-anchor="middle" font-size="22" font-weight="900" fill="#0F172A">${RABBIT_GRID[r][c]}</text>`;
    if (isStart) r16 += `<text x="${x - 32}" y="${y + 33}" text-anchor="middle" font-size="26">🐰</text>`;
    if (isEnd) r16 += `<text x="${x + 92}" y="${y + 33}" text-anchor="middle" font-size="26">🥕</text>`;
  }
}
QUESTIONS.push(makeQ({
  part: 'P2', num: 16, topic: 'Lưới số & Tối ưu đường đi', pts: 5,
  text: 'Thỏ con đi từ ô góc trên bên trái (số 2) đến ô góc dưới bên phải (số 5) để lấy cà rốt. Mỗi bước thỏ chỉ đi sang phải hoặc xuống dưới 1 ô rồi cộng tất cả các số đã đi qua (kể cả ô đầu và ô cuối). Hỏi tổng lớn nhất thỏ nhận được là bao nhiêu?',
  options: ['A) 19', 'B) 20', 'C) 21', 'D) 22', 'E) 23'],
  answer: 'D',
  svg: svgWrap(640, 240, r16),
  explanation: 'Ô số 6 là ô lớn nhất trên lưới, ta ưu tiên đi qua ô này:\n• Từ ô đầu đến ô 6: 2 → 5 → 1 → 6 có tổng 14 (lớn nhất).\n• Từ ô 6 đến cà rốt: 6 → 3 → 5 được 14 + 3 + 5 = 22 (lớn hơn 6 → 2 → 5 chỉ được 21).\nMọi đường không qua ô 6 đều có tổng nhỏ hơn.\nChọn D (22).'
}));

// P2 Q17: Cưa gỗ thành 5 đoạn (3 phút/lần) -> 12 phút
QUESTIONS.push(makeQ({
  part: 'P2', num: 17, topic: 'Bài toán trồng cây & khoảng cách', pts: 3,
  text: 'Bác thợ mộc cưa một khúc gỗ dài thành 5 đoạn. Mỗi lần cưa mất 3 phút. Hỏi bác cưa xong khúc gỗ mất bao nhiêu phút?',
  options: ['A) 9 phút', 'B) 10 phút', 'C) 12 phút', 'D) 15 phút', 'E) 18 phút'],
  answer: 'C',
  svg: svgWrap(640, 174,
    pill(320, 14, 'Cưa 1 khúc gỗ thành 5 đoạn (3 phút / lần cưa)', '#FFFBEB', '#FCD34D', '#92400E', 12.2) +
    `<rect x="70" y="76" width="500" height="44" rx="10" fill="#B45309" stroke="#78350F" stroke-width="2"/>` +
    [1, 2, 3, 4].map(i =>
      `<line x1="${70 + i * 100}" y1="60" x2="${70 + i * 100}" y2="136" stroke="#EF4444" stroke-width="3" stroke-dasharray="6,4"/>
       <text x="${70 + i * 100}" y="154" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">✂️ Lần ${i}</text>`
    ).join('')
  ),
  explanation: 'Số lần cưa luôn ít hơn số đoạn là 1.\nĐể được 5 đoạn chỉ cần: 5 − 1 = 4 (lần cưa).\nThời gian: 4 × 3 = 12 (phút).\n⚠️ Bẫy: Nhân thẳng 5 × 3 = 15 phút.\nChọn C (12 phút).'
}));

// P2 Q18: 2 cân thăng bằng -> 1 bí ngô = 6 táo
QUESTIONS.push(makeQ({
  part: 'P2', num: 18, topic: 'Phương trình hình ảnh & Cân thăng bằng', pts: 3,
  text: 'Hai chiếc cân dưới đây đều thăng bằng:\n• Cân 1: 1 quả dưa hấu = 3 quả táo.\n• Cân 2: 1 quả bí ngô = 2 quả dưa hấu.\nHỏi 1 quả bí ngô nặng bằng bao nhiêu quả táo?',
  options: ['A) 3', 'B) 4', 'C) 5', 'D) 6', 'E) 8'],
  answer: 'D',
  svg: svgWrap(640, 200,
    pill(320, 14, 'Hai cân thăng bằng — 1 quả bí ngô = ? quả táo', '#F0FDF4', '#86EFAC', '#166534', 12.2) +
    // Scale 1
    `<line x1="70" y1="120" x2="260" y2="120" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
     <polygon points="165,122 145,158 185,158" fill="#64748B"/>
     <text x="115" y="108" text-anchor="middle" font-size="30">🍉</text>
     <text x="215" y="108" text-anchor="middle" font-size="22">🍎🍎🍎</text>
     <text x="165" y="180" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">Cân 1</text>` +
    // Scale 2
    `<line x1="380" y1="120" x2="570" y2="120" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
     <polygon points="475,122 455,158 495,158" fill="#64748B"/>
     <text x="425" y="108" text-anchor="middle" font-size="30">🎃</text>
     <text x="525" y="108" text-anchor="middle" font-size="26">🍉🍉</text>
     <text x="475" y="180" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">Cân 2</text>`
  ),
  explanation: '1 quả bí ngô = 2 quả dưa hấu = 3 + 3 = 6 quả táo.\nChọn D (6).'
}));

// P2 Q19: Ếch nhảy từ lá 1, mỗi lần +3 -> không đáp lá 8
let f19 = pill(320, 14, 'Ếch ở lá số 1 • Mỗi bước nhảy đúng +3 lá (1 → 4 → ...)', '#F0FDF4', '#86EFAC', '#166534', 12.2);
for (let i = 1; i <= 10; i++) {
  const x = 36 + (i - 1) * 58;
  f19 += `<ellipse cx="${x + 24}" cy="112" rx="23" ry="18" fill="${i === 1 ? '#4ADE80' : '#BBF7D0'}" stroke="#15803D" stroke-width="1.8"/>
          <text x="${x + 24}" y="117" text-anchor="middle" font-size="14" font-weight="900" fill="#14532D">${i}</text>`;
  if (i === 1) f19 += `<text x="${x + 24}" y="86" text-anchor="middle" font-size="24">🐸</text>`;
}
f19 += `<path d="M64,96 Q150,48 232,96" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5,4"/>
        <text x="148" y="64" text-anchor="middle" font-size="12" font-weight="900" fill="#2563EB">+3 lá</text>
        <text x="320" y="162" text-anchor="middle" font-size="13" font-weight="800" fill="#DC2626">Lá sen nào ếch KHÔNG đáp lên?</text>`;
QUESTIONS.push(makeQ({
  part: 'P2', num: 19, topic: 'Chuỗi quy luật lặp lại & Phép chia có dư', pts: 3,
  text: 'Ếch con đứng trên lá sen số 1. Mỗi lần ếch nhảy về phía trước đúng 3 lá (từ lá số 1 sang lá số 4,...). Hỏi lá sen nào dưới đây ếch KHÔNG đáp lên?',
  options: ['A) Lá số 4', 'B) Lá số 7', 'C) Lá số 8', 'D) Lá số 10', 'E) Ếch đáp lên cả bốn lá'],
  answer: 'C',
  svg: svgWrap(640, 186, f19),
  explanation: 'Các lá sen ếch đáp lên lần lượt là: 1 → 4 → 7 → 10.\nVậy ếch KHÔNG đáp lên lá số 8.\nChọn C (Lá số 8).'
}));

// P2 Q20: 4 bạn thả cá (3 cam, 1 trắng, 2 bạn nói dối) -> Bống
QUESTIONS.push(makeQ({
  part: 'P2', num: 20, topic: 'Suy luận logic nói thật – nói dối', pts: 5,
  text: 'Ngày 23 tháng Chạp, bốn bạn Na, Bin, Tũn, Bống mỗi bạn thả 1 con cá chép (3 con màu cam, 1 con màu trắng).\n• Na: "Cá tớ cùng màu với cá Tũn."\n• Bin: "Cá tớ cùng màu với cá Na."\n• Bống: "Cá tớ cùng màu với cá Bin."\n• Tũn: "Cá tớ khác màu cả ba bạn còn lại."\nBiết có đúng 2 bạn nói dối. Hỏi bạn nào thả cá trắng?',
  options: ['A) Na', 'B) Bin', 'C) Tũn', 'D) Bống', 'E) Không đủ để kết luận'],
  answer: 'D',
  svg: svgWrap(640, 224,
    pill(320, 14, '3 cá cam 🟠 • 1 cá trắng ⚪ • Có đúng 2 bạn NÓI DỐI!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    [
      { n: 'Na', q: '"Cùng màu với Tũn."', x: 26 },
      { n: 'Bin', q: '"Cùng màu với Na."', x: 176 },
      { n: 'Bống', q: '"Cùng màu với Bin."', x: 326 },
      { n: 'Tũn', q: '"Khác cả 3 bạn kia."', x: 476 }
    ].map(p =>
      card(p.x, 58, 138, 126, '#FFFFFF', '#94A3B8', 12) +
      `<text x="${p.x + 69}" y="88" text-anchor="middle" font-size="15.5" font-weight="900" fill="#1E293B">${p.n}</text>
       <text x="${p.x + 69}" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">${p.q}</text>
       <text x="${p.x + 69}" y="160" text-anchor="middle" font-size="22">🐟</text>`
    ).join('')
  ),
  explanation: 'Thử từng bạn cầm con cá trắng:\n• Na trắng → Na, Bin, Tũn nói dối (3 bạn → loại).\n• Bin trắng → Bin, Bống, Tũn nói dối (3 bạn → loại).\n• Tũn trắng → chỉ Na nói dối (1 bạn → loại).\n• Bống trắng → Bống & Tũn nói dối, Na & Bin nói thật (đúng 2 bạn!).\nChọn D (Bống).'
}));

console.log(`Built ${QUESTIONS.length} IKMC Level 2 Drive questions (P1: ${QUESTIONS.filter(q => q.id.includes('-P1-')).length}, P2: ${QUESTIONS.filter(q => q.id.includes('-P2-')).length}).`);

// Inject into kangaroo_data.js idempotently
const targetPath = path.join(__dirname, '..', 'kangaroo_data.js');
let code = fs.readFileSync(targetPath, 'utf8');

// Remove previous drive_l2_p1p2 entry if present
code = code.replace(/,\s*drive_l2_p1p2:\s*\[[\s\S]*?\](?=\s*\n\};)/, '');
code = code.replace(/\s*\.\.\.KANGAROO_SVG_BASE\.drive_l2_p1p2,?\s*/g, '\n    ');

const serialized = JSON.stringify(QUESTIONS);
// Insert property right before closing }; of KANGAROO_SVG_BASE
const baseCloseRe = /(\n\};)/;
if (!baseCloseRe.test(code)) throw new Error('Could not find closing }; of KANGAROO_SVG_BASE');
code = code.replace(baseCloseRe, `,\n  drive_l2_p1p2: ${serialized}$1`);

// Spread into KANGAROO_LEVEL_POOLS.level3_4
const poolRe = /(level3_4:\s*\[\s*\.\.\.__buildIkmcSvgMockPapers\([^\n]+\),\s*\.\.\.KANGAROO_SVG_BASE\.b2_l34)/;
if (!poolRe.test(code)) throw new Error('Could not find level3_4 pool in kangaroo_data.js');
code = code.replace(poolRe, `$1,\n    ...KANGAROO_SVG_BASE.drive_l2_p1p2`);

fs.writeFileSync(targetPath, code, 'utf8');
console.log('✓ Updated kangaroo_data.js successfully!');
