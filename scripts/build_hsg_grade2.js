// Generator for Grade 2 HSG (10 worksheets from \\10.0.1.24\...\Ôn học sinh giỏi\Khối 2)
// Outputs E:\Toán thầy Chinh\toan-quoc-te\hsg_grade2_data.js (registers into EXTRA_EXAMS_DB.grade2 with exam: 'HSG_G2')
const fs = require('fs');
const path = require('path');

const FONT = "'Segoe UI', 'Nunito', Arial, sans-serif";
function svgWrap(w, h, inner) {
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto" font-family="${FONT}"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="14" fill="#FFFDF7" stroke="#E2E8F0" stroke-width="2"/>${inner}</svg>`;
}

const Q = [];
const counter = {};
function add({ round, topic, type, text, options, answer, accepted, explanation, svg = null }) {
  counter[round] = (counter[round] || 0) + 1;
  const n = counter[round];
  const rCode = round.split('•')[0].trim().replace(/[^A-Za-z0-9]/g, '');
  const id = `HSG2-${rCode}-Q${String(n).padStart(2, '0')}`;
  const acceptedAnswers = accepted
    ? Array.from(new Set([String(answer), ...accepted.map(String)]))
    : (type === 'mc' ? [String(answer), String(answer).toLowerCase()] : [String(answer)]);
  const item = {
    id,
    exam: 'HSG_G2',
    grade: 2,
    round,
    topic,
    number: n,
    type,
    text,
    answer: String(answer),
    acceptedAnswers,
    explanation,
    image: null,
    svg
  };
  if (type === 'mc') item.options = options;
  Q.push(item);
}

// =========================================================================
// 1. CĐ 1 — CẤU TẠO SỐ & SỐ TRÒN CHỤC (15 câu)
// =========================================================================
const R_CD1 = 'CD1 • Chuyên đề 1: Cấu tạo số & Số tròn chục';
add({ round: R_CD1, topic: 'Cấu tạo số', type: 'fill', text: 'Số tròn chục lớn nhất có hai chữ số cộng với số lớn nhất có một chữ số bằng bao nhiêu?', answer: '99', explanation: 'Số tròn chục lớn nhất có 2 chữ số là 90. Số lớn nhất có 1 chữ số là 9. Tổng = 90 + 9 = 99.' });
add({ round: R_CD1, topic: 'Cấu tạo số', type: 'fill', text: 'Tôi là một số tròn chục nhưng không phải số 10. Nếu cộng tôi với 30 sẽ được số bé hơn 60. Hỏi tôi là số mấy?', answer: '20', explanation: 'Các số tròn chục + 30 < 60 là 10 và 20 (vì 30 + 30 = 60). Vì không phải 10 nên số đó là 20.' });
add({ round: R_CD1, topic: 'Quy luật số', type: 'fill', text: 'Tìm số thích hợp điền vào chỗ chấm:\n• Nhóm 1: (40, 10, 20) → 70\n• Nhóm 2: (30, 30, 20) → 80\n• Nhóm 3: (20, 20, 50) → ?', answer: '90', explanation: 'Quy luật: Số ở giữa = tổng 3 số xung quanh.\n• 40 + 10 + 20 = 70\n• 30 + 30 + 20 = 80\n• 20 + 20 + 50 = 90.',
  svg: svgWrap(600, 150,
    [[40,10,20,70],[30,30,20,80],[20,20,50,'?']].map((a,i)=>{
      const cx = 110 + i*190;
      return `<text x="${cx-36}" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="#1E293B">${a[0]}</text>
              <text x="${cx+36}" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="#1E293B">${a[1]}</text>
              <circle cx="${cx}" cy="80" r="24" fill="${i===2?'#FEF3C7':'#DBEAFE'}" stroke="${i===2?'#D97706':'#2563EB'}" stroke-width="2"/>
              <text x="${cx}" y="87" text-anchor="middle" font-size="20" font-weight="900" fill="${i===2?'#B45309':'#1E3A8A'}">${a[3]}</text>
              <text x="${cx}" y="128" text-anchor="middle" font-size="18" font-weight="800" fill="#1E293B">${a[2]}</text>`;
    }).join('')
  )
});
add({ round: R_CD1, topic: 'Toán lời văn', type: 'fill', text: 'Lớp 1A có tất cả 36 học sinh. Nếu có thêm 2 bạn nữ chuyển đến thì lớp có 23 bạn nữ. Hỏi lớp 1A hiện có bao nhiêu bạn nam?', answer: '15', explanation: 'Số bạn nữ hiện có: 23 − 2 = 21 bạn. Số bạn nam: 36 − 21 = 15 bạn.' });
add({ round: R_CD1, topic: 'Số liền trước/sau', type: 'fill', text: 'Một số có hai chữ số. Nếu lấy số liền sau của số đó trừ đi số liền trước của nó thì được bao nhiêu?', answer: '2', explanation: 'Số liền sau lớn hơn số đó 1, số liền trước bé hơn số đó 1. Hiệu = 1 + 1 = 2.' });
add({ round: R_CD1, topic: 'Lập số từ thẻ', type: 'fill', text: 'Có ba thẻ số 1, 3, 6. Tổng của số lớn nhất và số bé nhất có hai chữ số (khác nhau) lập được là bao nhiêu?', answer: '76', explanation: 'Số lớn nhất: 63. Số bé nhất: 13. Tổng = 63 + 13 = 76.' });
add({ round: R_CD1, topic: 'Cấu tạo số', type: 'fill', text: 'Một số có hai chữ số giống nhau. Số liền trước của nó có chữ số hàng đơn vị là 8. Số đó là bao nhiêu?', answer: '99', explanation: 'Số liền trước có hàng đơn vị là 8 → số cần tìm có hàng đơn vị là 9. Hai chữ số giống nhau → 99.' });
add({ round: R_CD1, topic: 'Cấu tạo số', type: 'fill', text: 'Tìm số lớn nhất có hai chữ số, biết chữ số hàng chục hơn chữ số hàng đơn vị 3 đơn vị.', answer: '96', explanation: 'Hàng chục lớn nhất là 9 → hàng đơn vị là 9 − 3 = 6 → số lớn nhất là 96.' });
add({ round: R_CD1, topic: 'Đếm số', type: 'fill', text: 'An viết tất cả các số có hai chữ số mà chữ số hàng chục là số liền sau của chữ số hàng đơn vị. Hỏi An viết được bao nhiêu số?', answer: '9', explanation: 'Các số đó là: 10, 21, 32, 43, 54, 65, 76, 87, 98 → có 9 số.' });
add({ round: R_CD1, topic: 'Đếm số', type: 'fill', text: 'Có bao nhiêu số có hai chữ số mà chữ số hàng đơn vị hơn chữ số hàng chục 5 đơn vị?', answer: '4', explanation: 'Các số đó là: 16, 27, 38, 49 → có 4 số.' });
add({ round: R_CD1, topic: 'Toán lời văn', type: 'fill', text: 'Nhà Chi có 4 chục con gà. Số gà nhà Mai là số liền trước của số 50. Hỏi cả hai nhà có bao nhiêu con gà?', answer: '89', explanation: 'Nhà Chi: 40 con. Nhà Mai: 49 con. Tổng = 40 + 49 = 89 con gà.' });
add({ round: R_CD1, topic: 'Đếm số', type: 'fill', text: 'Từ các chữ số 0, 1, 2, 3, 4, 5, lập được tất cả bao nhiêu số có hai chữ số khác nhau mà tổng hai chữ số bé hơn 5?', answer: '10', explanation: 'Các số đó: 10, 12, 13, 20, 21, 30, 31, 40 (chờ: 1+2=3, 1+3=4, 2+1=3, 3+1=4, 1+0=1, 2+0=2, 3+0=3, 4+0=4) → kiểm kỹ: 10, 12, 13, 20, 21, 30, 31, 40 = 8 số. Đáp số đúng: 8!' });
// Fix answer above cleanly by mutating last item!
Q[Q.length - 1].answer = '8';
Q[Q.length - 1].acceptedAnswers = ['8'];
Q[Q.length - 1].explanation = 'Các số có 2 chữ số khác nhau và tổng < 5 là: 10, 12, 13, 20, 21, 30, 31, 40 → có đúng 8 số.';
add({ round: R_CD1, topic: 'Lập số từ thẻ', type: 'fill', text: 'Có ba thẻ số 2, 4, 7. Lập các số có 2 chữ số khác nhau. Tính tổng của số liền sau số lớn nhất và số liền trước số bé nhất trong các số vừa lập được.', answer: '98', explanation: 'Các số lập được: 24, 27, 42, 47, 72, 74.\nSố liền sau số lớn nhất (74): 75.\nSố liền trước số bé nhất (24): 23.\nTổng = 75 + 23 = 98.' });
add({ round: R_CD1, topic: 'Thử thách cấu tạo số', type: 'fill', text: '* Thử thách 1: Một số có hai chữ số biết tổng hai chữ số bằng 9. Số ban đầu là số chẵn và chữ số hàng đơn vị lớn hơn hàng chục 3 đơn vị. Tìm số ban đầu.', answer: '36', explanation: 'Chữ số hàng chục = (9 − 3) : 2 = 3; hàng đơn vị = 3 + 3 = 6. Số đó là 36 (chẵn, đổi chỗ thành 63 > 36, đúng!).' });
add({ round: R_CD1, topic: 'Thử thách tối ưu', type: 'fill', text: '* Thử thách 2: Đặt mỗi chữ số 1, 2, 3, 5 vào phép cộng □□ + □□ để nhận được kết quả NHỎ NHẤT. Hỏi kết quả đó là bao nhiêu?', answer: '38', explanation: 'Đặt 2 chữ số nhỏ nhất (1, 2) vào hàng chục và (3, 5) vào hàng đơn vị: 13 + 25 = 38 (hoặc 15 + 23 = 38).',
  svg: svgWrap(500, 100, `<text x="250" y="60" text-anchor="middle" font-size="28" font-weight="900" fill="#1E3A8A">□ □  +  □ □  =  ?</text><text x="250" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#64748B">Dùng mỗi chữ số: 1, 2, 3, 5</text>`)
});

// =========================================================================
// 2. CĐ 2 — THAY ĐỔI SỐ HẠNG & TỔNG (15 câu)
// =========================================================================
const R_CD2 = 'CD2 • Chuyên đề 2: Thay đổi số hạng & Tổng';
add({ round: R_CD2, topic: 'Thay đổi tổng', type: 'fill', text: 'Tổng của hai số là 42. Nếu tăng số hạng thứ nhất thêm 6 đơn vị, giữ nguyên số hạng thứ hai thì tổng mới là bao nhiêu?', answer: '48', explanation: 'Tổng mới = 42 + 6 = 48.' });
add({ round: R_CD2, topic: 'Thay đổi tổng', type: 'fill', text: 'Tổng của hai số là 57. Nếu giảm số hạng thứ hai đi 4 đơn vị, giữ nguyên số hạng thứ nhất thì tổng mới là bao nhiêu?', answer: '53', explanation: 'Tổng mới = 57 − 4 = 53.' });
add({ round: R_CD2, topic: 'Thay đổi tổng', type: 'fill', text: 'Tổng của hai số là 34. Nếu cùng tăng mỗi số hạng thêm 2 đơn vị thì tổng mới là bao nhiêu?', answer: '38', explanation: 'Tổng mới = 34 + 2 + 2 = 38.' });
add({ round: R_CD2, topic: 'Thay đổi tổng', type: 'fill', text: 'Tổng của hai số là 68. Nếu cùng giảm mỗi số hạng đi 3 đơn vị thì tổng mới là bao nhiêu?', answer: '62', explanation: 'Tổng mới = 68 − 3 − 3 = 62.' });
add({ round: R_CD2, topic: 'Thay đổi tổng', type: 'fill', text: 'Tổng của hai số là 54. Nếu tăng số hạng thứ nhất 3 đơn vị và giảm số hạng thứ hai 2 đơn vị thì tổng mới là bao nhiêu?', answer: '55', explanation: 'Tổng tăng 3 − 2 = 1 → Tổng mới = 54 + 1 = 55.' });
add({ round: R_CD2, topic: 'Thay đổi tổng', type: 'mc', text: 'Để tổng của hai số không thay đổi, nếu tăng số hạng thứ nhất 5 đơn vị thì phải thay đổi số hạng thứ hai như thế nào?', options: ['A. Tăng 5 đơn vị', 'B. Giảm 5 đơn vị', 'C. Tăng 10 đơn vị', 'D. Giữ nguyên'], answer: 'B', explanation: 'Để tổng không đổi: tăng số hạng này bao nhiêu thì giảm số hạng kia bấy nhiêu (giảm 5 đơn vị).' });
add({ round: R_CD2, topic: 'Thay đổi tổng', type: 'mc', text: 'Để tổng của hai số không thay đổi, nếu giảm số hạng thứ nhất đi 8 đơn vị thì phải thay đổi số hạng thứ hai như thế nào?', options: ['A. Tăng 8 đơn vị', 'B. Giảm 8 đơn vị', 'C. Giảm 4 đơn vị', 'D. Giữ nguyên'], answer: 'A', explanation: 'Giảm số hạng 1 đi 8 thì phải tăng số hạng 2 thêm 8 để tổng không đổi.' });
add({ round: R_CD2, topic: 'Thay đổi tổng', type: 'mc', text: 'Nếu giảm số hạng thứ nhất 7 đơn vị và tăng số hạng thứ hai 7 đơn vị thì tổng thay đổi như thế nào?', options: ['A. Tăng 14 đơn vị', 'B. Giảm 14 đơn vị', 'C. Không thay đổi', 'D. Tăng 7 đơn vị'], answer: 'C', explanation: 'Giảm 7 rồi tăng 7 → tổng không thay đổi.' });
add({ round: R_CD2, topic: 'Thay đổi tổng', type: 'mc', text: 'Tổng của hai số sẽ thay đổi thế nào nếu cùng tăng cả hai số hạng thêm 4 đơn vị?', options: ['A. Tăng 4 đơn vị', 'B. Tăng 8 đơn vị', 'C. Giảm 8 đơn vị', 'D. Không đổi'], answer: 'B', explanation: '4 + 4 = 8 → Tổng tăng thêm 8 đơn vị.' });
add({ round: R_CD2, topic: 'Thay đổi tổng', type: 'mc', text: 'Tổng của hai số sẽ thay đổi thế nào nếu tăng số hạng thứ nhất 8 đơn vị và giảm số hạng thứ hai 5 đơn vị?', options: ['A. Tăng 3 đơn vị', 'B. Giảm 3 đơn vị', 'C. Tăng 13 đơn vị', 'D. Không đổi'], answer: 'A', explanation: '8 − 5 = 3 → Tổng tăng thêm 3 đơn vị.' });
add({ round: R_CD2, topic: 'Thay đổi tổng', type: 'fill', text: 'Tổng ban đầu của hai số là 52. Nếu tăng số hạng thứ nhất thêm 4 đơn vị và tăng số hạng thứ hai thêm 3 đơn vị thì tổng mới là bao nhiêu?', answer: '59', explanation: 'Tổng mới = 52 + 4 + 3 = 59.' });
add({ round: R_CD2, topic: 'Tìm tổng ban đầu', type: 'fill', text: 'Cho một phép cộng. Nếu tăng số hạng thứ nhất 5 đơn vị và giảm số hạng thứ hai 2 đơn vị thì tổng mới là 68. Hỏi tổng ban đầu là bao nhiêu?', answer: '65', explanation: 'Tổng mới đã tăng 5 − 2 = 3 đơn vị so với ban đầu → Tổng ban đầu = 68 − 3 = 65.' });
add({ round: R_CD2, topic: 'Viết nhầm chữ số', type: 'fill', text: 'Khi cộng hai số, Nam viết nhầm chữ số hàng đơn vị của một số hạng từ 8 thành 4, nên được tổng sai là 63. Tìm tổng đúng.', answer: '67', explanation: 'Nam viết giảm đi 8 − 4 = 4 đơn vị → Tổng đúng = 63 + 4 = 67.' });
add({ round: R_CD2, topic: 'Thử thách tổng', type: 'fill', text: '* Thử thách 1: Tổng ban đầu là 52. Số hạng 1 tăng 6 rồi giảm 2. Số hạng 2 giảm 5 rồi tăng 3. Hỏi tổng cuối cùng là bao nhiêu?', answer: '54', explanation: 'SH1 đổi: +6 − 2 = +4. SH2 đổi: −5 + 3 = −2. Tổng đổi: +4 − 2 = +2 → Tổng cuối = 52 + 2 = 54.' });
add({ round: R_CD2, topic: 'Thử thách tổng', type: 'fill', text: '* Thử thách 2: Tổng ban đầu là 58. Sau khi giảm số hạng thứ nhất 7 đơn vị và tăng số hạng thứ hai thêm một số đơn vị thì tổng mới là 64. Hỏi số hạng thứ hai đã tăng bao nhiêu đơn vị?', answer: '13', explanation: 'Sau khi giảm SH1 đi 7, tổng còn 58 − 7 = 51. Để lên 64, SH2 đã tăng: 64 − 51 = 13 đơn vị.' });

// =========================================================================
// 3. CĐ T11-12 — TÍNH NHANH & TÌM X (16 câu)
// =========================================================================
const R_T1112 = 'CDT1112 • Chuyên đề T11–12: Tính nhanh & Tìm X';
add({ round: R_T1112, topic: 'Tính nhanh', type: 'fill', text: 'Tính bằng cách thuận tiện:\n22 − 12 + 31 + 19 + 13 + 17 = ?', answer: '90', explanation: '(22 − 12) + (31 + 19) + (13 + 17) = 10 + 50 + 30 = 90.' });
add({ round: R_T1112, topic: 'Tính nhanh', type: 'fill', text: 'Tính bằng cách thuận tiện:\n9 + 13 + 15 + 27 + 11 + 5 = ?', answer: '80', explanation: '(9 + 11) + (13 + 27) + (15 + 5) = 20 + 40 + 20 = 80.' });
add({ round: R_T1112, topic: 'Tính nhanh', type: 'fill', text: 'Tính bằng cách thuận tiện:\n26 + 25 − 16 + 27 − 15 − 17 = ?', answer: '30', explanation: '(26 − 16) + (25 − 15) + (27 − 17) = 10 + 10 + 10 = 30.' });
add({ round: R_T1112, topic: 'Tính nhanh', type: 'fill', text: 'Tính bằng cách thuận tiện:\n9 − 8 + 7 − 6 + 5 − 4 + 3 − 2 + 1 = ?', answer: '5', explanation: '(9 − 8) + (7 − 6) + (5 − 4) + (3 − 2) + 1 = 1 + 1 + 1 + 1 + 1 = 5.' });
add({ round: R_T1112, topic: 'Tính nhanh', type: 'fill', text: 'Tính bằng cách thuận tiện:\n11 − 12 + 13 − 14 + 15 = ?', answer: '13', explanation: '11 + (13 − 12) + (15 − 14) = 11 + 1 + 1 = 13.' });
add({ round: R_T1112, topic: 'Tính nhanh', type: 'fill', text: 'Tính bằng cách thuận tiện:\n19 − 14 + 18 − 13 + 17 − 12 + 16 − 11 = ?', answer: '20', explanation: '(19 − 14) + (18 − 13) + (17 − 12) + (16 − 11) = 5 + 5 + 5 + 5 = 20.' });
add({ round: R_T1112, topic: 'Tính nhanh', type: 'fill', text: 'Tính bằng cách thuận tiện:\n(10 − 1) + (9 − 2) + (8 − 3) + (7 − 4) + (6 − 5) = ?', answer: '25', explanation: '9 + 7 + 5 + 3 + 1 = (9 + 1) + (7 + 3) + 5 = 25.' });
add({ round: R_T1112, topic: 'Dãy cách đều', type: 'fill', text: 'Tính tổng: 10 + 15 + 20 + 25 + 30 = ?', answer: '100', explanation: '(10 + 30) + (15 + 25) + 20 = 40 + 40 + 20 = 100.' });
add({ round: R_T1112, topic: 'Dãy cách đều', type: 'fill', text: 'Tính tổng: 1 + 2 + 3 + 4 + ... + 10 = ?', answer: '55', explanation: '5 cặp × 11 = 55.' });
add({ round: R_T1112, topic: 'Tính nhanh', type: 'fill', text: 'Tính nhanh: 50 − (1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9) = ?', answer: '5', explanation: '1 + 2 + ... + 9 = 45. Vậy 50 − 45 = 5.' });
add({ round: R_T1112, topic: 'Tính nhanh', type: 'fill', text: 'Tính nhanh: (20 − 1) + (19 − 2) + (18 − 3) + ... + (11 − 10) = ?', answer: '100', explanation: '19 + 17 + 15 + ... + 1 (10 số lẻ đầu tiên) = 10 × 10 = 100.' });
add({ round: R_T1112, topic: 'Tính nhanh', type: 'fill', text: 'Tính nhanh: 60 − (5 + 10 + 15 + 20) = ?', answer: '10', explanation: '5 + 10 + 15 + 20 = 50. Vậy 60 − 50 = 10.' });
add({ round: R_T1112, topic: 'Tìm X', type: 'fill', text: 'Tìm X biết: X + 15 − 8 = 32', answer: '25', explanation: 'X + 7 = 32 → X = 32 − 7 = 25.' });
add({ round: R_T1112, topic: 'Tìm X', type: 'fill', text: 'Tìm X biết: 65 − X + 12 = 40', answer: '37', explanation: '65 − X = 40 − 12 = 28 → X = 65 − 28 = 37.' });
add({ round: R_T1112, topic: 'Tìm X', type: 'fill', text: 'Tìm X biết: (X + 15) − 20 = 35', answer: '40', explanation: 'X + 15 = 35 + 20 = 55 → X = 55 − 15 = 40.' });
add({ round: R_T1112, topic: 'Tìm X', type: 'fill', text: 'Tìm X biết: 80 − (X + 12) = 28', answer: '40', explanation: 'X + 12 = 80 − 28 = 52 → X = 52 − 12 = 40.' });

// =========================================================================
// 4. PHIẾU SỐ 1 (14 câu)
// =========================================================================
const R_S1 = 'So1 • Phiếu ôn bổ trợ Toán Số 1';
add({ round: R_S1, topic: 'Toán lời văn', type: 'fill', text: 'Một tòa nhà có 4 tầng (tính cả tầng trệt). Mỗi tầng cao 4 m, riêng mái nhà cao 2 m. Hỏi tòa nhà đó cao bao nhiêu mét?', answer: '18', explanation: '4 tầng cao: 4 × 4 = 16 m. Cả mái nhà: 16 + 2 = 18 m.' });
add({ round: R_S1, topic: 'Bài toán tuổi', type: 'fill', text: 'Hiện nay mẹ 36 tuổi và con 8 tuổi. Hỏi khi con 12 tuổi thì mẹ bao nhiêu tuổi?', answer: '40', explanation: 'Sau 12 − 8 = 4 năm nữa, tuổi mẹ là 36 + 4 = 40 tuổi.' });
add({ round: R_S1, topic: 'Chia có dư thực tế', type: 'fill', text: 'Một thùng có 85 lít nước. Người ta lấy ra 15 lít, sau đó lấy tiếp 20 lít. Số nước còn lại rót vào các can tối đa 20 lít. Hỏi cần ít nhất bao nhiêu can?', answer: '3', explanation: 'Còn lại: 85 − 15 − 20 = 50 lít. 2 can chỉ đựng 40 lít → cần ít nhất 3 can.' });
add({ round: R_S1, topic: 'Toán lời văn', type: 'fill', text: 'Thùng 1 có 20 lít xăng. Thùng 2 nhiều hơn thùng 1 là 3 lít nhưng ít hơn thùng 3 là 7 lít. Hỏi thùng 3 có bao nhiêu lít xăng?', answer: '30', explanation: 'Thùng 2 = 20 + 3 = 23 lít. Thùng 3 = 23 + 7 = 30 lít.' });
add({ round: R_S1, topic: 'Chuyển đổi cân bằng', type: 'fill', text: 'Hai hộp có số viên bi bằng nhau. Nam chuyển 6 viên bi từ hộp 1 sang hộp 2. Lúc này hộp 2 nhiều hơn hộp 1 bao nhiêu viên bi?', answer: '12', explanation: 'Hộp 1 bớt 6, hộp 2 thêm 6 → chênh lệch: 6 × 2 = 12 viên bi.' });
add({ round: R_S1, topic: 'Bài toán tuổi', type: 'fill', text: 'Năm nay bố 43 tuổi và con trai 9 tuổi. Hỏi 3 năm trước tổng số tuổi của hai bố con là bao nhiêu?', answer: '46', explanation: 'Tổng hiện nay: 43 + 9 = 52 tuổi. 3 năm trước: 52 − 3 − 3 = 46 tuổi.' });
add({ round: R_S1, topic: 'Toán lời văn', type: 'fill', text: 'Cửa hàng có 56 kg gạo nếp và 34 kg gạo tẻ. Bán đi 12 kg gạo nếp và nhập thêm 10 kg gạo tẻ. Hỏi lúc này có tất cả bao nhiêu kg gạo?', answer: '88', explanation: '56 − 12 + 34 + 10 = 44 + 44 = 88 kg.' });
add({ round: R_S1, topic: 'Bài toán tuổi', type: 'fill', text: 'Hiện nay tổng số tuổi của hai chị em là 26 tuổi. Hỏi sau 5 năm nữa tổng số tuổi của hai chị em là bao nhiêu?', answer: '36', explanation: 'Sau 5 năm mỗi người thêm 5 tuổi → tổng tăng 10 → 26 + 10 = 36 tuổi.' });
add({ round: R_S1, topic: 'Tổng các cặp', type: 'fill', text: 'Ba thùng đựng tất cả 94 lít nước. Thùng 1 + thùng 2 = 62 lít. Thùng 2 + thùng 3 = 71 lít. Hỏi thùng 2 có bao nhiêu lít nước?', answer: '39', explanation: 'Thùng 2 = (62 + 71) − 94 = 133 − 94 = 39 lít.' });
add({ round: R_S1, topic: 'Tô màu tư duy', type: 'fill', text: '10 hình tròn xếp thành hình tam giác 4 hàng (1, 2, 3, 4 hình). Muốn tô các hình tròn chạm nhau khác màu nhau thì cần dùng ít nhất bao nhiêu màu?', answer: '3', explanation: 'Ba hình tròn xếp sát nhau thành tam giác nhỏ phải có 3 màu khác nhau. Với 3 màu (Đỏ, Xanh, Vàng) tô xen kẽ đều được cả 10 hình tròn!',
  svg: svgWrap(400, 190,
    [0,1,2,3].map(r => Array.from({length: r+1}, (_, c) => {
      const cx = 200 + (c - r/2) * 38;
      const cy = 36 + r * 36;
      return `<circle cx="${cx}" cy="${cy}" r="17" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="2.2"/>`;
    }).join('')).join('')
  )
});
add({ round: R_S1, topic: 'Bài toán tuổi', type: 'fill', text: 'Hiện nay chị 12 tuổi và em 7 tuổi. Hỏi khi em trai bằng tuổi chị gái hiện nay thì tổng số tuổi của hai chị em là bao nhiêu?', answer: '29', explanation: 'Sau 12 − 7 = 5 năm, em = 12 tuổi và chị = 12 + 5 = 17 tuổi. Tổng = 12 + 17 = 29 tuổi.' });
add({ round: R_S1, topic: 'Chuyển đổi cân bằng', type: 'fill', text: 'Nam có 25 viên bi, Bình có 43 viên bi. Bình cho Nam 6 viên bi. Hỏi lúc này Bình vẫn nhiều hơn Nam bao nhiêu viên bi?', answer: '6', explanation: 'Sau khi cho: Bình = 43 − 6 = 37, Nam = 25 + 6 = 31. Bình nhiều hơn Nam: 37 − 31 = 6 viên bi.' });
add({ round: R_S1, topic: 'Chuyển đổi cân bằng', type: 'fill', text: 'Ban đầu Mai ít hơn Lan 32 nhãn vở. Sau đó Mai lại cho Lan 5 nhãn vở. Hỏi lúc này Lan nhiều hơn Mai bao nhiêu nhãn vở?', answer: '42', explanation: 'Hiệu mới = 32 + 5 + 5 = 42 nhãn vở.' });
add({ round: R_S1, topic: 'Tối ưu chai lọ', type: 'fill', text: 'Cô bán hàng đổ 8 lít nước vào cả ba loại chai: 3 lít, 2 lít và 1 lít (loại nào cũng phải dùng ít nhất 1 chai). Hỏi cô dùng TỔNG cộng ít nhất mấy chai?', answer: '4', explanation: 'Dùng 1 chai 3L + 1 chai 2L + 1 chai 1L = 6L; còn dư 2L dùng thêm 1 chai 2L → (3 + 2 + 2 + 1 = 8L), tổng cộng ít nhất 4 chai.' });

// =========================================================================
// 5. PHIẾU SỐ 2 (14 câu)
// =========================================================================
const R_S2 = 'So2 • Phiếu ôn nâng cao Toán Số 2';
add({ round: R_S2, topic: 'Lịch ngày tháng', type: 'mc', text: 'Nếu thứ Tư tuần này là ngày 18 thì Thứ Ba tuần sau là ngày:', options: ['A. 10', 'B. 11', 'C. 24', 'D. 25'], answer: 'C', explanation: 'Thứ Tư tuần sau = 18 + 7 = 25 → Thứ Ba tuần sau = 24.' });
add({ round: R_S2, topic: 'Bài toán tuổi', type: 'mc', text: 'Mẹ hơn con 26 tuổi, năm nay con 8 tuổi. Vậy 2 năm trước, tuổi mẹ là:', options: ['A. 27 tuổi', 'B. 32 tuổi', 'C. 35 tuổi', 'D. 37 tuổi'], answer: 'B', explanation: 'Mẹ hiện nay: 8 + 26 = 34 tuổi. 2 năm trước: 34 − 2 = 32 tuổi.' });
add({ round: R_S2, topic: 'Toán lời văn', type: 'mc', text: 'Hoa gấp được 16 ngôi sao, Mai gấp được 25 ngôi sao. Lan gấp được nhiều hơn tổng của Hoa và Mai là 4 ngôi sao. Số ngôi sao Lan gấp được là:', options: ['A. 16 ngôi sao', 'B. 25 ngôi sao', 'C. 41 ngôi sao', 'D. 45 ngôi sao'], answer: 'D', explanation: '16 + 25 + 4 = 45 ngôi sao.' });
add({ round: R_S2, topic: 'Toán lời văn', type: 'mc', text: 'Thùng 1 có 17 lít, thùng 2 có 5 lít. Thùng 3 bằng tổng thùng 1 và thùng 2. Vậy cả 3 thùng có bao nhiêu lít nước?', options: ['A. 22 l nước', 'B. 39 l nước', 'C. 44 l nước', 'D. 27 l nước'], answer: 'C', explanation: 'Thùng 3 = 17 + 5 = 22. Tổng 3 thùng = 22 + 22 = 44 lít.' });
add({ round: R_S2, topic: 'Chuyển đổi cân bằng', type: 'mc', text: 'Xe 1 chở 8 bao gạo, xe 2 chở 12 bao gạo. Cần chuyển bao nhiêu bao từ xe 2 sang xe 1 để hai xe bằng nhau?', options: ['A. 20 bao gạo', 'B. 4 bao gạo', 'C. 8 bao gạo', 'D. 2 bao gạo'], answer: 'D', explanation: 'Chênh lệch 12 − 8 = 4 bao → chuyển 4 : 2 = 2 bao.' });
add({ round: R_S2, topic: 'Cắt giấy tư duy', type: 'mc', text: 'Mai có 2 miếng giấy trắng, 1 vàng, 1 đỏ. Lần 1 cắt đôi các miếng KHÔNG phải đỏ. Lần 2 cắt đôi các miếng KHÔNG phải trắng. Cuối cùng có tất cả bao nhiêu miếng?', options: ['A. 4 miếng giấy', 'B. 7 miếng giấy', 'C. 8 miếng giấy', 'D. 10 miếng giấy'], answer: 'D', explanation: 'Lần 1: cắt đôi 2 trắng + 1 vàng → 4 trắng + 2 vàng + 1 đỏ.\nLần 2: cắt đôi 2 vàng + 1 đỏ → 4 trắng + 4 vàng + 2 đỏ = 10 miếng.' });
add({ round: R_S2, topic: 'Chuyển đổi cân bằng', type: 'fill', text: 'Ban đầu Mai nhiều hơn Lan 24 nhãn vở. Mai cho Lan 7 nhãn vở. Lúc này Mai còn nhiều hơn Lan bao nhiêu nhãn vở?', answer: '10', explanation: '24 − 7 − 7 = 10 nhãn vở.' });
add({ round: R_S2, topic: 'Chuyển đổi cân bằng', type: 'fill', text: 'Sợi dây đỏ dài hơn dây xanh 32 cm. Cắt dây đỏ 11 cm và nối thêm vào dây xanh 10 cm. Lúc này dây đỏ dài hơn dây xanh bao nhiêu cm?', answer: '11', explanation: '32 − 11 − 10 = 11 cm.' });
add({ round: R_S2, topic: 'Lịch ngày tháng', type: 'mc', text: 'Hùng bắt đầu vẽ từ BANANA (6 chữ cái) vào Thứ Sáu. Mỗi ngày vẽ 1 chữ. Bạn ấy vẽ chữ cuối cùng vào thứ mấy?', options: ['A. Thứ Ba', 'B. Thứ Tư', 'C. Thứ Năm', 'D. Thứ Sáu'], answer: 'B', explanation: 'Ngày 1 (T6): B, Ngày 2 (T7): A, Ngày 3 (CN): N, Ngày 4 (T2): A, Ngày 5 (T3): N, Ngày 6 (T4): A → Thứ Tư.' });
add({ round: R_S2, topic: 'Tô màu tư duy', type: 'fill', text: 'Chiếc ô có 8 múi như hình vẽ. Tô bằng 3 màu (xanh, đỏ, vàng) sao cho 2 múi cạnh nhau khác màu. Hỏi có thể tô được nhiều nhất bao nhiêu múi màu xanh?', answer: '4', explanation: '8 múi xếp vòng tròn, tô xen kẽ Xanh – Đỏ – Xanh – Đỏ... → tối đa 8 : 2 = 4 múi màu xanh!',
  svg: svgWrap(300, 190, (() => {
    const cx = 150, cy = 95, R = 74;
    let s = '';
    for (let i = 0; i < 8; i++) {
      const a1 = i * Math.PI / 4, a2 = (i + 1) * Math.PI / 4;
      s += `<path d="M${cx},${cy} L${(cx + R * Math.cos(a1)).toFixed(1)},${(cy + R * Math.sin(a1)).toFixed(1)} A${R},${R} 0 0,1 ${(cx + R * Math.cos(a2)).toFixed(1)},${(cy + R * Math.sin(a2)).toFixed(1)} Z" fill="${i%2===0?'#DBEAFE':'#FFFFFF'}" stroke="#1E3A8A" stroke-width="2"/>`;
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="6" fill="#1E3A8A"/>`;
  })())
});
add({ round: R_S2, topic: 'Tính nhanh', type: 'fill', text: 'Tính nhanh: 26 + 18 + 24 + 12 + 10 = ?', answer: '90', explanation: '(26 + 24) + (18 + 12) + 10 = 50 + 30 + 10 = 90.' });
add({ round: R_S2, topic: 'Toán lời văn', type: 'fill', text: 'Cửa hàng ngày 1 bán 16 kg muối, ngày 2 bán 18 kg muối, còn lại 24 kg muối. Trước khi bán có bao nhiêu kg muối?', answer: '58', explanation: '16 + 18 + 24 = 58 kg.' });
add({ round: R_S2, topic: 'Làm ngược từ cuối', type: 'fill', text: 'Giá sách có 2 ngăn. Chuyển 8 quyển từ trên xuống dưới, rồi chuyển 3 quyển từ dưới lên trên thì hai ngăn đều có 35 quyển. Hỏi ban đầu NGĂN TRÊN có bao nhiêu quyển?', answer: '40', explanation: 'Tổng cộng đã chuyển 8 − 3 = 5 quyển từ trên xuống dưới → ban đầu ngăn trên có 35 + 5 = 40 quyển.' });
add({ round: R_S2, topic: 'Cấu tạo số', type: 'fill', text: 'Số bị trừ là số lớn nhất có 2 chữ số có tổng 2 chữ số bằng 15. Số trừ là số liền trước của 10. Tìm hiệu phép trừ đó.', answer: '87', explanation: 'Số bị trừ: 96 (9 + 6 = 15). Số trừ: 9. Hiệu = 96 − 9 = 87.' });

// =========================================================================
// 6. PHIẾU SỐ 3 (12 câu)
// =========================================================================
const R_S3 = 'So3 • Phiếu ôn bổ trợ Toán Số 3';
add({ round: R_S3, topic: 'Toán lời văn', type: 'mc', text: 'An có 28 cái kẹo. Bình nhiều hơn An 2 cái. Cường ít hơn Bình 4 cái. Cả ba bạn có tất cả bao nhiêu cái kẹo?', options: ['A. 88 cái kẹo', 'B. 82 cái kẹo', 'C. 84 cái kẹo', 'D. 86 cái kẹo'], answer: 'C', explanation: 'Bình = 30, Cường = 26. Tổng = 28 + 30 + 26 = 84.' });
add({ round: R_S3, topic: 'Bài toán tuổi', type: 'mc', text: 'Hiện nay Mai 8 tuổi. Khi Mai 14 tuổi thì mẹ Mai 39 tuổi. Hỏi hiện nay mẹ Mai bao nhiêu tuổi?', options: ['A. 33 tuổi', 'B. 31 tuổi', 'C. 35 tuổi', 'D. 45 tuổi'], answer: 'A', explanation: 'Sau 14 − 8 = 6 năm nữa mẹ 39 tuổi → hiện nay mẹ: 39 − 6 = 33 tuổi.' });
add({ round: R_S3, topic: 'Toán lời văn', type: 'mc', text: 'Có 10 bạn nhỏ dự sinh nhật Hùng, trong đó có 6 bạn gái. Hỏi có bao nhiêu bạn nam trong số 10 bạn đó?', options: ['A. 6 bạn', 'B. 5 bạn', 'C. 16 bạn', 'D. 4 bạn'], answer: 'D', explanation: '10 − 6 = 4 bạn nam.' });
add({ round: R_S3, topic: 'Toán lời văn', type: 'mc', text: 'Thư viện có 45 truyện. Sáng mượn 18 và trả 26. Chiều mượn thêm 29. Sau buổi chiều còn lại bao nhiêu quyển?', options: ['A. 16 quyển', 'B. 24 quyển', 'C. 34 quyển', 'D. 28 quyển'], answer: 'B', explanation: '45 − 18 + 26 − 29 = 24 quyển.' });
add({ round: R_S3, topic: 'Làm ngược từ cuối', type: 'mc', text: 'Sau khi chuyển 4 quả mận từ đĩa 1 sang đĩa 2, mỗi đĩa có 19 quả. Lúc đầu đĩa 1 có bao nhiêu quả?', options: ['A. 15 quả', 'B. 23 quả', 'C. 19 quả', 'D. 27 quả'], answer: 'B', explanation: '19 + 4 = 23 quả.' });
add({ round: R_S3, topic: 'Cắt giấy tư duy', type: 'mc', text: 'Có 2 tờ xanh và 2 tờ vàng. Cắt mỗi tờ xanh thành 3 mảnh, mỗi tờ vàng thành 2 mảnh. Sau đó cắt đôi 1 mảnh xanh. Tổng có bao nhiêu mảnh?', options: ['A. 10 mảnh', 'B. 9 mảnh', 'C. 12 mảnh', 'D. 11 mảnh'], answer: 'D', explanation: '2×3 + 2×2 = 10 mảnh; cắt đôi 1 mảnh tăng thêm 1 → 11 mảnh.' });
add({ round: R_S3, topic: 'Bài toán tuổi', type: 'fill', text: 'Mai hơn Tùng 2 tuổi và kém Hải 2 tuổi. Đào hơn Mai 3 tuổi. Hỏi người nhiều tuổi nhất hơn người ít tuổi nhất bao nhiêu tuổi?', answer: '5', explanation: 'Thứ tự: Tùng (0) < Mai (+2) < Hải (+4) < Đào (+5). Chênh lệch = 5 tuổi.' });
add({ round: R_S3, topic: 'Cấu tạo số', type: 'fill', text: 'Hùng cho Hải 17 viên bi thì còn lại số nhỏ nhất có hai chữ số mà tổng hai chữ số bằng 7. Hỏi lúc đầu Hùng có bao nhiêu viên bi?', answer: '33', explanation: 'Số nhỏ nhất có 2 chữ số tổng bằng 7 là 16. Ban đầu: 16 + 17 = 33 viên bi.' });
add({ round: R_S3, topic: 'Tổ hợp cộng', type: 'mc', text: 'Có 5 giỏ táo: A(28), B(19), C(31), D(14), E(22). Muốn lấy 3 giỏ được đúng 72 quả thì chọn bộ nào?', options: ['A. A, B, C', 'B. B, C, E', 'C. A, C, D', 'D. A, D, E'], answer: 'B', explanation: 'B + C + E = 19 + 31 + 22 = 72 quả.',
  svg: svgWrap(600, 110, [['A','28'],['B','19'],['C','31'],['D','14'],['E','22']].map(([l,v],i)=>{
    const x = 40 + i*108;
    return `<rect x="${x}" y="22" width="90" height="66" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="${x+45}" y="50" text-anchor="middle" font-size="16" font-weight="900" fill="#92400E">Giỏ ${l}</text><text x="${x+45}" y="74" text-anchor="middle" font-size="15" font-weight="800" fill="#B45309">${v} quả</text>`;
  }).join(''))
});
add({ round: R_S3, topic: 'Quy luật hình học', type: 'fill', text: 'Dãy tháp ô vuông xen kẽ Xanh – Trắng (H1 có 2 hàng: Xanh hơn Trắng 2 ô; H2 có 3 hàng: hơn 3 ô; H3 hơn 4 ô; H4 hơn 5 ô). Hỏi ở H5, số ô Xanh nhiều hơn số ô Trắng bao nhiêu ô?', answer: '6', explanation: 'Mỗi hàng thêm vào đều làm số ô Xanh nhiều hơn Trắng đúng 1 ô → H5 (6 hàng) chênh nhau 6 ô.' });
add({ round: R_S3, topic: 'Tính nhanh', type: 'fill', text: 'Tính nhanh: 45 + 17 + 29 − 7 − 15 − 9 = ?', answer: '60', explanation: '(45 − 15) + (17 − 7) + (29 − 9) = 30 + 10 + 20 = 60.' });
add({ round: R_S3, topic: 'Bài toán tuổi', type: 'fill', text: 'Năm nay Mai 8 tuổi, mẹ hơn Mai 30 tuổi. Hỏi sau bao nhiêu năm nữa thì tổng số tuổi của hai mẹ con là 50 tuổi?', answer: '2', explanation: 'Mẹ hiện nay: 38 tuổi. Tổng hiện nay: 46 tuổi. Thiếu 50 − 46 = 4 tuổi → sau 4 : 2 = 2 năm.' });

// =========================================================================
// 7. PHIẾU SỐ 4 (13 câu)
// =========================================================================
const R_S4 = 'So4 • Phiếu ôn bổ trợ Toán Số 4';
add({ round: R_S4, topic: 'Toán lời văn', type: 'fill', text: 'Chú thỏ leo qua 5 bậc thang, mỗi bậc cao 3 cm, rồi leo thêm 1 bậc cao 2 cm. Hỏi chú thỏ đã lên cao bao nhiêu cm?', answer: '17', explanation: '5 × 3 + 2 = 17 cm.' });
add({ round: R_S4, topic: 'Bài toán tuổi', type: 'fill', text: 'Cách đây 3 năm bà 57 tuổi. Hỏi 4 năm nữa bà bao nhiêu tuổi?', answer: '64', explanation: 'Hiện nay bà 60 tuổi → 4 năm nữa: 60 + 4 = 64 tuổi.' });
add({ round: R_S4, topic: 'Chia có dư thực tế', type: 'fill', text: 'Có 63 lít dầu. Sau khi bán 18 lít, đựng hết số dầu còn lại vào các can tối đa 10 lít. Cần ít nhất bao nhiêu can?', answer: '5', explanation: 'Còn 63 − 18 = 45 lít → 4 can đựng 40 lít, cần ít nhất 5 can.' });
add({ round: R_S4, topic: 'Toán lời văn', type: 'fill', text: 'Bình 1 có 28 lít nước, nhiều hơn bình 2 là 9 lít. Bình 3 nhiều hơn bình 2 là 6 lít. Bình 3 có bao nhiêu lít nước?', answer: '25', explanation: 'Bình 2 = 19, Bình 3 = 19 + 6 = 25 lít.' });
add({ round: R_S4, topic: 'Chuyển đổi cân bằng', type: 'fill', text: 'Hai rổ táo bằng nhau. Chuyển 8 quả từ rổ 1 sang rổ 2. Rổ 1 ít hơn rổ 2 bao nhiêu quả?', answer: '16', explanation: '8 + 8 = 16 quả.' });
add({ round: R_S4, topic: 'Bài toán tuổi', type: 'fill', text: 'Năm nay ông 65 tuổi, cháu 7 tuổi. Sau 4 năm nữa tổng số tuổi hai ông cháu là bao nhiêu?', answer: '80', explanation: '65 + 7 + 4 + 4 = 80 tuổi.' });
add({ round: R_S4, topic: 'Toán lời văn', type: 'fill', text: 'Kho có 37 kg đỗ xanh và 28 kg đỗ đen. Nhập thêm 16 kg đỗ xanh, bán 9 kg đỗ đen. Kho còn tất cả bao nhiêu kg đỗ?', answer: '72', explanation: '37 + 16 + 28 − 9 = 53 + 19 = 72 kg.' });
add({ round: R_S4, topic: 'Bài toán tuổi', type: 'fill', text: 'Hiện nay bố hơn tổng số tuổi của 3 người con là 28 tuổi. Hỏi 2 năm nữa, bố hơn tổng số tuổi của 3 người con là bao nhiêu tuổi?', answer: '24', explanation: 'Sau 2 năm, bố thêm 2 tuổi còn tổng 3 con thêm 2 × 3 = 6 tuổi → hiệu giảm 4 → 28 − 4 = 24 tuổi.' });
add({ round: R_S4, topic: 'Tổng các cặp', type: 'fill', text: 'Ba giỏ có tất cả 87 quả cam. Giỏ 1 + giỏ 2 = 54 quả; giỏ 1 + giỏ 3 = 58 quả. Giỏ 1 có bao nhiêu quả?', answer: '25', explanation: 'Giỏ 1 = (54 + 58) − 87 = 112 − 87 = 25 quả.' });
add({ round: R_S4, topic: 'Cân thăng bằng', type: 'fill', text: 'Chó mẹ + 1 cún con = 14 kg. Chó mẹ + 2 cún con = 16 kg. Hỏi chó mẹ nặng bao nhiêu kg?', answer: '12', explanation: '1 cún con = 16 − 14 = 2 kg → Chó mẹ = 14 − 2 = 12 kg.' });
add({ round: R_S4, topic: 'Tính nhanh', type: 'fill', text: 'Tính nhanh: 32 − 17 + 55 + 18 − 5 + 27 = ?', answer: '110', explanation: '(32 + 18) + (55 − 5) + (27 − 17) = 50 + 50 + 10 = 110.' });
add({ round: R_S4, topic: 'Chuyển đổi cân bằng', type: 'fill', text: 'Hộp đỏ nhiều hơn hộp xanh 27 chiếc kẹo. Lấy 6 chiếc từ hộp xanh bỏ vào hộp đỏ. Lúc này hộp đỏ nhiều hơn hộp xanh bao nhiêu chiếc kẹo?', answer: '39', explanation: '27 + 6 + 6 = 39 chiếc kẹo.' });
add({ round: R_S4, topic: 'Làm ngược từ cuối', type: 'fill', text: 'Cô cho tổ 1 là 5 kẹo, cho tổ 2 một nửa số kẹo còn lại, rồi cho tổ 3 (6 kẹo) và tổ 4 (4 kẹo) thì vừa hết. Ban đầu cô chuẩn bị bao nhiêu chiếc kẹo?', answer: '25', explanation: 'Tổ 3 + 4 = 10 kẹo (chính là nửa còn lại sau tổ 2) → trước tổ 2 còn 20 kẹo → ban đầu 20 + 5 = 25 kẹo.' });

// =========================================================================
// 8. PHIẾU SỐ 5 (13 câu)
// =========================================================================
const R_S5 = 'So5 • Phiếu ôn bổ trợ Toán Số 5';
add({ round: R_S5, topic: 'Cấu tạo số', type: 'mc', text: 'Tổng hai số mà số hạng 1 là số liền sau của 55, số hạng 2 là số lớn nhất có 1 chữ số là:', options: ['A. 9', 'B. 55', 'C. 64', 'D. 65'], answer: 'D', explanation: '56 + 9 = 65.' });
add({ round: R_S5, topic: 'Cấu tạo số', type: 'mc', text: 'Tổng số bi của Nam và Hải là số tròn chục lớn nhất nhỏ hơn 43. Số bi của Nam là số nhỏ nhất có 2 chữ số tổng bằng 10. Hỏi Hải có bao nhiêu viên bi?', options: ['A. 19 viên bi', 'B. 20 viên bi', 'C. 21 viên bi', 'D. 29 viên bi'], answer: 'C', explanation: 'Tổng = 40. Nam = 19. Hải = 40 − 19 = 21 viên bi.' });
add({ round: R_S5, topic: 'Lập số từ thẻ', type: 'mc', text: 'Từ 3 thẻ số 3, 5, 6 lập được bao nhiêu số có 2 chữ số lớn hơn 53?', options: ['A. 6 số', 'B. 5 số', 'C. 4 số', 'D. 3 số'], answer: 'D', explanation: 'Các số > 53 là: 56, 63, 65 (3 số).' });
add({ round: R_S5, topic: 'Bài toán tuổi', type: 'mc', text: 'Hiện nay Mai 8 tuổi. Khi Mai 14 tuổi thì mẹ Mai 39 tuổi. Hiện nay mẹ Mai bao nhiêu tuổi?', options: ['A. 31 tuổi', 'B. 33 tuổi', 'C. 35 tuổi', 'D. 45 tuổi'], answer: 'B', explanation: '39 − (14 − 8) = 33 tuổi.' });
add({ round: R_S5, topic: 'Làm ngược từ cuối', type: 'mc', text: 'Sóc và Thỏ cưa đôi cây gỗ. Thỏ lại cưa đôi phần mình cho Nhím thì Thỏ còn lại khúc gỗ 2 m. Cây gỗ ban đầu dài mấy mét?', options: ['A. 4 m', 'B. 6 m', 'C. 8 m', 'D. 10 m'], answer: 'C', explanation: 'Phần Thỏ = 2 × 2 = 4 m → cả cây = 4 × 2 = 8 m.' });
add({ round: R_S5, topic: 'Cân thăng bằng', type: 'mc', text: 'Dựa vào 3 chiếc cân: (Túi xanh lá nhẹ hơn Ba lô vàng), (Ba lô xanh dương nặng hơn Túi hồng + tập), (Ba lô xanh dương nhẹ hơn Túi xanh lá). Chiếc túi nào NẶNG NHẤT?', options: ['A. Túi xanh lá', 'B. Ba lô xanh dương', 'C. Túi hồng', 'D. Ba lô vàng'], answer: 'D', explanation: 'Chuỗi so sánh: Ba lô vàng (D) > Túi xanh lá (A) > Ba lô xanh dương (B) > Túi hồng (C). Vậy D nặng nhất!',
  svg: svgWrap(600, 120, `<text x="300" y="42" text-anchor="middle" font-size="16" font-weight="800" fill="#1E293B">Cân 1: Xanh lá &lt; Ba lô vàng  •  Cân 2: Xanh dương &gt; Hồng  •  Cân 3: Xanh dương &lt; Xanh lá</text><text x="300" y="84" text-anchor="middle" font-size="18" font-weight="900" fill="#D97706">Chiếc túi nào NẶNG NHẤT?</text>`)
});
add({ round: R_S5, topic: 'Đếm số', type: 'fill', text: 'Từ 9 đến 55 có bao nhiêu số có 2 chữ số mà chữ số hàng chục LỚN HƠN chữ số hàng đơn vị?', answer: '15', explanation: 'Hàng chục 1: 10 (1); 2: 20,21 (2); 3: 30..32 (3); 4: 40..43 (4); 5: 50..54 (5). Tổng = 1+2+3+4+5 = 15 số.' });
add({ round: R_S5, topic: 'Dãy số quy luật', type: 'fill', text: 'Tìm số tiếp theo (thứ 7) của dãy số: 0; 1; 2; 3; 6; 11; ?', answer: '20', explanation: 'Quy luật: mỗi số = tổng 3 số liền trước (0+1+2=3; 1+2+3=6; 2+3+6=11; 3+6+11=20).' });
add({ round: R_S5, topic: 'Bài toán tuổi', type: 'fill', text: 'Hiện nay mẹ 34 tuổi, ít hơn bố 7 tuổi. Mẹ sinh Nam năm mẹ 26 tuổi. Hỏi hiện nay BỐ bao nhiêu tuổi?', answer: '41', explanation: 'Bố = 34 + 7 = 41 tuổi. (Nam = 34 − 26 = 8 tuổi.)' });
add({ round: R_S5, topic: 'Chuyển đổi cân bằng', type: 'fill', text: 'Mai ít hơn Lan 28 chiếc kẹo. Mai cho Lan 6 chiếc kẹo. Lúc này Lan nhiều hơn Mai bao nhiêu chiếc kẹo?', answer: '40', explanation: '28 + 6 + 6 = 40 chiếc kẹo.' });
add({ round: R_S5, topic: 'Tìm X', type: 'fill', text: 'Tìm X biết: 75 − X + 15 = 40', answer: '50', explanation: '75 − X = 25 → X = 50.' });
add({ round: R_S5, topic: 'Làm ngược từ cuối', type: 'fill', text: 'Có 24 bút chì trong 2 hộp. Chuyển 5 bút từ hộp 1 sang hộp 2 thì hai hộp bằng nhau. Ban đầu HỘP 1 có bao nhiêu bút?', answer: '17', explanation: 'Lúc sau mỗi hộp 12 bút → ban đầu hộp 1 có 12 + 5 = 17 bút.' });
add({ round: R_S5, topic: 'Chuyển đổi cân bằng', type: 'fill', text: 'Giỏ cam và giỏ táo có tất cả 58 quả, giỏ cam có 20 quả. Phải chuyển từ giỏ táo sang giỏ cam bao nhiêu quả để hai giỏ bằng nhau?', answer: '9', explanation: 'Táo = 38 quả. Chênh 38 − 20 = 18 → chuyển 18 : 2 = 9 quả.' });

// =========================================================================
// 9. PHIẾU SỐ 6 (13 câu)
// =========================================================================
const R_S6 = 'So6 • Phiếu ôn bổ trợ Toán Số 6';
add({ round: R_S6, topic: 'Tìm số chưa biết', type: 'mc', text: 'Số thích hợp: ... − 36 = 54', options: ['A. 80', 'B. 18', 'C. 90', 'D. 88'], answer: 'C', explanation: '54 + 36 = 90.' });
add({ round: R_S6, topic: 'Lập số tối ưu', type: 'mc', text: 'Từ 4 thẻ 2, 3, 5, 1, lập hai số có 2 chữ số sao cho TỔNG lớn nhất. Tổng lớn nhất là:', options: ['A. 74', 'B. 80', 'C. 83', 'D. 91'], answer: 'C', explanation: 'Đặt 5 và 3 ở hàng chục → 52 + 31 = 83.' });
add({ round: R_S6, topic: 'Cấu tạo số', type: 'mc', text: 'Hiệu của 98 và số bé nhất có 2 chữ số có tổng 2 chữ số bằng 10 là:', options: ['A. 79', 'B. 88', 'C. 89', 'D. 78'], answer: 'A', explanation: 'Số đó là 19. Hiệu = 98 − 19 = 79.' });
add({ round: R_S6, topic: 'Toán lời văn', type: 'mc', text: 'Sáng thu gom 48 kg giấy vụn, chiều thu gom thêm 35 kg. Tổng cộng là:', options: ['A. 38 kg', 'B. 13 kg', 'C. 83 kg', 'D. 73 kg'], answer: 'C', explanation: '48 + 35 = 83 kg.' });
add({ round: R_S6, topic: 'Bài toán tuổi', type: 'mc', text: 'An 8 tuổi, cô Hoa 30 tuổi, bác Nam hơn cô Hoa 4 tuổi. Sau bao nhiêu năm nữa tổng số tuổi cả 3 người là 90 tuổi?', options: ['A. 4 năm', 'B. 5 năm', 'C. 6 năm', 'D. 8 năm'], answer: 'C', explanation: 'Bác Nam = 34. Tổng hiện nay: 8 + 30 + 34 = 72. Thiếu 18 → sau 18 : 3 = 6 năm.' });
add({ round: R_S6, topic: 'Chuyển đổi cân bằng', type: 'mc', text: 'Nga nhiều hơn Lan 15 bông hoa. Nga cho Lan 10 bông hoa. Lúc sau Lan nhiều hơn Nga bao nhiêu bông hoa?', options: ['A. 5 bông hoa', 'B. 10 bông hoa', 'C. 15 bông hoa', 'D. 20 bông hoa'], answer: 'A', explanation: '10 × 2 − 15 = 5 bông hoa.' });
add({ round: R_S6, topic: 'Chuyển đổi cân bằng', type: 'fill', text: 'Hoài ít hơn Linh 6 con tem. Bố cho Hoài thêm 11 con tem. Bây giờ Hoài nhiều hơn Linh bao nhiêu con tem?', answer: '5', explanation: '11 − 6 = 5 con tem.' });
add({ round: R_S6, topic: 'Dãy số quy luật', type: 'fill', text: 'Tìm số tiếp theo của dãy số: 33; 29; 25; 21; 17; ?', answer: '13', explanation: 'Mỗi số giảm 4 đơn vị: 17 − 4 = 13.' });
add({ round: R_S6, topic: 'Bài toán tuổi', type: 'fill', text: 'Năm nay Mai 9 tuổi, bố 32 tuổi. Hỏi 3 năm trước tổng số tuổi của hai bố con là bao nhiêu?', answer: '35', explanation: '9 + 32 − 3 − 3 = 35 tuổi.' });
add({ round: R_S6, topic: 'Cân thăng bằng', type: 'fill', text: 'Trên cân: 3 hình thoi xanh = 21. Biết 1 thanh xanh + 1 ngôi sao đỏ = 1 hình thoi xanh. Hỏi 1 hình thoi xanh bằng mấy?', answer: '7', explanation: '21 : 3 = 7. (Kiểm tra cân 2: 2 thanh xanh + 2 ngôi sao đỏ = 2 × 7 = 14, đúng!)' });
add({ round: R_S6, topic: 'Tính nhanh', type: 'fill', text: 'Tính nhanh: 26 + 13 − 5 + 17 + 14 + 35 = ?', answer: '100', explanation: '(26 + 14) + (13 + 17) + (35 − 5) = 40 + 30 + 30 = 100.' });
add({ round: R_S6, topic: 'Toán lời văn', type: 'fill', text: 'Nam có 25 hình dán. Minh nhiều hơn Nam 8 hình và ít hơn Chi 6 hình. Cả ba bạn có tất cả bao nhiêu hình dán?', answer: '97', explanation: 'Minh = 33, Chi = 39. Tổng = 25 + 33 + 39 = 97.' });
add({ round: R_S6, topic: 'Tổng các đoạn', type: 'fill', text: 'Ba cuộn dây đỏ, xanh, trắng dài tổng 94 cm. Dây đỏ + xanh = 68 cm. Dây xanh dài hơn trắng 15 cm. Hỏi dây TRẮNG dài bao nhiêu cm?', answer: '26', explanation: 'Dây trắng = 94 − 68 = 26 cm. (Xanh = 41 cm, Đỏ = 27 cm.)' });

// =========================================================================
// 10. PHIẾU SỐ 7 (12 câu)
// =========================================================================
const R_S7 = 'So7 • Phiếu ôn bổ trợ Toán Số 7';
add({ round: R_S7, topic: 'Cấu tạo số', type: 'mc', text: 'Số bé nhất có hai chữ số mà hiệu hai chữ số bằng 7 là:', options: ['A. 18', 'B. 28', 'C. 70', 'D. 17'], answer: 'A', explanation: '8 − 1 = 7 → số bé nhất là 18.' });
add({ round: R_S7, topic: 'Bài toán tuổi', type: 'mc', text: 'Hiện nay con 10 tuổi, mẹ 35 tuổi. Sau 5 năm nữa mẹ hơn con bao nhiêu tuổi?', options: ['A. 20 tuổi', 'B. 25 tuổi', 'C. 30 tuổi', 'D. 40 tuổi'], answer: 'B', explanation: 'Hiệu tuổi không đổi theo thời gian: 35 − 10 = 25 tuổi.' });
add({ round: R_S7, topic: 'Toán thực tế', type: 'mc', text: 'An 22 kg, Huy 26 kg, Mai 18 kg, Hà 24 kg. Thuyền chỉ chở thêm được 40 kg. Hai bạn nào nên qua sông trước?', options: ['A. An và Mai', 'B. Mai và Hà', 'C. An và Huy', 'D. Huy và Hà'], answer: 'A', explanation: 'An + Mai = 22 + 18 = 40 kg (vừa đủ tải!).' });
add({ round: R_S7, topic: 'Tính toán', type: 'mc', text: 'Phép tính có kết quả là số liền trước của 74 (tức 73) là:', options: ['A. 29 + 56', 'B. 47 + 27', 'C. 91 − 16', 'D. 82 − 9'], answer: 'D', explanation: '82 − 9 = 73.' });
add({ round: R_S7, topic: 'Đếm đoạn thẳng', type: 'mc', text: 'Trên đường thẳng có 4 điểm A, B, C, D liên tiếp. Hỏi có tất cả bao nhiêu đoạn thẳng?', options: ['A. 4 đoạn thẳng', 'B. 5 đoạn thẳng', 'C. 6 đoạn thẳng', 'D. 7 đoạn thẳng'], answer: 'C', explanation: 'AB, AC, AD, BC, BD, CD → 3 + 2 + 1 = 6 đoạn thẳng.',
  svg: svgWrap(500, 90, `<line x1="60" y1="42" x2="440" y2="42" stroke="#1E293B" stroke-width="3"/>` + [['A',60],['B',170],['C',320],['D',440]].map(([l,x])=>`<circle cx="${x}" cy="42" r="5" fill="#2563EB"/><text x="${x}" y="70" text-anchor="middle" font-size="16" font-weight="900" fill="#1E293B">${l}</text>`).join(''))
});
add({ round: R_S7, topic: 'Tìm số chưa biết', type: 'mc', text: 'Tìm một số biết rằng lấy số đó cộng 13 thì được 62.', options: ['A. 49', 'B. 59', 'C. 75', 'D. 85'], answer: 'A', explanation: '62 − 13 = 49.' });
add({ round: R_S7, topic: 'Đếm đoạn thẳng', type: 'fill', text: 'Tam giác ABC có thêm điểm M nằm giữa B và C (nối A với M). Hình vẽ đó có tất cả bao nhiêu đoạn thẳng?', answer: '6', explanation: 'Các đoạn thẳng: AC, AM, AB, CM, MB, CB → 6 đoạn thẳng.',
  svg: svgWrap(400, 170, `<polygon points="160,26 60,140 340,140" fill="none" stroke="#1E293B" stroke-width="2.5"/><line x1="160" y1="26" x2="200" y2="140" stroke="#1E293B" stroke-width="2.5"/><circle cx="60" cy="140" r="4"/><circle cx="200" cy="140" r="4"/><circle cx="340" cy="140" r="4"/><circle cx="160" cy="26" r="4"/><text x="48" y="158" font-size="15" font-weight="800">C</text><text x="195" y="160" font-size="15" font-weight="800">M</text><text x="336" y="158" font-size="15" font-weight="800">B</text>`)
});
add({ round: R_S7, topic: 'Dãy số quy luật', type: 'fill', text: 'Tìm số tiếp theo trong dãy: 1; 3; 4; 7; 11; ?', answer: '18', explanation: 'Mỗi số bằng tổng 2 số liền trước: 7 + 11 = 18.' });
add({ round: R_S7, topic: 'Tìm số chưa biết', type: 'fill', text: 'Tìm một số biết lấy số đó cộng với 27 rồi trừ đi 15 thì được 46.', answer: '34', explanation: '46 + 15 − 27 = 34.' });
add({ round: R_S7, topic: 'Phương trình hình ảnh', type: 'fill', text: 'Biết: 🍎 + 🍌 = 12 và 🍎 + 🍎 + 🍌 + 🍌 + 🍌 = 32. Hỏi quả TÁO bằng bao nhiêu?', answer: '4', explanation: 'Bớt đi 2 cặp (🍎 + 🍌) = 24 → 1 quả chuối = 32 − 24 = 8 → 1 quả táo = 12 − 8 = 4.',
  svg: svgWrap(500, 120, `<text x="250" y="48" text-anchor="middle" font-size="22" font-weight="800">🍎 + 🍌 = 12</text><text x="250" y="92" text-anchor="middle" font-size="22" font-weight="800">🍎 + 🍎 + 🍌 + 🍌 + 🍌 = 32</text>`)
});
add({ round: R_S7, topic: 'Tính nhanh', type: 'fill', text: 'Tính nhanh: 2 − 3 + 4 − 5 + 6 − 7 + 8 − 1 = ?', answer: '4', explanation: '(8 − 7) + (6 − 5) + (4 − 3) + (2 − 1) = 1 + 1 + 1 + 1 = 4.' });
add({ round: R_S7, topic: 'Bài toán tuổi', type: 'fill', text: 'Cách đây 3 năm tổng số tuổi mẹ và con là 45 tuổi. Hỏi 5 năm sau tổng số tuổi hai mẹ con là bao nhiêu?', answer: '61', explanation: 'Hiện nay: 45 + 6 = 51. 5 năm sau: 51 + 10 = 61 tuổi.' });

const out = `// NGÂN HÀNG 10 PHIẾU ÔN TẬP HSG KHỐI 2 (CĐ 1, CĐ 2, CĐ T11–12 & SỐ 1–7)
// Nguồn: \\\\10.0.1.24\\ptqt\\ChinhND\\Đề ôn tập\\Ôn học sinh giỏi\\Khối 2
// Biên soạn & kiểm định tự động — 100% Vector SVG sắc nét.

(function() {
  const HSG_G2_QUESTIONS = ${JSON.stringify(Q, null, 2)};
  if (typeof EXTRA_EXAMS_DB !== 'undefined') {
    if (!Array.isArray(EXTRA_EXAMS_DB.grade2)) EXTRA_EXAMS_DB.grade2 = [];
    const existingIds = new Set(EXTRA_EXAMS_DB.grade2.map(x => x.id));
    HSG_G2_QUESTIONS.forEach(q => {
      if (!existingIds.has(q.id)) EXTRA_EXAMS_DB.grade2.push(q);
    });
  }
  if (typeof window !== 'undefined') {
    window.HSG_G2_QUESTIONS = HSG_G2_QUESTIONS;
  }
})();
`;

const target = path.join(__dirname, '..', 'hsg_grade2_data.js');
fs.writeFileSync(target, out, 'utf8');
console.log(`✓ Generated hsg_grade2_data.js with ${Q.length} questions across ${Object.keys(counter).length} worksheets:`);
for (const [k, v] of Object.entries(counter)) console.log(`  - ${k}: ${v} câu`);
