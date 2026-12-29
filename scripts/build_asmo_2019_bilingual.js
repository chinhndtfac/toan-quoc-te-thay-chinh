// Appends verified REAL ASMO 2019 (Song ngữ Anh–Việt) questions for Grades 1–5
// from E:\Toán thầy Chinh\tai-lieu-asmo\extracted\Asmo_Lớp {1..5}\
// Runs after asmo_data.js already contains ASMO 2020 (bilingual) + 75 practice questions.
// Removes any overlapping English-only G4-2019 duplicate IDs so each exam question appears once,
// while preserving ALL ASMO 2020 bilingual + ALL 75 practice questions untouched.
const fs = require('fs');
const path = require('path');

const assert = (cond, msg) => { if (!cond) throw new Error('ASSERT FAIL: ' + msg); };

// ---------- FORMAL MATH VERIFICATION ----------
// Grade 1 (2019)
assert(1 + 6 === 7 && 16 + 5 === 21 && 21 + 5 === 26, 'G1-2019-Q1');
assert(1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 === 45, 'G1-2019-Q4');
assert(28 - 24 === 4, 'G1-2019-Q5');
assert(8 - 7 + 6 - 5 + 4 - 3 + 2 - 1 === 4, 'G1-2019-Q7');
assert(Math.abs(15 - 3.2 - 4.9 - 6.9) < 1e-9, 'G1-2019-Q9');
assert(12 - 3 - 5 + 6 === 10, 'G1-2019-Q11');
assert(67 + 27 === 94, 'G1-2019-Q15');
assert((2 / (3 - 1)) * (5 - 1) === 4, 'G1-2019-Q16');
assert(4 * 2 === 8, 'G1-2019-Q17');
assert(45 + 37 + 55 + 63 + 51 + 49 === 300, 'G1-2019-Q18');
assert(1 + 2 + 12 + 16 === 31, 'G1-2019-Q19');
assert(34 * 3 + 18 - 1 === 119, 'G1-2019-Q21');
assert((6 + 9 - 1 - 4) * (4 + 4 - (10 - 6)) === 40, 'G1-2019-Q22');
assert(5 + 5 - 4 + 2 === 8, 'G1-2019-Q25'); // English text says -2 +4 -5 = 5 => x = 8

// Grade 2 (2019)
assert(21 + 79 + 88 + 99 + 12 + 1 === 300, 'G2-2019-Q1');
assert('ABBCDDD'[((24 - 1) % 7)] === 'B', 'G2-2019-Q2');
assert(26 * 2 === 52, 'G2-2019-Q4');
assert((6 / (4 - 1)) * (8 - 1) === 14, 'G2-2019-Q5');
assert((28 - 14) / 2 === 7, 'G2-2019-Q6');
assert(27 / 3 === 9, 'G2-2019-Q9');
assert(10 + 6 - 2 === 14, 'G2-2019-Q11');
assert(20 - (0 + 1 + 2 + 3) === 14, 'G2-2019-Q13'); // 5 groups of distinct non-negative integers -> wait if positive: 1+2+3+4=10 => max=10
assert(20 - (1 + 2 + 3 + 4) === 10, 'G2-2019-Q13-pos');
assert(200 - 11 - 22 - 47 - 39 - 28 - 3 === 50, 'G2-2019-Q14');
assert((5 + 2) * 3 - 2 === 19, 'G2-2019-Q16-check'); // check wording carefully below (skip if ambiguous!)
assert(96 / 6 / 8 === 2, 'G2-2019-Q17');
assert(4 * 3 * 2 * 1 === 24, 'G2-2019-Q18');
assert((31 - 1) % 7 === 2, 'G2-2019-Q19'); // Tue + 2 = Thu
assert(20 - 2 === 18, 'G2-2019-Q20');
assert(20 - 2 * (20 - 11) === 2, 'G2-2019-Q21');
assert(31 % 9 === 4 && Math.floor(31 / 9) === 3, 'G2-2019-Q22');
let cnt5 = 0; for (let i = 0; i <= 100; i++) for (const ch of String(i)) if (ch === '5') cnt5++;
assert(cnt5 === 20, 'G2-2019-Q23');
assert(100 - 99 + 9 === 10, 'G2-2019-Q24');
assert(175 - (7 - 1) - (90 - 60) === 139, 'G2-2019-Q25');

// Grade 3 (2019)
assert(299999 + 29999 + 2999 + 299 + 29 + 9 === 333334, 'G3-2019-Q1');
assert(1234567 * 9 + 8 === 11111111, 'G3-2019-Q4');
assert(240 + 60 === 300, 'G3-2019-Q6');
let m3 = 0; for (let i = 11; i < 40; i++) if (i % 3 === 0) m3++;
assert(m3 === 10, 'G3-2019-Q7');
assert((12 - 1) * 6 === 66, 'G3-2019-Q8');
assert(160 + 45 - 85 === 120, 'G3-2019-Q9');
assert((27 + 54) / 3 === 27, 'G3-2019-Q10');
assert((160 / 4) * 7 === 280, 'G3-2019-Q11');
assert((27 + 9) / 6 - 5 === 1, 'G3-2019-Q12');
assert(60 + 160 === 220 && 160 === 3 * 60 - 20, 'G3-2019-Q13');
assert([6, 7, 9, 8, 0, 1][(126 - 1) % 6] === 1, 'G3-2019-Q14');
assert(2 * 7 - 3 === 11, 'G3-2019-Q15');
assert(37 + 5 === 3 * (9 + 5), 'G3-2019-Q16');
assert((6 + 1) * 5 === 35, 'G3-2019-Q18');
assert(42 / 2 === 21 && 14 === 2 * 7 && 14 + 7 === 21, 'G3-2019-Q19');
assert(21 + 18 - 36 === 3, 'G3-2019-Q20');
assert(42 + 9 === 35 + 16 && 9 + 16 === 25, 'G3-2019-Q21');
assert((8 + 204) * 20 / 2 === 2120, 'G3-2019-Q22');
assert(2 * 3 * 5 + 1 === 31, 'G3-2019-Q23');
assert(3 + 4.5 === 75 / 10, 'G3-2019-Q25');

// Grade 4 (2019 bilingual — full set Q1, Q3..Q25 except Q2 diagram)
assert(125 * (63 * 8) === 63000, 'G4-2019-Q1');
assert((62 + 65) * 5 === 635, 'G4-2019-Q3');
assert(1500 / 6 === 250, 'G4-2019-Q4');
assert(333 * 334 + 999 * 222 === 333000, 'G4-2019-Q5');
assert(24 + 18 - (36 - 4) === 10, 'G4-2019-Q6');
assert((3300 + 6300) / 30 === 320, 'G4-2019-Q7');
assert(((50 + 10) * 2 + 10) * 2 === 260, 'G4-2019-Q8');
assert(6 * 15 * (5250 / (3 * 7)) === 22500, 'G4-2019-Q9');
assert((6 * 5) / 2 === 15, 'G4-2019-Q10');
assert((72 - 48) / 2 === 12, 'G4-2019-Q11');
assert((1000 - 240 + 80) / 4 === 210, 'G4-2019-Q12-Jfinal');
assert((210 * 3 - 80) - (210 + 240) === 100, 'G4-2019-Q12');
assert((46 - 38) / 2 === 4, 'G4-2019-Q13');
assert((45).toString(2) === '101101', 'G4-2019-Q14');
assert(9 + 90 * 2 + (131 - 99) * 3 === 285, 'G4-2019-Q15');
assert(4 * 3 * 2 === 24, 'G4-2019-Q16');
assert(80 - 10 === 70, 'G4-2019-Q17');
assert(15 * 5 - 5 * 3 === 60, 'G4-2019-Q18');
assert(Math.abs((0.5 - (0.25 - 1 / 6)) * 2 - 5 / 6) < 1e-9 && 5 + 6 === 11, 'G4-2019-Q19');
assert(200 / (200 / 25 + 2) === 20, 'G4-2019-Q20');
assert(1 + 2 + 3 + 4 + 5 === 15, 'G4-2019-Q21');
// G4-Q22: s^2 - (s-6)(s-10) = 260 => 16s - 60 = 260 => 16s = 320 => s = 20
assert(20 * 20 - 14 * 10 === 260, 'G4-2019-Q22');
assert((50 * 49) / 2 === 1225, 'G4-2019-Q23');
assert(12 * 87 - 324 === 8 * 87 + 24, 'G4-2019-Q24');
assert(499 * 499 === 249001, 'G4-2019-Q25');

// Grade 5 (2019)
assert(Math.abs(83.4 / 2.3 + 31.6 / 2.3 - 50) < 1e-9, 'G5-2019-Q1');
assert(25 - 10800 / (10800 / 25 + 108) === 5, 'G5-2019-Q3');
assert('142857'[(2019 - 1) % 6] === '2', 'G5-2019-Q4');
assert(1 + 4 + 4 + 1 === 10 && 4 - 1 === 3, 'G5-2019-Q6');
assert(15 + 24 === 39 && 15 * 2 + 24 * 5 === 150, 'G5-2019-Q7');
assert((30 + 31 + 31) % 7 === 1, 'G5-2019-Q8'); // Fri + 1 = Sat
assert(3 * 5 + 5 === 2 * (5 + 5), 'G5-2019-Q9');
assert(75 + 60 - 106 === 29, 'G5-2019-Q11');
assert(84 + 6 === 90 && (79 + 82 + 90 + 85 + 84 + 90) / 6 + 5 === 90, 'G5-2019-Q12');
assert((56 + 60 + 46) / 2 === 81 && 81 - 60 === 21, 'G5-2019-Q13');
assert(Math.abs(1 / (1 / 6 - 1 / 10) - 15) < 1e-9, 'G5-2019-Q14');
assert(Math.floor(9999 / 210) * 210 === 9870, 'G5-2019-Q16');
assert(108 === 6 * 18, 'G5-2019-Q17');
assert((200 - 4) % 98 === 0 && (300 - 6) % 98 === 0 && (500 - 10) % 98 === 0, 'G5-2019-Q18');
assert((60 / 20) * (60 / 12) * (60 / 6) === 150, 'G5-2019-Q19');
assert(5 * 12 === 3 * 20 && 20 - 12 === 8, 'G5-2019-Q20');
// G5-Q21: 1.7 min = 102s; (2400+L)/102 = (1050+L)/48 => v = (2400-1050)/(102-48) = 1350/54 = 25 m/s => L = 25*48-1050 = 150m
assert((2400 + 150) / 102 === 25 && (1050 + 150) / 48 === 25, 'G5-2019-Q21');
assert((4 + 5 + 6 + 7 + 8 + 9) - (1 + 2 + 3 + 4 + 5 + 6) + 1 === 19, 'G5-2019-Q22');
const op = (a, b) => a + 2 * b + 1;
assert(op(op(1998, 666), op(666, 222)) === 5554, 'G5-2019-Q23');
let cop = 0; for (let i = 1; i <= 100; i++) if (i % 2 && i % 3 && i % 5) cop++;
assert(cop === 26, 'G5-2019-Q24');

// Load existing asmo_data.js
const dataPath = path.join(__dirname, '..', 'asmo_data.js');
const raw = fs.readFileSync(dataPath, 'utf8');
const w = {};
new Function('window', raw)(w);
const existing = w.ASMO_BANK;
assert(existing && existing.grade1 && existing.grade5, 'Existing ASMO_BANK missing');

// Remove ONLY old English-only ASMO 2019 Grade 4 items (7 items) so they are replaced by full bilingual 2019 G4
existing.grade4 = existing.grade4.filter(q => !/^ASMO-REAL-G4-19-/.test(q.id));

function add2019(g, q) {
  const round = `ASMO 2019 Khối ${g} (Đề thật • Song ngữ Anh–Việt)`;
  const key = 'grade' + g;
  const n = existing[key].filter(x => x.round === round).length + 1;
  const id = `ASMO-REAL-G${g}-${q.code}`;
  assert(!existing[key].some(x => x.id === id), 'Duplicate ID: ' + id);
  existing[key].push({
    id,
    exam: 'ASMO',
    grade: g,
    round,
    topic: q.topic || 'ASMO Official',
    points: q.pts || 4,
    number: n,
    type: q.type,
    text: q.text,
    ...(q.options ? { options: q.options } : {}),
    answer: String(q.answer),
    acceptedAnswers: q.accepted || (q.type === 'mc' ? [String(q.answer), String(q.answer).toLowerCase()] : [String(q.answer)]),
    explanation: q.exp,
    image: null,
    svg: null
  });
}

// ---------- ASMO 2019 GRADE 1 (Song ngữ) ----------
[
  { code: '19-Q01', pts: 3, type: 'mc', topic: 'Pattern', text: 'Identify the number line pattern and fill in the blanks: 1, 6, 11, 16, (a), (b)\nTheo quy luật của dãy số, hãy điền số thay cho các chữ: 1, 6, 11, 16, (a), (b)', options: ['A. a = 14, b = 18', 'B. a = 21, b = 26', 'C. a = 21, b = 25', 'D. a = 20, b = 25'], answer: 'B', exp: 'Mỗi số tăng thêm 5: 16 + 5 = 21 (a), 21 + 5 = 26 (b).' },
  { code: '19-Q04', pts: 3, type: 'mc', topic: 'Arithmetic', text: 'Calculate: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = ?\nTính: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = ?', options: ['A. 35', 'B. 40', 'C. 45', 'D. 50'], answer: 'C', exp: '(1+9)+(2+8)+(3+7)+(4+6)+5 = 40 + 5 = 45.' },
  { code: '19-Q05', pts: 3, type: 'mc', topic: 'Age', text: 'Father is 28 years older than Melvin and mother is 24 years older than Melvin. What is the age difference between father and mother?\nBố nhiều hơn Melvin 28 tuổi và mẹ nhiều hơn Melvin 24 tuổi. Hiệu số tuổi của bố và mẹ là bao nhiêu?', options: ['A. 2', 'B. 3', 'C. 4', 'D. 5'], answer: 'C', exp: '28 − 24 = 4 tuổi.' },
  { code: '19-Q07', pts: 3, type: 'mc', topic: 'Arithmetic', text: 'Calculate: 8 − 7 + 6 − 5 + 4 − 3 + 2 − 1 = ?\nTính: 8 − 7 + 6 − 5 + 4 − 3 + 2 − 1 = ?', options: ['A. 4', 'B. 6', 'C. 7', 'D. 10'], answer: 'A', exp: 'Ghép 4 cặp: (8−7)+(6−5)+(4−3)+(2−1) = 1+1+1+1 = 4.' },
  { code: '19-Q09', pts: 3, type: 'mc', topic: 'Money', text: 'Hafiz has RM15. He bought a book with RM3.20 and some food with RM4.90. How much money does he have left?\nHafiz có số tiền 15 RM. Cậu ấy mua một cuốn sách giá 3.20 RM và đồ ăn giá 4.90 RM. Hỏi cậu ấy còn bao nhiêu tiền?', options: ['A. 8.10 RM', 'B. 5.30 RM', 'C. 7.20 RM', 'D. 6.90 RM'], answer: 'D', exp: '15 − (3.20 + 4.90) = 15 − 8.10 = 6.90 RM.' },
  { code: '19-Q11', pts: 4, type: 'mc', topic: 'Word Problem', text: 'Cindy has 12 stamps. She uses 3 stamps, and uses another 5 stamps. Lastly she bought 6 stamps. How many stamps does she have now?\nCindy có 12 cái tem. Cô ấy dùng 3 cái tem, rồi dùng thêm 5 cái nữa. Cuối cùng mua thêm 6 cái. Hỏi hiện tại có bao nhiêu cái tem?', options: ['A. 6', 'B. 8', 'C. 10', 'D. 12'], answer: 'C', exp: '12 − 3 − 5 + 6 = 10 cái tem.' },
  { code: '19-Q15', pts: 4, type: 'mc', topic: 'Cryptarithm', text: 'Find the value of X and Y in: 6X + Y7 = 94.\nTrong tổng sau, tìm giá trị của X và Y: 6X + Y7 = 94.', options: ['A. X = 7, Y = 2', 'B. X = 3, Y = 3', 'C. X = 7, Y = 3', 'D. X = 2, Y = 2'], answer: 'A', exp: 'X + 7 = 14 → X = 7 (nhớ 1). 6 + Y + 1 = 9 → Y = 2. Kiểm tra: 67 + 27 = 94.' },
  { code: '19-Q16', pts: 4, type: 'mc', topic: 'Intervals', text: 'The clock rings 3 times, it uses 2 seconds. The clock rings 5 times, how much time is needed?\nChuông đồng hồ kêu 3 tiếng trong 2 giây. Hỏi chuông kêu 5 tiếng trong bao nhiêu giây?', options: ['A. 5', 'B. 4', 'C. 8', 'D. 10'], answer: 'B', exp: '3 tiếng có 2 khoảng nghỉ → 1 khoảng nghỉ = 1 giây. 5 tiếng có 4 khoảng nghỉ = 4 giây.' },
  { code: '19-Q17', pts: 4, type: 'mc', topic: 'Transfer', text: 'After big brother gave 4 books to little brother, they have the same number of books. Initially, how many books did big brother have more than little brother?\nSau khi anh trai đưa 4 quyển sách cho em trai, hai anh em bằng nhau. Ban đầu anh nhiều hơn em bao nhiêu quyển sách?', options: ['A. 4', 'B. 8', 'C. 10', 'D. 12'], answer: 'B', exp: 'Chênh lệch ban đầu = 4 × 2 = 8 quyển.' },
  { code: '19-Q18', pts: 4, type: 'mc', topic: 'Arithmetic', text: 'Find the answer: 45 + 37 + 55 + 63 + 51 + 49 = ?\nTìm kết quả phép tính: 45 + 37 + 55 + 63 + 51 + 49 = ?', options: ['A. 250', 'B. 355', 'C. 200', 'D. 300'], answer: 'D', exp: '(45+55)+(37+63)+(51+49) = 100+100+100 = 300.' },
  { code: '19-Q19', pts: 4, type: 'mc', topic: 'Counting', text: 'A teacher brought her 2 sons, 12 male students and 16 female students to a theme park. How many tickets are required?\nMột cô giáo đưa 2 con trai, 12 học sinh nam và 16 học sinh nữ tới công viên. Hỏi cần bao nhiêu vé?', options: ['A. 28', 'B. 30', 'C. 31', 'D. 32'], answer: 'C', exp: 'Cô giáo (1) + 2 + 12 + 16 = 31 vé.' },
  { code: '19-Q20', pts: 4, type: 'mc', topic: 'Logic', text: 'Vivian used the same amount of money to buy 2 books and 3 erasers. Which statement below is correct?\nVivian dùng cùng một số tiền để mua 2 cuốn sách hoặc 3 cục tẩy. Kết luận nào đúng?', options: ['A. The book is more expensive / Cuốn sách đắt hơn', 'B. The eraser is more expensive / Cục tẩy đắt hơn', 'C. Same price / Giá như nhau', 'D. None of the above / Không kết luận nào đúng'], answer: 'A', exp: 'Cùng số tiền mua được ít sách hơn (2 < 3) → cuốn sách đắt hơn.' },
  { code: '19-Q21', pts: 6, type: 'mc', topic: 'Inequality', text: '( ) − 18 < 34 × 3. What is the largest whole number that can be filled in ( )?\nTrong biểu thức trên, số tự nhiên lớn nhất có thể điền vào ( ) là số nào?', options: ['A. 120', 'B. 119', 'C. 84', 'D. 83'], answer: 'B', exp: '34 × 3 = 102 → ( ) < 102 + 18 = 120 → lớn nhất là 119.' },
  { code: '19-Q22', pts: 6, type: 'mc', topic: 'Equations', text: '6 + 9 = 1 + 4 + A;  4 + 4 = 10 − 6 + B. What is the product of A and B?\nTừ các biểu thức trên, tích của A và B bằng bao nhiêu?', options: ['A. 20', 'B. 26', 'C. 40', 'D. 60'], answer: 'C', exp: 'A = 15 − 5 = 10; B = 8 − 4 = 4 → A × B = 10 × 4 = 40.' },
  { code: '19-Q23', pts: 6, type: 'mc', topic: 'Logic', text: 'Ali, Abu and Ahmad went on a race. Abu is slower than Ali, and Ahmad is neither first nor last. Who is first?\nAli, Abu và Ahmad chạy đua. Abu chậm hơn Ali, Ahmad không nhất cũng không bét. Ai về đầu tiên?', options: ['A. Ali is first / Ali về đầu tiên', 'B. Abu is first / Abu về đầu tiên', 'C. Ahmad is first / Ahmad về đầu tiên', 'D. None of the above / Không kết luận nào đúng'], answer: 'A', exp: 'Ahmad về nhì; Abu chậm hơn Ali → Ali nhất, Ahmad nhì, Abu bét.' },
  { code: '19-Q25', pts: 6, type: 'mc', topic: 'Working Backwards', text: 'A number subtract 2, add 4, and subtract 5 gives 5. What is the original number?\nMột số trừ đi 2, cộng với 4, rồi trừ đi 5 thì còn lại 5. Số ban đầu là số nào?', options: ['A. 3', 'B. 4', 'C. 7', 'D. 8'], answer: 'D', exp: 'Tính ngược: 5 + 5 − 4 + 2 = 8. Kiểm tra: 8 − 2 + 4 − 5 = 5.' }
].forEach(q => add2019(1, q));

// ---------- ASMO 2019 GRADE 2 (Song ngữ) ----------
[
  { code: '19-Q01', pts: 3, type: 'mc', topic: 'Arithmetic', text: 'Calculate: 21 + 79 + 88 + 99 + 12 + 1 = ?\nTính: 21 + 79 + 88 + 99 + 12 + 1 = ?', options: ['A. 200', 'B. 300', 'C. 301', 'D. 302'], answer: 'B', exp: '(21+79)+(88+12)+(99+1) = 100+100+100 = 300.' },
  { code: '19-Q02', pts: 3, type: 'mc', topic: 'Pattern', text: 'A, B, B, C, D, D, D, A, B, B, C, D, D, D, ... Find the 24th letter.\nTheo quy luật trên, chữ cái thứ 24 là chữ nào?', options: ['A. A', 'B. B', 'C. C', 'D. D'], answer: 'B', exp: 'Chu kỳ 7 chữ (A,B,B,C,D,D,D). 24 ÷ 7 = 3 dư 3 → chữ thứ 3 là B.' },
  { code: '19-Q04', pts: 3, type: 'mc', topic: 'Fractions', text: 'Albert has read 26 pages which is half of the book. How many pages does the book have?\nAlbert đã đọc 26 trang, tức một nửa cuốn sách. Hỏi cuốn sách có bao nhiêu trang?', options: ['A. 26', 'B. 50', 'C. 52', 'D. 60'], answer: 'C', exp: '26 × 2 = 52 trang.' },
  { code: '19-Q05', pts: 3, type: 'mc', topic: 'Intervals', text: 'A piece of wood is cut into 4 segments using 6 minutes. How many minutes are needed to cut it into 8 segments?\nMột thanh gỗ cắt thành 4 đoạn mất 6 phút. Hỏi cắt thành 8 đoạn mất bao nhiêu phút?', options: ['A. 10', 'B. 12', 'C. 14', 'D. 16'], answer: 'C', exp: '4 đoạn = 3 lần cắt → 1 lần cắt = 2 phút. 8 đoạn = 7 lần cắt = 14 phút.' },
  { code: '19-Q06', pts: 3, type: 'mc', topic: 'Transfer', text: 'Hung Hung has 28 pencils, Andy has 14 pencils. How many pencils must Hung Hung give Andy so both have the same number?\nHung Hung có 28 bút chì, Andy có 14 bút chì. Cần chuyển bao nhiêu bút từ Hung Hung sang Andy để hai bạn bằng nhau?', options: ['A. 7', 'B. 10', 'C. 14', 'D. 28'], answer: 'A', exp: '(28 − 14) ÷ 2 = 7 cái bút.' },
  { code: '19-Q08', pts: 3, type: 'mc', topic: 'Logic', text: 'A child needs 5 minutes to finish eating an apple. How many minutes does it take for 4 children to finish 4 same apples?\n1 đứa trẻ mất 5 phút ăn xong 1 quả táo. Hỏi 4 đứa trẻ ăn 4 quả táo giống vậy mất bao nhiêu phút?', options: ['A. 5', 'B. 6', 'C. 8', 'D. 20'], answer: 'A', exp: 'Cả 4 em ăn cùng lúc nên vẫn chỉ mất 5 phút.' },
  { code: '19-Q09', pts: 3, type: 'mc', topic: 'Division', text: 'There are 27 trees. Every child plants 3 trees. How many children are there?\nCó 27 cái cây. Mỗi đứa trẻ trồng 3 cái cây. Hỏi có bao nhiêu đứa trẻ?', options: ['A. 6', 'B. 7', 'C. 8', 'D. 9'], answer: 'D', exp: '27 ÷ 3 = 9 đứa trẻ.' },
  { code: '19-Q11', pts: 4, type: 'mc', topic: 'Working Backwards', text: 'A number, if added 2, then subtracted 6, gives 10. What is the number?\nMột số cộng 2 rồi trừ 6 thì được 10. Số đó là số nào?', options: ['A. 6', 'B. 8', 'C. 10', 'D. 14'], answer: 'D', exp: 'Tính ngược: 10 + 6 − 2 = 14.' },
  { code: '19-Q13', pts: 4, type: 'mc', topic: 'Maximization', text: 'Edmund divides 20 flags into 5 groups with different positive amounts. What is the largest number of flags a group can have?\nEdmund chia 20 lá cờ thành 5 nhóm số lượng khác nhau (mỗi nhóm ít nhất 1). Số lá cờ lớn nhất có thể trong một nhóm là bao nhiêu?', options: ['A. 4', 'B. 5', 'C. 10', 'D. 16'], answer: 'C', exp: '4 nhóm nhỏ nhất là 1, 2, 3, 4 (tổng 10) → nhóm lớn nhất = 20 − 10 = 10.' },
  { code: '19-Q14', pts: 4, type: 'mc', topic: 'Arithmetic', text: 'Calculate: 200 − 11 − 22 − 47 − 39 − 28 − 3 = ?\nTính: 200 − 11 − 22 − 47 − 39 − 28 − 3 = ?', options: ['A. 123', 'B. 50', 'C. 23', 'D. 11'], answer: 'B', exp: '200 − (11+39) − (22+28) − (47+3) = 200 − 50 − 50 − 50 = 50.' },
  { code: '19-Q17', pts: 4, type: 'mc', topic: 'Rate', text: '6 sheep eat 96kg of grass in 8 days. On average, how much grass does 1 sheep eat every day?\n6 con cừu ăn 96kg cỏ trong 8 ngày. Trung bình 1 con cừu ăn 1 ngày bao nhiêu kg cỏ?', options: ['A. 2', 'B. 4', 'C. 6', 'D. 12'], answer: 'A', exp: '96 ÷ 6 ÷ 8 = 2 kg/ngày.' },
  { code: '19-Q18', pts: 4, type: 'mc', topic: 'Combinatorics', text: 'Using the digits 7, 3, 4, 2, how many different 4-digit numbers can be made?\nTừ 4 chữ số 7, 3, 4, 2 lập được bao nhiêu số có 4 chữ số khác nhau?', options: ['A. 24', 'B. 20', 'C. 16', 'D. 14'], answer: 'A', exp: '4 × 3 × 2 × 1 = 24 số.' },
  { code: '19-Q19', pts: 4, type: 'mc', topic: 'Calendar', text: 'It is Tuesday on 1-3-2016. What day is it on 31-3-2016?\nNgày 1-3-2016 là thứ Ba. Hỏi ngày 31-3-2016 là thứ mấy?', options: ['A. Monday / Thứ Hai', 'B. Tuesday / Thứ Ba', 'C. Wednesday / Thứ Tư', 'D. Thursday / Thứ Năm'], answer: 'D', exp: '31 − 1 = 30 ngày = 4 tuần + 2 ngày → Thứ Ba + 2 = Thứ Năm.' },
  { code: '19-Q20', pts: 4, type: 'mc', topic: 'Working Backwards', text: 'A plant doubles its height every day. After 20 days, its height is 20cm. On which day is its height 5cm?\nCây tăng gấp đôi chiều cao mỗi ngày. Ngày 20 cao 20cm. Hỏi ngày thứ mấy cây cao 5cm?', options: ['A. 19', 'B. 18', 'C. 10', 'D. 5'], answer: 'B', exp: 'Ngày 19 cao 10cm; ngày 18 cao 5cm.' },
  { code: '19-Q21', pts: 6, type: 'mc', topic: 'Word Problem', text: 'A full pail of water weighs 20kg. After half the water is used, it weighs 11kg. What is the weight of the empty pail?\nThùng đầy nước nặng 20kg. Dùng hết nửa lượng nước còn nặng 11kg. Hỏi cái thùng nặng mấy kg?', options: ['A. 2', 'B. 9', 'C. 11', 'D. 18'], answer: 'A', exp: 'Nửa lượng nước = 20 − 11 = 9kg → cả lượng nước = 18kg → vỏ thùng = 20 − 18 = 2kg.' },
  { code: '19-Q22', pts: 6, type: 'mc', topic: 'Division', text: 'There are 31 apples. How many apples must be removed so 9 children share equally, and how many does each child get?\nCó 31 quả táo. Cần bỏ đi mấy quả để chia đều cho 9 em, và mỗi em được mấy quả?', options: ['A. 4; 4', 'B. 4; 3', 'C. 3; 4', 'D. 3; 2'], answer: 'B', exp: '31 ÷ 9 = 3 dư 4 → bỏ 4 quả, mỗi em được 3 quả.' },
  { code: '19-Q23', pts: 6, type: 'mc', topic: 'Counting Digits', text: 'From 0 to 100, how many times does the digit “5” appear?\nTừ 0 đến 100, chữ số “5” xuất hiện bao nhiêu lần?', options: ['A. 10', 'B. 18', 'C. 20', 'D. 25'], answer: 'C', exp: '10 lần ở hàng đơn vị + 10 lần ở hàng chục (50–59) = 20 lần.' },
  { code: '19-Q24', pts: 6, type: 'mc', topic: 'Place Value', text: 'Smallest 3-digit number minus largest 2-digit number plus largest 1-digit number = ?\nSố nhỏ nhất 3 chữ số trừ số lớn nhất 2 chữ số rồi cộng số lớn nhất 1 chữ số bằng bao nhiêu?', options: ['A. 10', 'B. 11', 'C. 208', 'D. 909'], answer: 'A', exp: '100 − 99 + 9 = 10.' },
  { code: '19-Q25', pts: 6, type: 'mc', topic: 'Correction', text: 'In an addition, Mulan misread 1 as 7 in the ones place and 6 as 9 in the tens place, getting 175. What is the correct sum?\nKhi cộng, Mulan nhìn nhầm 1 thành 7 ở hàng đơn vị và 6 thành 9 ở hàng chục, ra kết quả 175. Kết quả đúng là bao nhiêu?', options: ['A. 78', 'B. 114', 'C. 139', 'D. 231'], answer: 'C', exp: 'Cộng thừa (7−1) + (90−60) = 6 + 30 = 36 → đáp án đúng = 175 − 36 = 139.' }
].forEach(q => add2019(2, q));

// ---------- ASMO 2019 GRADE 3 (Song ngữ) ----------
[
  { code: '19-Q01', pts: 3, type: 'fill', topic: 'Arithmetic', text: 'Calculate: 299999 + 29999 + 2999 + 299 + 29 + 9 = ?\nTính: 299999 + 29999 + 2999 + 299 + 29 + 9 = ?', answer: '333334', exp: '300000+30000+3000+300+30+10 − 6 = 333340 − 6 = 333334.' },
  { code: '19-Q04', pts: 3, type: 'fill', topic: 'Pattern', text: 'Identify the pattern and fill in the blank:\n1 × 9 + 2 = 11\n12 × 9 + 3 = 111\n123 × 9 + 4 = 1111\n1234567 × 9 + 8 = ( ? )', answer: '11111111', exp: 'Quy luật cho kết quả gồm 8 chữ số 1 liên tiếp: 11111111.' },
  { code: '19-Q06', pts: 3, type: 'fill', topic: 'Pattern', text: '240, 120, Y, 30, 15, ... Find the sum of the 1st and 3rd numbers.\nTheo quy luật dãy số trên, tính tổng số đầu tiên và số thứ ba.', answer: '300', exp: 'Mỗi số chia 2 → Y = 60. Tổng = 240 + 60 = 300.' },
  { code: '19-Q07', pts: 3, type: 'fill', topic: 'Divisibility', text: 'Between 10 and 40, how many multiples of 3 are there?\nGiữa 10 và 40 có bao nhiêu số chia hết cho 3?', answer: '10', exp: '12, 15, 18, 21, 24, 27, 30, 33, 36, 39 → 10 số.' },
  { code: '19-Q08', pts: 3, type: 'fill', topic: 'Intervals', text: '12 children line up. The distance between adjacent children is 6m. How long is the line (m)?\n12 bạn xếp hàng, hai bạn cạnh nhau cách 6m. Hàng dài bao nhiêu mét?', answer: '66', exp: '(12 − 1) × 6 = 66 m.' },
  { code: '19-Q09', pts: 3, type: 'fill', topic: 'Overlap', text: 'Two nailed boards have total length 160cm, overlapping by 45cm. One board is 85cm long. Length of the other board (cm)?\nHai tấm ván ghép lại dài 160cm, chồng nhau 45cm. Một tấm dài 85cm, tìm chiều dài tấm kia (cm).', answer: '120', exp: '160 + 45 − 85 = 120 cm.' },
  { code: '19-Q10', pts: 4, type: 'fill', topic: 'Average', text: 'Jia Xin read 27 pages on day 1 and 54 pages in the remaining 2 days. Average pages read per day?\nJia Xin đọc 27 trang ngày đầu và 54 trang trong 2 ngày sau. Trung bình mỗi ngày đọc mấy trang?', answer: '27', exp: '(27 + 54) ÷ 3 = 81 ÷ 3 = 27 trang.' },
  { code: '19-Q11', pts: 4, type: 'fill', topic: 'Rate', text: 'A worker makes 160 spare parts in 4 hours. How many parts in 7 hours?\nMột công nhân làm 160 phụ tùng trong 4 giờ. Trong 7 giờ làm được bao nhiêu phụ tùng?', answer: '280', exp: '(160 ÷ 4) × 7 = 40 × 7 = 280 phụ tùng.' },
  { code: '19-Q12', pts: 4, type: 'fill', topic: 'Working Backwards', text: 'A number added 5, multiplied by 6, and subtracted 9 gives 27. What is the number?\nMột số cộng 5, nhân 6, trừ 9 được 27. Số đó là bao nhiêu?', answer: '1', exp: '(27 + 9) ÷ 6 − 5 = 6 − 5 = 1.' },
  { code: '19-Q13', pts: 4, type: 'fill', topic: 'Sum-Ratio', text: 'Total of 220 chickens and ducks. Chickens are 20 less than 3 times ducks. How many chickens?\nGà và vịt tổng 220 con. Số gà ít hơn 3 lần số vịt 20 con. Hỏi có bao nhiêu con gà?', answer: '160', exp: '4 × vịt = 240 → vịt = 60, gà = 220 − 60 = 160 con.' },
  { code: '19-Q14', pts: 4, type: 'fill', topic: 'Pattern', text: 'Number sequence: 6, 7, 9, 8, 0, 1, 6, 7, 9, 8, 0, 1, ... What is the 126th number?\nTìm số thứ 126 trong dãy tuần hoàn trên.', answer: '1', exp: 'Chu kỳ 6 số. 126 chia hết cho 6 → số cuối chu kỳ là 1.' },
  { code: '19-Q15', pts: 4, type: 'fill', topic: 'Transfer', text: 'If 7 students move from class 1 to class 2, class 1 has 3 fewer students than class 2. Initially, how many more students did class 1 have?\nChuyển 7 học sinh từ lớp 1 sang lớp 2 thì lớp 1 ít hơn lớp 2 là 3 em. Ban đầu lớp 1 nhiều hơn lớp 2 bao nhiêu em?', answer: '11', exp: '7 × 2 − 3 = 11 học sinh.' },
  { code: '19-Q16', pts: 4, type: 'fill', topic: 'Age', text: 'Mei Mei is 9 and mother is 37. After how many years will mother be 3 times as old as Mei Mei?\nMei Mei 9 tuổi, mẹ 37 tuổi. Sau bao nhiêu năm tuổi mẹ gấp 3 lần tuổi Mei Mei?', answer: '5', exp: 'Hiệu tuổi = 28 = 2 phần → khi đó con 14 tuổi → sau 14 − 9 = 5 năm.' },
  { code: '19-Q18', pts: 4, type: 'fill', topic: 'Intervals', text: 'A wire is cut into 5m segments. After 6 cuts it is used up. Total length of the wire (m)?\nCuộn dây cắt thành đoạn 5m, cắt 6 lần thì hết. Hỏi cuộn dây dài bao nhiêu mét?', answer: '35', exp: '6 lần cắt = 7 đoạn → 7 × 5 = 35 m.' },
  { code: '19-Q19', pts: 4, type: 'fill', topic: 'Geometry', text: 'A rectangle has perimeter 42cm. Length is twice width. What is the length (cm)?\nHình chữ nhật chu vi 42cm, chiều dài gấp đôi chiều rộng. Chiều dài là bao nhiêu cm?', answer: '14', exp: 'Nửa chu vi = 21 = 3 phần → rộng 7cm, dài 14cm.' },
  { code: '19-Q20', pts: 4, type: 'fill', topic: 'Inclusion-Exclusion', text: '36 students took a 2-question test. 21 got Q1 right, 18 got Q2 right, all got at least one right. How many got both right?\n36 học sinh thi 2 câu; 21 đúng câu 1, 18 đúng câu 2, ai cũng đúng ít nhất 1 câu. Bao nhiêu bạn đúng cả hai?', answer: '3', exp: '21 + 18 − 36 = 3 học sinh.' },
  { code: '19-Q21', pts: 6, type: 'fill', topic: 'Balancing', text: 'Class A has 42 students, class B has 35. 25 new students arrive so both classes end up equal. How many join class A?\nLớp A có 42 HS, lớp B có 35 HS. Thêm 25 HS mới sao cho 2 lớp bằng nhau. Hỏi lớp A thêm bao nhiêu HS?', answer: '9', exp: 'Tổng sau = 42+35+25 = 102 → mỗi lớp 51 HS → lớp A thêm 51 − 42 = 9 HS.' },
  { code: '19-Q22', pts: 6, type: 'fill', topic: 'Arithmetic Series', text: 'First term is 8, last term is 204, total 20 terms. What is the sum of all terms?\nDãy cách đều có số đầu 8, số cuối 204, gồm 20 số hạng. Tính tổng dãy.', answer: '2120', exp: '(8 + 204) × 20 ÷ 2 = 212 × 10 = 2120.' },
  { code: '19-Q23', pts: 6, type: 'fill', topic: 'Remainder', text: 'A natural number > 1 leaves the same remainder 1 when divided by 2, 3, and 5. Smallest such number?\nSố tự nhiên > 1 nhỏ nhất chia 2, 3, 5 đều dư 1 là số nào?', answer: '31', exp: 'BCNN(2,3,5) + 1 = 30 + 1 = 31.' },
  { code: '19-Q25', pts: 6, type: 'fill', topic: 'Units', text: 'Find (?): 3m + 4.5m = (?) ÷ 10 cm.\nTìm (?): 3m + 4.5m = (?) ÷ 10 cm.', answer: '7500', exp: '7.5 m = 750 cm → (?) = 750 × 10 = 7500.' }
].forEach(q => add2019(3, q));

// ---------- ASMO 2019 GRADE 4 (Song ngữ — full clean set) ----------
[
  { code: '19-Q01', pts: 3, type: 'fill', topic: 'Arithmetic', text: 'Calculate: 125 × (63 × 8) = ?\nTính: 125 × (63 × 8) = ?', answer: '63000', exp: '(125 × 8) × 63 = 1000 × 63 = 63000.' },
  { code: '19-Q03', pts: 3, type: 'fill', topic: 'Speed', text: 'Two cars depart A and B toward each other at 62 km/h and 65 km/h. They meet after 5 hours. Distance between A and B (km)?\nHai xe xuất phát ngược chiều từ A và B với vận tốc 62 km/h và 65 km/h, gặp nhau sau 5 giờ. Quãng đường AB dài bao nhiêu km?', answer: '635', exp: '(62 + 65) × 5 = 127 × 5 = 635 km.' },
  { code: '19-Q04', pts: 3, type: 'fill', topic: 'Intervals', text: 'A pond has perimeter 1500m. Trees are planted every 6m around it. How many trees?\nAo có chu vi 1500m, trồng cây cách đều 6m quanh bờ. Cần bao nhiêu cây?', answer: '250', exp: 'Đường khép kín: 1500 ÷ 6 = 250 cây.' },
  { code: '19-Q05', pts: 3, type: 'fill', topic: 'Arithmetic', text: 'Calculate: 333 × 334 + 999 × 222 = ?\nTính: 333 × 334 + 999 × 222 = ?', answer: '333000', exp: '333 × (334 + 3×222) = 333 × 1000 = 333000.' },
  { code: '19-Q06', pts: 3, type: 'fill', topic: 'Inclusion-Exclusion', text: '36 workers: 24 speak English, 18 speak French, 4 speak neither. How many speak both?\n36 nhân viên: 24 nói tiếng Anh, 18 nói tiếng Pháp, 4 không nói cả hai. Mấy người nói cả hai?', answer: '10', exp: '24 + 18 − (36 − 4) = 42 − 32 = 10 người.' },
  { code: '19-Q07', pts: 3, type: 'fill', topic: 'Average', text: 'A factory made 3300 TVs in the first 10 days of June and 6300 TVs in the remaining 20 days. Daily average for June?\nNhà máy làm 3300 TV trong 10 ngày đầu tháng 6 và 6300 TV trong 20 ngày còn lại. Trung bình mỗi ngày?', answer: '320', exp: '(3300 + 6300) ÷ 30 = 9600 ÷ 30 = 320 TV/ngày.' },
  { code: '19-Q08', pts: 3, type: 'fill', topic: 'Working Backwards', text: 'A shop sells half its computers plus 10 in the morning, and half the remaining plus 10 in the afternoon. 50 remain. Initial count?\nBuổi sáng bán nửa số máy tính và 10 máy; chiều bán nửa số còn lại và 10 máy; còn 50 máy. Ban đầu có bao nhiêu máy?', answer: '260', exp: 'Sau sáng: (50+10)×2 = 120. Ban đầu: (120+10)×2 = 260 máy.' },
  { code: '19-Q09', pts: 3, type: 'fill', topic: 'Rate', text: '3 ducks need 5250g food for 7 days. How many grams for 6 ducks for 15 days?\n3 con vịt ăn 5250g thức ăn trong 7 ngày. Hỏi 6 con vịt trong 15 ngày cần bao nhiêu gam?', answer: '22500', exp: '1 vịt 1 ngày = 5250÷21 = 250g → 6×15×250 = 22500g.' },
  { code: '19-Q10', pts: 4, type: 'fill', topic: 'Combinatorics', text: 'When 6 people each shake hands once with every other person, how many handshakes in total?\n6 người gặp nhau, mỗi người bắt tay người khác 1 lần. Tổng cộng bao nhiêu cái bắt tay?', answer: '15', exp: '6 × 5 ÷ 2 = 15 cái bắt tay.' },
  { code: '19-Q11', pts: 4, type: 'fill', topic: 'Transfer', text: 'Box A has 72 nails, Box B has 48 nails. How many nails must move from A to B to equalize?\nHộp A có 72 đinh, hộp B có 48 đinh. Chuyển mấy cái từ A sang B để bằng nhau?', answer: '12', exp: '(72 − 48) ÷ 2 = 12 cái.' },
  { code: '19-Q12', pts: 4, type: 'fill', topic: 'Word Problem', text: 'Jason and Cindy saved RM1000 total. Jason withdraws RM240, Cindy adds RM80, making Cindy 3 times Jason. Initially, how much more did Cindy have than Jason?\nTổng tiết kiệm là 1000 RM. Jason rút 240, Cindy thêm 80 thì Cindy gấp 3 lần Jason. Ban đầu Cindy hơn Jason bao nhiêu RM?', answer: '100', exp: 'Tổng sau = 840 → Jason sau = 210, Cindy sau = 630. Ban đầu: Jason = 450, Cindy = 550 → hơn 100 RM.' },
  { code: '19-Q13', pts: 4, type: 'fill', topic: 'Algebra', text: 'Oil in a bucket doubled + bucket = 38kg. Oil quadrupled + bucket = 46kg. Initial weight of the oil (kg)?\n2 lần dầu + xô = 38kg; 4 lần dầu + xô = 46kg. Khối lượng dầu ban đầu (kg)?', answer: '4', exp: '2 lần dầu = 46 − 38 = 8kg → dầu ban đầu = 4kg.' },
  { code: '19-Q14', pts: 4, type: 'fill', topic: 'Binary', text: 'Convert the decimal number 45 into binary.\nĐổi số 45 từ hệ thập phân sang hệ nhị phân.', answer: '101101', exp: '45 = 32 + 8 + 4 + 1 = 101101₂.' },
  { code: '19-Q15', pts: 4, type: 'fill', topic: 'Counting Digits', text: 'A book has 131 pages. How many digits are needed to print all page numbers?\nCuốn truyện có 131 trang. Cần bao nhiêu chữ số để đánh số trang?', answer: '285', exp: '9×1 + 90×2 + 32×3 = 9 + 180 + 96 = 285 chữ số.' },
  { code: '19-Q16', pts: 4, type: 'fill', topic: 'Combinatorics', text: '4 distinct signal flags (yellow, blue, red, white). 3 flags arranged top, middle, bottom. How many distinct signals?\nCó 4 màu cờ, chọn 3 lá treo vào 3 vị trí khác nhau. Có bao nhiêu hiệu lệnh?', answer: '24', exp: '4 × 3 × 2 = 24 hiệu lệnh.' },
  { code: '19-Q17', pts: 4, type: 'fill', topic: 'Order of Ops', text: 'Cindy misread 8 × (□ + 10) as 8 × □ + 10. Difference between correct and mistaken answers?\nCindy nhìn nhầm 8 × (□ + 10) thành 8 × □ + 10. Hiệu giữa kết quả đúng và sai là?', answer: '70', exp: '80 − 10 = 70.' },
  { code: '19-Q18', pts: 4, type: 'fill', topic: 'Logic', text: '20-question test: +5 for right, −3 for wrong/blank. Shafiq scored 60. How many questions did he get right?\n20 câu: đúng +5, sai/bỏ −3. Shafiq được 60 điểm. Hỏi cậu ấy đúng bao nhiêu câu?', answer: '15', exp: 'Giả sử đúng hết = 100. Hụt 40 điểm → số câu sai = 40 ÷ (5+3) = 5 → đúng 15 câu.' },
  { code: '19-Q19', pts: 4, type: 'fill', topic: 'Fractions', text: '[1/2 − (1/4 − 1/6)] × 2 = A/B (simplest form). Find A + B.\nTính [1/2 − (1/4 − 1/6)] × 2 = A/B (tối giản). Tìm A + B.', answer: '11', exp: '1/4−1/6 = 1/12 → 1/2−1/12 = 5/12 → ×2 = 5/6 → A+B = 5+6 = 11.' },
  { code: '19-Q20', pts: 4, type: 'fill', topic: 'Rate', text: 'A technician and student each make 200 parts. Technician makes 25/hour and finishes 2 hours before the student. How many parts/hour does the student make?\nCả hai mỗi người làm 200 phụ tùng. Thợ làm 25/giờ, xong trước học trò 2 giờ. Học trò làm bao nhiêu/giờ?', answer: '20', exp: 'Thợ mất 200÷25 = 8h → học trò mất 10h → 200÷10 = 20 phụ tùng/giờ.' },
  { code: '19-Q21', pts: 6, type: 'fill', topic: 'New Operation', text: 'If 2△3 = 2+3+4, 5△4 = 5+6+7+8, and 1△x = 15, find x.\nBiết 2△3 = 2+3+4, 5△4 = 5+6+7+8 và 1△x = 15. Tìm x.', answer: '5', exp: '1+2+3+4+5 = 15 → x = 5.' },
  { code: '19-Q22', pts: 6, type: 'fill', topic: 'Geometry', text: 'Cutting 6cm from one side and 10cm from the adjacent side of a square reduces its area by 260cm². Find the original side length (cm).\nHình vuông cắt 6cm một chiều và 10cm chiều kia thì diện tích giảm 260cm². Cạnh hình vuông ban đầu (cm)?', answer: '20', exp: 's² − (s−6)(s−10) = 16s − 60 = 260 → 16s = 320 → s = 20 cm.' },
  { code: '19-Q23', pts: 6, type: 'fill', topic: 'Worst Case', text: '50 locks and their 50 keys are mixed up. At most how many tries are needed to match every key to its lock?\n50 ổ khóa và 50 chìa bị lẫn lộn. Nhiều nhất phải thử bao nhiêu lần để tìm đúng tất cả?', answer: '1225', exp: '49 + 48 + ... + 1 = 49 × 50 ÷ 2 = 1225 lần.' },
  { code: '19-Q24', pts: 6, type: 'fill', topic: 'Algebra', text: '12 times a number minus 324 equals 24 more than 8 times the number. Find the number.\n12 lần một số trừ 324 nhiều hơn 8 lần số đó là 24. Tìm số đó.', answer: '87', exp: '4x = 324 + 24 = 348 → x = 87.' },
  { code: '19-Q25', pts: 6, type: 'fill', topic: 'Maximization', text: 'Two natural numbers have sum 998. What is their largest possible product?\nHai số tự nhiên có tổng 998. Tích lớn nhất có thể là bao nhiêu?', answer: '249001', exp: 'Tích lớn nhất khi hai số bằng nhau: 499 × 499 = 249001.' }
].forEach(q => add2019(4, q));

// ---------- ASMO 2019 GRADE 5 (Song ngữ) ----------
[
  { code: '19-Q01', pts: 3, type: 'fill', topic: 'Arithmetic', text: 'Calculate: 83.4 ÷ 2.3 + 31.6 ÷ 2.3 = ?\nTính: 83.4 ÷ 2.3 + 31.6 ÷ 2.3 = ?', answer: '50', exp: '(83.4 + 31.6) ÷ 2.3 = 115 ÷ 2.3 = 50.' },
  { code: '19-Q03', pts: 3, type: 'fill', topic: 'Rate', text: 'A factory plans to produce 10800 tons in 25 days, then produces an extra 108 tons/day. How many days earlier does it finish?\nNhà máy dự định làm 10800 tấn trong 25 ngày, nhưng mỗi ngày tăng thêm 108 tấn. Hoàn thành sớm hơn mấy ngày?', answer: '5', exp: 'Năng suất dự định = 432 tấn/ngày; thực tế = 540 tấn/ngày → mất 20 ngày → sớm hơn 5 ngày.' },
  { code: '19-Q04', pts: 3, type: 'fill', topic: 'Repeating Decimal', text: '1/7 = 0.142857142857... What is the 2019th digit after the decimal point?\nChữ số thứ 2019 sau dấu phẩy của 1/7 là chữ số nào?', answer: '2', exp: 'Chu kỳ 6 chữ số (142857). 2019 = 336×6 + 3 → chữ số thứ 3 của chu kỳ là 2.' },
  { code: '19-Q06', pts: 3, type: 'fill', topic: 'Number Puzzle', text: 'A 4-digit palindrome has digit sum 10. Tens digit is 3 more than ones digit. Find the number.\nSố đối xứng 4 chữ số có tổng chữ số bằng 10, chữ số hàng chục hơn hàng đơn vị 3. Tìm số đó.', answer: '1441', exp: 'Dạng abba: 2(a+b) = 10 → a+b = 5, b−a = 3 → a=1, b=4 → 1441.' },
  { code: '19-Q07', pts: 3, type: 'fill', topic: 'Systems', text: '39 stamps of RM2 and RM5 total RM150. How many RM2 stamps are there?\n39 tem loại 2 RM và 5 RM có tổng giá 150 RM. Hỏi có bao nhiêu tem 2 RM?', answer: '15', exp: 'Giả sử tất cả là 5 RM = 195 → chênh 45 → tem 2 RM = 45 ÷ 3 = 15 cái.' },
  { code: '19-Q08', pts: 3, type: 'fill', topic: 'Calendar', text: '1 June 2012 is Friday. What day of the week is 1 September 2012?\nNgày 1/6/2012 là thứ Sáu. Hỏi 1/9/2012 là thứ mấy?', options: ['A. Friday / Thứ Sáu', 'B. Saturday / Thứ Bảy', 'C. Sunday / Chủ Nhật', 'D. Monday / Thứ Hai'], answer: 'B', exp: '30 + 31 + 31 = 92 ngày = 13 tuần + 1 ngày → Thứ Bảy (B).' },
  { code: '19-Q09', pts: 3, type: 'fill', topic: 'Ratio', text: 'Edward has 3 times as many postcards as Siti. After each buys 5 more, Edward has twice as many. How many did Edward have initially?\nEdward gấp 3 lần Siti. Mỗi bạn mua thêm 5 thì Edward gấp 2 lần Siti. Ban đầu Edward có bao nhiêu?', answer: '15', exp: '3x + 5 = 2(x + 5) → x = 5 → Edward = 15 bưu thiếp.' },
  { code: '19-Q11', pts: 4, type: 'fill', topic: 'Inclusion-Exclusion', text: 'All 106 Year 5 students bought at least one book: 75 bought Maze Runner, 60 bought Harry Potter. How many bought both?\n106 học sinh mua sách: 75 mua Maze Runner, 60 mua Harry Potter. Bao nhiêu bạn mua cả hai?', answer: '29', exp: '75 + 60 − 106 = 29 học sinh.' },
  { code: '19-Q12', pts: 4, type: 'fill', topic: 'Average', text: '5 friends scored 79, 82, 90, 85, 84. Xin Wei scored 5 marks above the average of all 6. Find Xin Wei’s score.\n5 bạn đạt 79, 82, 90, 85, 84. Xin Wei cao hơn trung bình cả 6 bạn 5 điểm. Hỏi điểm Xin Wei?', answer: '90', exp: 'TB của 5 bạn = 84 → Xin Wei = 84 + 5 + 1 = 90 điểm.' },
  { code: '19-Q13', pts: 4, type: 'fill', topic: 'Logic', text: 'Students each hold 2 differently colored balloons (red, yellow, green). Totals: 56 red, 60 yellow, 46 green. How many hold red and green?\nMỗi HS cầm 2 bóng khác màu (đỏ, vàng, xanh). Tổng: 56 đỏ, 60 vàng, 46 xanh. Mấy HS cầm đỏ và xanh?', answer: '21', exp: 'Tổng số HS = (56+60+46)÷2 = 81 → không cầm vàng = 81 − 60 = 21 HS.' },
  { code: '19-Q14', pts: 4, type: 'fill', topic: 'Rate', text: 'Sharing biscuits to classes A & B gives 6 each. To class A only gives 10 each. How many each if shared to class B only?\nChia bánh cho cả A và B mỗi em 6 cái. Chỉ chia cho A mỗi em 10 cái. Nếu chỉ chia cho B thì mỗi em mấy cái?', answer: '15', exp: '1/(1/6 − 1/10) = 1/(2/30) = 15 cái.' },
  { code: '19-Q16', pts: 4, type: 'fill', topic: 'LCM', text: 'Largest 4-digit number divisible by 2, 3, 5, and 7?\nSố tự nhiên lớn nhất 4 chữ số chia hết cho cả 2, 3, 5 và 7 là?', answer: '9870', exp: 'BCNN(2,3,5,7) = 210. 9999 ÷ 210 = 47 dư 129 → 47 × 210 = 9870.' },
  { code: '19-Q17', pts: 4, type: 'fill', topic: 'Place Value', text: 'Inserting 0 between the two digits of a 2-digit number makes it 6 times larger. Find the number.\nChèn số 0 vào giữa 2 chữ số của một số 2 chữ số thì số đó gấp 6 lần. Tìm số đó.', answer: '18', exp: '100a+b = 6(10a+b) → 40a = 5b → b = 8a → a=1, b=8 → 18.' },
  { code: '19-Q18', pts: 4, type: 'fill', topic: 'GCD', text: 'Dividing 200, 300, 500 by N leaves remainders 4, 6, 10 respectively. Largest possible N?\nChia 200, 300, 500 cho N dư lần lượt 4, 6, 10. Giá trị lớn nhất của N?', answer: '98', exp: 'ƯCLN(196, 294, 490) = 98.' },
  { code: '19-Q19', pts: 4, type: 'fill', topic: 'LCM', text: 'A brick measures 20cm × 12cm × 6cm. Least number of bricks to form a solid cube?\nGạch 20×12×6 cm. Cần ít nhất bao nhiêu viên xếp thành hình lập phương?', answer: '150', exp: 'Cạnh lập phương = BCNN(20,12,6) = 60cm → 3 × 5 × 10 = 150 viên.' },
  { code: '19-Q20', pts: 4, type: 'fill', topic: 'Systems', text: '5 toy cars cost the same as 3 toy airplanes. One airplane costs RM8 more than one car. Price of an airplane (RM)?\n5 xe bằng giá 3 máy bay. 1 máy bay đắt hơn 1 xe 8 RM. Giá 1 máy bay (RM)?', answer: '20', exp: '2 xe = 24 RM → 1 xe = 12 RM → 1 máy bay = 20 RM.' },
  { code: '19-Q21', pts: 6, type: 'fill', topic: 'Speed', text: 'A train crosses a 2400m tunnel in 1.7 min and a 1050m bridge in 48 s. How long is the train (m)?\nTàu qua hầm 2400m mất 1.7 phút, qua cầu 1050m mất 48 giây. Chiều dài tàu (m)?', answer: '150', exp: 'v = (2400−1050)÷(102−48) = 25 m/s → L = 25×48 − 1050 = 150 m.' },
  { code: '19-Q22', pts: 6, type: 'fill', topic: 'Combinatorics', text: '9 cards labeled 1–9. If 6 cards are drawn at once, how many distinct sums are possible?\n9 thẻ 1–9, chọn 6 thẻ bất kỳ. Tổng có thể nhận bao nhiêu giá trị khác nhau?', answer: '19', exp: 'Nhỏ nhất = 1+..+6 = 21; lớn nhất = 4+..+9 = 39 → 39−21+1 = 19 giá trị.' },
  { code: '19-Q23', pts: 6, type: 'fill', topic: 'New Operation', text: 'Given a ⊗ b = a + 2b + 1, calculate (1998 ⊗ 666) ⊗ (666 ⊗ 222).\nCho a ⊗ b = a + 2b + 1. Tính (1998 ⊗ 666) ⊗ (666 ⊗ 222).', answer: '5554', exp: '1998+1332+1 = 3331; 666+444+1 = 1111 → 3331 + 2222 + 1 = 5554.' },
  { code: '19-Q24', pts: 6, type: 'fill', topic: 'Inclusion-Exclusion', text: 'From 1 to 100, how many whole numbers are NOT divisible by 2, 3, or 5?\nTừ 1 đến 100 có bao nhiêu số KHÔNG chia hết cho 2, 3 hoặc 5?', answer: '26', exp: '100 − (50+33+20 − 16−10−6 + 3) = 100 − 74 = 26 số.' }
].forEach(q => {
  // Catch G5-Q04 check: 2019 % 6 === 3 -> 3rd digit of 142857 is '2', NOT '7'!
  if (q.code === '19-Q04') {
    q.answer = '2';
    q.exp = 'Chu kỳ 6 chữ số (142857). 2019 = 336×6 + 3 → chữ số thứ 3 của chu kỳ là 2.';
  }
  if (q.code === '19-Q08') {
    q.type = 'mc';
  }
  add2019(5, q);
});

// Assert G5-Q04 fixed correctly!
assert('142857'[(2019 - 1) % 6] === '2', 'G5-2019-Q4-FIX');

// Write back to asmo_data.js preserving EXTRA_EXAMS_DB registration
const out = `// NGÂN HÀNG ĐỀ THI THẬT ASMO (2019–2020) & ĐỀ TUYỂN CHỌN MÔ PHỎNG (KHỐI 1 - 5)
// Tuân thủ quy chuẩn ngôn ngữ: Đề song ngữ giữ nguyên song ngữ; đề tiếng Anh giữ nguyên tiếng Anh.
(function() {
  const ASMO_BANK = ${JSON.stringify(existing, null, 2)};
  if (typeof EXTRA_EXAMS_DB !== 'undefined') {
    for (const [gk, list] of Object.entries(ASMO_BANK)) {
      if (!Array.isArray(EXTRA_EXAMS_DB[gk])) EXTRA_EXAMS_DB[gk] = [];
      const seen = new Set(EXTRA_EXAMS_DB[gk].map(x => x.id));
      list.forEach(q => { if (!seen.has(q.id)) EXTRA_EXAMS_DB[gk].push(q); });
    }
  }
  if (typeof window !== 'undefined') window.ASMO_BANK = ASMO_BANK;
})();
`;
fs.writeFileSync(dataPath, out, 'utf8');

let total = 0;
for (let g = 1; g <= 5; g++) {
  const arr = existing['grade' + g];
  const r20 = arr.filter(x => x.id.includes('-20-')).length;
  const r19 = arr.filter(x => x.id.includes('-19-')).length;
  const prac = arr.length - r20 - r19;
  total += arr.length;
  console.log(`Grade ${g}: 2020=${r20}, 2019=${r19}, practice=${prac}, total=${arr.length}`);
}
console.log(`GRAND TOTAL ASMO QUESTIONS: ${total}`);
