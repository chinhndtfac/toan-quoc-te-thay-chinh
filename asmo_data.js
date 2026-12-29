// NGÂN HÀNG BÀI TẬP OLYMPIC TOÁN ASMO (KHỐI 1 - KHỐI 5 • SONG NGỮ ANH–VIỆT)
// Tuyển chọn & mô phỏng theo đúng cấu trúc ASMO (3 / 4 / 6 điểm), kèm hình Vector SVG sắc nét.
(function() {
  const ASMO_BANK = {
  "grade1": [
    {
      "id": "ASMO-G1-Q01",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Arithmetic / Tính toán",
      "points": 3,
      "number": 1,
      "type": "fill",
      "text": "Calculate: 12 + 8 - 5 = ?\nTính: 12 + 8 - 5 = ?",
      "answer": "15",
      "acceptedAnswers": [
        "15"
      ],
      "explanation": "12 + 8 = 20; 20 - 5 = 15.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G1-Q02",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Number Pattern / Dãy số",
      "points": 3,
      "number": 2,
      "type": "fill",
      "text": "Find the next number: 2, 4, 6, 8, ?\nTìm số tiếp theo: 2, 4, 6, 8, ?",
      "answer": "10",
      "acceptedAnswers": [
        "10"
      ],
      "explanation": "Mỗi số tăng thêm 2 đơn vị: 8 + 2 = 10.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G1-Q03",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Counting / Đếm hình",
      "points": 3,
      "number": 3,
      "type": "mc",
      "text": "How many triangles are in the figure below?\nCó bao nhiêu hình tam giác trong hình vẽ dưới đây?",
      "answer": "B",
      "acceptedAnswers": [
        "B",
        "b"
      ],
      "explanation": "Có 2 tam giác nhỏ và 1 tam giác lớn ghép lại → tổng 3 hình tam giác.",
      "image": null,
      "svg": "<svg width=\"360\" height=\"150\" viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" font-family=\"'Segoe UI', 'Nunito', Arial, sans-serif\"><rect x=\"2\" y=\"2\" width=\"356\" height=\"146\" rx=\"14\" fill=\"#FFFDF7\" stroke=\"#E2E8F0\" stroke-width=\"2\"/><polygon points=\"180,22 70,126 290,126\" fill=\"#DBEAFE\" stroke=\"#1E3A8A\" stroke-width=\"2.5\"/><line x1=\"180\" y1=\"22\" x2=\"180\" y2=\"126\" stroke=\"#1E3A8A\" stroke-width=\"2.5\"/></svg>",
      "options": [
        "A. 2",
        "B. 3",
        "C. 4",
        "D. 5"
      ]
    },
    {
      "id": "ASMO-G1-Q04",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Word Problem / Toán lời văn",
      "points": 3,
      "number": 4,
      "type": "fill",
      "text": "Lan has 7 apples. She buys 5 more and eats 3. How many apples are left?\nLan có 7 quả táo. Lan mua thêm 5 quả rồi ăn 3 quả. Hỏi còn lại bao nhiêu quả táo?",
      "answer": "9",
      "acceptedAnswers": [
        "9"
      ],
      "explanation": "7 + 5 - 3 = 9 quả táo.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G1-Q05",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Ordering / Thứ tự",
      "points": 3,
      "number": 5,
      "type": "fill",
      "text": "In a line, Nam is 3rd from the front and 4th from the back. How many children are in the line?\nTrong một hàng, Nam đứng thứ 3 từ đầu và thứ 4 từ cuối. Hỏi hàng có bao nhiêu bạn?",
      "answer": "6",
      "acceptedAnswers": [
        "6"
      ],
      "explanation": "3 + 4 - 1 = 6 bạn.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G1-Q06",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Comparison / So sánh",
      "points": 3,
      "number": 6,
      "type": "mc",
      "text": "Which number is the largest?\nSố nào lớn nhất?",
      "answer": "B",
      "acceptedAnswers": [
        "B",
        "b"
      ],
      "explanation": "21 > 20 > 19 > 12.",
      "image": null,
      "svg": null,
      "options": [
        "A. 19",
        "B. 21",
        "C. 12",
        "D. 20"
      ]
    },
    {
      "id": "ASMO-G1-Q07",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Arithmetic / Tính toán",
      "points": 3,
      "number": 7,
      "type": "fill",
      "text": "Find the missing number: ? + 9 = 17\nTìm số còn thiếu: ? + 9 = 17",
      "answer": "8",
      "acceptedAnswers": [
        "8"
      ],
      "explanation": "17 - 9 = 8.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G1-Q08",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Pattern / Quy luật hình",
      "points": 3,
      "number": 8,
      "type": "mc",
      "text": "Pattern: Circle, Triangle, Circle, Triangle, Circle, ?. What is the 6th shape?\nQuy luật: Tròn, Tam giác, Tròn, Tam giác, Tròn, ?. Hình thứ 6 là gì?",
      "answer": "B",
      "acceptedAnswers": [
        "B",
        "b"
      ],
      "explanation": "Chu kỳ 2 hình (Tròn, Tam giác) → vị trí chẵn thứ 6 là Tam giác.",
      "image": null,
      "svg": null,
      "options": [
        "A. Circle / Tròn",
        "B. Triangle / Tam giác",
        "C. Square / Vuông",
        "D. Star / Sao"
      ]
    },
    {
      "id": "ASMO-G1-Q09",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Time / Thời gian",
      "points": 4,
      "number": 9,
      "type": "fill",
      "text": "Today is Monday. What day will it be in 3 days?\nHôm nay là Thứ Hai. Hỏi 3 ngày nữa là Thứ mấy? (Điền số: 2=Hai, 3=Ba, 4=Tư, 5=Năm, 6=Sáu, 7=Bảy)",
      "answer": "5",
      "acceptedAnswers": [
        "5"
      ],
      "explanation": "Thứ Hai + 3 ngày = Thứ Năm (5).",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G1-Q10",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Logic / Suy luận",
      "points": 4,
      "number": 10,
      "type": "fill",
      "text": "A box has 3 red balls and 3 blue balls. How many balls must you pick without looking to guarantee 2 of the same color?\nHộp có 3 bi đỏ và 3 bi xanh. Không nhìn, cần lấy ít nhất mấy viên để chắc chắn có 2 viên cùng màu?",
      "answer": "3",
      "acceptedAnswers": [
        "3"
      ],
      "explanation": "Xấu nhất lấy 1 đỏ + 1 xanh; viên thứ 3 chắc chắn cùng màu!",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G1-Q11",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Arithmetic / Tính nhanh",
      "points": 4,
      "number": 11,
      "type": "fill",
      "text": "Calculate: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = ?\nTính nhanh: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = ?",
      "answer": "45",
      "acceptedAnswers": [
        "45"
      ],
      "explanation": "Ghép cặp (1+9)+(2+8)+(3+7)+(4+6)+5 = 40 + 5 = 45.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G1-Q12",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Money / Tiền tệ",
      "points": 4,
      "number": 12,
      "type": "fill",
      "text": "A pen costs 4 dollars and a book costs 9 dollars. How much do both cost together?\n1 cây bút giá 4 đô, 1 quyển sách giá 9 đô. Cả hai hết bao nhiêu đô?",
      "answer": "13",
      "acceptedAnswers": [
        "13"
      ],
      "explanation": "4 + 9 = 13.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G1-Q13",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Geometry / Hình học",
      "points": 4,
      "number": 13,
      "type": "fill",
      "text": "How many legs do 3 chickens and 2 dogs have in total?\n3 con gà và 2 con chó có tất cả bao nhiêu cái chân?",
      "answer": "14",
      "acceptedAnswers": [
        "14"
      ],
      "explanation": "3×2 + 2×4 = 6 + 8 = 14 chân.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G1-Q14",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Logic / Cân bằng",
      "points": 6,
      "number": 14,
      "type": "fill",
      "text": "If Apple + Apple = 8 and Apple + Pear = 11, find Pear.\nNếu Táo + Táo = 8 và Táo + Lê = 11, tìm Lê.",
      "answer": "7",
      "acceptedAnswers": [
        "7"
      ],
      "explanation": "Táo = 4 → Lê = 11 - 4 = 7.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G1-Q15",
      "exam": "ASMO",
      "grade": 1,
      "round": "ASMO Khối 1 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Challenge / Thử thách",
      "points": 6,
      "number": 15,
      "type": "fill",
      "text": "How many two-digit numbers are less than 15?\nCó bao nhiêu số có hai chữ số nhỏ hơn 15?",
      "answer": "5",
      "acceptedAnswers": [
        "5"
      ],
      "explanation": "10, 11, 12, 13, 14 → 5 số.",
      "image": null,
      "svg": null
    }
  ],
  "grade2": [
    {
      "id": "ASMO-G2-Q01",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Arithmetic / Tính toán",
      "points": 3,
      "number": 1,
      "type": "fill",
      "text": "Calculate: 45 + 23 - 14 = ?\nTính: 45 + 23 - 14 = ?",
      "answer": "54",
      "acceptedAnswers": [
        "54"
      ],
      "explanation": "45 + 23 = 68; 68 - 14 = 54.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q02",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Number Pattern / Dãy số",
      "points": 3,
      "number": 2,
      "type": "fill",
      "text": "Find the next number: 2, 5, 8, 11, 14, ?\nTìm số tiếp theo: 2, 5, 8, 11, 14, ?",
      "answer": "17",
      "acceptedAnswers": [
        "17"
      ],
      "explanation": "Mỗi số tăng 3: 14 + 3 = 17.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q03",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Word Problem / Toán lời văn",
      "points": 3,
      "number": 3,
      "type": "fill",
      "text": "An has 15 marbles. Binh has 4 fewer marbles than An. How many marbles do they have in total?\nAn có 15 viên bi, Bình có ít hơn An 4 viên bi. Hỏi cả hai có tất cả bao nhiêu viên bi?",
      "answer": "26",
      "acceptedAnswers": [
        "26"
      ],
      "explanation": "Bình = 11 → Tổng = 15 + 11 = 26.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q04",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Calendar / Lịch",
      "points": 3,
      "number": 4,
      "type": "fill",
      "text": "If the 10th of a month is Friday, what date is the next Friday?\nNếu ngày 10 là Thứ Sáu thì Thứ Sáu tuần sau là ngày bao nhiêu?",
      "answer": "17",
      "acceptedAnswers": [
        "17"
      ],
      "explanation": "10 + 7 = 17.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q05",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Geometry / Hình học",
      "points": 3,
      "number": 5,
      "type": "fill",
      "text": "How many squares are in a 2 x 2 grid?\nCó bao nhiêu hình vuông trong lưới ô vuông 2 x 2?",
      "answer": "5",
      "acceptedAnswers": [
        "5"
      ],
      "explanation": "4 ô 1×1 + 1 hình 2×2 = 5 hình vuông.",
      "image": null,
      "svg": "<svg width=\"260\" height=\"150\" viewBox=\"0 0 260 150\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" font-family=\"'Segoe UI', 'Nunito', Arial, sans-serif\"><rect x=\"2\" y=\"2\" width=\"256\" height=\"146\" rx=\"14\" fill=\"#FFFDF7\" stroke=\"#E2E8F0\" stroke-width=\"2\"/><rect x=\"70\" y=\"20\" width=\"110\" height=\"110\" fill=\"#EFF6FF\" stroke=\"#1E3A8A\" stroke-width=\"2.5\"/><line x1=\"125\" y1=\"20\" x2=\"125\" y2=\"130\" stroke=\"#1E3A8A\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"75\" x2=\"180\" y2=\"75\" stroke=\"#1E3A8A\" stroke-width=\"2.5\"/></svg>"
    },
    {
      "id": "ASMO-G2-Q06",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Arithmetic / Tính nhanh",
      "points": 3,
      "number": 6,
      "type": "fill",
      "text": "Calculate: 18 + 27 + 22 + 13 = ?\nTính nhanh: 18 + 27 + 22 + 13 = ?",
      "answer": "80",
      "acceptedAnswers": [
        "80"
      ],
      "explanation": "(18+22)+(27+13) = 40+40 = 80.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q07",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Place Value / Cấu tạo số",
      "points": 3,
      "number": 7,
      "type": "fill",
      "text": "What is the smallest 2-digit number whose digits add up to 7?\nSố bé nhất có 2 chữ số có tổng 2 chữ số bằng 7 là số nào?",
      "answer": "16",
      "acceptedAnswers": [
        "16"
      ],
      "explanation": "Hàng chục nhỏ nhất là 1 → hàng đơn vị là 6 → 16.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q08",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Age / Bài toán tuổi",
      "points": 4,
      "number": 8,
      "type": "fill",
      "text": "Mom is 32 and her son is 6. How old will Mom be when her son is 10?\nMẹ 32 tuổi, con 6 tuổi. Khi con 10 tuổi thì mẹ bao nhiêu tuổi?",
      "answer": "36",
      "acceptedAnswers": [
        "36"
      ],
      "explanation": "Sau 4 năm nữa mẹ 32 + 4 = 36 tuổi.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q09",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Cutting / Cưa gỗ",
      "points": 4,
      "number": 9,
      "type": "fill",
      "text": "A log is cut into 5 pieces. Each cut takes 3 minutes. How many minutes in total?\nCưa khúc gỗ thành 5 đoạn, mỗi lần cưa 3 phút. Tổng hết bao nhiêu phút?",
      "answer": "12",
      "acceptedAnswers": [
        "12"
      ],
      "explanation": "Cần 4 lần cưa × 3 phút = 12 phút.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q10",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Logic / Suy luận",
      "points": 4,
      "number": 10,
      "type": "fill",
      "text": "Two boxes have equal balls. Moving 5 balls from box A to box B makes box B have how many more balls than A?\nHai hộp bằng nhau. Chuyển 5 bi từ A sang B thì B nhiều hơn A mấy viên bi?",
      "answer": "10",
      "acceptedAnswers": [
        "10"
      ],
      "explanation": "5 + 5 = 10 viên bi.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q11",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Multiplication / Phép nhân",
      "points": 4,
      "number": 11,
      "type": "fill",
      "text": "Find x if x + x + x = 24.\nTìm x biết: x + x + x = 24.",
      "answer": "8",
      "acceptedAnswers": [
        "8"
      ],
      "explanation": "24 ÷ 3 = 8.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q12",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Pattern / Quy luật chu kỳ",
      "points": 4,
      "number": 12,
      "type": "mc",
      "text": "Sequence: Red, Blue, Yellow, Red, Blue, Yellow... What color is the 14th bead?\nDãy hạt: Đỏ, Xanh, Vàng lặp lại. Hạt thứ 14 màu gì?",
      "answer": "B",
      "acceptedAnswers": [
        "B",
        "b"
      ],
      "explanation": "14 ÷ 3 = 4 dư 2 → hạt thứ 2 trong chu kỳ là Xanh.",
      "image": null,
      "svg": null,
      "options": [
        "A. Red / Đỏ",
        "B. Blue / Xanh",
        "C. Yellow / Vàng",
        "D. Green / Xanh lá"
      ]
    },
    {
      "id": "ASMO-G2-Q13",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Balance / Cân thăng bằng",
      "points": 4,
      "number": 13,
      "type": "fill",
      "text": "1 watermelon weighs 3 apples. 1 pumpkin weighs 2 watermelons. How many apples equal 1 pumpkin?\n1 dưa hấu = 3 táo; 1 bí ngô = 2 dưa hấu. Hỏi 1 bí ngô bằng mấy quả táo?",
      "answer": "6",
      "acceptedAnswers": [
        "6"
      ],
      "explanation": "2 × 3 = 6 quả táo.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q14",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Challenge / Thử thách",
      "points": 6,
      "number": 14,
      "type": "fill",
      "text": "A snail climbs 3m by day and slips 2m at night up a 10m pole. On which day does it reach the top?\nỐc sên leo cột 10m: ngày +3m, đêm −2m. Ngày thứ mấy lên tới đỉnh?",
      "answer": "8",
      "acceptedAnswers": [
        "8"
      ],
      "explanation": "Hết đêm 7 ở 7m, ban ngày thứ 8 leo +3m = 10m (tới đỉnh!).",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G2-Q15",
      "exam": "ASMO",
      "grade": 2,
      "round": "ASMO Khối 2 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Challenge / Thử thách",
      "points": 6,
      "number": 15,
      "type": "fill",
      "text": "How many 2-digit numbers have the tens digit larger than the ones digit (from 10 to 30)?\nTừ 10 đến 30 có bao nhiêu số có chữ số hàng chục lớn hơn hàng đơn vị?",
      "answer": "3",
      "acceptedAnswers": [
        "3"
      ],
      "explanation": "10, 20, 21 → đúng 3 số.",
      "image": null,
      "svg": null
    }
  ],
  "grade3": [
    {
      "id": "ASMO-G3-Q01",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Arithmetic / Tính nhanh",
      "points": 3,
      "number": 1,
      "type": "fill",
      "text": "Calculate quickly: 145 - 141 + 140 - 136 + 135 - 131 = ?\nTính nhanh giá trị biểu thức: 145 − 141 + 140 − 136 + 135 − 131 = ?",
      "answer": "12",
      "acceptedAnswers": [
        "12"
      ],
      "explanation": "Nhóm cặp: (145−141) + (140−136) + (135−131) = 4 + 4 + 4 = 12.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G3-Q02",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Pattern / Quy luật hình",
      "points": 3,
      "number": 2,
      "type": "mc",
      "text": "Pattern: Circle, Circle, Triangle, Square, Circle, Circle, Triangle, Square, ... What is the 26th shape?\nTheo quy luật ○, ○, △, □ lặp lại, hình ở vị trí thứ 26 là hình gì?",
      "answer": "A",
      "acceptedAnswers": [
        "A",
        "a"
      ],
      "explanation": "Chu kỳ 4 hình. 26 ÷ 4 = 6 dư 2 → vị trí thứ 2 trong chu kỳ là Hình tròn (○).",
      "image": null,
      "svg": "<svg width=\"480\" height=\"90\" viewBox=\"0 0 480 90\" xmlns=\"http://www.w3.org/2000/svg\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" font-family=\"'Segoe UI', 'Nunito', Arial, sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"86\" rx=\"14\" fill=\"#FFFDF7\" stroke=\"#E2E8F0\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"46\" r=\"16\" fill=\"#DBEAFE\" stroke=\"#1E3A8A\" stroke-width=\"2\"/><circle cx=\"92\" cy=\"46\" r=\"16\" fill=\"#DBEAFE\" stroke=\"#1E3A8A\" stroke-width=\"2\"/><polygon points=\"148,28 166,62 130,62\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"2\"/><rect x=\"189\" y=\"31\" width=\"30\" height=\"30\" fill=\"#DCFCE7\" stroke=\"#16A34A\" stroke-width=\"2\"/><circle cx=\"260\" cy=\"46\" r=\"16\" fill=\"#DBEAFE\" stroke=\"#1E3A8A\" stroke-width=\"2\"/><circle cx=\"316\" cy=\"46\" r=\"16\" fill=\"#DBEAFE\" stroke=\"#1E3A8A\" stroke-width=\"2\"/><polygon points=\"372,28 390,62 354,62\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"2\"/><rect x=\"413\" y=\"31\" width=\"30\" height=\"30\" fill=\"#DCFCE7\" stroke=\"#16A34A\" stroke-width=\"2\"/></svg>",
      "options": [
        "A. Circle / Hình tròn",
        "B. Triangle / Tam giác",
        "C. Square / Hình vuông",
        "D. Diamond / Hình thoi"
      ]
    },
    {
      "id": "ASMO-G3-Q03",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Arithmetic / Tính nhanh",
      "points": 3,
      "number": 3,
      "type": "fill",
      "text": "Calculate: 25 × 7 × 4 = ?\nTính nhanh: 25 × 7 × 4 = ?",
      "answer": "700",
      "acceptedAnswers": [
        "700"
      ],
      "explanation": "(25 × 4) × 7 = 100 × 7 = 700.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G3-Q04",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Geometry / Chu vi",
      "points": 3,
      "number": 4,
      "type": "fill",
      "text": "A rectangle has length 12 cm and width 8 cm. Find its perimeter (cm).\nHình chữ nhật dài 12 cm, rộng 8 cm. Tính chu vi (cm).",
      "answer": "40",
      "acceptedAnswers": [
        "40"
      ],
      "explanation": "(12 + 8) × 2 = 40 cm.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G3-Q05",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Number Theory / Chia có dư",
      "points": 3,
      "number": 5,
      "type": "fill",
      "text": "What is the remainder when 53 is divided by 6?\nTìm số dư khi chia 53 cho 6.",
      "answer": "5",
      "acceptedAnswers": [
        "5"
      ],
      "explanation": "53 = 6 × 8 + 5 → dư 5.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G3-Q06",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Word Problem / Toán lời văn",
      "points": 3,
      "number": 6,
      "type": "fill",
      "text": "4 children fold 4 paper cranes in 4 minutes. How many cranes can 8 children fold in 12 minutes?\n4 bạn gấp 4 con hạc trong 4 phút. Hỏi 8 bạn trong 12 phút gấp được mấy con hạc?",
      "answer": "24",
      "acceptedAnswers": [
        "24"
      ],
      "explanation": "8 bạn trong 4 phút được 8 con → trong 12 phút (3 lần) được 8 × 3 = 24 con.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G3-Q07",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Geometry / Đếm hình",
      "points": 4,
      "number": 7,
      "type": "fill",
      "text": "How many rectangles are in a 3 x 2 grid?\nCó bao nhiêu hình chữ nhật trong lưới 3 × 2?",
      "answer": "18",
      "acceptedAnswers": [
        "18"
      ],
      "explanation": "(1+2+3) × (1+2) = 6 × 3 = 18 hình chữ nhật.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G3-Q08",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Age / Bài toán tuổi",
      "points": 4,
      "number": 8,
      "type": "fill",
      "text": "Andy in 4 years equals Abby in 8 years. When Abby is 18, how old is Andy?\nTuổi Andy sau 4 năm bằng tuổi Abby sau 8 năm. Khi Abby 18 tuổi thì Andy bao nhiêu tuổi?",
      "answer": "22",
      "acceptedAnswers": [
        "22"
      ],
      "explanation": "Andy lớn hơn Abby 8 − 4 = 4 tuổi → 18 + 4 = 22 tuổi.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G3-Q09",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Calendar / Lịch",
      "points": 4,
      "number": 9,
      "type": "mc",
      "text": "Dec 1 is Monday. What day is Dec 25?\nNgày 1/12 là Thứ Hai. Ngày 25/12 là Thứ mấy?",
      "answer": "C",
      "acceptedAnswers": [
        "C",
        "c"
      ],
      "explanation": "22/12 là Thứ Hai → 25/12 là Thứ Năm.",
      "image": null,
      "svg": null,
      "options": [
        "A. Tuesday / Thứ Ba",
        "B. Wednesday / Thứ Tư",
        "C. Thursday / Thứ Năm",
        "D. Friday / Thứ Sáu"
      ]
    },
    {
      "id": "ASMO-G3-Q10",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Logic / Xếp hàng",
      "points": 4,
      "number": 10,
      "type": "mc",
      "text": "An is ahead of Binh. Chi is behind Binh. Dung is ahead of An. Who is 2nd?\nAn trước Bình, Chi sau Bình, Dũng trước An. Ai đứng thứ 2?",
      "answer": "A",
      "acceptedAnswers": [
        "A",
        "a"
      ],
      "explanation": "Thứ tự: Dũng → An → Bình → Chi. Thứ 2 là An.",
      "image": null,
      "svg": null,
      "options": [
        "A. An",
        "B. Binh",
        "C. Chi",
        "D. Dung"
      ]
    },
    {
      "id": "ASMO-G3-Q11",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Arithmetic / Quy luật",
      "points": 4,
      "number": 11,
      "type": "fill",
      "text": "If 4 + 8 = 1232, 6 + 12 = 1872, find 5 + 10.\nNếu 4+8 = 1232, 6+12 = 1872, tìm 5+10.",
      "answer": "1550",
      "acceptedAnswers": [
        "1550"
      ],
      "explanation": "Ghép [Tổng][Tích]: 5+10=15, 5×10=50 → 1550.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G3-Q12",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Combinatorics / Bắt tay",
      "points": 4,
      "number": 12,
      "type": "fill",
      "text": "5 friends each shake hands once with every other friend. Total handshakes?\n5 bạn bắt tay nhau mỗi cặp 1 lần. Có tất cả bao nhiêu cái bắt tay?",
      "answer": "10",
      "acceptedAnswers": [
        "10"
      ],
      "explanation": "5 × 4 ÷ 2 = 10 cái bắt tay.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G3-Q13",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Area / Diện tích",
      "points": 4,
      "number": 13,
      "type": "fill",
      "text": "A square has perimeter 40 cm. Find its area (cm²).\nHình vuông có chu vi 40 cm. Tính diện tích (cm²).",
      "answer": "100",
      "acceptedAnswers": [
        "100"
      ],
      "explanation": "Cạnh = 40÷4 = 10 cm → Diện tích = 10×10 = 100 cm².",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G3-Q14",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Challenge / Xúc xắc",
      "points": 6,
      "number": 14,
      "type": "fill",
      "text": "3 standard dice are stacked. Top face is 2. Find the sum of all hidden top/bottom faces.\n3 xúc xắc xếp chồng, mặt trên cùng là 2. Tính tổng chấm các mặt trên/dưới bị che.",
      "answer": "19",
      "acceptedAnswers": [
        "19"
      ],
      "explanation": "3×7 − 2 = 21 − 2 = 19.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G3-Q15",
      "exam": "ASMO",
      "grade": 3,
      "round": "ASMO Khối 3 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Challenge / Lát cắt",
      "points": 6,
      "number": 15,
      "type": "fill",
      "text": "What is the maximum number of pieces a round pizza can be cut into with 4 straight cuts?\nCắt pizza bằng 4 nhát thẳng thì được TỐI ĐA bao nhiêu miếng?",
      "answer": "11",
      "acceptedAnswers": [
        "11"
      ],
      "explanation": "1 + 1 + 2 + 3 + 4 = 11 miếng.",
      "image": null,
      "svg": null
    }
  ],
  "grade4": [
    {
      "id": "ASMO-G4-Q01",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Arithmetic / Tính nhanh",
      "points": 3,
      "number": 1,
      "type": "fill",
      "text": "Calculate: 425 × 12 + 425 × 88 = ?\nTính nhanh: 425 × 12 + 425 × 88 = ?",
      "answer": "42500",
      "acceptedAnswers": [
        "42500"
      ],
      "explanation": "425 × (12 + 88) = 425 × 100 = 42500.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q02",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Average / Trung bình cộng",
      "points": 3,
      "number": 2,
      "type": "fill",
      "text": "The average of two numbers is 145. One number is 120. Find the other number.\nTrung bình cộng hai số là 145, số thứ nhất là 120. Tìm số thứ hai.",
      "answer": "170",
      "acceptedAnswers": [
        "170"
      ],
      "explanation": "Tổng = 145×2 = 290 → Số thứ hai = 290 − 120 = 170.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q03",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Geometry / Chu vi",
      "points": 3,
      "number": 3,
      "type": "fill",
      "text": "A rectangle has perimeter 60 cm. Length is 10 cm longer than width. Find its width (cm).\nHình chữ nhật chu vi 60 cm, dài hơn rộng 10 cm. Tìm chiều rộng (cm).",
      "answer": "10",
      "acceptedAnswers": [
        "10"
      ],
      "explanation": "Nửa chu vi = 30 → Chiều rộng = (30 − 10)÷2 = 10 cm.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q04",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Number Theory / Dãy số",
      "points": 3,
      "number": 4,
      "type": "fill",
      "text": "Find the sum of the first 20 odd numbers (1 + 3 + 5 + ... + 39).\nTính tổng 20 số lẻ đầu tiên (1 + 3 + 5 + ... + 39).",
      "answer": "400",
      "acceptedAnswers": [
        "400"
      ],
      "explanation": "Tổng n số lẻ đầu tiên = n × n = 20 × 20 = 400.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q05",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Counting / Đếm hình",
      "points": 3,
      "number": 5,
      "type": "fill",
      "text": "How many squares are in a 4 x 4 grid?\nCó bao nhiêu hình vuông trong lưới 4 × 4?",
      "answer": "30",
      "acceptedAnswers": [
        "30"
      ],
      "explanation": "16 + 9 + 4 + 1 = 30 hình vuông.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q06",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Speed / Tính nhẩm",
      "points": 3,
      "number": 6,
      "type": "fill",
      "text": "Calculate: 75 × 75 = ?\nTính nhanh: 75 × 75 = ?",
      "answer": "5625",
      "acceptedAnswers": [
        "5625"
      ],
      "explanation": "7 × 8 = 56, ghép 25 → 5625.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q07",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Combinatorics / Lập số",
      "points": 4,
      "number": 7,
      "type": "fill",
      "text": "How many 3-digit EVEN numbers with DISTINCT digits can be formed from {2, 3, 4, 6, 8}?\nTừ {2, 3, 4, 6, 8}, lập được bao nhiêu số CHẴN có 3 chữ số khác nhau?",
      "answer": "48",
      "acceptedAnswers": [
        "48"
      ],
      "explanation": "Hàng đơn vị 4 cách (2,4,6,8), hàng trăm 4 cách, hàng chục 3 cách → 4×4×3 = 48.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q08",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Geometry / Cắt góc",
      "points": 4,
      "number": 8,
      "type": "fill",
      "text": "A square of perimeter 40 cm has a 3 cm × 4 cm corner cut off. What is the new perimeter (cm)?\nHình vuông chu vi 40 cm bị cắt mất góc 3 × 4 cm. Chu vi mới bằng bao nhiêu?",
      "answer": "40",
      "acceptedAnswers": [
        "40"
      ],
      "explanation": "Tịnh tiến 2 cạnh góc vào khít hình cũ → chu vi giữ nguyên 40 cm.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q09",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Arithmetic / Quy luật",
      "points": 4,
      "number": 9,
      "type": "fill",
      "text": "Find the sum: 1 + 2 + 4 + 8 + 16 + 32 + 64 = ?\nTính tổng: 1 + 2 + 4 + 8 + 16 + 32 + 64 = ?",
      "answer": "127",
      "acceptedAnswers": [
        "127"
      ],
      "explanation": "64 × 2 − 1 = 127.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q10",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Pattern / Chuỗi ngọc",
      "points": 4,
      "number": 10,
      "type": "fill",
      "text": "59 pearls repeat 2 Black, 2 White. How many Black pearls are there?\nChuỗi 59 viên ngọc lặp lại 2 Đen, 2 Trắng. Có mấy viên Đen?",
      "answer": "30",
      "acceptedAnswers": [
        "30"
      ],
      "explanation": "59 ÷ 4 = 14 dư 3 → 14×2 + 2 = 30 viên đen.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q11",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Ratio / Hiệu - Tỉ",
      "points": 4,
      "number": 11,
      "type": "fill",
      "text": "1 pomelo weighs as much as 5 oranges and is 1000g heavier than 1 orange. Weight of 1 orange (g)?\n1 bưởi = 5 cam và nặng hơn 1 cam là 1000g. Hỏi 1 cam nặng mấy gam?",
      "answer": "250",
      "acceptedAnswers": [
        "250"
      ],
      "explanation": "4 cam = 1000g → 1 cam = 250g.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q12",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Logic / Xếp loại",
      "points": 4,
      "number": 12,
      "type": "fill",
      "text": "25 horses, 5 lanes, no stopwatch. Minimum races to find the fastest 3 horses?\n25 con ngựa, 5 làn đua, không đồng hồ. Tối thiểu mấy lượt tìm Top 3?",
      "answer": "7",
      "acceptedAnswers": [
        "7"
      ],
      "explanation": "5 vòng bảng + 1 chung kết nhất bảng + 1 vòng phụ {A2,A3,B1,B2,C1} = 7 lượt.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q13",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Geometry / Góc",
      "points": 4,
      "number": 13,
      "type": "fill",
      "text": "An isosceles triangle has apex angle 40°. Find each base angle (degrees).\nTam giác cân có góc đỉnh 40°. Tìm mỗi góc đáy (độ).",
      "answer": "70",
      "acceptedAnswers": [
        "70"
      ],
      "explanation": "(180 − 40) ÷ 2 = 70°.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q14",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Challenge / Thử thách",
      "points": 6,
      "number": 14,
      "type": "fill",
      "text": "A rectangle has length 15m longer than width. Decreasing length by 5m and increasing width by 5m changes its area by how many m²?\nHCN dài hơn rộng 15m. Bớt dài 5m, tăng rộng 5m thì diện tích tăng thêm bao nhiêu m²?",
      "answer": "50",
      "acceptedAnswers": [
        "50"
      ],
      "explanation": "Tăng thêm: 5 × (15 − 5) = 50 m².",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G4-Q15",
      "exam": "ASMO",
      "grade": 4,
      "round": "ASMO Khối 4 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Challenge / Đèn pin qua cầu",
      "points": 6,
      "number": 15,
      "type": "fill",
      "text": "4 people take 1, 2, 5, 10 min to cross a bridge with 1 torch (max 2 at once). Minimum total minutes?\n4 người (1, 2, 5, 10 phút) qua cầu ban đêm với 1 đèn pin. Tối thiểu mấy phút?",
      "answer": "17",
      "acceptedAnswers": [
        "17"
      ],
      "explanation": "(1,2)→2, 1←1, (5,10)→10, 2←2, (1,2)→2 → 2+1+10+2+2 = 17 phút.",
      "image": null,
      "svg": null
    }
  ],
  "grade5": [
    {
      "id": "ASMO-G5-Q01",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Decimals / Số thập phân",
      "points": 3,
      "number": 1,
      "type": "fill",
      "text": "Calculate: 2.5 × 12.5 × 4 × 8 = ?\nTính nhanh: 2,5 × 12,5 × 4 × 8 = ?",
      "answer": "1000",
      "acceptedAnswers": [
        "1000"
      ],
      "explanation": "(2,5×4) × (12,5×8) = 10 × 100 = 1000.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q02",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Percent / Phần trăm",
      "points": 3,
      "number": 2,
      "type": "fill",
      "text": "A class has 40 students, 60% are girls. How many boys are there?\nLớp có 40 học sinh, nữ chiếm 60%. Hỏi có bao nhiêu học sinh nam?",
      "answer": "16",
      "acceptedAnswers": [
        "16"
      ],
      "explanation": "Nam chiếm 40% → 40 × 40% = 16 học sinh.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q03",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Place Value / Cấu tạo số",
      "points": 3,
      "number": 3,
      "type": "fill",
      "text": "Appending a 0 to the right of a natural number increases it by 180. Find the number.\nViết thêm chữ số 0 vào bên phải một số thì số đó tăng 180 đơn vị. Tìm số đó.",
      "answer": "20",
      "acceptedAnswers": [
        "20"
      ],
      "explanation": "9 × X = 180 → X = 20.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q04",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Geometry / Hình học 3D",
      "points": 3,
      "number": 4,
      "type": "fill",
      "text": "A 3×3×3 cube is painted red and cut into 27 unit cubes. How many have exactly 2 red faces?\nKhối 3×3×3 sơn đỏ rồi cắt thành 27 khối nhỏ. Mấy khối sơn ĐÚNG 2 mặt?",
      "answer": "12",
      "acceptedAnswers": [
        "12"
      ],
      "explanation": "12 cạnh × 1 khối giữa cạnh = 12 khối.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q05",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Counting / Đếm hình",
      "points": 3,
      "number": 5,
      "type": "fill",
      "text": "How many squares are on an 8 × 8 chessboard?\nMột bàn cờ vua 8 × 8 có tất cả bao nhiêu hình vuông?",
      "answer": "204",
      "acceptedAnswers": [
        "204"
      ],
      "explanation": "64+49+36+25+16+9+4+1 = 204.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q06",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Number Theory / Lập số",
      "points": 3,
      "number": 6,
      "type": "fill",
      "text": "Using digits 1..8 once each to form two 4-digit numbers, what is the MAXIMUM sum?\nDùng đủ 8 chữ số 1→8 ghép thành 2 số có 4 chữ số. Tổng LỚN NHẤT bằng bao nhiêu?",
      "answer": "16173",
      "acceptedAnswers": [
        "16173"
      ],
      "explanation": "8642 + 7531 = 16173.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q07",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Combinatorics / Đếm đường đi",
      "points": 4,
      "number": 7,
      "type": "fill",
      "text": "Shortest paths from bottom-left to top-right on a 3 × 2 grid (moving only Right or Up)?\nSố đường đi ngắn nhất từ góc dưới trái lên góc trên phải lưới 3 × 2?",
      "answer": "10",
      "acceptedAnswers": [
        "10"
      ],
      "explanation": "C(5,2) = 10 đường đi.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q08",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Ratio / Chuyển động",
      "points": 4,
      "number": 8,
      "type": "fill",
      "text": "A train 100m long passes a pole in 5 seconds. Speed in m/s?\nTàu dài 100m đi qua 1 cây cột hết 5 giây. Vận tốc tàu (m/s)?",
      "answer": "20",
      "acceptedAnswers": [
        "20"
      ],
      "explanation": "100 ÷ 5 = 20 m/s.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q09",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Area / Diện tích",
      "points": 4,
      "number": 9,
      "type": "fill",
      "text": "Triangle area with base 12 cm and height 9 cm (cm²)?\nTính diện tích tam giác đáy 12 cm, cao 9 cm (cm²).",
      "answer": "54",
      "acceptedAnswers": [
        "54"
      ],
      "explanation": "12 × 9 ÷ 2 = 54 cm².",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q10",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Number Theory / Chữ số tận cùng",
      "points": 4,
      "number": 10,
      "type": "fill",
      "text": "Find the units digit of 2025 × 2025 + 2024 × 2024.\nChữ số tận cùng của 2025 × 2025 + 2024 × 2024 là mấy?",
      "answer": "1",
      "acceptedAnswers": [
        "1"
      ],
      "explanation": "5 + 6 = 11 → chữ số tận cùng là 1.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q11",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Algebra / Đại số",
      "points": 4,
      "number": 11,
      "type": "fill",
      "text": "If 3x + 5 = 26, find x.\nNếu 3x + 5 = 26, tìm x.",
      "answer": "7",
      "acceptedAnswers": [
        "7"
      ],
      "explanation": "3x = 21 → x = 7.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q12",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Word Problem / Công việc",
      "points": 4,
      "number": 12,
      "type": "fill",
      "text": "A finishes a job in 6 hours, B in 3 hours. Together, how many hours?\nA làm xong việc trong 6 giờ, B làm 3 giờ. Hai người làm chung mất mấy giờ?",
      "answer": "2",
      "acceptedAnswers": [
        "2"
      ],
      "explanation": "1/6 + 1/3 = 1/2 việc/giờ → mất 2 giờ.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q13",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Logic / Xác suất - Dirichlet",
      "points": 4,
      "number": 13,
      "type": "fill",
      "text": "Bag has 6 red, 5 blue, 4 green marbles. Minimum picks to guarantee 3 of the same color?\nTúi có 6 đỏ, 5 xanh, 4 lá. Bốc ít nhất mấy viên chắc chắn có 3 viên cùng màu?",
      "answer": "7",
      "acceptedAnswers": [
        "7"
      ],
      "explanation": "Xấu nhất 2+2+2 = 6 viên → viên thứ 7 chắc chắn đủ 3 viên cùng màu.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q14",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Challenge / Thử thách",
      "points": 6,
      "number": 14,
      "type": "fill",
      "text": "How many trailing zeros are in 1 × 2 × 3 × ... × 25?\nTích 1 × 2 × 3 × ... × 25 tận cùng bằng bao nhiêu chữ số 0?",
      "answer": "6",
      "acceptedAnswers": [
        "6"
      ],
      "explanation": "Số thừa số 5: ⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6 chữ số 0.",
      "image": null,
      "svg": null
    },
    {
      "id": "ASMO-G5-Q15",
      "exam": "ASMO",
      "grade": 5,
      "round": "ASMO Khối 5 • Đề Tuyển Chọn & Mô Phỏng (Anh–Việt) [15 câu]",
      "topic": "Challenge / Lạc đà sa mạc",
      "points": 6,
      "number": 15,
      "type": "fill",
      "text": "A camel carries max 1000 bananas across 1000 km from a pile of 3000 (eats 1/km). Max bananas delivered?\nLạc đà chở tối đa 1000 chuối qua 1000 km từ 3000 chuối (ăn 1 quả/km). Còn tối đa mấy quả?",
      "answer": "533",
      "acceptedAnswers": [
        "533"
      ],
      "explanation": "Trạm 1 km 200 còn 2000 → Trạm 2 km 533 còn 1000 → đi nốt 467 km còn 533 quả.",
      "image": null,
      "svg": null
    }
  ]
};
  if (typeof EXTRA_EXAMS_DB !== 'undefined') {
    for (const [gk, list] of Object.entries(ASMO_BANK)) {
      if (!Array.isArray(EXTRA_EXAMS_DB[gk])) EXTRA_EXAMS_DB[gk] = [];
      const existing = new Set(EXTRA_EXAMS_DB[gk].map(x => x.id));
      list.forEach(q => { if (!existing.has(q.id)) EXTRA_EXAMS_DB[gk].push(q); });
    }
  }
  if (typeof window !== 'undefined') window.ASMO_BANK = ASMO_BANK;
})();
