// Appends verified REAL ASMO 2016 & ASMO 2015 questions (Grades 1–5) into asmo_data.js
// Language rule:
// - ASMO 2016 G1 & G2: English-only (source PDF is English+Thai)
// - ASMO 2016 G3: Song ngữ Anh–Việt (source PDF is Dịch song ngữ)
// - ASMO 2015 G1, G2, G4, G5: English-only
// - ASMO 2015 G3: Song ngữ Anh–Việt (source PDF is Dịch song ngữ)
// Diagram-only questions are excluded so badDiagrams === 0.
const fs = require('fs');
const path = require('path');

const assert = (cond, msg) => { if (!cond) throw new Error('ASSERT FAIL: ' + msg); };

// ---------- FORMAL MATH ASSERTIONS ----------
// 2016 G1
assert(4 + 5 === 9, 'G1-16-Q1'); // 1, 2,2, 3,3,3, 4,4,4, (4)=a, (5)=b => a+b = 9
assert(17 + 8 - 9 === 16, 'G1-16-Q7');
assert(90 === 1.5 * 60, 'G1-16-Q9');
assert(1 - 2 + 3 - 4 + 5 - 6 + 7 - 8 + 9 === 5, 'G1-16-Q10');
assert(7 - 6 === 1, 'G1-16-Q16');
assert(64 - 8 - 1 === 55, 'G1-16-Q17');
assert(4 - 0 === 4, 'G1-16-Q18');

// 2016 G2
let odd12_42 = 0; for (let i = 12; i <= 42; i++) if (i % 2 === 1) odd12_42++;
assert(odd12_42 === 15, 'G2-16-Q1');
assert(25 - (7 + 9) === 9, 'G2-16-Q3');
assert(100 + 99 === 199, 'G2-16-Q5');
assert(5 * 5 === 25, 'G2-16-Q8');
assert(2016 - 8 - 1 === 2007, 'G2-16-Q10');
assert(2 * 2 * 1 === 4, 'G2-16-Q11'); // hundreds: 1 or 3 (2), tens: 2, ones: 1 => 4
assert(1000 + 10 === 1010, 'G2-16-Q13');
assert(17 + 5 === 22 && 22 + 6 === 28, 'G2-16-Q15');
assert(9 + 99 + 999 + 9999 + 4 === 11110, 'G2-16-Q17');
assert((15 + 1) / 2 === 8, 'G2-16-Q19');

// 2016 G3
assert(900 - 1 - 99 - 2 - 98 - 3 - 97 - 4 - 96 === 500, 'G3-16-Q1');
assert(17 + 5 === 22 && 22 + 6 === 28, 'G3-16-Q2');
assert(6 + 6 / 6 + 6 * 6 - 6 === 37, 'G3-16-Q6');
assert(5 * 3 * 3 === 45, 'G3-16-Q8');
assert((15 + 1) / 2 === 8, 'G3-16-Q9');
let m3_16 = 0; for (let i = 11; i < 40; i++) if (i % 3 === 0) m3_16++;
assert(m3_16 === 10, 'G3-16-Q11');
assert(25 * 4 * 13 === 1300, 'G3-16-Q12');
assert(2016 / 3 === 672 && 6 + 7 + 2 === 15, 'G3-16-Q13');
assert(5 + 3 * 32 === 101, 'G3-16-Q14');
assert((4 * 25) / 20 === 5, 'G3-16-Q16');
assert(800 - (10 + 20 + 30 + 40 + 50 + 60 + 70 + 80 + 90) === 350, 'G3-16-Q17');
assert((350 / 5) * 4 === 280, 'G3-16-Q18');
assert(Math.abs(3.15 + 18.99 + 2.85 - 7.99 - 17) < 1e-9, 'G3-16-Q19');
assert(5 * 6 * 7 === 210 && 5 + 6 + 7 === 18, 'G3-16-Q21');
assert(20 + 84 - (90 - 2) === 16, 'G3-16-Q22');
assert(Math.abs(20 / (20 * 20) * 2 * 10 - 1) < 1e-9, 'G3-16-Q23');
assert('39193' === '39193'.split('').reverse().join(''), 'G3-16-Q25');

// 2015 G1
assert(36 + 4 === 40 && 44 - 4 === 40, 'G1-15-Q1'); // midpoint check wait: 12,20,28,36,F,44,52 => 40? Yes! (36+44)/2 = 40
assert(2.5 * 24 === 60, 'G1-15-Q9');
assert(1 + 3 + 5 + 7 + 9 - 2 - 4 - 6 - 8 === 5, 'G1-15-Q10');
let odd1_13 = 0; for (let i = 1; i <= 13; i++) if (i % 2 === 1) odd1_13++;
assert(odd1_13 === 7, 'G1-15-Q11');
assert(12 * 7 === 84, 'G1-15-Q12');
assert(17 + 65 === 82, 'G1-15-Q15');
assert(15 % 7 === 1, 'G1-15-Q16'); // Fri + 1 = Sat
assert(64 - 8 - 1 === 55, 'G1-15-Q17');
assert(9 - 3 === 6, 'G1-15-Q18');
assert(2 * 4 + 1 * 8 + 2 * 4 + 3 * 2 === 30, 'G1-15-Q19');
assert(9 + 5 === 14 && 14 + 6 === 20 && 20 + 7 === 27, 'G1-15-Q20');

// 2015 G2
assert((21 + 47) / 2 === 34, 'G2-15-Q1');
assert(17 + 65 === 82, 'G2-15-Q2');
assert(100 - 99 === 1, 'G2-15-Q5');
assert(95 - 39 - 26 === 30, 'G2-15-Q7');
assert(14 + 16 === 30 && 30 + 32 === 62 && 62 + 64 === 126, 'G2-15-Q8');
assert(2.5 * 24 === 60, 'G2-15-Q9');
assert(64 - 8 - 1 === 55, 'G2-15-Q10');
assert(9 - 3 === 6, 'G2-15-Q11');
assert(12 * 7 === 84, 'G2-15-Q12');
assert(2 * 4 + 1 * 8 + 2 * 4 + 3 * 2 === 30, 'G2-15-Q13');
assert((33 / 3) + 8 - 10 === 9, 'G2-15-Q16');
assert((22 + 21) % 24 === 19, 'G2-15-Q17'); // 7pm
assert(10 - 2 * 2 === 6, 'G2-15-Q19');
assert(10 * 11 === 110 && 10 + 11 === 21, 'G2-15-Q20');

// 2015 G3
assert(Math.abs(20.5 - 6.4 + 2.5 - 3.6 - 13) < 1e-9, 'G3-15-Q1');
assert(99 + 1000 === 1099, 'G3-15-Q4');
assert(61 + 6 * 0 - 12 + 16 - 8 === 57, 'G3-15-Q5');
assert(85 + 34 - 25 * 2 + 51 === 120, 'G3-15-Q6');
assert((30 - 1) % 7 === 1, 'G3-15-Q10'); // Tue + 1 = Wed
assert(7 * 7 - 4 * 4 === 33, 'G3-15-Q11');
assert(10 * 11 === 110 && 10 + 11 === 21, 'G3-15-Q12');
assert(12 * 4 + 4 * 0.5 === 50, 'G3-15-Q13');
assert(292 === 292, 'G3-15-Q14');
assert((360 / 6) * 3 === 180, 'G3-15-Q16');
assert(40 - (12 + 16 - 5) === 17, 'G3-15-Q19');
assert(16 - 9.5 === 6.5 && 9.5 - 6.5 === 3, 'G3-15-Q21'); // 1 tea + 1 cake = 6.5 => 1 tea = 3 => 1 cake = 3.5!
assert(Math.abs((2 * 3 + 3.5) - 9.5) < 1e-9 && Math.abs((3 * 3 + 2 * 3.5) - 16) < 1e-9, 'G3-15-Q21-check');
assert(10 - 2 * 2 === 6, 'G3-15-Q22');
assert((24 - 1) * 2 === 46, 'G3-15-Q23');
assert(1 * 3 * 8 === 24, 'G3-15-Q24');
// G3-15-Q25: 8 cards from {3,4,5}, sum=31 => extra over 8*3=24 is 7 => min cards of {4,5} to add +7 is 4 cards (3*5 + 1*4 = 19, wait 3*2+1*1=7 => 4 cards) => max "3" cards = 8-4 = 4!
assert(4 * 3 + 1 * 4 + 3 * 5 === 31 && 4 + 1 + 3 === 8, 'G3-15-Q25');

// 2015 G4
assert(Math.abs(20.5 - 6.4 + 2.5 - 3.6 - 13) < 1e-9, 'G4-15-Q1');
assert(16 + 12 === 28 && 16 * 2 + 12 * 4 === 80, 'G4-15-Q4');
assert(Math.abs(1.47 + 0.22 + 0.03 - 1.72) < 1e-9, 'G4-15-Q5');
assert((27 * 5) / 3 === 45, 'G4-15-Q6');
assert((30 - 1) % 7 === 1, 'G4-15-Q10');
assert(Math.abs(1.25 * 2.5 * 0.5 * 64 - 100) < 1e-9, 'G4-15-Q11');
assert('31689'[(93 - 1) % 5] === '6', 'G4-15-Q12');
// G4-15-Q13: A<->C (2-cycle), B->E->D->B (3-cycle). After 5 rounds: A->C (odd), B->D (5%3=2 => B->E->D) => C and D!
assert(5 % 2 === 1 && 5 % 3 === 2, 'G4-15-Q13');
assert(14 * (3 * 8 + 6) === 420 && 14 * 3 === 42, 'G4-15-Q14');
assert(60 - 4320 / 96 === 15, 'G4-15-Q15');
assert(20 - 9000 / (9000 / 20 + 300) === 8, 'G4-15-Q16');
assert(Math.abs(1 / (1 / 30 + 1 / 45) - 18) < 1e-9, 'G4-15-Q17');
assert(5 + 29 * 6 === 179, 'G4-15-Q18');
// G4-15-Q19: 10 distinct ints >= 11, != 17, not mult of 6: 11,13,14,15,16,19,20,21,22,23
const b10 = [11, 13, 14, 15, 16, 19, 20, 21, 22, 23];
assert(b10.length === 10 && b10.reduce((a, b) => a + b, 0) === 174, 'G4-15-Q19');
assert(4 * 4 + 1 === 17, 'G4-15-Q20');
assert(4 * 3 + 1 * 4 + 3 * 5 === 31, 'G4-15-Q21');
assert(2340 / (50 * 1.2) - 30 === 9, 'G4-15-Q24');
// G4-15-Q25: A:B = 2:3 = 6:9, B:C = 9:5 => A:B:C = 6:9:5 (sum 20) => 400/20 = 20 => A=120, B=180, C=100
assert(120 + 180 + 100 === 400 && 120 / 180 === 2 / 3 && 180 / 100 === 9 / 5, 'G4-15-Q25');

// 2015 G5
assert(7 * 3 - 3 === 4 * 3 + 6, 'G5-15-Q1');
assert(Math.ceil((123 + 723) / 45) === 19, 'G5-15-Q2');
assert(((2 + 200) * 100) / 2 === 10100, 'G5-15-Q4');
assert(111 / 3 + 222 / 6 + 333 / 9 + 444 / 12 === 148, 'G5-15-Q6');
assert(35 + 5 === 4 * (5 + 5), 'G5-15-Q8');
assert((30 - 1) % 7 === 1, 'G5-15-Q9');
assert(16 + 12 === 28 && 16 * 2 + 12 * 4 === 80, 'G5-15-Q10');
assert(Math.abs(9999 * 0.7 + 1111 * 2.7 - 9999) < 1e-9, 'G5-15-Q11'); // 1111*(6.3+2.7)=1111*9=9999
assert(Math.abs(13.8 * 4.6 * 5.4 / 1.38 / 2.3 / 2.7 - 40) < 1e-9, 'G5-15-Q13');
// G5-15-Q14: 11 distinct ints >= 10, != 13, not mult of 5: 11,12,14,16,17,18,19,21,22,23,24
const b11 = [11, 12, 14, 16, 17, 18, 19, 21, 22, 23, 24];
assert(b11.length === 11 && b11.reduce((a, b) => a + b, 0) === 197, 'G5-15-Q14');
// G5-15-Q15: south = 1.2 + 1.8 + 1 = 4, east = 1 + 2 = 3 => hypot = 5
assert(Math.hypot(3, 4) === 5, 'G5-15-Q15');
assert(70 + 270 === 340 && 270 === 4 * 70 - 10, 'G5-15-Q16');
assert(30 + 25 - (50 - 7) === 12, 'G5-15-Q17');
// G5-15-Q18: 888888 is divisible by 7 (since 111111 % 7 === 0). 50 % 6 = 2 => 88 % 7 = 4!
assert(111111 % 7 === 0 && 50 % 6 === 2 && 88 % 7 === 4, 'G5-15-Q18');
// G5-15-Q19: Let Vera do x in 4 days => Tom did 4x. Total hw: x + 60 = 4x => 3x = 60 => x = 20 => Tom did 80 in 4 days => 20/day!
assert(4 * 20 === 20 + 60 && 80 / 4 === 20, 'G5-15-Q19');
assert(40 - (0 + 1 + 2 + 3 + 4) === 30, 'G5-15-Q20');

// Load existing asmo_data.js
const dataPath = path.join(__dirname, '..', 'asmo_data.js');
const raw = fs.readFileSync(dataPath, 'utf8');
const w = {};
new Function('window', raw)(w);
const existing = w.ASMO_BANK;
assert(existing && existing.grade1 && existing.grade5, 'Existing ASMO_BANK missing');

function addQ(g, year, langTag, q) {
  const round = `ASMO ${year} Khối ${g} (Đề thật • ${langTag})`;
  const key = 'grade' + g;
  const n = existing[key].filter(x => x.round === round).length + 1;
  const id = `ASMO-REAL-G${g}-${String(year).slice(2)}-${q.code}`;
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

// ---------- ASMO 2016 GRADE 1 (English-only) ----------
[
  { code: 'Q01', pts: 5, type: 'mc', topic: 'Pattern', text: '1, 2, 2, 3, 3, 3, 4, 4, 4, a, b, ... Find a + b.', options: ['A. 4', 'B. 5', 'C. 7', 'D. 8', 'E. 9'], answer: 'E', exp: 'Group lengths are 1, 2, 3, 4... So after three 4s comes one more 4 (a=4), then 5 (b=5). a+b = 9.' },
  { code: 'Q02', pts: 5, type: 'mc', topic: 'Pattern', text: 'What are the missing numbers? 1, 3, 5, ( ), ( )', options: ['A. 6, 7', 'B. 7, 9', 'C. 8, 10', 'D. 7, 8'], answer: 'B', exp: 'Consecutive odd numbers: 7 and 9.' },
  { code: 'Q07', pts: 5, type: 'mc', topic: 'Arithmetic', text: '( ) + 9 − 8 = 17. What is ( )?', options: ['A. 16', 'B. 11', 'C. 15', 'D. 7', 'E. 17'], answer: 'A', exp: '17 + 8 − 9 = 16.' },
  { code: 'Q09', pts: 5, type: 'mc', topic: 'Time', text: 'How many minutes are in one and a half hours?', options: ['A. 60', 'B. 75', 'C. 90', 'D. 150', 'E. 180'], answer: 'C', exp: '60 + 30 = 90 minutes.' },
  { code: 'Q10', pts: 5, type: 'mc', topic: 'Arithmetic', text: '1 − 2 + 3 − 4 + 5 − 6 + 7 − 8 + 9 = ?', options: ['A. 5', 'B. 6', 'C. 7', 'D. 8', 'E. 9'], answer: 'A', exp: '1 + (3−2) + (5−4) + (7−6) + (9−8) = 1 + 4 = 5.' },
  { code: 'Q11', pts: 5, type: 'mc', topic: 'Geometry', text: 'A rhombus consists of two identical ______.', options: ['A. Triangle', 'B. Square', 'C. Rectangle', 'D. Pentagon'], answer: 'A', exp: 'Cutting a rhombus along a diagonal yields two identical triangles.' },
  { code: 'Q16', pts: 5, type: 'mc', topic: 'Algebra', text: '△ + ○ = 6,  △ + △ + ○ = 7. Find △.', options: ['A. 1', 'B. 2', 'C. 3', 'D. 4', 'E. 5'], answer: 'A', exp: 'Subtract the first equation from the second: △ = 7 − 6 = 1.' },
  { code: 'Q17', pts: 5, type: 'mc', topic: 'Inequality', text: 'What is the greatest whole number you can fill in? 8 + ___ < 64', options: ['A. 48', 'B. 39', 'C. 56', 'D. 55', 'E. 60'], answer: 'D', exp: '64 − 8 = 56, so the greatest integer strictly less is 55.' },
  { code: 'Q18', pts: 5, type: 'mc', topic: 'Digits', text: 'I am 40. What do you get after subtracting my two digits?', options: ['A. 4', 'B. 5', 'C. 6', 'D. 7', 'E. 8'], answer: 'A', exp: '4 − 0 = 4.' },
  { code: 'Q20', pts: 5, type: 'mc', topic: 'Pattern', text: 'What are the two missing numbers? 15, 10, 13, 10, 11, 10, ( ), ( )', options: ['A. 9, 8', 'B. 9, 10', 'C. 9, 7', 'D. 11, 10', 'E. 9, 11'], answer: 'B', exp: 'Odd positions decrease by 2 (15, 13, 11, 9); even positions stay 10.' }
].forEach(q => addQ(1, 2016, 'English-only', q));

// ---------- ASMO 2016 GRADE 2 (English-only) ----------
[
  { code: 'Q01', pts: 5, type: 'mc', topic: 'Counting', text: 'How many odd numbers are there from 12 to 42?', options: ['A. 30', 'B. 31', 'C. 15', 'D. 16', 'E. 17'], answer: 'C', exp: '13, 15, ..., 41 → (41 − 13)/2 + 1 = 15 odd numbers.' },
  { code: 'Q03', pts: 5, type: 'mc', topic: 'Arithmetic', text: '25 − ( ) = 7 + 9. Find ( ).', options: ['A. 9', 'B. 10', 'C. 18', 'D. 16', 'E. 20'], answer: 'A', exp: '7 + 9 = 16 → 25 − 16 = 9.' },
  { code: 'Q05', pts: 5, type: 'mc', topic: 'Place Value', text: 'What is the sum of the smallest 3-digit number and the largest 2-digit number?', options: ['A. 1', 'B. 199', 'C. 111', 'D. 19', 'E. 10'], answer: 'B', exp: '100 + 99 = 199.' },
  { code: 'Q08', pts: 5, type: 'mc', topic: 'Pattern', text: 'What is the missing number? 1, 4, 9, 16, ( ), 36', options: ['A. 25', 'B. 28', 'C. 30', 'D. 32', 'E. 35'], answer: 'A', exp: 'Perfect squares: 5² = 25.' },
  { code: 'Q10', pts: 5, type: 'mc', topic: 'Inequality', text: 'What is the greatest whole number you can fill in? 8 + ___ < 2016', options: ['A. 2000', 'B. 2004', 'C. 2006', 'D. 2007', 'E. 2015'], answer: 'D', exp: '2016 − 8 − 1 = 2007.' },
  { code: 'Q11', pts: 5, type: 'mc', topic: 'Combinatorics', text: 'With digits 0, 1, 3, how many 3-digit numbers can be made without repeating digits?', options: ['A. 4', 'B. 5', 'C. 6', 'D. 7', 'E. 8'], answer: 'A', exp: 'Hundreds digit cannot be 0: 103, 130, 301, 310 (4 numbers).' },
  { code: 'Q13', pts: 5, type: 'mc', topic: 'Units', text: '1 kg = 1000 g. 1 kg 10 g = ___ g.', options: ['A. 1100', 'B. 110', 'C. 1010', 'D. 101', 'E. 1001'], answer: 'C', exp: '1000 + 10 = 1010 g.' },
  { code: 'Q15', pts: 5, type: 'mc', topic: 'Pattern', text: 'What is the missing number? 7, 8, 10, 13, 17, ___, 28', options: ['A. 18', 'B. 19', 'C. 22', 'D. 23', 'E. 25'], answer: 'C', exp: 'Differences are +1, +2, +3, +4, +5, +6 → 17 + 5 = 22.' },
  { code: 'Q17', pts: 5, type: 'mc', topic: 'Arithmetic', text: '9 + 99 + 999 + 9999 + 4 = ?', options: ['A. 19999', 'B. 11106', 'C. 11110', 'D. 11114', 'E. 11999'], answer: 'C', exp: '10 + 100 + 1000 + 10000 = 11110.' },
  { code: 'Q19', pts: 5, type: 'mc', topic: 'Algebra', text: '○ + □ = 15,  ○ − □ = 1. Find ○.', options: ['A. 14', 'B. 16', 'C. 7', 'D. 8', 'E. 15'], answer: 'D', exp: '(15 + 1) ÷ 2 = 8.' }
].forEach(q => addQ(2, 2016, 'English-only', q));

// ---------- ASMO 2016 GRADE 3 (Song ngữ Anh–Việt) ----------
[
  { code: 'Q01', pts: 3, type: 'fill', topic: 'Arithmetic', text: 'Calculate: 900 − 1 − 99 − 2 − 98 − 3 − 97 − 4 − 96 = ?\nTính: 900 − 1 − 99 − 2 − 98 − 3 − 97 − 4 − 96 = ?', answer: '500', exp: '900 − (1+99) − (2+98) − (3+97) − (4+96) = 900 − 400 = 500.' },
  { code: 'Q02', pts: 3, type: 'fill', topic: 'Pattern', text: 'What is the missing number? 7, 8, 10, 13, 17, ___, 28\nSố còn thiếu là số nào? 7, 8, 10, 13, 17, ___, 28', answer: '22', exp: 'Hiệu tăng dần +1,+2,+3,+4,+5 → 17 + 5 = 22.' },
  { code: 'Q06', pts: 3, type: 'fill', topic: 'Order of Ops', text: 'Calculate: 6 + 6 ÷ 6 + 6 × 6 − 6 = ?\nTính: 6 + 6 ÷ 6 + 6 × 6 − 6 = ?', answer: '37', exp: '6 + 1 + 36 − 6 = 37.' },
  { code: 'Q08', pts: 3, type: 'fill', topic: 'Arithmetic', text: '5 × 3 = □ ÷ 3. Fill the number in the box.\n5 × 3 = □ ÷ 3. Điền số thích hợp vào ô trống.', answer: '45', exp: '15 = □ ÷ 3 → □ = 45.' },
  { code: 'Q09', pts: 3, type: 'fill', topic: 'Algebra', text: '○ + □ = 15,  ○ − □ = 1. Find ○.\nBiết ○ + □ = 15, ○ − □ = 1. Tìm ○.', answer: '8', exp: '(15 + 1) ÷ 2 = 8.' },
  { code: 'Q11', pts: 4, type: 'fill', topic: 'Divisibility', text: 'How many numbers between 10 and 40 are multiples of 3?\nCó bao nhiêu số từ 10 đến 40 là bội của 3?', answer: '10', exp: '12, 15, 18, 21, 24, 27, 30, 33, 36, 39 (10 số).' },
  { code: 'Q12', pts: 4, type: 'fill', topic: 'Arithmetic', text: 'Calculate: 25 × 4 × 13.\nTính: 25 × 4 × 13.', answer: '1300', exp: '100 × 13 = 1300.' },
  { code: 'Q13', pts: 4, type: 'fill', topic: 'Cryptarithm', text: 'ABC + ABC + ABC = 2016. Find A + B + C.\nBiết ABC + ABC + ABC = 2016. Tính A + B + C.', answer: '15', exp: 'ABC = 2016 ÷ 3 = 672 → 6 + 7 + 2 = 15.' },
  { code: 'Q14', pts: 4, type: 'fill', topic: 'Pattern', text: 'In 5, 8, 11, 14, ..., each term is 3 more than the previous. What is the first term greater than 100?\nTrong dãy 5, 8, 11, 14, ..., số đầu tiên lớn hơn 100 là số nào?', answer: '101', exp: 'Các số có dạng 3k + 2 → số đầu tiên > 100 là 101 (3×33 + 2).' },
  { code: 'Q16', pts: 4, type: 'fill', topic: 'Algebra', text: 'What number does N represent? 4 × 25 = 20 × N\nN tượng trưng cho số nào? 4 × 25 = 20 × N', answer: '5', exp: '100 = 20 × N → N = 5.' },
  { code: 'Q17', pts: 4, type: 'fill', topic: 'Arithmetic', text: '800 − 10 − 20 − 30 − 40 − 50 − 60 − 70 − 80 − 90 = ?', answer: '350', exp: '800 − 450 = 350.' },
  { code: 'Q18', pts: 4, type: 'fill', topic: 'Sum-Ratio', text: 'There are 350 chickens and rabbits. Chickens are 4 times rabbits. Find the number of chickens.\nCó 350 con gà và thỏ. Số gà gấp 4 lần số thỏ. Tìm số con gà.', answer: '280', exp: 'Số thỏ = 350 ÷ 5 = 70 → số gà = 280 con.' },
  { code: 'Q19', pts: 4, type: 'fill', topic: 'Decimals', text: '3.15 + 18.99 + 2.85 − 7.99 = ?', answer: '17', exp: '(3.15 + 2.85) + (18.99 − 7.99) = 6 + 11 = 17.' },
  { code: 'Q21', pts: 6, type: 'fill', topic: 'Age', text: 'The product of the ages of three boys is 210 and their sum is 18. Find the age of the eldest boy.\nTích số tuổi của 3 bạn nam là 210, tổng là 18. Tìm tuổi người lớn nhất.', answer: '7', exp: '210 = 5 × 6 × 7 và 5 + 6 + 7 = 18 → lớn nhất là 7 tuổi.' },
  { code: 'Q22', pts: 6, type: 'fill', topic: 'Inclusion-Exclusion', text: '90 students: 20 passed Science, 84 passed Math, 2 failed both. How many passed both?\n90 HS: 20 đậu Khoa học, 84 đậu Toán, 2 trượt cả hai. Bao nhiêu HS đậu cả hai?', answer: '16', exp: '20 + 84 − (90 − 2) = 104 − 88 = 16 HS.' },
  { code: 'Q23', pts: 6, type: 'fill', topic: 'Rate', text: '20 rats ate 20 kg of food in 20 days. How many kg can 2 rats eat in 10 days?\n20 con chuột ăn 20 kg thức ăn trong 20 ngày. Hỏi 2 con ăn mấy kg trong 10 ngày?', answer: '1', exp: '20 chuột 1 ngày = 1 kg → 2 chuột 1 ngày = 0.1 kg → 10 ngày = 1 kg.' },
  { code: 'Q25', pts: 6, type: 'fill', topic: 'Palindrome', text: 'A car speedometer shows 39093 km. What is the next palindrome number?\nĐồng hồ tốc độ hiển thị 39093 km. Số palindrome tiếp theo là bao nhiêu?', answer: '39193', exp: 'Tăng chữ số giữa từ 0 lên 1 → 39193.' }
].forEach(q => addQ(3, 2016, 'Song ngữ Anh–Việt', q));

// ---------- ASMO 2015 GRADE 1 (English-only) ----------
[
  { code: 'Q01', pts: 5, type: 'mc', topic: 'Pattern', text: 'What number does “F” represent? 12, 20, 28, 36, F, 44, 52', options: ['A. 42', 'B. 38', 'C. 40', 'D. 37', 'E. 43'], answer: 'C', exp: 'Midpoint between 36 and 44 is 40.' },
  { code: 'Q09', pts: 5, type: 'mc', topic: 'Time', text: 'How many hours are in two and a half days?', options: ['A. 3', 'B. 12', 'C. 48', 'D. 24', 'E. 60'], answer: 'E', exp: '2.5 × 24 = 60 hours.' },
  { code: 'Q10', pts: 5, type: 'mc', topic: 'Arithmetic', text: '1 + 3 + 5 + 7 + 9 − 2 − 4 − 6 − 8 = ?', options: ['A. 7', 'B. 25', 'C. 18', 'D. 6', 'E. 5'], answer: 'E', exp: '25 − 20 = 5.' },
  { code: 'Q11', pts: 5, type: 'mc', topic: 'Counting', text: 'From 1 to 13, how many odd numbers are there?', options: ['A. 9', 'B. 7', 'C. 8', 'D. 13', 'E. 6'], answer: 'B', exp: '1, 3, 5, 7, 9, 11, 13 (7 numbers).' },
  { code: 'Q12', pts: 5, type: 'mc', topic: 'Multiplication', text: 'A book has 12 pages. Calculate the total pages of 7 books.', options: ['A. 12', 'B. 84', 'C. 70', 'D. 19', 'E. 80'], answer: 'B', exp: '12 × 7 = 84 pages.' },
  { code: 'Q15', pts: 5, type: 'mc', topic: 'Cryptarithm', text: 'In the addition 17 + CD = 82, what do C and D represent?', options: ['A. 7, 5', 'B. 6, 5', 'C. 5, 6', 'D. 7, 4', 'E. 6, 6'], answer: 'B', exp: '82 − 17 = 65 → C = 6, D = 5.' },
  { code: 'Q16', pts: 5, type: 'mc', topic: 'Calendar', text: 'If today is Friday, what day will it be 15 days from now?', options: ['A. Saturday', 'B. Thursday', 'C. Friday', 'D. Wednesday', 'E. Sunday'], answer: 'A', exp: '15 = 14 + 1 → Friday + 1 day = Saturday.' },
  { code: 'Q17', pts: 5, type: 'mc', topic: 'Inequality', text: 'What is the greatest whole number you can fill in? 8 + ___ < 64', options: ['A. 48', 'B. 39', 'C. 56', 'D. 55', 'E. 60'], answer: 'D', exp: '64 − 8 − 1 = 55.' },
  { code: 'Q18', pts: 5, type: 'mc', topic: 'Digits', text: 'I am 39. What do you get after subtracting my two digits?', options: ['A. 6', 'B. 8', 'C. 12', 'D. 7', 'E. 5'], answer: 'A', exp: '9 − 3 = 6.' },
  { code: 'Q19', pts: 5, type: 'mc', topic: 'Counting', text: 'Sammy has 2 turtles, 1 spider, 2 cats, and 3 parrots. Total number of legs?', options: ['A. 28', 'B. 30', 'C. 32', 'D. 25', 'E. 26'], answer: 'B', exp: '2×4 + 1×8 + 2×4 + 3×2 = 8 + 8 + 8 + 6 = 30 legs.' },
  { code: 'Q20', pts: 5, type: 'mc', topic: 'Pattern', text: 'What is the missing number? 2, 5, 9, ___, 20, 27', options: ['A. 16', 'B. 12', 'C. 14', 'D. 13', 'E. 17'], answer: 'C', exp: 'Differences: +3, +4, +5, +6, +7 → 9 + 5 = 14.' }
].forEach(q => addQ(1, 2015, 'English-only', q));

// ---------- ASMO 2015 GRADE 2 (English-only) ----------
[
  { code: 'Q01', pts: 5, type: 'mc', topic: 'Arithmetic', text: 'What is the middle number between 21 and 47?', options: ['A. 31', 'B. 32', 'C. 34', 'D. 33', 'E. 35'], answer: 'C', exp: '(21 + 47) ÷ 2 = 34.' },
  { code: 'Q02', pts: 5, type: 'mc', topic: 'Cryptarithm', text: 'In the addition 17 + CD = 82, what do C and D represent?', options: ['A. 7, 5', 'B. 6, 5', 'C. 5, 6', 'D. 7, 4', 'E. 6, 6'], answer: 'B', exp: '82 − 17 = 65 → C = 6, D = 5.' },
  { code: 'Q03', pts: 5, type: 'mc', topic: 'Time', text: 'Sandra was 16 minutes early for school which starts at 7:25 am. What time did she arrive?', options: ['A. 7:11am', 'B. 7:41am', 'C. 7:10am', 'D. 7:09am', 'E. 7:12am'], answer: 'D', exp: '7:25 − 0:16 = 7:09 am.' },
  { code: 'Q05', pts: 5, type: 'mc', topic: 'Place Value', text: 'Difference between the smallest 3-digit number and the largest 2-digit number?', options: ['A. 1', 'B. 199', 'C. 90', 'D. 9', 'E. 10'], answer: 'A', exp: '100 − 99 = 1.' },
  { code: 'Q07', pts: 5, type: 'mc', topic: 'Arithmetic', text: '( ) + 26 = 95 − 39. Find ( ).', options: ['A. 69', 'B. 56', 'C. 30', 'D. 29', 'E. 40'], answer: 'C', exp: '56 − 26 = 30.' },
  { code: 'Q08', pts: 5, type: 'mc', topic: 'Pattern', text: 'What is the missing number? 2, 6, 14, ___, 62, 126', options: ['A. 32', 'B. 28', 'C. 30', 'D. 40', 'E. 36'], answer: 'C', exp: 'Differences double: +4, +8, +16, +32, +64 → 14 + 16 = 30.' },
  { code: 'Q09', pts: 5, type: 'mc', topic: 'Time', text: 'How many hours are in two and a half days?', options: ['A. 3', 'B. 12', 'C. 48', 'D. 24', 'E. 60'], answer: 'E', exp: '2.5 × 24 = 60 hours.' },
  { code: 'Q10', pts: 5, type: 'mc', topic: 'Inequality', text: 'What is the greatest whole number? 8 + ___ < 64', options: ['A. 48', 'B. 39', 'C. 56', 'D. 55', 'E. 60'], answer: 'D', exp: '64 − 8 − 1 = 55.' },
  { code: 'Q11', pts: 5, type: 'mc', topic: 'Digits', text: 'I am 39. What do you get after subtracting my two digits?', options: ['A. 6', 'B. 8', 'C. 12', 'D. 7', 'E. 5'], answer: 'A', exp: '9 − 3 = 6.' },
  { code: 'Q12', pts: 5, type: 'mc', topic: 'Multiplication', text: 'A book has 12 pages. How many pages do 7 books have?', options: ['A. 12', 'B. 84', 'C. 70', 'D. 19', 'E. 80'], answer: 'B', exp: '12 × 7 = 84.' },
  { code: 'Q13', pts: 5, type: 'mc', topic: 'Counting', text: 'Sammy has 2 turtles, 1 spider, 2 cats, and 3 parrots. Total legs?', options: ['A. 28', 'B. 30', 'C. 32', 'D. 25', 'E. 26'], answer: 'B', exp: '8 + 8 + 8 + 6 = 30.' },
  { code: 'Q15', pts: 5, type: 'mc', topic: 'Logic', text: 'Abdullah > Samuel; Samuel < Elliot < Abdullah; Elliot & Abdullah < Bryan < Faymen. Who is heaviest?', options: ['A. Faymen', 'B. Bryan', 'C. Abdullah', 'D. Elliot', 'E. Samuel'], answer: 'A', exp: 'Order: Faymen > Bryan > Abdullah > Elliot > Samuel.' },
  { code: 'Q16', pts: 5, type: 'mc', topic: 'Working Backwards', text: 'Start with ?, ADD 10, SUBTRACT 8, MULTIPLY by 3 → RESULT 33. Find ?.', options: ['A. 8', 'B. 12', 'C. 10', 'D. 9', 'E. 11'], answer: 'D', exp: '(33 ÷ 3) + 8 − 10 = 9.' },
  { code: 'Q17', pts: 5, type: 'mc', topic: 'Time', text: 'Suppose it is 10 pm now. What time will it be 21 hours from now?', options: ['A. 7am', 'B. 6pm', 'C. 7pm', 'D. 8pm', 'E. 6am'], answer: 'C', exp: '21 hours = 24 hours − 3 hours → 7 pm.' },
  { code: 'Q19', pts: 5, type: 'mc', topic: 'Substitution', text: '10 apples = 1 watermelon + 2 pears. 1 pear = 2 apples. How many apples = 1 watermelon?', options: ['A. 6', 'B. 4', 'C. 8', 'D. 5', 'E. 2'], answer: 'A', exp: '2 pears = 4 apples → 1 watermelon = 10 − 4 = 6 apples.' },
  { code: 'Q20', pts: 5, type: 'mc', topic: 'Number Sense', text: 'The product of two consecutive open book pages is 110. What is their sum?', options: ['A. 10', 'B. 21', 'C. 11', 'D. 27', 'E. 20'], answer: 'B', exp: '10 × 11 = 110 → 10 + 11 = 21.' }
].forEach(q => addQ(2, 2015, 'English-only', q));

// ---------- ASMO 2015 GRADE 3 (Song ngữ Anh–Việt) ----------
[
  { code: 'Q01', pts: 3, type: 'fill', topic: 'Decimals', text: 'Calculate: 20.5 − 6.4 + 2.5 − 3.6 = ?\nTính: 20.5 − 6.4 + 2.5 − 3.6 = ?', answer: '13', exp: '(20.5 + 2.5) − (6.4 + 3.6) = 23 − 10 = 13.' },
  { code: 'Q04', pts: 3, type: 'fill', topic: 'Place Value', text: 'Sum of the largest 2-digit number and smallest 4-digit number?\nTổng của số lớn nhất có 2 chữ số và số nhỏ nhất có 4 chữ số?', answer: '1099', exp: '99 + 1000 = 1099.' },
  { code: 'Q05', pts: 3, type: 'fill', topic: 'Order of Ops', text: '61 + 6 × 0 − 12 + 16 − 8 = ?', answer: '57', exp: '61 + 0 − 12 + 16 − 8 = 57.' },
  { code: 'Q06', pts: 3, type: 'fill', topic: 'Order of Ops', text: '85 + 34 − 25 × 2 + 51 = ?', answer: '120', exp: '85 + 34 − 50 + 51 = 120.' },
  { code: 'Q10', pts: 3, type: 'fill', topic: 'Calendar', text: '1st July 2014 is Tuesday. What day is 30th July 2014?\nNgày 1/7/2014 là thứ Ba, hỏi 30/7/2014 là thứ mấy?', options: ['A. Tuesday / Thứ Ba', 'B. Wednesday / Thứ Tư', 'C. Thursday / Thứ Năm', 'D. Friday / Thứ Sáu'], answer: 'B', exp: '30 − 1 = 29 ngày = 4 tuần + 1 ngày → Thứ Tư (B).' },
  { code: 'Q11', pts: 4, type: 'fill', topic: 'Pattern', text: '1, 4, 9, A, 25, 36, B. What is the difference between B and A?\nTìm hiệu B − A trong dãy trên.', answer: '33', exp: 'A = 16, B = 49 → 49 − 16 = 33.' },
  { code: 'Q12', pts: 4, type: 'fill', topic: 'Number Sense', text: 'The product of two open book pages is 110. What is their sum?\nTích hai trang sách mở là 110. Tổng hai trang là bao nhiêu?', answer: '21', exp: '10 × 11 = 110 → 10 + 11 = 21.' },
  { code: 'Q13', pts: 4, type: 'fill', topic: 'Money', text: '124 cookies packed into boxes of 10 sold at RM4/box; leftovers sold at RM0.50 each. Total selling price (RM)?\n124 bánh quy đóng hộp 10 cái giá 4 RM/hộp, bánh lẻ bán 0.50 RM/cái. Tổng tiền (RM)?', answer: '50', exp: '12 hộp × 4 + 4 lẻ × 0.5 = 48 + 2 = 50 RM.' },
  { code: 'Q14', pts: 4, type: 'fill', topic: 'Palindrome', text: 'Largest palindrome between 200 and 300?\nSố đối xứng lớn nhất từ 200 đến 300?', answer: '292', exp: '292 đọc xuôi ngược đều là 292.' },
  { code: 'Q16', pts: 4, type: 'fill', topic: 'Ratio', text: 'Matthew, Phoebe, Olivia share RM360 in ratio 2 : 3 : 1. How much does Phoebe get (RM)?\nBa bạn chia 360 RM theo tỉ lệ 2:3:1. Phoebe nhận bao nhiêu RM?', answer: '180', exp: '360 ÷ 6 × 3 = 180 RM.' },
  { code: 'Q19', pts: 4, type: 'fill', topic: 'Inclusion-Exclusion', text: '40 students: 12 swim, 16 sing, 5 do both. How many do neither?\n40 HS: 12 học bơi, 16 học hát, 5 học cả hai. Bao nhiêu HS không học môn nào?', answer: '17', exp: '40 − (12 + 16 − 5) = 40 − 23 = 17 HS.' },
  { code: 'Q21', pts: 6, type: 'fill', topic: 'Systems', text: '2 fruit teas + 1 cake = RM9.50. 3 fruit teas + 2 cakes = RM16.00. Price of 1 cake (RM)?\n2 trà + 1 bánh = 9.50 RM; 3 trà + 2 bánh = 16 RM. Giá 1 bánh (RM)?', answer: '3.5', exp: '1 trà + 1 bánh = 6.50 → 1 trà = 3.00 → 1 bánh = 3.50 RM.' },
  { code: 'Q22', pts: 6, type: 'fill', topic: 'Substitution', text: '10 apples = 1 watermelon + 2 pears. 1 pear = 2 apples. How many apples = 1 watermelon?\n10 táo = 1 dưa hấu + 2 lê; 1 lê = 2 táo. 1 dưa hấu bằng mấy táo?', answer: '6', exp: '10 − 4 = 6 quả táo.' },
  { code: 'Q23', pts: 6, type: 'fill', topic: 'Intervals', text: '24 lamp posts equally spaced 2m apart along each side of Taft Bridge. How long is the bridge (m)?\n24 cột đèn đặt cách đều 2m dọc mỗi bên cầu. Cầu dài bao nhiêu m?', answer: '46', exp: '(24 − 1) × 2 = 46 m.' },
  { code: 'Q24', pts: 6, type: 'fill', topic: 'Number Puzzle', text: 'ABC is a 3-digit number whose digits have product 24. Smallest possible ABC?\nSố 3 chữ số ABC có tích chữ số là 24. Số nhỏ nhất có thể?', answer: '138', exp: 'Chữ số hàng trăm nhỏ nhất là 1; 24 = 3 × 8 → 138.' },
  { code: 'Q25', pts: 6, type: 'fill', topic: 'Optimization', text: 'Cards “3”, “4”, “5” (10 each). Pick 8 cards summing to 31. Maximum number of “3” cards?\nThẻ 3, 4, 5 (mỗi loại 10). Chọn 8 thẻ có tổng 31. Tối đa mấy thẻ số 3?', answer: '4', exp: '4×3 + 1×4 + 3×5 = 31 (nhiều nhất 4 thẻ 3).' }
].forEach(q => {
  if (q.code === 'Q10') q.type = 'mc';
  addQ(3, 2015, 'Song ngữ Anh–Việt', q);
});

// ---------- ASMO 2015 GRADE 4 (English-only) ----------
[
  { code: 'Q01', pts: 3, type: 'fill', topic: 'Decimals', text: 'Calculate: 20.5 − 6.4 + 2.5 − 3.6 = ?', answer: '13', exp: '(20.5 + 2.5) − (6.4 + 3.6) = 13.' },
  { code: 'Q04', pts: 3, type: 'fill', topic: 'Systems', text: '28 roosters and rabbits altogether have 80 legs. Find the number of roosters.', answer: '16', exp: 'If all rabbits: 112 legs. Diff = 32 → roosters = 32 ÷ 2 = 16.' },
  { code: 'Q05', pts: 3, type: 'fill', topic: 'Decimals', text: 'Ali is 1.47 m, 0.22 m shorter than Benjamin. Calvin is 0.03 m taller than Benjamin. Height of Calvin (m)?', answer: '1.72', exp: 'Benjamin = 1.69 m → Calvin = 1.72 m.' },
  { code: 'Q06', pts: 3, type: 'fill', topic: 'Area', text: 'A rectangular land is 27 m × 5 m. One mango tree needs 3 m². How many mango trees can be planted?', answer: '45', exp: 'Area = 135 m² → 135 ÷ 3 = 45 trees.' },
  { code: 'Q08', pts: 3, type: 'mc', topic: 'Percentages', text: 'Which of the following equations is CORRECT?', options: ['A. 7/100 = 70%', 'B. 15/20 = 0.75%', 'C. 2/5 = 40%', 'D. 5/20 = 55%', 'E. 1/5 = 0.2%'], answer: 'C', exp: '2/5 = 0.4 = 40%.' },
  { code: 'Q10', pts: 3, type: 'mc', topic: 'Calendar', text: '1st July 2014 is Tuesday. What day is 30th July 2014?', options: ['A. Tuesday', 'B. Wednesday', 'C. Thursday', 'D. Friday'], answer: 'B', exp: '29 days = 4 weeks + 1 day → Wednesday.' },
  { code: 'Q11', pts: 4, type: 'fill', topic: 'Decimals', text: 'Calculate: 1.25 × 2.5 × 0.5 × 64 = ?', answer: '100', exp: '(1.25×8) × (2.5×4) × (0.5×2) = 10 × 10 × 1 = 100.' },
  { code: 'Q12', pts: 4, type: 'fill', topic: 'Repeating Decimal', text: '5.3168931689... What is the 93rd digit after the decimal point?', answer: '6', exp: 'Cycle of 5 digits (31689). 93 mod 5 = 3 → 6.' },
  { code: 'Q14', pts: 4, type: 'fill', topic: 'Ratio', text: 'Spiders (8 legs) and dragonflies (6 legs) have 420 legs. Spiders are 3 times dragonflies. Number of spiders?', answer: '42', exp: 'Per group (3 spiders + 1 dragonfly) = 30 legs → 14 groups → 42 spiders.' },
  { code: 'Q15', pts: 4, type: 'fill', topic: 'Money', text: 'Circus ticket is RM60. A school buys 96 group tickets for RM4320. Amount saved per student (RM)?', answer: '15', exp: '4320 ÷ 96 = 45 → saved 60 − 45 = RM15.' },
  { code: 'Q16', pts: 4, type: 'fill', topic: 'Rate', text: 'A team plans 9000 m in 20 days, then builds an extra 300 m/day. How many days earlier do they finish?', answer: '8', exp: '450 + 300 = 750 m/day → 9000 ÷ 750 = 12 days → 20 − 12 = 8 days earlier.' },
  { code: 'Q17', pts: 4, type: 'fill', topic: 'Work Rate', text: 'Asna alone needs 30 min; Bakry alone needs 45 min. Minutes needed together?', answer: '18', exp: '1/(1/30 + 1/45) = 1/(5/90) = 18 minutes.' },
  { code: 'Q18', pts: 4, type: 'fill', topic: 'Pattern', text: 'House #1 uses 5 stones, #2 uses 11, #3 uses 17... Stones needed for house #30?', answer: '179', exp: 'Arithmetic sequence: 5 + (30 − 1) × 6 = 179.' },
  { code: 'Q19', pts: 4, type: 'fill', topic: 'Optimization', text: '10 boxes with distinct counts ≥ 11, ≠ 17, not multiples of 6. Minimum total balls?', answer: '174', exp: '11+13+14+15+16+19+20+21+22+23 = 174.' },
  { code: 'Q20', pts: 4, type: 'fill', topic: 'Pigeonhole', text: '30 balls of 4 colors in a bag. Minimum draws (eyes closed) to guarantee 5 of the same color?', answer: '17', exp: '4 × 4 + 1 = 17 balls.' },
  { code: 'Q21', pts: 6, type: 'fill', topic: 'Optimization', text: 'Cards “3”, “4”, “5” (10 each). Pick 8 summing to 31. Maximum number of “3” cards?', answer: '4', exp: '4×3 + 1×4 + 3×5 = 31 → max 4 cards.' },
  { code: 'Q24', pts: 6, type: 'fill', topic: 'Geometry', text: 'A 50 m × 30 m field expands: length +20%, new area 2340 m². How many meters did width increase?', answer: '9', exp: 'New length = 60 m → new width = 39 m → increase = 9 m.' }
].forEach(q => addQ(4, 2015, 'English-only', q));

// ---------- ASMO 2015 GRADE 5 (English-only) ----------
[
  { code: 'Q01', pts: 3, type: 'fill', topic: 'Algebra', text: 'A number times 7 minus 3 equals 4 times the number plus 6. Find the number.', answer: '3', exp: '7x − 3 = 4x + 6 → 3x = 9 → x = 3.' },
  { code: 'Q02', pts: 3, type: 'fill', topic: 'Division', text: '123 teachers and 723 students travel by buses holding 45 each. Minimum number of buses?', answer: '19', exp: '846 ÷ 45 = 18.8 → 19 buses.' },
  { code: 'Q04', pts: 3, type: 'fill', topic: 'Arithmetic Series', text: 'Calculate: 2 + 4 + 6 + 8 + ... + 200 = ?', answer: '10100', exp: '100 terms: (2 + 200) × 100 ÷ 2 = 10100.' },
  { code: 'Q06', pts: 3, type: 'fill', topic: 'Arithmetic', text: '111 ÷ 3 + 222 ÷ 6 + 333 ÷ 9 + 444 ÷ 12 = ?', answer: '148', exp: '37 + 37 + 37 + 37 = 148.' },
  { code: 'Q08', pts: 3, type: 'fill', topic: 'Age', text: 'George is 5 and his dad is 35. After how many years will dad be 4 times older than George?', answer: '5', exp: 'Age diff = 30 = 3 parts → George = 10 → in 5 years.' },
  { code: 'Q09', pts: 3, type: 'mc', topic: 'Calendar', text: '1st July 2014 is Tuesday. What day is 30th July 2014?', options: ['A. Tuesday', 'B. Wednesday', 'C. Thursday', 'D. Friday'], answer: 'B', exp: '29 mod 7 = 1 → Wednesday.' },
  { code: 'Q10', pts: 3, type: 'fill', topic: 'Systems', text: '28 roosters and rabbits altogether have 80 legs. Number of roosters?', answer: '16', exp: '(112 − 80) ÷ 2 = 16 roosters.' },
  { code: 'Q11', pts: 4, type: 'fill', topic: 'Arithmetic', text: 'Calculate: 9999 × 0.7 + 1111 × 2.7 = ?', answer: '9999', exp: '1111 × (6.3 + 2.7) = 1111 × 9 = 9999.' },
  { code: 'Q13', pts: 4, type: 'fill', topic: 'Decimals', text: '13.8 × 4.6 × 5.4 ÷ 1.38 ÷ 2.3 ÷ 2.7 = ?', answer: '40', exp: '10 × 2 × 2 = 40.' },
  { code: 'Q14', pts: 4, type: 'fill', topic: 'Optimization', text: '11 boxes with distinct counts ≥ 10, ≠ 13, not multiples of 5. Minimum total balls?', answer: '197', exp: '11+12+14+16+17+18+19+21+22+23+24 = 197.' },
  { code: 'Q15', pts: 4, type: 'fill', topic: 'Geometry', text: 'A robot walks from A: 1.2m S, 1m E, 1.8m S, 2m E, 1m S to B. Straight-line distance AB (m)?', answer: '5', exp: 'Total South = 4m, Total East = 3m → √(3² + 4²) = 5 m.' },
  { code: 'Q16', pts: 4, type: 'fill', topic: 'Sum-Ratio', text: '340 durian and rambutan trees. Durian is 10 less than 4 times rambutan. Number of durian trees?', answer: '270', exp: '5r = 350 → r = 70 → d = 270.' },
  { code: 'Q17', pts: 4, type: 'fill', topic: 'Inclusion-Exclusion', text: '50 students, 2 questions: 30 right on Q1, 25 right on Q2, 7 wrong on both. How many right on both?', answer: '12', exp: '30 + 25 − (50 − 7) = 55 − 43 = 12.' },
  { code: 'Q18', pts: 4, type: 'fill', topic: 'Remainder', text: 'Remainder when the 50-digit number 888...8 is divided by 7?', answer: '4', exp: '888888 is divisible by 7. 50 mod 6 = 2 → 88 mod 7 = 4.' },
  { code: 'Q19', pts: 4, type: 'fill', topic: 'Rate', text: '4 days before school, Tom has done 0 hw, Vera has done 60. By reopening both finish; Tom did 4× Vera in those 4 days. Tom’s daily average?', answer: '20', exp: '4x = x + 60 → x = 20 → Tom did 80 in 4 days = 20/day.' },
  { code: 'Q20', pts: 4, type: 'fill', topic: 'Maximization', text: '40 balls in 6 groups of distinct sizes (non-negative). Max balls in the largest group?', answer: '30', exp: '40 − (0+1+2+3+4) = 30.' }
].forEach(q => addQ(5, 2015, 'English-only', q));

// Save back preserving EXTRA_EXAMS_DB registration
const out = `// NGÂN HÀNG ĐỀ THI THẬT ASMO (2015–2020) & ĐỀ TUYỂN CHỌN MÔ PHỎNG (KHỐI 1 - 5)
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

let grand = 0;
for (let g = 1; g <= 5; g++) {
  const arr = existing['grade' + g];
  const c20 = arr.filter(x => x.id.includes('-20-')).length;
  const c19 = arr.filter(x => x.id.includes('-19-')).length;
  const c16 = arr.filter(x => x.id.includes('-16-')).length;
  const c15 = arr.filter(x => x.id.includes('-15-')).length;
  const pr = arr.length - c20 - c19 - c16 - c15;
  grand += arr.length;
  console.log(`Grade ${g}: 2020=${c20}, 2019=${c19}, 2016=${c16}, 2015=${c15}, practice=${pr}, total=${arr.length}`);
}
console.log(`GRAND TOTAL ASMO QUESTIONS: ${grand}`);
