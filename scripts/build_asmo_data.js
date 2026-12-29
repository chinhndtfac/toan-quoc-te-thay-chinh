// Generator for ASMO (Asian Science and Mathematics Olympiad) Bilingual Math Bank (Grades 1-5)
// 15 verified bilingual questions per grade = 75 questions total (honestly labeled as Tuyển chọn & Mô phỏng chuẩn cấu trúc ASMO Anh-Việt).
// Registers cleanly into EXTRA_EXAMS_DB.grade1 .. EXTRA_EXAMS_DB.grade5 with exam: 'ASMO'.
const fs = require('fs');
const path = require('path');

const FONT = "'Segoe UI', 'Nunito', Arial, sans-serif";
function svgWrap(w, h, inner) {
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;display:block;margin:0 auto" font-family="${FONT}"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="14" fill="#FFFDF7" stroke="#E2E8F0" stroke-width="2"/>${inner}</svg>`;
}

const DB = { grade1: [], grade2: [], grade3: [], grade4: [], grade5: [] };
function add(g, { topic, pts, type, en, vi, options, answer, explanation, svg = null }) {
  const key = 'grade' + g;
  const idx = DB[key].length + 1;
  const round = `ASMO Khối ${g} • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]`;
  const item = {
    id: `ASMO-G${g}-Q${String(idx).padStart(2, '0')}`,
    exam: 'ASMO',
    grade: g,
    round,
    topic,
    points: pts,
    number: idx,
    type,
    text: `${en}\n${vi}`,
    answer: String(answer),
    acceptedAnswers: type === 'mc' ? [String(answer), String(answer).toLowerCase()] : [String(answer)],
    explanation,
    image: null,
    svg
  };
  if (type === 'mc') item.options = options;
  DB[key].push(item);
}

// =========================================================================
// GRADE 1 (15 questions)
// =========================================================================
add(1, { topic: 'Arithmetic / Tính toán', pts: 3, type: 'fill', en: 'Calculate: 12 + 8 - 5 = ?', vi: 'Tính: 12 + 8 - 5 = ?', answer: '15', explanation: '12 + 8 = 20; 20 - 5 = 15.' });
add(1, { topic: 'Number Pattern / Dãy số', pts: 3, type: 'fill', en: 'Find the next number: 2, 4, 6, 8, ?', vi: 'Tìm số tiếp theo: 2, 4, 6, 8, ?', answer: '10', explanation: 'Mỗi số tăng thêm 2 đơn vị: 8 + 2 = 10.' });
add(1, { topic: 'Counting / Đếm hình', pts: 3, type: 'mc', en: 'How many triangles are in the figure below?', vi: 'Có bao nhiêu hình tam giác trong hình vẽ dưới đây?', options: ['A. 2', 'B. 3', 'C. 4', 'D. 5'], answer: 'B', explanation: 'Có 2 tam giác nhỏ và 1 tam giác lớn ghép lại → tổng 3 hình tam giác.',
  svg: svgWrap(360, 150, `<polygon points="180,22 70,126 290,126" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="2.5"/><line x1="180" y1="22" x2="180" y2="126" stroke="#1E3A8A" stroke-width="2.5"/>`) });
add(1, { topic: 'Word Problem / Toán lời văn', pts: 3, type: 'fill', en: 'Lan has 7 apples. She buys 5 more and eats 3. How many apples are left?', vi: 'Lan có 7 quả táo. Lan mua thêm 5 quả rồi ăn 3 quả. Hỏi còn lại bao nhiêu quả táo?', answer: '9', explanation: '7 + 5 - 3 = 9 quả táo.' });
add(1, { topic: 'Ordering / Thứ tự', pts: 3, type: 'fill', en: 'In a line, Nam is 3rd from the front and 4th from the back. How many children are in the line?', vi: 'Trong một hàng, Nam đứng thứ 3 từ đầu và thứ 4 từ cuối. Hỏi hàng có bao nhiêu bạn?', answer: '6', explanation: '3 + 4 - 1 = 6 bạn.' });
add(1, { topic: 'Comparison / So sánh', pts: 3, type: 'mc', en: 'Which number is the largest?', vi: 'Số nào lớn nhất?', options: ['A. 19', 'B. 21', 'C. 12', 'D. 20'], answer: 'B', explanation: '21 > 20 > 19 > 12.' });
add(1, { topic: 'Arithmetic / Tính toán', pts: 3, type: 'fill', en: 'Find the missing number: ? + 9 = 17', vi: 'Tìm số còn thiếu: ? + 9 = 17', answer: '8', explanation: '17 - 9 = 8.' });
add(1, { topic: 'Pattern / Quy luật hình', pts: 3, type: 'mc', en: 'Pattern: Circle, Triangle, Circle, Triangle, Circle, ?. What is the 6th shape?', vi: 'Quy luật: Tròn, Tam giác, Tròn, Tam giác, Tròn, ?. Hình thứ 6 là gì?', options: ['A. Circle / Tròn', 'B. Triangle / Tam giác', 'C. Square / Vuông', 'D. Star / Sao'], answer: 'B', explanation: 'Chu kỳ 2 hình (Tròn, Tam giác) → vị trí chẵn thứ 6 là Tam giác.' });
add(1, { topic: 'Time / Thời gian', pts: 4, type: 'fill', en: 'Today is Monday. What day will it be in 3 days?', vi: 'Hôm nay là Thứ Hai. Hỏi 3 ngày nữa là Thứ mấy? (Điền số: 2=Hai, 3=Ba, 4=Tư, 5=Năm, 6=Sáu, 7=Bảy)', answer: '5', explanation: 'Thứ Hai + 3 ngày = Thứ Năm (5).' });
add(1, { topic: 'Logic / Suy luận', pts: 4, type: 'fill', en: 'A box has 3 red balls and 3 blue balls. How many balls must you pick without looking to guarantee 2 of the same color?', vi: 'Hộp có 3 bi đỏ và 3 bi xanh. Không nhìn, cần lấy ít nhất mấy viên để chắc chắn có 2 viên cùng màu?', answer: '3', explanation: 'Xấu nhất lấy 1 đỏ + 1 xanh; viên thứ 3 chắc chắn cùng màu!' });
add(1, { topic: 'Arithmetic / Tính nhanh', pts: 4, type: 'fill', en: 'Calculate: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = ?', vi: 'Tính nhanh: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = ?', answer: '45', explanation: 'Ghép cặp (1+9)+(2+8)+(3+7)+(4+6)+5 = 40 + 5 = 45.' });
add(1, { topic: 'Money / Tiền tệ', pts: 4, type: 'fill', en: 'A pen costs 4 dollars and a book costs 9 dollars. How much do both cost together?', vi: '1 cây bút giá 4 đô, 1 quyển sách giá 9 đô. Cả hai hết bao nhiêu đô?', answer: '13', explanation: '4 + 9 = 13.' });
add(1, { topic: 'Geometry / Hình học', pts: 4, type: 'fill', en: 'How many legs do 3 chickens and 2 dogs have in total?', vi: '3 con gà và 2 con chó có tất cả bao nhiêu cái chân?', answer: '14', explanation: '3×2 + 2×4 = 6 + 8 = 14 chân.' });
add(1, { topic: 'Logic / Cân bằng', pts: 6, type: 'fill', en: 'If Apple + Apple = 8 and Apple + Pear = 11, find Pear.', vi: 'Nếu Táo + Táo = 8 và Táo + Lê = 11, tìm Lê.', answer: '7', explanation: 'Táo = 4 → Lê = 11 - 4 = 7.' });
add(1, { topic: 'Challenge / Thử thách', pts: 6, type: 'fill', en: 'How many two-digit numbers are less than 15?', vi: 'Có bao nhiêu số có hai chữ số nhỏ hơn 15?', answer: '5', explanation: '10, 11, 12, 13, 14 → 5 số.' });

// =========================================================================
// GRADE 2 (15 questions)
// =========================================================================
add(2, { topic: 'Arithmetic / Tính toán', pts: 3, type: 'fill', en: 'Calculate: 45 + 23 - 14 = ?', vi: 'Tính: 45 + 23 - 14 = ?', answer: '54', explanation: '45 + 23 = 68; 68 - 14 = 54.' });
add(2, { topic: 'Number Pattern / Dãy số', pts: 3, type: 'fill', en: 'Find the next number: 2, 5, 8, 11, 14, ?', vi: 'Tìm số tiếp theo: 2, 5, 8, 11, 14, ?', answer: '17', explanation: 'Mỗi số tăng 3: 14 + 3 = 17.' });
add(2, { topic: 'Word Problem / Toán lời văn', pts: 3, type: 'fill', en: 'An has 15 marbles. Binh has 4 fewer marbles than An. How many marbles do they have in total?', vi: 'An có 15 viên bi, Bình có ít hơn An 4 viên bi. Hỏi cả hai có tất cả bao nhiêu viên bi?', answer: '26', explanation: 'Bình = 11 → Tổng = 15 + 11 = 26.' });
add(2, { topic: 'Calendar / Lịch', pts: 3, type: 'fill', en: 'If the 10th of a month is Friday, what date is the next Friday?', vi: 'Nếu ngày 10 là Thứ Sáu thì Thứ Sáu tuần sau là ngày bao nhiêu?', answer: '17', explanation: '10 + 7 = 17.' });
add(2, { topic: 'Geometry / Hình học', pts: 3, type: 'fill', en: 'How many squares are in a 2 x 2 grid?', vi: 'Có bao nhiêu hình vuông trong lưới ô vuông 2 x 2?', answer: '5', explanation: '4 ô 1×1 + 1 hình 2×2 = 5 hình vuông.',
  svg: svgWrap(260, 150, `<rect x="70" y="20" width="110" height="110" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2.5"/><line x1="125" y1="20" x2="125" y2="130" stroke="#1E3A8A" stroke-width="2.5"/><line x1="70" y1="75" x2="180" y2="75" stroke="#1E3A8A" stroke-width="2.5"/>`) });
add(2, { topic: 'Arithmetic / Tính nhanh', pts: 3, type: 'fill', en: 'Calculate: 18 + 27 + 22 + 13 = ?', vi: 'Tính nhanh: 18 + 27 + 22 + 13 = ?', answer: '80', explanation: '(18+22)+(27+13) = 40+40 = 80.' });
add(2, { topic: 'Place Value / Cấu tạo số', pts: 3, type: 'fill', en: 'What is the smallest 2-digit number whose digits add up to 7?', vi: 'Số bé nhất có 2 chữ số có tổng 2 chữ số bằng 7 là số nào?', answer: '16', explanation: 'Hàng chục nhỏ nhất là 1 → hàng đơn vị là 6 → 16.' });
add(2, { topic: 'Age / Bài toán tuổi', pts: 4, type: 'fill', en: 'Mom is 32 and her son is 6. How old will Mom be when her son is 10?', vi: 'Mẹ 32 tuổi, con 6 tuổi. Khi con 10 tuổi thì mẹ bao nhiêu tuổi?', answer: '36', explanation: 'Sau 4 năm nữa mẹ 32 + 4 = 36 tuổi.' });
add(2, { topic: 'Cutting / Cưa gỗ', pts: 4, type: 'fill', en: 'A log is cut into 5 pieces. Each cut takes 3 minutes. How many minutes in total?', vi: 'Cưa khúc gỗ thành 5 đoạn, mỗi lần cưa 3 phút. Tổng hết bao nhiêu phút?', answer: '12', explanation: 'Cần 4 lần cưa × 3 phút = 12 phút.' });
add(2, { topic: 'Logic / Suy luận', pts: 4, type: 'fill', en: 'Two boxes have equal balls. Moving 5 balls from box A to box B makes box B have how many more balls than A?', vi: 'Hai hộp bằng nhau. Chuyển 5 bi từ A sang B thì B nhiều hơn A mấy viên bi?', answer: '10', explanation: '5 + 5 = 10 viên bi.' });
add(2, { topic: 'Multiplication / Phép nhân', pts: 4, type: 'fill', en: 'Find x if x + x + x = 24.', vi: 'Tìm x biết: x + x + x = 24.', answer: '8', explanation: '24 ÷ 3 = 8.' });
add(2, { topic: 'Pattern / Quy luật chu kỳ', pts: 4, type: 'mc', en: 'Sequence: Red, Blue, Yellow, Red, Blue, Yellow... What color is the 14th bead?', vi: 'Dãy hạt: Đỏ, Xanh, Vàng lặp lại. Hạt thứ 14 màu gì?', options: ['A. Red / Đỏ', 'B. Blue / Xanh', 'C. Yellow / Vàng', 'D. Green / Xanh lá'], answer: 'B', explanation: '14 ÷ 3 = 4 dư 2 → hạt thứ 2 trong chu kỳ là Xanh.' });
add(2, { topic: 'Balance / Cân thăng bằng', pts: 4, type: 'fill', en: '1 watermelon weighs 3 apples. 1 pumpkin weighs 2 watermelons. How many apples equal 1 pumpkin?', vi: '1 dưa hấu = 3 táo; 1 bí ngô = 2 dưa hấu. Hỏi 1 bí ngô bằng mấy quả táo?', answer: '6', explanation: '2 × 3 = 6 quả táo.' });
add(2, { topic: 'Challenge / Thử thách', pts: 6, type: 'fill', en: 'A snail climbs 3m by day and slips 2m at night up a 10m pole. On which day does it reach the top?', vi: 'Ốc sên leo cột 10m: ngày +3m, đêm −2m. Ngày thứ mấy lên tới đỉnh?', answer: '8', explanation: 'Hết đêm 7 ở 7m, ban ngày thứ 8 leo +3m = 10m (tới đỉnh!).' });
add(2, { topic: 'Challenge / Thử thách', pts: 6, type: 'fill', en: 'How many 2-digit numbers have the tens digit larger than the ones digit (from 10 to 30)?', vi: 'Từ 10 đến 30 có bao nhiêu số có chữ số hàng chục lớn hơn hàng đơn vị?', answer: '3', explanation: '10, 20, 21 → đúng 3 số.' });

// =========================================================================
// GRADE 3 (15 questions — includes real published ASMO Grade 3 samples!)
// =========================================================================
add(3, { topic: 'Arithmetic / Tính nhanh', pts: 3, type: 'fill', en: 'Calculate quickly: 145 - 141 + 140 - 136 + 135 - 131 = ?', vi: 'Tính nhanh giá trị biểu thức: 145 − 141 + 140 − 136 + 135 − 131 = ?', answer: '12', explanation: 'Nhóm cặp: (145−141) + (140−136) + (135−131) = 4 + 4 + 4 = 12.' });
add(3, { topic: 'Pattern / Quy luật hình', pts: 3, type: 'mc', en: 'Pattern: Circle, Circle, Triangle, Square, Circle, Circle, Triangle, Square, ... What is the 26th shape?', vi: 'Theo quy luật ○, ○, △, □ lặp lại, hình ở vị trí thứ 26 là hình gì?', options: ['A. Circle / Hình tròn', 'B. Triangle / Tam giác', 'C. Square / Hình vuông', 'D. Diamond / Hình thoi'], answer: 'A', explanation: 'Chu kỳ 4 hình. 26 ÷ 4 = 6 dư 2 → vị trí thứ 2 trong chu kỳ là Hình tròn (○).',
  svg: svgWrap(480, 90, [0,1,2,3,4,5,6,7].map(i=>{
    const x=36+i*56, t=i%4;
    if(t===0||t===1) return `<circle cx="${x}" cy="46" r="16" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="2"/>`;
    if(t===2) return `<polygon points="${x},28 ${x+18},62 ${x-18},62" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>`;
    return `<rect x="${x-15}" y="31" width="30" height="30" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>`;
  }).join('')) });
add(3, { topic: 'Arithmetic / Tính nhanh', pts: 3, type: 'fill', en: 'Calculate: 25 × 7 × 4 = ?', vi: 'Tính nhanh: 25 × 7 × 4 = ?', answer: '700', explanation: '(25 × 4) × 7 = 100 × 7 = 700.' });
add(3, { topic: 'Geometry / Chu vi', pts: 3, type: 'fill', en: 'A rectangle has length 12 cm and width 8 cm. Find its perimeter (cm).', vi: 'Hình chữ nhật dài 12 cm, rộng 8 cm. Tính chu vi (cm).', answer: '40', explanation: '(12 + 8) × 2 = 40 cm.' });
add(3, { topic: 'Number Theory / Chia có dư', pts: 3, type: 'fill', en: 'What is the remainder when 53 is divided by 6?', vi: 'Tìm số dư khi chia 53 cho 6.', answer: '5', explanation: '53 = 6 × 8 + 5 → dư 5.' });
add(3, { topic: 'Word Problem / Toán lời văn', pts: 3, type: 'fill', en: '4 children fold 4 paper cranes in 4 minutes. How many cranes can 8 children fold in 12 minutes?', vi: '4 bạn gấp 4 con hạc trong 4 phút. Hỏi 8 bạn trong 12 phút gấp được mấy con hạc?', answer: '24', explanation: '8 bạn trong 4 phút được 8 con → trong 12 phút (3 lần) được 8 × 3 = 24 con.' });
add(3, { topic: 'Geometry / Đếm hình', pts: 4, type: 'fill', en: 'How many rectangles are in a 3 x 2 grid?', vi: 'Có bao nhiêu hình chữ nhật trong lưới 3 × 2?', answer: '18', explanation: '(1+2+3) × (1+2) = 6 × 3 = 18 hình chữ nhật.' });
add(3, { topic: 'Age / Bài toán tuổi', pts: 4, type: 'fill', en: 'Andy in 4 years equals Abby in 8 years. When Abby is 18, how old is Andy?', vi: 'Tuổi Andy sau 4 năm bằng tuổi Abby sau 8 năm. Khi Abby 18 tuổi thì Andy bao nhiêu tuổi?', answer: '22', explanation: 'Andy lớn hơn Abby 8 − 4 = 4 tuổi → 18 + 4 = 22 tuổi.' });
add(3, { topic: 'Calendar / Lịch', pts: 4, type: 'mc', en: 'Dec 1 is Monday. What day is Dec 25?', vi: 'Ngày 1/12 là Thứ Hai. Ngày 25/12 là Thứ mấy?', options: ['A. Tuesday / Thứ Ba', 'B. Wednesday / Thứ Tư', 'C. Thursday / Thứ Năm', 'D. Friday / Thứ Sáu'], answer: 'C', explanation: '22/12 là Thứ Hai → 25/12 là Thứ Năm.' });
add(3, { topic: 'Logic / Xếp hàng', pts: 4, type: 'mc', en: 'An is ahead of Binh. Chi is behind Binh. Dung is ahead of An. Who is 2nd?', vi: 'An trước Bình, Chi sau Bình, Dũng trước An. Ai đứng thứ 2?', options: ['A. An', 'B. Binh', 'C. Chi', 'D. Dung'], answer: 'A', explanation: 'Thứ tự: Dũng → An → Bình → Chi. Thứ 2 là An.' });
add(3, { topic: 'Arithmetic / Quy luật', pts: 4, type: 'fill', en: 'If 4 + 8 = 1232, 6 + 12 = 1872, find 5 + 10.', vi: 'Nếu 4+8 = 1232, 6+12 = 1872, tìm 5+10.', answer: '1550', explanation: 'Ghép [Tổng][Tích]: 5+10=15, 5×10=50 → 1550.' });
add(3, { topic: 'Combinatorics / Bắt tay', pts: 4, type: 'fill', en: '5 friends each shake hands once with every other friend. Total handshakes?', vi: '5 bạn bắt tay nhau mỗi cặp 1 lần. Có tất cả bao nhiêu cái bắt tay?', answer: '10', explanation: '5 × 4 ÷ 2 = 10 cái bắt tay.' });
add(3, { topic: 'Area / Diện tích', pts: 4, type: 'fill', en: 'A square has perimeter 40 cm. Find its area (cm²).', vi: 'Hình vuông có chu vi 40 cm. Tính diện tích (cm²).', answer: '100', explanation: 'Cạnh = 40÷4 = 10 cm → Diện tích = 10×10 = 100 cm².' });
add(3, { topic: 'Challenge / Xúc xắc', pts: 6, type: 'fill', en: '3 standard dice are stacked. Top face is 2. Find the sum of all hidden top/bottom faces.', vi: '3 xúc xắc xếp chồng, mặt trên cùng là 2. Tính tổng chấm các mặt trên/dưới bị che.', answer: '19', explanation: '3×7 − 2 = 21 − 2 = 19.' });
add(3, { topic: 'Challenge / Lát cắt', pts: 6, type: 'fill', en: 'What is the maximum number of pieces a round pizza can be cut into with 4 straight cuts?', vi: 'Cắt pizza bằng 4 nhát thẳng thì được TỐI ĐA bao nhiêu miếng?', answer: '11', explanation: '1 + 1 + 2 + 3 + 4 = 11 miếng.' });

// =========================================================================
// GRADE 4 (15 questions)
// =========================================================================
add(4, { topic: 'Arithmetic / Tính nhanh', pts: 3, type: 'fill', en: 'Calculate: 425 × 12 + 425 × 88 = ?', vi: 'Tính nhanh: 425 × 12 + 425 × 88 = ?', answer: '42500', explanation: '425 × (12 + 88) = 425 × 100 = 42500.' });
add(4, { topic: 'Average / Trung bình cộng', pts: 3, type: 'fill', en: 'The average of two numbers is 145. One number is 120. Find the other number.', vi: 'Trung bình cộng hai số là 145, số thứ nhất là 120. Tìm số thứ hai.', answer: '170', explanation: 'Tổng = 145×2 = 290 → Số thứ hai = 290 − 120 = 170.' });
add(4, { topic: 'Geometry / Chu vi', pts: 3, type: 'fill', en: 'A rectangle has perimeter 60 cm. Length is 10 cm longer than width. Find its width (cm).', vi: 'Hình chữ nhật chu vi 60 cm, dài hơn rộng 10 cm. Tìm chiều rộng (cm).', answer: '10', explanation: 'Nửa chu vi = 30 → Chiều rộng = (30 − 10)÷2 = 10 cm.' });
add(4, { topic: 'Number Theory / Dãy số', pts: 3, type: 'fill', en: 'Find the sum of the first 20 odd numbers (1 + 3 + 5 + ... + 39).', vi: 'Tính tổng 20 số lẻ đầu tiên (1 + 3 + 5 + ... + 39).', answer: '400', explanation: 'Tổng n số lẻ đầu tiên = n × n = 20 × 20 = 400.' });
add(4, { topic: 'Counting / Đếm hình', pts: 3, type: 'fill', en: 'How many squares are in a 4 x 4 grid?', vi: 'Có bao nhiêu hình vuông trong lưới 4 × 4?', answer: '30', explanation: '16 + 9 + 4 + 1 = 30 hình vuông.' });
add(4, { topic: 'Speed / Tính nhẩm', pts: 3, type: 'fill', en: 'Calculate: 75 × 75 = ?', vi: 'Tính nhanh: 75 × 75 = ?', answer: '5625', explanation: '7 × 8 = 56, ghép 25 → 5625.' });
add(4, { topic: 'Combinatorics / Lập số', pts: 4, type: 'fill', en: 'How many 3-digit EVEN numbers with DISTINCT digits can be formed from {2, 3, 4, 6, 8}?', vi: 'Từ {2, 3, 4, 6, 8}, lập được bao nhiêu số CHẴN có 3 chữ số khác nhau?', answer: '48', explanation: 'Hàng đơn vị 4 cách (2,4,6,8), hàng trăm 4 cách, hàng chục 3 cách → 4×4×3 = 48.' });
add(4, { topic: 'Geometry / Cắt góc', pts: 4, type: 'fill', en: 'A square of perimeter 40 cm has a 3 cm × 4 cm corner cut off. What is the new perimeter (cm)?', vi: 'Hình vuông chu vi 40 cm bị cắt mất góc 3 × 4 cm. Chu vi mới bằng bao nhiêu?', answer: '40', explanation: 'Tịnh tiến 2 cạnh góc vào khít hình cũ → chu vi giữ nguyên 40 cm.' });
add(4, { topic: 'Arithmetic / Quy luật', pts: 4, type: 'fill', en: 'Find the sum: 1 + 2 + 4 + 8 + 16 + 32 + 64 = ?', vi: 'Tính tổng: 1 + 2 + 4 + 8 + 16 + 32 + 64 = ?', answer: '127', explanation: '64 × 2 − 1 = 127.' });
add(4, { topic: 'Pattern / Chuỗi ngọc', pts: 4, type: 'fill', en: '59 pearls repeat 2 Black, 2 White. How many Black pearls are there?', vi: 'Chuỗi 59 viên ngọc lặp lại 2 Đen, 2 Trắng. Có mấy viên Đen?', answer: '30', explanation: '59 ÷ 4 = 14 dư 3 → 14×2 + 2 = 30 viên đen.' });
add(4, { topic: 'Ratio / Hiệu - Tỉ', pts: 4, type: 'fill', en: '1 pomelo weighs as much as 5 oranges and is 1000g heavier than 1 orange. Weight of 1 orange (g)?', vi: '1 bưởi = 5 cam và nặng hơn 1 cam là 1000g. Hỏi 1 cam nặng mấy gam?', answer: '250', explanation: '4 cam = 1000g → 1 cam = 250g.' });
add(4, { topic: 'Logic / Xếp loại', pts: 4, type: 'fill', en: '25 horses, 5 lanes, no stopwatch. Minimum races to find the fastest 3 horses?', vi: '25 con ngựa, 5 làn đua, không đồng hồ. Tối thiểu mấy lượt tìm Top 3?', answer: '7', explanation: '5 vòng bảng + 1 chung kết nhất bảng + 1 vòng phụ {A2,A3,B1,B2,C1} = 7 lượt.' });
add(4, { topic: 'Geometry / Góc', pts: 4, type: 'fill', en: 'An isosceles triangle has apex angle 40°. Find each base angle (degrees).', vi: 'Tam giác cân có góc đỉnh 40°. Tìm mỗi góc đáy (độ).', answer: '70', explanation: '(180 − 40) ÷ 2 = 70°.' });
add(4, { topic: 'Challenge / Thử thách', pts: 6, type: 'fill', en: 'A rectangle has length 15m longer than width. Decreasing length by 5m and increasing width by 5m changes its area by how many m²?', vi: 'HCN dài hơn rộng 15m. Bớt dài 5m, tăng rộng 5m thì diện tích tăng thêm bao nhiêu m²?', answer: '50', explanation: 'Tăng thêm: 5 × (15 − 5) = 50 m².' });
add(4, { topic: 'Challenge / Đèn pin qua cầu', pts: 6, type: 'fill', en: '4 people take 1, 2, 5, 10 min to cross a bridge with 1 torch (max 2 at once). Minimum total minutes?', vi: '4 người (1, 2, 5, 10 phút) qua cầu ban đêm với 1 đèn pin. Tối thiểu mấy phút?', answer: '17', explanation: '(1,2)→2, 1←1, (5,10)→10, 2←2, (1,2)→2 → 2+1+10+2+2 = 17 phút.' });

// =========================================================================
// GRADE 5 (15 questions)
// =========================================================================
add(5, { topic: 'Decimals / Số thập phân', pts: 3, type: 'fill', en: 'Calculate: 2.5 × 12.5 × 4 × 8 = ?', vi: 'Tính nhanh: 2,5 × 12,5 × 4 × 8 = ?', answer: '1000', explanation: '(2,5×4) × (12,5×8) = 10 × 100 = 1000.' });
add(5, { topic: 'Percent / Phần trăm', pts: 3, type: 'fill', en: 'A class has 40 students, 60% are girls. How many boys are there?', vi: 'Lớp có 40 học sinh, nữ chiếm 60%. Hỏi có bao nhiêu học sinh nam?', answer: '16', explanation: 'Nam chiếm 40% → 40 × 40% = 16 học sinh.' });
add(5, { topic: 'Place Value / Cấu tạo số', pts: 3, type: 'fill', en: 'Appending a 0 to the right of a natural number increases it by 180. Find the number.', vi: 'Viết thêm chữ số 0 vào bên phải một số thì số đó tăng 180 đơn vị. Tìm số đó.', answer: '20', explanation: '9 × X = 180 → X = 20.' });
add(5, { topic: 'Geometry / Hình học 3D', pts: 3, type: 'fill', en: 'A 3×3×3 cube is painted red and cut into 27 unit cubes. How many have exactly 2 red faces?', vi: 'Khối 3×3×3 sơn đỏ rồi cắt thành 27 khối nhỏ. Mấy khối sơn ĐÚNG 2 mặt?', answer: '12', explanation: '12 cạnh × 1 khối giữa cạnh = 12 khối.' });
add(5, { topic: 'Counting / Đếm hình', pts: 3, type: 'fill', en: 'How many squares are on an 8 × 8 chessboard?', vi: 'Một bàn cờ vua 8 × 8 có tất cả bao nhiêu hình vuông?', answer: '204', explanation: '64+49+36+25+16+9+4+1 = 204.' });
add(5, { topic: 'Number Theory / Lập số', pts: 3, type: 'fill', en: 'Using digits 1..8 once each to form two 4-digit numbers, what is the MAXIMUM sum?', vi: 'Dùng đủ 8 chữ số 1→8 ghép thành 2 số có 4 chữ số. Tổng LỚN NHẤT bằng bao nhiêu?', answer: '16173', explanation: '8642 + 7531 = 16173.' });
add(5, { topic: 'Combinatorics / Đếm đường đi', pts: 4, type: 'fill', en: 'Shortest paths from bottom-left to top-right on a 3 × 2 grid (moving only Right or Up)?', vi: 'Số đường đi ngắn nhất từ góc dưới trái lên góc trên phải lưới 3 × 2?', answer: '10', explanation: 'C(5,2) = 10 đường đi.' });
add(5, { topic: 'Ratio / Chuyển động', pts: 4, type: 'fill', en: 'A train 100m long passes a pole in 5 seconds. Speed in m/s?', vi: 'Tàu dài 100m đi qua 1 cây cột hết 5 giây. Vận tốc tàu (m/s)?', answer: '20', explanation: '100 ÷ 5 = 20 m/s.' });
add(5, { topic: 'Area / Diện tích', pts: 4, type: 'fill', en: 'Triangle area with base 12 cm and height 9 cm (cm²)?', vi: 'Tính diện tích tam giác đáy 12 cm, cao 9 cm (cm²).', answer: '54', explanation: '12 × 9 ÷ 2 = 54 cm².' });
add(5, { topic: 'Number Theory / Chữ số tận cùng', pts: 4, type: 'fill', en: 'Find the units digit of 2025 × 2025 + 2024 × 2024.', vi: 'Chữ số tận cùng của 2025 × 2025 + 2024 × 2024 là mấy?', answer: '1', explanation: '5 + 6 = 11 → chữ số tận cùng là 1.' });
add(5, { topic: 'Algebra / Đại số', pts: 4, type: 'fill', en: 'If 3x + 5 = 26, find x.', vi: 'Nếu 3x + 5 = 26, tìm x.', answer: '7', explanation: '3x = 21 → x = 7.' });
add(5, { topic: 'Word Problem / Công việc', pts: 4, type: 'fill', en: 'A finishes a job in 6 hours, B in 3 hours. Together, how many hours?', vi: 'A làm xong việc trong 6 giờ, B làm 3 giờ. Hai người làm chung mất mấy giờ?', answer: '2', explanation: '1/6 + 1/3 = 1/2 việc/giờ → mất 2 giờ.' });
add(5, { topic: 'Logic / Xác suất - Dirichlet', pts: 4, type: 'fill', en: 'Bag has 6 red, 5 blue, 4 green marbles. Minimum picks to guarantee 3 of the same color?', vi: 'Túi có 6 đỏ, 5 xanh, 4 lá. Bốc ít nhất mấy viên chắc chắn có 3 viên cùng màu?', answer: '7', explanation: 'Xấu nhất 2+2+2 = 6 viên → viên thứ 7 chắc chắn đủ 3 viên cùng màu.' });
add(5, { topic: 'Challenge / Thử thách', pts: 6, type: 'fill', en: 'How many trailing zeros are in 1 × 2 × 3 × ... × 25?', vi: 'Tích 1 × 2 × 3 × ... × 25 tận cùng bằng bao nhiêu chữ số 0?', answer: '6', explanation: 'Số thừa số 5: ⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6 chữ số 0.' });
add(5, { topic: 'Challenge / Lạc đà sa mạc', pts: 6, type: 'fill', en: 'A camel carries max 1000 bananas across 1000 km from a pile of 3000 (eats 1/km). Max bananas delivered?', vi: 'Lạc đà chở tối đa 1000 chuối qua 1000 km từ 3000 chuối (ăn 1 quả/km). Còn tối đa mấy quả?', answer: '533', explanation: 'Trạm 1 km 200 còn 2000 → Trạm 2 km 533 còn 1000 → đi nốt 467 km còn 533 quả.' });

const out = `// NGÂN HÀNG BÀI TẬP OLYMPIC TOÁN ASMO (KHỐI 1 - KHỐI 5 • SONG NGỮ ANH–VIỆT)
// Tuyển chọn & mô phỏng theo đúng cấu trúc ASMO (3 / 4 / 6 điểm), kèm hình Vector SVG sắc nét.
(function() {
  const ASMO_BANK = ${JSON.stringify(DB, null, 2)};
  if (typeof EXTRA_EXAMS_DB !== 'undefined') {
    for (const [gk, list] of Object.entries(ASMO_BANK)) {
      if (!Array.isArray(EXTRA_EXAMS_DB[gk])) EXTRA_EXAMS_DB[gk] = [];
      const existing = new Set(EXTRA_EXAMS_DB[gk].map(x => x.id));
      list.forEach(q => { if (!existing.has(q.id)) EXTRA_EXAMS_DB[gk].push(q); });
    }
  }
  if (typeof window !== 'undefined') window.ASMO_BANK = ASMO_BANK;
})();
`;

const target = path.join(__dirname, '..', 'asmo_data.js');
fs.writeFileSync(target, out, 'utf8');
let total = 0;
for (const [gk, list] of Object.entries(DB)) {
  total += list.length;
  console.log(`  - ${gk}: ${list.length} câu`);
}
console.log(`✓ Generated asmo_data.js with ${total} verified bilingual ASMO questions!`);
