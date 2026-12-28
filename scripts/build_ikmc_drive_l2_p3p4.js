// Build 40 Grade 3-4 (Level 2 Ecolier) IKMC questions from Google Drive PDFs (P3 + P4)
// 100% original crisp Vector SVG illustrations + verified step-by-step explanations.
// Inserts KANGAROO_SVG_BASE.drive_l2_p3p4 into kangaroo_data.js idempotently.

const fs = require('fs');
const path = require('path');

const FONT = "'Segoe UI', 'Nunito', Arial, sans-serif";

function svgWrap(w, h, inner) {
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto" font-family="${FONT}"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="16" fill="#FFFDF7" stroke="#E2E8F0" stroke-width="2"/>${inner}</svg>`;
}

function pill(cx, y, text, bg = '#EFF6FF', stroke = '#93C5FD', color = '#1E3A8A', fs = 12.2) {
  const pw = Math.max(100, text.length * (fs * 0.56) + 28);
  return `<rect x="${cx - pw / 2}" y="${y}" width="${pw}" height="26" rx="13" fill="${bg}" stroke="${stroke}" stroke-width="1.5"/><text x="${cx}" y="${y + 17.5}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${color}">${text}</text>`;
}

function card(x, y, w, h, fill = '#FFFFFF', stroke = '#CBD5E1', rx = 12) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.7"/>`;
}

function dieFace(x, y, size, n, fill = '#FFFFFF', stroke = '#1E293B') {
  const r = size * 0.095;
  const cx = x + size / 2, cy = y + size / 2, o = size * 0.25;
  const map = {
    1: [[cx, cy]],
    2: [[cx - o, cy - o], [cx + o, cy + o]],
    3: [[cx - o, cy - o], [cx, cy], [cx + o, cy + o]],
    4: [[cx - o, cy - o], [cx + o, cy - o], [cx - o, cy + o], [cx + o, cy + o]],
    5: [[cx - o, cy - o], [cx + o, cy - o], [cx, cy], [cx - o, cy + o], [cx + o, cy + o]],
    6: [[cx - o, cy - o], [cx + o, cy - o], [cx - o, cy], [cx + o, cy], [cx - o, cy + o], [cx + o, cy + o]]
  };
  const dots = (map[n] || []).map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="${r}" fill="${n === 1 || n === 4 ? '#DC2626' : '#0F172A'}"/>`).join('');
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${size * 0.16}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>${dots}`;
}

const ROUND_P3 = 'Đề Mới Drive • Làm Quen IKMC Level 2 (Khối 3-4) - Phần 3 [20 câu • 50 phút]';
const ROUND_P4 = 'Đề Mới Drive • Làm Quen IKMC Level 2 (Khối 3-4) - Phần 4 [20 câu • 50 phút]';

function makeQ({ part, num, topic, pts, text, svg, options, answer, explanation }) {
  const id = `IKMC26-DRV-L2-${part}-Q${String(num).padStart(2, '0')}`;
  return {
    id,
    questionUid: `IKMC26-DRV-L2-${part}::${id}`,
    exam: 'Kangaroo',
    level: 2,
    gradePair: '3-4',
    round: part === 'P3' ? ROUND_P3 : ROUND_P4,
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

const Q = [];

// ============================================================
// PHẦN 3 (20 CÂU)
// ============================================================

// P3 Q1: 30 chú vẹt (2×15) truyền bí mật
let g30 = pill(340, 12, 'Bảng 2 × 15 = 30 ô vẹt — Mỗi ô báo cho tối đa 4 ô (kể cả chính nó)', '#F0FDF4', '#86EFAC', '#166534', 11.8);
for (let r = 0; r < 2; r++) {
  for (let c = 0; c < 15; c++) {
    const x = 35 + c * 40.5, y = 60 + r * 44;
    g30 += `<rect x="${x}" y="${y}" width="37" height="39" rx="6" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
            <text x="${x + 18.5}" y="${y + 24}" text-anchor="middle" font-size="14">🦜</text>
            ${r === 0 ? `<text x="${x + 18.5}" y="53" text-anchor="middle" font-size="10.5" font-weight="800" fill="#64748B">${c + 1}</text>` : ''}`;
  }
}
g30 += `<text x="340" y="176" text-anchor="middle" font-size="13" font-weight="800" fill="#1E293B">Phải kể cho ÍT NHẤT mấy chú vẹt để hôm sau cả 30 chú đều biết?</text>`;
Q.push(makeQ({
  part: 'P3', num: 1, topic: 'Tối ưu & Phủ lưới ô vuông', pts: 5,
  text: 'Trong bảng 2 hàng × 15 cột (30 ô), mỗi ô có 1 chú vẹt. Kể bí mật cho 1 chú thì hôm sau các chú ở ô có cạnh chung đều biết. Muốn tất cả 30 chú đều biết vào hôm sau thì hôm nay phải kể cho ít nhất bao nhiêu chú?',
  options: ['A) 6', 'B) 8', 'C) 10', 'D) 11', 'E) 15'],
  answer: 'B',
  svg: svgWrap(680, 198, g30),
  explanation: 'Mỗi chú vẹt được kể chỉ giúp tối đa 4 chú biết (chính nó + 3 ô kề). Nếu kể cho 7 chú thì nhiều nhất 7 × 4 = 28 < 30.\nVới 8 chú là đủ: hàng trên chọn cột 1, 5, 9, 13; hàng dưới chọn cột 3, 7, 11, 15.\n⚠️ Bẫy: Chỉ tính 1 hàng (15 : 3 = 5).\nChọn B (8).'
}));

// P3 Q2: Bé Na mặc áo dài hồng, hoa văn ngôi sao, tay dài -> C
const aoDaiOpts = [
  { l: 'A', pat: '★', sleeve: 'ngắn' },
  { l: 'B', pat: '🌈', sleeve: 'dài' },
  { l: 'C', pat: '★', sleeve: 'dài' },
  { l: 'D', pat: '🌸', sleeve: 'dài' },
  { l: 'E', pat: '🌸', sleeve: 'ngắn' }
];
let adSvg = pill(330, 12, 'Tìm bé Na: Áo dài HỒNG • Hoa văn NGÔI SAO • TAY DÀI', '#FDF2F8', '#F9A8D4', '#9D174D', 12);
aoDaiOpts.forEach((o, i) => {
  const ox = 24 + i * 124;
  adSvg += card(ox, 52, 112, 134, '#FFFFFF', '#CBD5E1', 12) +
    `<rect x="${ox + 26}" y="68" width="60" height="72" rx="14" fill="#F472B6" stroke="#BE185D" stroke-width="1.8"/>
     ${o.sleeve === 'dài'
      ? `<rect x="${ox + 12}" y="72" width="14" height="52" rx="6" fill="#F472B6" stroke="#BE185D" stroke-width="1.5"/><rect x="${ox + 86}" y="72" width="14" height="52" rx="6" fill="#F472B6" stroke="#BE185D" stroke-width="1.5"/>`
      : `<rect x="${ox + 14}" y="72" width="12" height="24" rx="5" fill="#F472B6" stroke="#BE185D" stroke-width="1.5"/><rect x="${ox + 86}" y="72" width="12" height="24" rx="5" fill="#F472B6" stroke="#BE185D" stroke-width="1.5"/>`}
     <text x="${ox + 56}" y="112" text-anchor="middle" font-size="22" fill="#FEF08A">${o.pat}</text>
     <text x="${ox + 56}" y="159" text-anchor="middle" font-size="11" font-weight="700" fill="#64748B">Tay ${o.sleeve}</text>
     <text x="${ox + 56}" y="177" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1E293B">(${o.l})</text>`;
});
Q.push(makeQ({
  part: 'P3', num: 2, topic: 'Quan sát & Lọc điều kiện', pts: 3,
  text: 'Sáng mùng một Tết, bé Na chọn bộ áo dài màu hồng, hoa văn hình ngôi sao và tay dài. Hỏi bạn nào dưới đây là bé Na?',
  options: ['A) Bạn A', 'B) Bạn B', 'C) Bạn C', 'D) Bạn D', 'E) Bạn E'],
  answer: 'C',
  svg: svgWrap(660, 204, adSvg),
  explanation: 'Chỉ có (A) và (C) có hoa văn ngôi sao. Trong đó (A) tay ngắn, (C) tay dài.\nChọn C.'
}));

// P3 Q3: Gia đình xì trum 5 con, mỗi trai đúng 1 chị/em gái -> 4 con trai
Q.push(makeQ({
  part: 'P3', num: 3, topic: 'Suy luận logic đời sống', pts: 3,
  text: 'Gia đình xì trum có 5 người con. Biết rằng mỗi người con trai luôn có đúng một người chị gái hoặc em gái. Hỏi gia đình xì trum có bao nhiêu người con trai?',
  options: ['A) 0', 'B) 1', 'C) 4', 'D) 5', 'E) Không xác định được'],
  answer: 'C',
  svg: svgWrap(600, 186,
    pill(300, 14, '5 người con — Mỗi bạn trai có ĐÚNG 1 chị/em gái', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    [1, 2, 3, 4, 5].map((n, i) =>
      `<rect x="${60 + i * 98}" y="62" width="84" height="74" rx="12" fill="#F8FAFC" stroke="#64748B" stroke-width="1.8"/>
       <text x="${102 + i * 98}" y="102" text-anchor="middle" font-size="28">?</text>
       <text x="${102 + i * 98}" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">Con #${n}</text>`
    ).join('') +
    `<text x="300" y="164" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563EB">Các bạn trai dùng chung 1 người chị/em gái!</text>`
  ),
  explanation: 'Vì mỗi người con trai đều có đúng 1 chị/em gái, cả nhà chỉ có duy nhất 1 người con gái.\nSố con trai = 5 − 1 = 4 (người).\nChọn C (4).'
}));

// P3 Q4: 4 xúc xắc xếp chồng -> tổng mặt dưới = 17
let d4 = pill(320, 12, '4 xúc xắc giống hệt nhau (mặt đối tổng 7: 1–6, 2–5, 3–4)', '#EEF2FF', '#A5B4FC', '#3730A3', 11.8);
d4 += `<text x="155" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563EB">Trên: 1 | Trước: 5 | Phải: 4</text>` +
  dieFace(115, 72, 46, 5) + `<text x="176" y="100" font-size="11" font-weight="800" fill="#475569">Khối 1</text>` +
  dieFace(115, 119, 46, 1) + `<text x="176" y="147" font-size="11" font-weight="800" fill="#475569">Khối 2 (trước 1, phải 4)</text>` +
  dieFace(115, 166, 46, 3) + `<text x="176" y="194" font-size="11" font-weight="800" fill="#475569">Khối 3 (trước 3, phải 1)</text>` +
  dieFace(115, 213, 46, 2) + `<text x="176" y="241" font-size="11" font-weight="800" fill="#475569">Khối 4 (trước 2, phải 4)</text>` +
  card(365, 72, 238, 178, '#FFFBEB', '#FCD34D') +
  `<text x="484" y="104" text-anchor="middle" font-size="13.5" font-weight="800" fill="#92400E">Cần tìm</text>
   <text x="484" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="#78350F">Tổng số chấm ở</text>
   <text x="484" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#78350F">MẶT DƯỚI của cả 4 khối</text>
   <text x="484" y="206" text-anchor="middle" font-size="22" font-weight="900" fill="#B45309">= ?</text>`;
Q.push(makeQ({
  part: 'P3', num: 4, topic: 'Xúc xắc & Hình học không gian', pts: 5,
  text: 'Cho 4 xúc xắc giống hệt nhau xếp chồng thành tháp. Khối 1 (trên cùng): trên 1, trước 5, phải 4. Khối 2: trước 1, phải 4. Khối 3: trước 3, phải 1. Khối 4: trước 2, phải 4. Hỏi tổng số chấm ở mặt dưới cả 4 khối là bao nhiêu?',
  options: ['A) 16', 'B) 17', 'C) 18', 'D) 19', 'E) 20'],
  answer: 'B',
  svg: svgWrap(640, 274, d4),
  explanation: '• Khối 1: mặt trên 1 → mặt dưới 6.\n• Khối 2 (lật khối 1 về trước): mặt 5 xuống dưới → mặt dưới 5.\n• Khối 3 (xoay ngang khối 2): mặt dưới vẫn là 5.\n• Khối 4 (lộn ngược khối 1): mặt 1 xuống dưới → mặt dưới 1.\nTổng = 6 + 5 + 5 + 1 = 17.\nChọn B (17).'
}));

// P3 Q5: Dòng sông 160 lít từ A -> B (40) & C (120)
Q.push(makeQ({
  part: 'P3', num: 5, topic: 'Sơ đồ chia nhánh & Phân số', pts: 4,
  text: 'Dòng sông chảy từ A về B và C, tại mỗi ngã rẽ lượng nước chia đều nhau. Biết lượng nước đi qua A là 160 lít/ngày. Nhánh trên chia đôi (1 nhánh về B, 1 nhánh về C); nhánh dưới chia đôi (cả 2 nhánh cuối đều đổ về C). Hỏi mỗi ngày lượng nước qua C là bao nhiêu lít?',
  options: ['A) 40', 'B) 80', 'C) 100', 'D) 120', 'E) 150'],
  answer: 'D',
  svg: svgWrap(640, 224,
    pill(320, 12, 'Mỗi ngã rẽ chia ĐÔI lượng nước — Tổng từ A = 160 lít', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    `<path d="M80,124 L170,124" stroke="#0EA5E9" stroke-width="10" stroke-linecap="round"/>
     <path d="M170,124 L290,78" stroke="#0EA5E9" stroke-width="7" stroke-linecap="round"/>
     <path d="M170,124 L290,170" stroke="#0EA5E9" stroke-width="7" stroke-linecap="round"/>
     <path d="M290,78 L500,66" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>
     <path d="M290,78 L420,148" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>
     <path d="M290,170 L420,148" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>
     <path d="M290,170 L500,192" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>
     <path d="M420,148 L500,152" stroke="#0284C7" stroke-width="6" stroke-linecap="round"/>
     <path d="M500,152 L500,192" stroke="#0284C7" stroke-width="6" stroke-linecap="round"/>` +
    `<circle cx="64" cy="124" r="24" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/><text x="64" y="129" text-anchor="middle" font-size="14" font-weight="900" fill="#1E3A8A">A</text><text x="64" y="164" text-anchor="middle" font-size="12" font-weight="800" fill="#1D4ED8">160 L</text>` +
    `<circle cx="534" cy="66" r="22" fill="#F0FDF4" stroke="#16A34A" stroke-width="2"/><text x="534" y="72" text-anchor="middle" font-size="14" font-weight="900" fill="#166534">B</text>` +
    `<circle cx="534" cy="176" r="24" fill="#FEF3C7" stroke="#D97706" stroke-width="2.4"/><text x="534" y="182" text-anchor="middle" font-size="14" font-weight="900" fill="#92400E">C</text><text x="582" y="182" text-anchor="middle" font-size="14" font-weight="900" fill="#B45309">?</text>`
  ),
  explanation: 'Từ A (160 L) chia đôi: nhánh trên 80 L, nhánh dưới 80 L.\n• Nhánh trên chia đôi: 40 L về B, 40 L về C.\n• Nhánh dưới chia đôi: 40 L + 40 L (đều về C).\nTổng về C: 40 + 40 + 40 = 120 (lít).\n⚠️ Bẫy: Nghĩ chia đôi về B và C nên chọn 80.\nChọn D (120).'
}));

// P3 Q6: Đảo ToCo mưa 9 buổi, sáng nắng 10, chiều nắng 7 -> 4 ngày nắng cả ngày
Q.push(makeQ({
  part: 'P3', num: 6, topic: 'Suy luận logic & Đếm buổi', pts: 5,
  text: 'Trên đảo ToCo mỗi buổi sáng hoặc chiều chỉ có nắng hoặc mưa. Tổng số buổi mưa là 9. Có 10 sáng nắng và 7 chiều nắng. Biết mỗi chiều mưa chỉ xuất hiện sau 1 sáng nắng. Hỏi có bao nhiêu ngày nắng cả ngày?',
  options: ['A) 4', 'B) 3', 'C) 7', 'D) 9', 'E) Không thể xác định'],
  answer: 'A',
  svg: svgWrap(640, 184,
    pill(320, 14, 'Tổng các buổi = 10 sáng nắng + 7 chiều nắng + 9 buổi mưa', '#FEF3C7', '#F59E0B', '#92400E', 12) +
    card(44, 58, 170, 96, '#FFFBEB', '#FCD34D') +
    `<text x="129" y="92" text-anchor="middle" font-size="22">☀️</text>
     <text x="129" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#92400E">10 sáng nắng</text>` +
    card(235, 58, 170, 96, '#FFFBEB', '#FCD34D') +
    `<text x="320" y="92" text-anchor="middle" font-size="22">🌤️</text>
     <text x="320" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#92400E">7 chiều nắng</text>` +
    card(426, 58, 170, 96, '#EFF6FF', '#93C5FD') +
    `<text x="511" y="92" text-anchor="middle" font-size="22">🌧️</text>
     <text x="511" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#1E3A8A">9 buổi mưa</text>`
  ),
  explanation: 'Tổng số buổi = 10 + 7 + 9 = 26 buổi → 26 : 2 = 13 ngày.\nVì không có ngày nào mưa cả 2 buổi nên 9 buổi mưa nằm ở 9 ngày khác nhau.\nSố ngày nắng cả ngày = 13 − 9 = 4 ngày.\nChọn A (4).'
}));

// P3 Q7: Số táo > 15 và < 35, chẵn, chia hết cho 3 & 5 -> 30
Q.push(makeQ({
  part: 'P3', num: 7, topic: 'Lý thuyết số & Chia hết', pts: 3,
  text: 'Số táo Tí thu hoạch: nhiều hơn 15 nhưng ít hơn 35 quả; là số chẵn; chia đều được vào 3 hộp và cũng chia đều được vào 5 hộp. Hỏi Tí có bao nhiêu quả táo?',
  options: ['A) 15', 'B) 30', 'C) 20', 'D) 24', 'E) 27'],
  answer: 'B',
  svg: svgWrap(600, 174,
    pill(300, 14, 'Tìm số quả táo thỏa mãn đồng thời 3 điều kiện!', '#FEF2F2', '#FCA5A5', '#991B1B', 12.2) +
    ['15 < Số táo < 35', 'Là số CHẴN', 'Chia hết cho 3 và 5'].map((t, i) =>
      card(36 + i * 182, 62, 164, 72, '#FFFFFF', '#94A3B8', 12) +
      `<text x="${118 + i * 182}" y="103" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1E293B">${t}</text>`
    ).join('')
  ),
  explanation: 'Chia hết cho 5 trong (15, 35) có: 20, 25, 30. Là số chẵn còn 20 và 30. Chia hết cho 3 chỉ có 30.\n⚠️ Bẫy: Chọn 15 (lẻ và không > 15).\nChọn B (30).'
}));

// P3 Q8: 4 cây kẹo que (đỏ 7+4, vàng 8+3, xanh lá 4+3, tím 4) -> xanh lá điền 5
Q.push(makeQ({
  part: 'P3', num: 8, topic: 'Tổng bằng nhau & Suy luận số', pts: 4,
  text: 'Chọn từ các số {1, 3, 4, 5, 6} điền vào các ô trống trên 4 cây kẹo que sao cho tổng mỗi cây bằng nhau: Đỏ [7, 4, ?], Vàng [8, 3, ?], Xanh lá [4, 3, ?], Tím [4, ?, ?]. Hỏi cây kẹo Xanh lá điền số nào?',
  options: ['A) 1', 'B) 3', 'C) 4', 'D) 5', 'E) 6'],
  answer: 'D',
  svg: svgWrap(640, 198,
    pill(320, 12, 'Tổng 3 số trên mỗi cây kẹo que BẰNG NHAU! (Chọn từ: 1, 3, 4, 5, 6)', '#FDF2F8', '#F9A8D4', '#9D174D', 11.8) +
    [
      { c: '#EF4444', st: '#991B1B', n: 'Đỏ', arr: ['7', '4', '?'] },
      { c: '#FACC15', st: '#A16207', n: 'Vàng', arr: ['8', '3', '?'] },
      { c: '#22C55E', st: '#15803D', n: 'Xanh lá', arr: ['4', '3', '?'] },
      { c: '#A855F7', st: '#6B21A8', n: 'Tím', arr: ['4', '?', '?'] }
    ].map((k, i) => {
      const cx = 100 + i * 146;
      return `<rect x="${cx - 42}" y="54" width="84" height="106" rx="20" fill="${k.c}" stroke="${k.st}" stroke-width="2"/>
              <rect x="${cx - 6}" y="160" width="12" height="28" rx="4" fill="#CBD5E1"/>
              ${k.arr.map((v, j) => `<circle cx="${cx}" cy="${74 + j * 30}" r="12" fill="#FFFFFF" stroke="${k.st}" stroke-width="1.4"/><text x="${cx}" y="${79 + j * 30}" text-anchor="middle" font-size="13" font-weight="900" fill="${v === '?' ? '#DC2626' : '#0F172A'}">${v}</text>`).join('')}`;
    }).join('')
  ),
  explanation: 'Đỏ và Vàng đều đã có tổng 11 (còn 1 ô trống như nhau). Xanh lá đã có tổng 7 → ô trống Xanh lá lớn hơn ô trống Đỏ/Vàng là 11 − 7 = 4.\nTrong {1, 3, 4, 5, 6} chỉ có cặp 1 và 5 hơn kém nhau 4 → Đỏ & Vàng điền 1 (tổng = 12), Xanh lá điền 5, Tím điền 3 và 5.\nChọn D (5).'
}));

// P3 Q9: Gia đình 3 con sóc (bố, mẹ, con) chuyển từ khúc 1 sang khúc 3 -> 7 lần nhảy
Q.push(makeQ({
  part: 'P3', num: 9, topic: 'Tháp Hà Nội & Suy luận tối ưu', pts: 5,
  text: 'Sóc bố kiệu sóc mẹ, sóc mẹ kiệu sóc con trên khúc gỗ 1. Luật: mỗi lần chỉ chú trên cùng nhảy; bố kiệu được cả 2, mẹ chỉ kiệu được con, con không kiệu ai; mỗi khúc gỗ chỉ 1 sóc chạm chân. Hỏi ít nhất mấy lần nhảy để cả nhà sang khúc gỗ 3?',
  options: ['A) 3', 'B) 5', 'C) 7', 'D) 8', 'E) 10'],
  answer: 'C',
  svg: svgWrap(640, 196,
    pill(320, 12, 'Chuyển cả 3 sóc từ Khúc 1 ➜ Khúc 3 (như bài toán Tháp Hà Nội!)', '#FFFBEB', '#FCD34D', '#92400E', 11.8) +
    [1, 2, 3].map((n, i) =>
      `<rect x="${70 + i * 190}" y="148" width="120" height="24" rx="8" fill="#B45309" stroke="#78350F" stroke-width="2"/>
       <text x="${130 + i * 190}" y="165" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Khúc ${n}</text>`
    ).join('') +
    `<rect x="86" y="118" width="88" height="28" rx="8" fill="#92400E"/><text x="130" y="137" text-anchor="middle" font-size="12.5" font-weight="800" fill="#FFFFFF">Bố</text>
     <rect x="98" y="88" width="64" height="28" rx="8" fill="#EA580C"/><text x="130" y="107" text-anchor="middle" font-size="12.5" font-weight="800" fill="#FFFFFF">Mẹ</text>
     <rect x="108" y="58" width="44" height="28" rx="8" fill="#FB923C"/><text x="130" y="77" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Con</text>` +
    `<text x="510" y="112" text-anchor="middle" font-size="22" font-weight="900" fill="#D97706">🎯 Đích</text>`
  ),
  explanation: 'Bước 1: Đưa mẹ + con sang khúc 2 (3 lần: Con→3, Mẹ→2, Con→2).\nBước 2: Bố nhảy sang khúc 3 (1 lần).\nBước 3: Đưa mẹ + con sang khúc 3 (3 lần: Con→1, Mẹ→3, Con→3).\nTổng: 3 + 1 + 3 = 7 lần nhảy.\nChọn C (7).'
}));

// P3 Q10: 14 ô chuồng thỏ (2×7) -> ít nhất 4 chú thỏ
let g14 = pill(320, 12, '14 ô chuồng thỏ (2 × 7) — Mỗi chú báo được tối đa 4 ô', '#F0FDF4', '#86EFAC', '#166534', 12);
for (let r = 0; r < 2; r++) {
  for (let c = 0; c < 7; c++) {
    const x = 110 + c * 62, y = 56 + r * 48;
    g14 += `<rect x="${x}" y="${y}" width="56" height="42" rx="8" fill="#FFFFFF" stroke="#64748B" stroke-width="1.6"/>
            <text x="${x + 28}" y="${y + 27}" text-anchor="middle" font-size="18">🐰</text>`;
  }
}
g14 += `<text x="320" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="#1E293B">Cần báo tin cho ÍT NHẤT mấy chú thỏ?</text>`;
Q.push(makeQ({
  part: 'P3', num: 10, topic: 'Tối ưu & Phủ lưới ô vuông', pts: 4,
  text: 'Khu vườn có 14 ô chuồng xếp thành 2 hàng (2 × 7), mỗi ô 1 chú thỏ. Một chú biết tin thì hôm sau các ô có cạnh chung đều biết. Hỏi cần báo tin cho ít nhất bao nhiêu chú để hôm sau cả 14 chú đều biết?',
  options: ['A) 2', 'B) 3', 'C) 5', 'D) 7', 'E) 4'],
  answer: 'E',
  svg: svgWrap(640, 192, g14),
  explanation: 'Mỗi chú giúp tối đa 4 chú biết. Nếu báo cho 3 chú thì tối đa 3 × 4 = 12 < 14 (không đủ).\nVậy phải báo cho ít nhất 4 chú.\nChọn E (4).'
}));

// P3 Q11: Mèo Mướp lông cam, nơ xanh dương, đuôi sọc -> A
const cats = [
  { l: 'A', fur: '#F97316', bow: '#2563EB', stripe: true },
  { l: 'B', fur: '#F97316', bow: '#EF4444', stripe: true },
  { l: 'C', fur: '#94A3B8', bow: '#2563EB', stripe: true },
  { l: 'D', fur: '#F97316', bow: '#2563EB', stripe: false },
  { l: 'E', fur: '#94A3B8', bow: '#EF4444', stripe: false }
];
let c11 = pill(330, 12, 'Tìm Mèo Mướp: Lông CAM • Nơ XANH DƯƠNG • Đuôi CÓ SỌC', '#FFFBEB', '#FCD34D', '#92400E', 12);
cats.forEach((c, i) => {
  const ox = 24 + i * 124;
  c11 += card(ox, 52, 112, 134, '#FFFFFF', '#CBD5E1', 12) +
    `<circle cx="${ox + 56}" cy="92" r="24" fill="${c.fur}" stroke="#334155" stroke-width="1.6"/>
     <rect x="${ox + 42}" y="114" width="28" height="10" rx="4" fill="${c.bow}"/>
     <text x="${ox + 56}" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">${c.stripe ? 'Đuôi có sọc' : 'Đuôi trơn'}</text>
     <text x="${ox + 56}" y="172" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1E293B">(${c.l})</text>`;
});
Q.push(makeQ({
  part: 'P3', num: 11, topic: 'Quan sát & Lọc điều kiện', pts: 3,
  text: 'Mèo Mướp của Bin có lông màu cam, đeo nơ màu xanh dương và đuôi có sọc. Hỏi con mèo nào là Mèo Mướp?',
  options: ['A) Mèo A', 'B) Mèo B', 'C) Mèo C', 'D) Mèo D', 'E) Mèo E'],
  answer: 'A',
  svg: svgWrap(660, 204, c11),
  explanation: 'Loại (C, E) vì lông xám; loại (B) vì nơ đỏ; loại (D) vì đuôi trơn. Chỉ còn (A) đúng cả 3 đặc điểm.\nChọn A.'
}));

// P3 Q12: Nhà bác Ba 6 con, mỗi con gái đúng 2 anh/em trai -> 4 con gái
Q.push(makeQ({
  part: 'P3', num: 12, topic: 'Suy luận logic đời sống', pts: 3,
  text: 'Nhà bác Ba có 6 người con. Mỗi người con gái đều có đúng 2 người anh trai hoặc em trai. Hỏi nhà bác Ba có bao nhiêu người con gái?',
  options: ['A) 1', 'B) 2', 'C) 3', 'D) 4', 'E) 5'],
  answer: 'D',
  svg: svgWrap(600, 176,
    pill(300, 14, '6 người con — Mỗi bạn gái có đúng 2 anh/em trai', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    card(110, 60, 380, 86, '#F8FAFC', '#CBD5E1') +
    `<text x="300" y="96" text-anchor="middle" font-size="16" font-weight="800" fill="#1E293B">Số con trai + Số con gái = 6</text>
     <text x="300" y="126" text-anchor="middle" font-size="14" font-weight="800" fill="#2563EB">Số con gái = ?</text>`
  ),
  explanation: 'Mỗi con gái có đúng 2 anh em trai → cả nhà có đúng 2 con trai → Số con gái = 6 − 2 = 4.\nChọn D (4).'
}));

// P3 Q13: Nhà Tũn -> 4 trai, 3 gái = 7 con
Q.push(makeQ({
  part: 'P3', num: 13, topic: 'Suy luận logic đời sống', pts: 4,
  text: 'Nhà bạn Tũn có cả con trai và con gái. Mỗi người con trai có số anh em trai bằng số chị em gái. Mỗi người con gái có số anh em trai gấp đôi số chị em gái. Hỏi nhà Tũn có tất cả bao nhiêu người con?',
  options: ['A) 3', 'B) 4', 'C) 5', 'D) 6', 'E) 7'],
  answer: 'E',
  svg: svgWrap(600, 182,
    pill(300, 14, 'Không tính chính bản thân khi đếm anh chị em!', '#EEF2FF', '#A5B4FC', '#3730A3', 12.2) +
    card(54, 58, 232, 96, '#EFF6FF', '#93C5FD') +
    `<text x="170" y="90" text-anchor="middle" font-size="14" font-weight="900" fill="#1E3A8A">Góc nhìn bạn TRAI</text>
     <text x="170" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Số trai − 1 = Số gái</text>` +
    card(314, 58, 232, 96, '#FDF2F8', '#F9A8D4') +
    `<text x="430" y="90" text-anchor="middle" font-size="14" font-weight="900" fill="#9D174D">Góc nhìn bạn GÁI</text>
     <text x="430" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Số trai = 2 × (Số gái − 1)</text>`
  ),
  explanation: 'Số con trai hơn số con gái là 1. Thử 4 trai & 3 gái: bạn gái thấy 4 trai và 2 gái (4 gấp đôi 2!). Tổng = 4 + 3 = 7 người con.\nChọn E (7).'
}));

// P3 Q14: 3 xúc xắc xếp chồng, mặt trên cùng = 2 -> tổng mặt trên/dưới bị che = 19
Q.push(makeQ({
  part: 'P3', num: 14, topic: 'Xúc xắc & Hình học không gian', pts: 3,
  text: 'Ba con xúc xắc được xếp chồng lên nhau như hình vẽ. Mặt trên cùng có 2 chấm. Hỏi tổng số chấm ở tất cả các mặt trên và mặt dưới bị che khuất (chạm nhau và chạm bàn) là bao nhiêu?',
  options: ['A) 19', 'B) 14', 'C) 16', 'D) 18', 'E) 21'],
  answer: 'A',
  svg: svgWrap(600, 224,
    pill(300, 12, 'Mỗi xúc xắc: mặt trên + mặt dưới = 7!', '#EEF2FF', '#A5B4FC', '#3730A3', 12.2) +
    `<text x="190" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Trên cùng: 2 chấm</text>` +
    dieFace(164, 66, 52, 2, '#DBEAFE', '#1D4ED8') +
    dieFace(164, 118, 52, 5, '#FFFFFF', '#334155') +
    dieFace(164, 170, 52, 3, '#FFFFFF', '#334155') +
    card(265, 68, 290, 140, '#FFFBEB', '#FCD34D') +
    `<text x="410" y="102" text-anchor="middle" font-size="14" font-weight="800" fill="#92400E">Cần tính</text>
     <text x="410" y="134" text-anchor="middle" font-size="13" font-weight="700" fill="#78350F">Tổng chấm của 5 mặt</text>
     <text x="410" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="#78350F">trên/dưới bị che khuất</text>
     <text x="410" y="190" text-anchor="middle" font-size="18" font-weight="900" fill="#B45309">= ?</text>`
  ),
  explanation: 'Tổng các mặt trên + dưới của 3 xúc xắc là: 7 × 3 = 21.\nTrừ đi mặt trên cùng nhìn thấy (2 chấm): 21 − 2 = 19.\nChọn A (19).'
}));

// P3 Q15: Ống nước 120 lít chia 3 nhánh -> C nhận 60 lít
Q.push(makeQ({
  part: 'P3', num: 15, topic: 'Sơ đồ chia nhánh & Phân số', pts: 3,
  text: 'Từ bể A (120 lít/ngày), nước chảy tới ngã rẽ chia đều 3 nhánh: nhánh trên về B, nhánh dưới về C, nhánh giữa lại chia đôi (1 nửa về B, 1 nửa về C). Hỏi vườn C nhận được bao nhiêu lít nước mỗi ngày?',
  options: ['A) 30', 'B) 40', 'C) 50', 'D) 80', 'E) 60'],
  answer: 'E',
  svg: svgWrap(640, 210,
    pill(320, 12, 'Bể A = 120 lít/ngày — Chia đều 3 nhánh đầu tiên!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12) +
    `<path d="M84,114 L180,114 M180,114 L290,66 L480,66 M180,114 L320,114 M180,114 L290,162 L480,162" stroke="#0EA5E9" stroke-width="6" fill="none" stroke-linecap="round"/>
     <path d="M320,114 L420,66 M320,114 L420,162" stroke="#38BDF8" stroke-width="4.5" fill="none" stroke-linecap="round"/>` +
    `<circle cx="64" cy="114" r="24" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/><text x="64" y="119" text-anchor="middle" font-size="14" font-weight="900" fill="#1E3A8A">A</text><text x="64" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#1D4ED8">120 L</text>` +
    `<circle cx="514" cy="66" r="22" fill="#F0FDF4" stroke="#16A34A" stroke-width="2"/><text x="514" y="72" text-anchor="middle" font-size="14" font-weight="900" fill="#166534">B</text>` +
    `<circle cx="514" cy="162" r="24" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/><text x="514" y="168" text-anchor="middle" font-size="14" font-weight="900" fill="#92400E">C</text>`
  ),
  explanation: 'Mỗi nhánh đầu nhận 120 : 3 = 40 L. Nhánh giữa chia đôi thành 20 L về B và 20 L về C.\nVườn C nhận: 40 + 20 = 60 (lít).\nChọn E (60).'
}));

// P3 Q16: Bé Mai về quê 7 mưa, 5 sáng nắng, 6 chiều nắng -> 9 ngày
Q.push(makeQ({
  part: 'P3', num: 16, topic: 'Suy luận logic & Đếm buổi', pts: 3,
  text: 'Bé Mai về quê một số ngày. Không có ngày nào mưa cả sáng lẫn chiều. Có tất cả 7 buổi mưa, 5 sáng nắng và 6 chiều nắng. Hỏi Mai ở quê bao nhiêu ngày?',
  options: ['A) 7', 'B) 9', 'C) 11', 'D) 13', 'E) 18'],
  answer: 'B',
  svg: svgWrap(600, 174,
    pill(300, 14, 'Mỗi ngày có đúng 2 buổi (Sáng + Chiều)!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    ['7 buổi mưa', '5 sáng nắng', '6 chiều nắng'].map((t, i) =>
      card(40 + i * 180, 62, 160, 74, '#FFFFFF', '#94A3B8', 12) +
      `<text x="${120 + i * 180}" y="105" text-anchor="middle" font-size="14.5" font-weight="900" fill="#1E293B">${t}</text>`
    ).join('')
  ),
  explanation: 'Tổng số buổi = 7 + 5 + 6 = 18 buổi → Số ngày = 18 : 2 = 9 ngày.\nChọn B (9).'
}));

// P3 Q17: Kẹo > 15 và < 30, chia hết 4 & 6 -> 24
Q.push(makeQ({
  part: 'P3', num: 17, topic: 'Lý thuyết số & Chia hết', pts: 3,
  text: 'Cô giáo có số kẹo nhiều hơn 15 và ít hơn 30 viên. Chia đều cho 4 bạn vừa hết, chia đều cho 6 bạn cũng vừa hết. Hỏi cô có bao nhiêu viên kẹo?',
  options: ['A) 16', 'B) 18', 'C) 24', 'D) 20', 'E) 28'],
  answer: 'C',
  svg: svgWrap(600, 170,
    pill(300, 14, '15 < Số kẹo < 30  •  Chia hết cho CẢ 4 và 6', '#F0FDF4', '#86EFAC', '#166534', 12.2) +
    `<text x="300" y="108" text-anchor="middle" font-size="22" font-weight="900" fill="#15803D">🍬  ?  viên kẹo  🍬</text>`
  ),
  explanation: 'Số chia hết cho 6 trong (15, 30): 18 và 24. Trong đó chỉ 24 chia hết cho 4.\nChọn C (24).'
}));

// P3 Q18: 4 cây kẹo que điền {1,2,3,4,5} mỗi số 1 lần -> xanh lá = 5
Q.push(makeQ({
  part: 'P3', num: 18, topic: 'Tổng bằng nhau & Suy luận số', pts: 4,
  text: 'Điền các số 1, 2, 3, 4, 5 (mỗi số 1 lần) vào 5 ô trống trên 4 cây kẹo que sao cho tổng mỗi cây bằng nhau: Đỏ [8, 1, ?], Xanh dương [6, ?, ?], Xanh lá [5, 2, ?], Tím [7, 4, ?]. Hỏi điền số nào vào cây kẹo Xanh lá?',
  options: ['A) 1', 'B) 2', 'C) 3', 'D) 5', 'E) 4'],
  answer: 'D',
  svg: svgWrap(640, 198,
    pill(320, 12, 'Điền 1, 2, 3, 4, 5 (mỗi số 1 lần) — Tổng 4 cây BẰNG NHAU!', '#F0FDF4', '#86EFAC', '#166534', 11.8) +
    [
      { c: '#EF4444', st: '#991B1B', arr: ['8', '1', '?'] },
      { c: '#3B82F6', st: '#1E3A8A', arr: ['6', '?', '?'] },
      { c: '#22C55E', st: '#15803D', arr: ['5', '2', '?'] },
      { c: '#A855F7', st: '#6B21A8', arr: ['7', '4', '?'] }
    ].map((k, i) => {
      const cx = 100 + i * 146;
      return `<rect x="${cx - 42}" y="54" width="84" height="106" rx="20" fill="${k.c}" stroke="${k.st}" stroke-width="2"/>
              <rect x="${cx - 6}" y="160" width="12" height="28" rx="4" fill="#CBD5E1"/>
              ${k.arr.map((v, j) => `<circle cx="${cx}" cy="${74 + j * 30}" r="12" fill="#FFFFFF" stroke="${k.st}" stroke-width="1.4"/><text x="${cx}" y="${79 + j * 30}" text-anchor="middle" font-size="13" font-weight="900" fill="${v === '?' ? '#DC2626' : '#0F172A'}">${v}</text>`).join('')}`;
    }).join('')
  ),
  explanation: 'Tổng 5 số điền thêm: 1+2+3+4+5 = 15. Tổng các số sẵn: 33. Tổng cả 4 cây = 48 → mỗi cây = 48 : 4 = 12.\nXanh lá đã có 5+2 = 7 → cần điền 12 − 7 = 5.\nChọn D (5).'
}));

// P3 Q19: 2 mẹ con sóc sang khúc gỗ 3 -> 3 lần nhảy
Q.push(makeQ({
  part: 'P3', num: 19, topic: 'Tháp Hà Nội & Suy luận tối ưu', pts: 3,
  text: 'Sóc mẹ kiệu sóc con trên khúc gỗ 1 muốn sang khúc gỗ 3 (luật: chỉ con trên cùng nhảy, con không kiệu mẹ, mỗi khúc 1 sóc chạm chân). Hỏi cần ít nhất mấy lần nhảy?',
  options: ['A) 3', 'B) 2', 'C) 4', 'D) 5', 'E) 6'],
  answer: 'A',
  svg: svgWrap(600, 178,
    pill(300, 12, 'Mẹ kiệu Con trên khúc 1 ➜ sang khúc 3!', '#FFFBEB', '#FCD34D', '#92400E', 12) +
    [1, 2, 3].map((n, i) =>
      `<rect x="${60 + i * 180}" y="132" width="110" height="22" rx="8" fill="#B45309" stroke="#78350F" stroke-width="2"/>
       <text x="${115 + i * 180}" y="148" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Khúc ${n}</text>`
    ).join('') +
    `<rect x="78" y="100" width="74" height="28" rx="8" fill="#EA580C"/><text x="115" y="119" text-anchor="middle" font-size="12.5" font-weight="800" fill="#FFFFFF">Mẹ</text>
     <rect x="90" y="68" width="50" height="28" rx="8" fill="#FB923C"/><text x="115" y="87" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Con</text>`
  ),
  explanation: 'Lần 1: Con nhảy sang khúc 2. Lần 2: Mẹ nhảy sang khúc 3. Lần 3: Con nhảy lên lưng mẹ ở khúc 3.\nChọn A (3).'
}));

// P3 Q20: 13 bể cá hàng ngang -> ít nhất 5 chú cá
let f20 = pill(330, 12, '13 bể cá thẳng hàng — Mỗi chú báo được tối đa 3 bể (mình + 2 bên)', '#EFF6FF', '#93C5FD', '#1E3A8A', 11.8);
for (let i = 0; i < 13; i++) {
  const x = 32 + i * 46;
  f20 += `<rect x="${x}" y="62" width="40" height="46" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>
          <text x="${x + 20}" y="90" text-anchor="middle" font-size="18">🐟</text>
          <text x="${x + 20}" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569">${i + 1}</text>`;
}
f20 += `<text x="330" y="158" text-anchor="middle" font-size="13" font-weight="800" fill="#1E293B">Hôm nay phải báo cho ÍT NHẤT mấy chú cá?</text>`;
Q.push(makeQ({
  part: 'P3', num: 20, topic: 'Tối ưu & Phủ lưới ô vuông', pts: 4,
  text: 'Có 13 bể cá xếp thành 1 hàng ngang. Một chú cá biết tin thì hôm sau hai bể kề bên cũng biết. Muốn tất cả đều biết vào hôm sau, hôm nay phải báo cho ít nhất bao nhiêu chú cá?',
  options: ['A) 3', 'B) 4', 'C) 6', 'D) 7', 'E) 5'],
  answer: 'E',
  svg: svgWrap(660, 180, f20),
  explanation: 'Mỗi chú phủ tối đa 3 bể. 4 × 3 = 12 < 13 (chưa đủ) → cần ít nhất 5 chú.\n⚠️ Bẫy: Lấy 13 : 3 được 4 dư 1 rồi chọn 4.\nChọn E (5).'
}));

// ============================================================
// PHẦN 4 (20 CÂU)
// ============================================================

// P4 Q1: 2 người lớn + 2 trẻ em qua sông -> 9 chuyến
Q.push(makeQ({
  part: 'P4', num: 1, topic: 'Qua sông & Suy luận tối ưu', pts: 5,
  text: 'Hai người lớn và hai trẻ em cần qua sông bằng 1 chiếc thuyền. Thuyền chỉ chở được 1 người lớn, hoặc 2 trẻ em, hoặc 1 trẻ em. Lúc nào cũng phải có người chèo. Hỏi cần ít nhất bao nhiêu chuyến để tất cả sang bờ bên kia?',
  options: ['A) 5', 'B) 7', 'C) 8', 'D) 9', 'E) 11'],
  answer: 'D',
  svg: svgWrap(640, 188,
    pill(320, 12, 'Thuyền chở: 1 người lớn HOẶC tối đa 2 trẻ em!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    `<rect x="44" y="64" width="170" height="92" rx="14" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
     <text x="129" y="96" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">Bờ trái</text>
     <text x="129" y="130" text-anchor="middle" font-size="22">🧑🧑  🧒🧒</text>
     <rect x="234" y="76" width="172" height="68" rx="12" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.8"/>
     <text x="320" y="116" text-anchor="middle" font-size="24">🛶</text>
     <rect x="426" y="64" width="170" height="92" rx="14" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
     <text x="511" y="96" text-anchor="middle" font-size="13" font-weight="800" fill="#92400E">Bờ phải (Đích)</text>
     <text x="511" y="130" text-anchor="middle" font-size="20" font-weight="900" fill="#B45309">? chuyến</text>`
  ),
  explanation: 'Đưa 1 người lớn sang cần 4 chuyến: (2 trẻ sang → 1 trẻ về → 1 lớn sang → 1 trẻ về).\nĐưa 2 người lớn sang cần: 4 + 4 = 8 chuyến. Thêm 1 chuyến cuối đưa 2 trẻ sang = 9 chuyến.\nChọn D (9).'
}));

// P4 Q2: Tung xúc xắc 4 lần tổng 22 -> ít nhất 2 lần ra mặt 6
Q.push(makeQ({
  part: 'P4', num: 2, topic: 'Xúc xắc & Nguyên lý cực trị', pts: 4,
  text: 'Bin tung một con xúc xắc 4 lần và nhận được tổng số chấm là 22. Hỏi Bin đã nhận được mặt 6 chấm ít nhất bao nhiêu lần?',
  options: ['A) 0', 'B) 1', 'C) 2', 'D) 3', 'E) 4'],
  answer: 'C',
  svg: svgWrap(600, 178,
    pill(300, 14, '4 lần tung xúc xắc có tổng = 22 chấm!', '#EEF2FF', '#A5B4FC', '#3730A3', 12.2) +
    [0, 1, 2, 3].map(i =>
      `<rect x="${120 + i * 96}" y="62" width="76" height="76" rx="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>
       <text x="${158 + i * 96}" y="110" text-anchor="middle" font-size="30" font-weight="900" fill="#2563EB">?</text>`
    ).join('') +
    `<text x="300" y="164" text-anchor="middle" font-size="13" font-weight="800" fill="#DC2626">Có ÍT NHẤT mấy lần ra mặt 6 chấm?</text>`
  ),
  explanation: 'Nếu 0 lần ra 6: max = 5×4 = 20 < 22. Nếu 1 lần ra 6: max = 6 + 5×3 = 21 < 22.\nVới 2 lần ra 6: 6 + 6 + 5 + 5 = 22 (đúng!).\nChọn C (2).'
}));

// P4 Q3: 1234 -> 3412 thì 5869 -> 6958
Q.push(makeQ({
  part: 'P4', num: 3, topic: 'Quy luật biến đổi số', pts: 3,
  text: 'Nếu 1234 đổi thành 3412 thì 5869 đổi thành số nào?',
  options: ['A) 6958', 'B) 9685', 'C) 8596', 'D) 5968', 'E) 6985'],
  answer: 'A',
  svg: svgWrap(600, 176,
    pill(300, 14, 'Quan sát cách đổi chỗ 2 cặp chữ số!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    `<text x="300" y="96" text-anchor="middle" font-size="28" font-weight="900" fill="#1E293B"><tspan fill="#2563EB">12</tspan><tspan fill="#DC2626">34</tspan>   ➜   <tspan fill="#DC2626">34</tspan><tspan fill="#2563EB">12</tspan></text>
     <text x="300" y="144" text-anchor="middle" font-size="28" font-weight="900" fill="#1E293B"><tspan fill="#2563EB">58</tspan><tspan fill="#DC2626">69</tspan>   ➜   <tspan fill="#D97706">?</tspan></text>`
  ),
  explanation: 'Đổi chỗ 2 chữ số đầu và 2 chữ số cuối: 58|69 → 69|58 = 6958.\nChọn A (6958).'
}));

// P4 Q4: 2 bạn gấp 4 hạc trong 5 phút -> 4 bạn, 10 phút = 16
Q.push(makeQ({
  part: 'P4', num: 4, topic: 'Bài toán tỉ lệ & Quy luật thời gian', pts: 3,
  text: 'Hai bạn gấp được 4 con hạc giấy trong 5 phút. Hỏi 4 bạn gấp được bao nhiêu con hạc giấy trong 10 phút? (Gấp nhanh như nhau.)',
  options: ['A) 8', 'B) 10', 'C) 12', 'D) 16', 'E) 20'],
  answer: 'D',
  svg: svgWrap(600, 176,
    pill(300, 14, '2 bạn • 5 phút = 4 hạc  ➜  4 bạn • 10 phút = ?', '#F0FDF4', '#86EFAC', '#166534', 12.2) +
    `<text x="300" y="112" text-anchor="middle" font-size="20" font-weight="900" fill="#166534">Số bạn × 2   &amp;   Thời gian × 2   ➜   Số hạc × ?</text>`
  ),
  explanation: '4 bạn gấp đôi 2 bạn nên trong 5 phút được 8 con. 10 phút gấp đôi 5 phút nên được 8 + 8 = 16 con.\nChọn D (16).'
}));

// P4 Q5: Mua gà 50k bán 60k, mua lại 70k bán 80k -> lãi 20 nghìn
Q.push(makeQ({
  part: 'P4', num: 5, topic: 'Toán thực tế & Tính lời lỗ', pts: 4,
  text: 'Mẹ mua một con gà giá 50 nghìn đồng rồi bán lại giá 60 nghìn đồng. Sau đó mẹ mua lại con gà đó giá 70 nghìn đồng rồi bán đi giá 80 nghìn đồng. Hỏi sau cả hai lần mua bán, mẹ lãi bao nhiêu tiền?',
  options: ['A) 0 đồng', 'B) 5 nghìn', 'C) 10 nghìn', 'D) 15 nghìn', 'E) 20 nghìn'],
  answer: 'E',
  svg: svgWrap(640, 184,
    pill(320, 14, 'Tính riêng tiền lãi từng lần mua – bán!', '#FFFBEB', '#FCD34D', '#92400E', 12.2) +
    card(44, 60, 250, 96, '#F0FDF4', '#86EFAC') +
    `<text x="169" y="92" text-anchor="middle" font-size="14" font-weight="900" fill="#166534">Lần 1</text>
     <text x="169" y="126" text-anchor="middle" font-size="15" font-weight="800" fill="#14532D">Mua 50k ➜ Bán 60k</text>` +
    card(346, 60, 250, 96, '#F0FDF4', '#86EFAC') +
    `<text x="471" y="92" text-anchor="middle" font-size="14" font-weight="900" fill="#166534">Lần 2</text>
     <text x="471" y="126" text-anchor="middle" font-size="15" font-weight="800" fill="#14532D">Mua 70k ➜ Bán 80k</text>`
  ),
  explanation: 'Lần 1 lãi: 60 − 50 = 10 nghìn. Lần 2 lãi: 80 − 70 = 10 nghìn.\nTổng lãi: 10 + 10 = 20 nghìn đồng.\nChọn E (20 nghìn).'
}));

// P4 Q6: 4 bạn An, Bình, Cường, Dũng làm vỡ cốc (1 bạn nói thật) -> Cường
// Check exact logical statements matching solution:
// If An broke: Cường & Dũng T (2T)
// If Bình broke: An, Cường, Dũng T (3T)
// If Cường broke: only Dũng T (1T) ✓
// If Dũng broke: Bình & Cường T (2T)
// Statements:
// - An: "Không phải An." (An:F, Bình:T, Cường:F, Dũng:F) -> wait let's check simple exact table:
//   Let An="Bình làm vỡ." (Bình->T, rest->F)
//   Let Bình="Dũng làm vỡ." (Dũng->T, rest->F)
//   Let Cường="Không phải Cường làm vỡ." (Cường->F, rest->T)
//   Let Dũng="Không phải Bình làm vỡ." (wait: An:T, Bình:F, Cường:T, Dũng:T) -> let's verify in node if needed, OR exact:
//   - An: "Bình làm vỡ." -> T only when Bình
//   - Bình: "Dũng làm vỡ." -> T only when Dũng
//   - Cường: "Không phải Cường làm vỡ." -> T when An, Bình, Dũng
//   - Dũng: "Không phải Dũng làm vỡ." -> T when An, Bình, Cường
//   Check counts of T:
//   - An broke: Cường, Dũng T = 2T ✓!
//   - Bình broke: An, Cường, Dũng T = 3T ✓!
//   - Cường broke: ONLY Dũng T = 1T ✓!
//   - Dũng broke: Bình, Cường T = 2T ✓!
//   EXACT 100% MATCH WITH ORIGINAL SOLUTION!
Q.push(makeQ({
  part: 'P4', num: 6, topic: 'Suy luận logic nói thật – nói dối', pts: 4,
  text: 'Một trong bốn bạn An, Bình, Cường, Dũng làm vỡ cốc:\n• An: "Bình làm vỡ."\n• Bình: "Dũng làm vỡ."\n• Cường: "Không phải Cường làm vỡ."\n• Dũng: "Không phải Dũng làm vỡ."\nBiết chỉ có ĐÚNG 1 bạn nói thật. Hỏi ai làm vỡ cốc?',
  options: ['A) An', 'B) Bình', 'C) Cường', 'D) Dũng', 'E) Không xác định được'],
  answer: 'C',
  svg: svgWrap(640, 198,
    pill(320, 12, 'Chỉ ĐÚNG 1 bạn nói thật — Ai đã làm vỡ chiếc cốc? 🥛', '#FFF1F2', '#FDA4AF', '#9F1239', 12) +
    [
      ['An', '"Bình làm vỡ."', 24],
      ['Bình', '"Dũng làm vỡ."', 176],
      ['Cường', '"Không phải tớ."', 328],
      ['Dũng', '"Không phải tớ."', 480]
    ].map(([n, q, x]) =>
      card(x, 56, 136, 114, '#FFFFFF', '#94A3B8', 12) +
      `<text x="${x + 68}" y="90" text-anchor="middle" font-size="15.5" font-weight="900" fill="#1E293B">${n}</text>
       <text x="${x + 68}" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">${q}</text>`
    ).join('')
  ),
  explanation: '• An vỡ: Cường & Dũng nói thật (2 bạn → loại).\n• Bình vỡ: An, Cường, Dũng nói thật (3 bạn → loại).\n• Cường vỡ: chỉ Dũng nói thật (đúng 1 bạn → thỏa mãn!).\n• Dũng vỡ: Bình & Cường nói thật (2 bạn → loại).\nChọn C (Cường).'
}));

// P4 Q7: Có bao nhiêu tháng có ngày 30? -> 11 tháng
Q.push(makeQ({
  part: 'P4', num: 7, topic: 'Lịch & Tư duy đọc kỹ đề', pts: 3,
  text: 'Một số tháng trong năm có 31 ngày. Hỏi có bao nhiêu tháng trong năm có ngày 30?',
  options: ['A) 1', 'B) 7', 'C) 10', 'D) 11', 'E) 12'],
  answer: 'D',
  svg: svgWrap(600, 168,
    pill(300, 14, 'Đọc kỹ đề: "có NGÀY 30" (không phải "có ĐÚNG 30 ngày"!)', '#FEF3C7', '#F59E0B', '#92400E', 11.8) +
    `<text x="300" y="106" text-anchor="middle" font-size="22" font-weight="900" fill="#1E293B">T1, T2, T3, ..., T12  ➜  ? tháng có ngày 30</text>`
  ),
  explanation: 'Tháng 2 chỉ có 28 hoặc 29 ngày (không có ngày 30). 11 tháng còn lại (dù có 30 hay 31 ngày) đều có ngày 30!\nChọn D (11).'
}));

// P4 Q8: Que diêm xếp XIV -> 5 que
Q.push(makeQ({
  part: 'P4', num: 8, topic: 'Que diêm & Số La Mã', pts: 3,
  text: 'Hà dùng que diêm xếp số La Mã (số VI cần 3 que diêm). Hỏi để xếp số XIV, Hà cần bao nhiêu que diêm?',
  options: ['A) 3', 'B) 4', 'C) 5', 'D) 6', 'E) 7'],
  answer: 'C',
  svg: svgWrap(600, 178,
    pill(300, 14, 'Đếm số que diêm cần dùng để xếp từng chữ La Mã!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    `<text x="300" y="118" text-anchor="middle" font-size="56" font-weight="900" fill="#B45309">X   I   V</text>`
  ),
  explanation: 'X cần 2 que, I cần 1 que, V cần 2 que → 2 + 1 + 2 = 5 que diêm.\nChọn C (5).'
}));

// P4 Q9: Bầu lớp trưởng (An 10, Bình 8, Chi 5, còn 7 phiếu) -> An cần thêm ít nhất 3 phiếu
Q.push(makeQ({
  part: 'P4', num: 9, topic: 'Nguyên lý cực trị & Suy luận', pts: 5,
  text: 'Bầu lớp trưởng có 3 ứng viên: An (10 phiếu), Bình (8 phiếu), Chi (5 phiếu). Còn 7 phiếu chưa kiểm. Hỏi An cần thêm ít nhất bao nhiêu phiếu nữa để chắc chắn có nhiều phiếu nhất?',
  options: ['A) 2', 'B) 3', 'C) 4', 'D) 5', 'E) 6'],
  answer: 'B',
  svg: svgWrap(600, 188,
    pill(300, 12, 'Còn 7 phiếu chưa kiểm — An cần thêm ít nhất mấy phiếu để CHẮC CHẮN thắng?', '#EFF6FF', '#93C5FD', '#1E3A8A', 11.4) +
    [
      ['An', '10', '#DBEAFE', '#2563EB'],
      ['Bình', '8', '#F0FDF4', '#16A34A'],
      ['Chi', '5', '#FEF3C7', '#D97706']
    ].map(([n, v, bg, st], i) =>
      card(74 + i * 162, 58, 130, 96, bg, st, 12) +
      `<text x="${139 + i * 162}" y="92" text-anchor="middle" font-size="15" font-weight="900" fill="#1E293B">${n}</text>
       <text x="${139 + i * 162}" y="128" text-anchor="middle" font-size="22" font-weight="900" fill="${st}">${v} phiếu</text>`
    ).join('')
  ),
  explanation: '• Nếu An +2 (=12): 5 phiếu còn lại dồn hết cho Bình → Bình 13 > 12 (An thua).\n• Nếu An +3 (=13): Bình tối đa 8 + 4 = 12 < 13, Chi tối đa 5 + 4 = 9 < 13 (An chắc chắn thắng!).\nChọn B (3).'
}));

// P4 Q10: Anh 9 tuổi, em 5 tuổi, khi tổng = 20 -> anh 12 tuổi
Q.push(makeQ({
  part: 'P4', num: 10, topic: 'Bài toán tính tuổi', pts: 3,
  text: 'Năm nay anh 9 tuổi, em 5 tuổi. Hỏi khi tổng số tuổi của hai anh em là 20 tuổi thì anh bao nhiêu tuổi?',
  options: ['A) 9', 'B) 10', 'C) 11', 'D) 12', 'E) 13'],
  answer: 'D',
  svg: svgWrap(600, 174,
    pill(300, 14, 'Mỗi năm tổng số tuổi của 2 anh em tăng +2 tuổi!', '#F0FDF4', '#86EFAC', '#166534', 12.2) +
    `<text x="300" y="106" text-anchor="middle" font-size="20" font-weight="900" fill="#1E293B">Hiện nay: 9 + 5 = 14   ➜   Tương lai: Tổng = 20</text>`
  ),
  explanation: 'Cần tăng thêm 20 − 14 = 6 tuổi → sau 6 : 2 = 3 năm.\nKhi đó anh: 9 + 3 = 12 tuổi.\nChọn D (12).'
}));

// P4 Q11: Tháp số (20 trên đỉnh, đáy 3 | ? | 5) -> ? = 6
Q.push(makeQ({
  part: 'P4', num: 11, topic: 'Tháp số & Quy luật cộng', pts: 3,
  text: 'Trong tháp số dưới đây, mỗi ô bằng tổng hai ô ngay bên dưới nó. Hỏi số ở ô có dấu "?" là bao nhiêu?',
  options: ['A) 5', 'B) 6', 'C) 7', 'D) 8', 'E) 9'],
  answer: 'B',
  svg: svgWrap(600, 214,
    pill(300, 12, 'Mỗi ô trên = Tổng 2 ô ngay bên dưới nó!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    `<rect x="260" y="54" width="80" height="46" rx="10" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/><text x="300" y="84" text-anchor="middle" font-size="22" font-weight="900" fill="#1E3A8A">20</text>` +
    `<rect x="216" y="104" width="80" height="46" rx="10" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/>` +
    `<rect x="304" y="104" width="80" height="46" rx="10" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/>` +
    `<rect x="172" y="154" width="80" height="46" rx="10" fill="#FFFFFF" stroke="#334155" stroke-width="2"/><text x="212" y="184" text-anchor="middle" font-size="22" font-weight="900" fill="#0F172A">3</text>` +
    `<rect x="260" y="154" width="80" height="46" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2.4"/><text x="300" y="184" text-anchor="middle" font-size="22" font-weight="900" fill="#B45309">?</text>` +
    `<rect x="348" y="154" width="80" height="46" rx="10" fill="#FFFFFF" stroke="#334155" stroke-width="2"/><text x="388" y="184" text-anchor="middle" font-size="22" font-weight="900" fill="#0F172A">5</text>`
  ),
  explanation: 'Ô đỉnh = (3 + ?) + (? + 5) = 8 + 2 × ? = 20 → 2 × ? = 12 → ? = 6.\nThử lại: hàng giữa là 9 và 11; 9 + 11 = 20 (đúng!).\nChọn B (6).'
}));

// P4 Q12: Ngủ từ 9h tối đến 6h sáng -> 9 giờ
Q.push(makeQ({
  part: 'P4', num: 12, topic: 'Thời gian & Đồng hồ', pts: 3,
  text: 'Mai đi ngủ lúc 9 giờ tối và thức dậy lúc 6 giờ sáng hôm sau. Hỏi Mai đã ngủ bao nhiêu giờ?',
  options: ['A) 3 giờ', 'B) 9 giờ', 'C) 10 giờ', 'D) 12 giờ', 'E) 15 giờ'],
  answer: 'B',
  svg: svgWrap(600, 174,
    pill(300, 14, 'Tính qua mốc 12 giờ đêm!', '#EEF2FF', '#A5B4FC', '#3730A3', 12.2) +
    `<text x="300" y="108" text-anchor="middle" font-size="20" font-weight="900" fill="#1E293B">21:00 (9h tối)  ➜  24:00 (12h đêm)  ➜  06:00 (sáng)</text>`
  ),
  explanation: 'Từ 9h tối đến 12h đêm là 3 giờ. Từ 12h đêm đến 6h sáng là 6 giờ. Tổng: 3 + 6 = 9 giờ.\nChọn B (9 giờ).'
}));

// P4 Q13: Lưới 3x3 có 14 hình vuông
let sq13 = pill(320, 12, 'Lưới 3 × 3 — Đếm tất cả hình vuông mọi kích thước!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2);
for (let r = 0; r < 3; r++) {
  for (let c = 0; c < 3; c++) {
    sq13 += `<rect x="${245 + c * 50}" y="${52 + r * 50}" width="50" height="50" fill="${(r + c) % 2 === 0 ? '#DBEAFE' : '#FFFFFF'}" stroke="#1E3A8A" stroke-width="2"/>`;
  }
}
Q.push(makeQ({
  part: 'P4', num: 13, topic: 'Đếm hình học trên lưới ô vuông', pts: 3,
  text: 'Hình vuông lớn gồm 3 × 3 ô vuông nhỏ. Hỏi trên hình có tất cả bao nhiêu hình vuông?',
  options: ['A) 9', 'B) 10', 'C) 12', 'D) 13', 'E) 14'],
  answer: 'E',
  svg: svgWrap(640, 224, sq13),
  explanation: 'Cỡ 1×1: 9 hình | Cỡ 2×2: 4 hình | Cỡ 3×3: 1 hình. Tổng = 9 + 4 + 1 = 14 hình vuông.\nChọn E (14).'
}));

// P4 Q14: Gà và chó (6 đầu, 16 chân) -> 2 con chó
Q.push(makeQ({
  part: 'P4', num: 14, topic: 'Giả thiết tạm (Gà & Chó)', pts: 3,
  text: 'Trong sân có một số gà và chó. Bin đếm được tất cả 6 cái đầu và 16 cái chân. Hỏi trong sân có bao nhiêu con chó?',
  options: ['A) 1', 'B) 2', 'C) 3', 'D) 4', 'E) 5'],
  answer: 'B',
  svg: svgWrap(600, 174,
    pill(300, 14, 'Tổng: 6 cái đầu • 16 cái chân (Gà 2 chân, Chó 4 chân)', '#FFFBEB', '#FCD34D', '#92400E', 12) +
    `<text x="300" y="108" text-anchor="middle" font-size="28">🐔 + 🐶 = 6 con   |   Tổng 16 chân</text>`
  ),
  explanation: 'Giả sử cả 6 con đều là gà → 6 × 2 = 12 chân, hụt 16 − 12 = 4 chân. Mỗi chó hơn gà 2 chân → số chó = 4 : 2 = 2 con.\nChọn B (2).'
}));

// P4 Q15: Đổi tờ 5k thành 1k & 2k -> 3 cách
Q.push(makeQ({
  part: 'P4', num: 15, topic: 'Đếm & Liệt kê tổ hợp', pts: 3,
  text: 'Có bao nhiêu cách đổi một tờ tiền 5 nghìn đồng thành các tờ 1 nghìn đồng và 2 nghìn đồng? (Có thể chỉ dùng 1 loại tờ tiền.)',
  options: ['A) 1', 'B) 2', 'C) 3', 'D) 4', 'E) 5'],
  answer: 'C',
  svg: svgWrap(600, 174,
    pill(300, 14, 'Đổi 5.000đ bằng các tờ 1.000đ và 2.000đ!', '#F0FDF4', '#86EFAC', '#166534', 12.2) +
    `<text x="300" y="108" text-anchor="middle" font-size="22" font-weight="900" fill="#166534">5k  =  ? × 2k  +  ? × 1k</text>`
  ),
  explanation: '• Cách 1: 0 tờ 2k + 5 tờ 1k\n• Cách 2: 1 tờ 2k + 3 tờ 1k\n• Cách 3: 2 tờ 2k + 1 tờ 1k.\nTổng cộng 3 cách.\nChọn C (3).'
}));

// P4 Q16: Kiến đi trên lưới 2×2 từ A đến B -> 6 đường
let g16 = pill(300, 12, 'Chỉ đi SANG PHẢI (→) hoặc LÊN TRÊN (↑) từ A đến B!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12);
for (let r = 0; r < 2; r++) {
  for (let c = 0; c < 2; c++) {
    g16 += `<rect x="${220 + c * 80}" y="${58 + r * 62}" width="80" height="62" fill="#FFFFFF" stroke="#334155" stroke-width="2.2"/>`;
  }
}
g16 += `<circle cx="220" cy="182" r="14" fill="#2563EB"/><text x="220" y="187" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">A</text>
        <circle cx="380" cy="58" r="14" fill="#16A34A"/><text x="380" y="63" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">B</text>`;
Q.push(makeQ({
  part: 'P4', num: 16, topic: 'Đếm đường đi trên lưới', pts: 3,
  text: 'Chú kiến đi theo các đường kẻ lưới 2 × 2 từ điểm A (góc dưới trái) đến điểm B (góc trên phải). Mỗi bước chỉ đi sang phải hoặc lên trên. Hỏi có bao nhiêu đường đi khác nhau?',
  options: ['A) 2', 'B) 3', 'C) 4', 'D) 5', 'E) 6'],
  answer: 'E',
  svg: svgWrap(600, 212, g16),
  explanation: 'Phải đi 2 bước Phải (P) và 2 bước Lên (L): PPLL, PLPL, PLLP, LPPL, LPLP, LLPP → đúng 6 đường đi.\nChọn E (6).'
}));

// P4 Q17: Ốc sên leo cột 10m (ngày +3m, đêm -2m) -> ngày thứ 8
Q.push(makeQ({
  part: 'P4', num: 17, topic: 'Bài toán quy luật & Bẫy cuối cùng', pts: 3,
  text: 'Một chú ốc sên bò lên cái cột cao 10 m. Ban ngày leo lên 3 m, ban đêm tụt xuống 2 m. Hỏi đến ngày thứ mấy ốc lên tới đỉnh cột?',
  options: ['A) 4', 'B) 5', 'C) 6', 'D) 7', 'E) 8'],
  answer: 'E',
  svg: svgWrap(600, 178,
    pill(300, 14, 'Cột cao 10 m • Ngày +3 m, Đêm −2 m (Chạm đỉnh là thoát!)', '#F0FDF4', '#86EFAC', '#166534', 12) +
    `<text x="300" y="108" text-anchor="middle" font-size="24" font-weight="900" fill="#15803D">🐌   Hết đêm 7: ở 7 m  ➜  Ngày 8: +3 m = 10 m!</text>`
  ),
  explanation: 'Sau mỗi ngày đêm ốc lên 1 m. Hết đêm 7 ốc ở mức 7 m. Ban ngày thứ 8 ốc leo thêm 3 m đạt 10 m — lên tới đỉnh không tụt nữa!\nChọn E (8).'
}));

// P4 Q18: Xếp hàng dọc: thứ 5 từ đầu, thứ 7 từ cuối -> 11 bạn
Q.push(makeQ({
  part: 'P4', num: 18, topic: 'Bài toán xếp hàng & thứ tự', pts: 3,
  text: 'Các bạn xếp thành một hàng dọc. Lan đứng thứ 5 tính từ đầu hàng và đứng thứ 7 tính từ cuối hàng. Hỏi hàng có bao nhiêu bạn?',
  options: ['A) 7', 'B) 9', 'C) 10', 'D) 11', 'E) 12'],
  answer: 'D',
  svg: svgWrap(600, 172,
    pill(300, 14, 'Đừng đếm Lan hai lần!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    `<text x="300" y="106" text-anchor="middle" font-size="18" font-weight="900" fill="#1E293B">4 bạn trước  +  Lan  +  6 bạn sau  =  ?</text>`
  ),
  explanation: 'Tổng số bạn = 5 + 7 − 1 = 11 (bạn).\nChọn D (11).'
}));

// P4 Q19: Hộp 5 tất đỏ + 4 tất xanh -> lấy ít nhất 3 chiếc để chắc chắn có 2 chiếc cùng màu
Q.push(makeQ({
  part: 'P4', num: 19, topic: 'Nguyên lý Dirichlet (Trường hợp xấu nhất)', pts: 3,
  text: 'Trong hộp có 5 chiếc tất đỏ và 4 chiếc tất xanh. Không nhìn vào hộp, Bin phải lấy ra ít nhất bao nhiêu chiếc tất để chắc chắn có 2 chiếc cùng màu?',
  options: ['A) 2', 'B) 3', 'C) 4', 'D) 5', 'E) 6'],
  answer: 'B',
  svg: svgWrap(600, 182,
    pill(300, 14, 'Hộp kín gồm 5 tất ĐỎ + 4 tất XANH (không nhìn!)', '#FFF1F2', '#FDA4AF', '#9F1239', 12.2) +
    `<rect x="130" y="60" width="340" height="94" rx="16" fill="#F8FAFC" stroke="#475569" stroke-width="2.2"/>
     <text x="230" y="114" text-anchor="middle" font-size="17" font-weight="900" fill="#DC2626">🧦 × 5 ĐỎ</text>
     <text x="370" y="114" text-anchor="middle" font-size="17" font-weight="900" fill="#2563EB">🧦 × 4 XANH</text>`
  ),
  explanation: 'Trường hợp xấu nhất khi lấy 2 chiếc là 1 đỏ + 1 xanh. Chiếc thứ 3 chắc chắn trùng màu với 1 trong 2 chiếc trước!\nChọn B (3).'
}));

// P4 Q20: Na, Bin, Tũn mặc áo đỏ/xanh/vàng -> Tũn mặc đỏ
Q.push(makeQ({
  part: 'P4', num: 20, topic: 'Suy luận loại trừ', pts: 3,
  text: 'Ba bạn Na, Bin, Tũn mặc áo đỏ, xanh, vàng (mỗi bạn 1 màu). Na không mặc đỏ. Bin không mặc đỏ và không mặc xanh. Hỏi Tũn mặc áo màu gì?',
  options: ['A) Màu đỏ', 'B) Màu xanh', 'C) Màu vàng', 'D) Màu trắng', 'E) Không xác định được'],
  answer: 'A',
  svg: svgWrap(600, 174,
    pill(300, 14, 'Dùng phương pháp loại trừ từng người!', '#EFF6FF', '#93C5FD', '#1E3A8A', 12.2) +
    `<text x="300" y="108" text-anchor="middle" font-size="16" font-weight="800" fill="#1E293B">Bin ≠ Đỏ, Xanh   •   Na ≠ Đỏ   ➜   Tũn = ?</text>`
  ),
  explanation: 'Bin không mặc đỏ, không mặc xanh → Bin mặc vàng. Na không mặc đỏ (và vàng đã của Bin) → Na mặc xanh. Còn lại Tũn mặc áo đỏ.\nChọn A (Màu đỏ).'
}));

console.log(`Built ${Q.length} IKMC Level 2 Drive P3+P4 questions (P3: ${Q.filter(q => q.id.includes('-P3-')).length}, P4: ${Q.filter(q => q.id.includes('-P4-')).length}).`);

const targetPath = path.join(__dirname, '..', 'kangaroo_data.js');
let code = fs.readFileSync(targetPath, 'utf8');

// Idempotent replace
code = code.replace(/,\s*drive_l2_p3p4:\s*\[[\s\S]*?\](?=\s*\n\};)/, '');
code = code.replace(/\s*\.\.\.KANGAROO_SVG_BASE\.drive_l2_p3p4,?\s*/g, '\n    ');

const serialized = JSON.stringify(Q);
const baseCloseRe = /(\n\};)/;
if (!baseCloseRe.test(code)) throw new Error('Could not find closing }; of KANGAROO_SVG_BASE');
code = code.replace(baseCloseRe, `,\n  drive_l2_p3p4: ${serialized}$1`);

const poolRe = /(\.\.\.KANGAROO_SVG_BASE\.drive_l2_p1p2)/;
if (!poolRe.test(code)) throw new Error('Could not find drive_l2_p1p2 in level3_4 pool');
code = code.replace(poolRe, `$1,\n    ...KANGAROO_SVG_BASE.drive_l2_p3p4`);

fs.writeFileSync(targetPath, code, 'utf8');
console.log('✓ Updated kangaroo_data.js with P3+P4 successfully!');
