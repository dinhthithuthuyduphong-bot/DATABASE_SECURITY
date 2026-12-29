/* Vòng 2 "Tính tay" (số đã đổi so với bài mẫu trong Ghi chú ôn thi) và phần Mapping theo Sơ đồ liên kết chủ đề.
   T(số phần) chọn phần; C(trang Ghi chú, cột, chữ cần dò, câu hỏi, đáp án, [nhiễu], lời giải).
   S(trang Sơ đồ, số hình, chữ cần dò, …). */
(function () {
  var part, head;
  function T(id) { part = DRILL.filter(function (P) { return P.id === id; })[0]; part.calc = []; }
  function C(p, d, k, q, ok, w, e, c) { part.calc.push({ h: "Tính tay theo Ghi chú ôn thi", doc: "G", p: p, d: d, k: k, q: q, o: [ok].concat(w), a: 0, e: e, c: c === 0 ? 0 : 1 }); }

  T(2);
  C(2, "P", "BT4", "−9 mod 23 = ?", "14", ["9", "−9", "32"], "Số âm thì cộng thêm n: −9 + 23 = 14.");
  C(2, "P", "BT5", "20 người, mỗi cặp một khóa đối xứng. Cần mấy khóa? Dùng khóa công khai thì mấy cặp?", "190; 20", ["380; 20", "190; 40", "200; 190"], "20·19/2 = 190; mỗi người 1 cặp.");
  C(2, "P", "BT10", "RSA p = 7, q = 11, e = 7. Tìm d.", "43", ["11", "17", "60"], "φ = 60; (60k+1)/7 nguyên khi k = 5: 301/7 = 43.");
  C(2, "P", "BT9", "RSA n = 33, d = 3, bản mã c = 13. Bản rõ m?", "19", ["6", "13", "7"], "13³ = 2197; 2197 mod 33 = 19. Bấm: SHIFT 6 1 → 13^3 , 33 ) =");
  C(3, "T", "BT17", "n = 33, e = 3, c = 26. Bản rõ là 2, 4, 5 hay 8? (không cho d)", "5", ["2", "4", "8"], "Thử m³ mod 33: 5³ = 125, dư 26.");
  C(3, "T", "BT16", "Ký m = 5 với n = 33, d = 3, e = 7. Chữ ký s?", "26", ["14", "15", "5"], "Ký bằng khóa bí mật: 5³ mod 33 = 26.");
  C(3, "T", "thì e=3 không được", "φ = 72 thì vì sao e = 3 không dùng được?", "3 không nguyên tố cùng nhau với 72", ["3 quá nhỏ so với n", "3 là số lẻ", "3 lớn hơn d"], "gcd(3, 72) = 3 nên không có d.", 0);
  C(3, "P", "BT19", "Diffie–Hellman p = 13, g = 2, a = 4, b = 5. K = ?", "9", ["3", "6", "8"], "A = 16 mod 13 = 3; B = 32 mod 13 = 6; K = 6⁴ = 1296 mod 13 = 9.");
  C(2, "T", "Sửa kinh điển", "Tin ⑥ của Needham–Schroeder khóa công khai sửa kinh điển thế nào?", "{N<sub>A</sub>, N<sub>B</sub>, Bob} mã bằng khóa của Alice", ["{N<sub>A</sub>, N<sub>B</sub>} mã bằng khóa của Bob", "{N<sub>B</sub>, T} mã bằng khóa của Alice", "Bỏ N<sub>A</sub>, chỉ gửi N<sub>B</sub>"], "Lỗi là tin ⑥ không ghi ai trả lời, nên thêm tên Bob.", 0);

  T(3);
  C(3, "P", "BT21", "w = (0,4; 0,4; 0,2), điểm (90; 70; 60), penalty 10. R và vùng?", "R = 34, Vàng", ["R = 66, Vàng", "R = 34, Xanh", "R = 24, Xanh"], "S = 36 + 28 + 12 − 10 = 66; R = 34.");
  C(3, "P", "mốc 30/70", "S = 30. Phiên thuộc vùng nào?", "Đỏ, vì R = 70", ["Vàng, vì S = 30", "Xanh, vì S ≤ 30", "Vàng, vì R = 70"], "Mốc so với R, không phải S; R = 70 đã là Đỏ.");

  T(4);
  C(4, "T", "(S, ∅)", "BLP, người dùng (S, {Army, Navy}). Object (S, {Army}): đọc, ghi được không?", "Đọc được, không ghi được", ["Đọc và ghi được", "Không đọc, ghi được", "Không đọc, không ghi"], "Người trội hơn dữ liệu nên đọc được; dữ liệu không trội hơn người nên không ghi. Cùng kiểu dòng (S, ∅).");
  C(4, "T", "(C, {Nuclear})", "Cùng người dùng đó, object (TS, {Nuclear}). Đọc, ghi?", "Không đọc, không ghi", ["Không đọc, ghi được", "Đọc được, không ghi", "Đọc và ghi được"], "{Nuclear} và {Army, Navy} không chứa nhau: không so sánh được, dù TS > S.");
  C(4, "T", "Đề hỏi Biba", "Bảng BLP ghi một object “đọc ✓, ghi ✗”. Cùng nhãn đó theo Biba (integrity) thì sao?", "Đọc ✗, ghi ✓", ["Đọc ✓, ghi ✗", "Đọc ✓, ghi ✓", "Đọc ✗, ghi ✗"], "Biba: đổi cột đọc và ghi cho nhau.");
  C(4, "T", "BT24", "30 người cùng cần 10 quyền. Cấp trực tiếp và qua 1 role tốn mấy lệnh gán?", "300; 40", ["300; 300", "40; 300", "300; 10"], "30 × 10 = 300; 30 + 10 = 40.");

  T(6);
  C(4, "T", "BT26", "Genuine .9 .8 .7 .5; impostor .2 .4 .6 .75; τ = 0,6. FAR / FRR?", "50% / 25%", ["25% / 50%", "25% / 25%", "50% / 50%"], "Impostor ≥ 0,6: 0,60 và 0,75, tức 2/4. Genuine < 0,6: 0,5, tức 1/4.");
  C(4, "P", "BT31", "Khoảng cách, nhận khi d ≤ 0,3. Genuine .12 .18 .35 .40; impostor .25 .45 .55 .60. FAR / FRR?", "25% / 50%", ["75% / 50%", "50% / 25%", "25% / 25%"], "Đảo chiều: impostor ≤ 0,3 là 1/4; genuine > 0,3 là 2/4.");
  C(4, "T", "BT29", "2000 lượt người lạ, 4 lọt; 400 lượt chính chủ, 12 bị từ chối. FAR, FRR, GAR?", "0,2%; 3%; 97%", ["0,2%; 3%; 99,8%", "3%; 0,2%; 97%", "0,4%; 1,2%; 98,8%"], "4/2000; 12/400; GAR = 1 − FRR.");
  C(4, "P", "BT35", "Fuzzy Commitment lặp ×3: 101001 ⊕ 010001. Khóa?", "10", ["01", "11", "00"], "XOR = 111000 → 1, 0. Bấm: MODE 4, log [BIN], SHIFT 3 3.");
  C(4, "P", "BT41", "Fuzzy Vault p(x) = ax + b qua (2; 7) và (4; 13). Khóa (a, b)?", "(3, 1)", ["(1, 3)", "(3, 7)", "(2, 3)"], "a = 6/2 = 3; b = 7 − 6 = 1.");
  C(5, "T", "BT45", "Vault dùng đa thức bậc 10 cần tối thiểu mấy điểm đúng?", "11", ["10", "9", "20"], "Bậc n cần n + 1 điểm.");

  T(7);
  C(6, "T", "BT47", "Paillier n = 35: Enc(15) × Enc(25) giải ra?", "5", ["40", "375", "25"], "Cộng bản rõ 40, tràn modulo: 40 mod 35 = 5.");
  C(6, "T", "BT49", "Paillier (n đủ lớn): Enc(6)² × Enc(4)³ giải ra?", "24", ["2304", "144", "50"], "Mũ thành nhân, nhân thành cộng: 12 + 12.");
  C(6, "T", "BT51", "RSA n = 91: Enc(9) × Enc(11) giải ra?", "8", ["20", "99", "2"], "9 × 11 = 99; 99 mod 91 = 8.");
  C(6, "T", "BT55", "BFV Δ = 100, v = 1108. m và nhiễu e?", "m = 11, e = 8", ["m = 12, e = −92", "m = 11, e = 108", "m = 8, e = 11"], "Làm tròn 11,08 = 11; e = 1108 − 1100.");
  C(6, "T", "BT57", "BGV t = 17, v = 44. m và e?", "m = 10, e = 2", ["m = 2, e = 10", "m = 9, e = 2", "m = 10, e = 3"], "44 mod 17 = 10; (44 − 10)/17 = 2.");
  C(5, "P", "BFV: cộng 830", "BFV Δ = 100: cộng 540 (m = 5) và 930 (m = 9). Giải ra gì?", "15, sai vì nhiễu 70 vượt 50", ["14, đúng", "15, đúng", "14, sai vì tràn t"], "1470/100 = 14,7 tròn 15, trong khi đúng là 14.");
  C(6, "P", "BT65", "Độ sâu nhân tối thiểu của x⁸ và của a + b + c?", "3 và 0", ["7 và 2", "3 và 2", "8 và 0"], "x², x⁴, x⁸ là 3 tầng; chỉ cộng thì 0.");
  C(6, "P", "BT66", "SUM thật là 40 + 35 + 20, dùng BFV. Chọn t nào thì đúng?", "t = 97", ["t = 17", "t = 95", "t = 40"], "Tổng 95 nên cần t > 95.");

  T(8);
  C(7, "T", "BT101", "Clip L2: u = (6; 8), C = 5. u sau clip?", "(3; 4)", ["(5; 5)", "(1,2; 1,6)", "(6; 8)"], "‖u‖ = 10; nhân 5/10.");
  C(7, "T", "BT102", "Trung bình n = 20 client, C = 1. Sensitivity khi thay / khi thêm-bớt?", "0,1 / 0,05", ["0,05 / 0,1", "2 / 1", "0,1 / 0,1"], "2C/n và C/n.");
  C(7, "T", "BT103", "Mỗi vòng ε = 0,05, chạy 30 vòng, cộng cơ bản. Tổng ε?", "1,5", ["0,05", "0,15", "15"], "30 × 0,05.");

  T(9);
  C(7, "P", "BT68", "Tổng lương phòng 5 người = 250; Hà nghỉ còn 190. Lương Hà?", "60", ["50", "38", "190"], "250 − 190.");
  C(7, "P", "BT69", "A+B = 60, B+C = 90, A+C = 70, mỗi câu đều ≥ 2 người. A, B, C?", "20; 40; 50", ["40; 20; 50", "30; 30; 60", "20; 50; 40"], "A = (60 + 70 − 90)/2 = 20; B = 40; C = 50.");
  C(7, "T", "Precise / partial", "Suy ra được “lương An trong khoảng 60 đến 80”. Đây là loại inference nào?", "Partial", ["Precise", "Differencing", "Aggregation"], "Precise: ra đúng giá trị, ví dụ lương An = 70.", 0);
  C(7, "T", "Partitioning", "Partitioning và micro-aggregation khác nhau thế nào?", "Chỉ cho hỏi trên cả khối; thay giá trị bằng trung bình nhóm", ["Thay giá trị bằng trung bình nhóm; chỉ cho hỏi trên cả khối", "Thêm nhiễu; hoán đổi dữ liệu", "Từ chối truy vấn; mã hóa khối"], "Nhược điểm chung: không theo chiều phân cấp của kho.", 0);
  C(7, "P", "suy luận làm lộ dữ liệu vi phạm gì", "Đề hỏi “suy luận làm lộ dữ liệu vi phạm gì”. Thường chọn gì?", "Confidentiality", ["Integrity", "Availability", "Non-repudiation"], "Chỉ khi hỏi đúng theo phân loại của bài tổng quan mới là Integrity.", 0);

  T(10);
  C(8, "P", "BT72", "Có An: YES 0,8 / NO 0,2. Không An: YES 0,4 / NO 0,6. ε nhỏ nhất (δ = 0)?", "ln 3", ["ln 2", "ln 4", "ln 1,5"], "YES gấp 2, NO gấp 3; lấy lớn nhất.");
  C(9, "T", "BT74", "P = 0,6 (có An), P′ = 0,2, e<sup>ε</sup> = 2. δ tối thiểu?", "0,2", ["0,4", "0,1", "0"], "0,6 − 2 × 0,2.");
  C(9, "T", "BT78", "Ngân sách 2,0, mỗi truy vấn 0,3. Chạy được mấy câu?", "6 câu, dư 0,2", ["7 câu, hết sạch", "6 câu, dư 0,3", "5 câu, dư 0,5"], "6 × 0,3 = 1,8.");
  C(9, "T", "BT81", "COUNT lượt khám, mỗi bệnh nhân ≤ 4 lượt, bảo vệ mức bệnh nhân, ε = 0,5. b?", "8", ["2", "0,125", "4"], "Δq = 4; b = 4/0,5.");
  C(9, "T", "BT83", "Điểm [0, 10], n = 25 cố định, AVG, thay 1 người, ε = 0,4. b?", "1", ["25", "0,16", "0,4"], "Δq = 0,4; b = 0,4/0,4.");
  C(9, "T", "BT84", "A: Δq = 1, Lap(4). B: Δq = 20, Lap(40). Ai riêng tư hơn?", "A, vì ε = 0,25 nhỏ hơn 0,5", ["B, vì b lớn hơn", "Bằng nhau", "B, vì Δq lớn hơn"], "So ε = Δ/b, không so b.");
  C(9, "T", "BT87", "Nhiễu −6, −3, 0, 3, 6; ép số âm về 0. Trung bình mới?", "1,8", ["0", "3", "4,5"], "(0 + 0 + 0 + 3 + 6)/5; lệch thống kê nhưng riêng tư không mất.");
  C(9, "T", "BT91", "Thêm 1 người làm hai số đổi 5 và 12. Δ₁, Δ₂?", "17; 13", ["13; 17", "17; 17", "60; 13"], "Δ₁ = 5 + 12 (Laplace); Δ₂ = √(25 + 144) (Gaussian).");
  C(9, "P", "BT92", "RR p = 0,8, có 44% báo YES. Tỷ lệ thật?", "40%", ["44%", "55%", "24%"], "(0,44 − 0,2)/0,6.");
  C(9, "P", "BT127", "Exponential, Δu = 1, ε = 0,1: đáp án A 30 phiếu, B 20 phiếu. Trọng số A gấp B bao nhiêu lần?", "e<sup>0,5</sup> ≈ 1,65", ["1,5", "e<sup>1</sup> ≈ 2,72", "10"], "e<sup>ε·u/2</sup>: e<sup>1,5</sup>/e<sup>1</sup>. BT127 nằm ở trang 9, không theo thứ tự số.");

  T(11);
  C(10, "T", "BT107", "Chia 20 thành 2 share mod 101, share 1 = 75. Share 2?", "46", ["55", "95", "26"], "20 − 75 = −55; + 101 = 46.");
  C(10, "T", "BT109", "Beaver: x = 5, y = 7, (u, v, w) = (2, 4, 8). d, e, xy?", "3, 3, 35", ["3, 3, 26", "2, 4, 35", "7, 11, 35"], "8 + 3·4 + 3·2 + 3·3 = 35.");
  C(10, "T", "BT113", "Shamir (2, n): (1, 7), (3, 13). S?", "4", ["3", "7", "1"], "a = 6/2 = 3; S = 7 − 3.");
  C(10, "T", "BT115", "Shamir (3, n): (1, 9), (2, 14), (3, 21). S?", "6", ["4", "9", "5"], "3·9 − 3·14 + 21.");
  C(10, "P", "BT119", "Shamir (2, n) mod 17: (1, 4), (2, 15). S?", "10", ["−7", "7", "11"], "a = 11; S = 4 − 11 = −7; + 17 = 10.");
  C(10, "P", "BT123", "Honest majority, n = 9. Chịu tối đa mấy bên gian?", "4", ["3", "5", "8"], "t < 4,5.");

  T(12);
  C(11, "P", "BT128", "x: readers {An, Bình, Chi}; y: readers {Chi, Dũng}. Ai đọc được z = x + y?", "{Chi}", ["{An, Bình, Chi, Dũng}", "{An, Bình}", "Không ai"], "Readers lấy giao.");
  C(11, "P", "BT130", "x: writers {An, Bình}; y: writers {Dũng}. Writers của x + y?", "{An, Bình, Dũng}", ["Không ai", "{Dũng}", "{An, Bình}"], "Writers lấy hợp, vì bị ảnh hưởng bởi cả hai.");
  C(11, "P", "BT129", "Gán z (readers {Chi}) vào biến công khai. Được không, muốn được thì làm gì?", "Không; phải declassify", ["Được; không cần gì", "Không; phải endorse", "Được; cần thêm writer"], "Đích có nhiều người đọc hơn nguồn.", 0);
  C(10, "P", "3 yếu tố cùng lúc", "Ba yếu tố nào cùng xuất hiện thì agent dễ tuồn dữ liệu?", "Dữ liệu không tin cậy, dữ liệu nhạy cảm, kênh gửi ra ngoài", ["Prompt dài, nhiều tool, nhiều user", "Dữ liệu nhạy cảm, RLS, service role", "LLM lớn, bộ nhớ dài, API đóng"], "Bỏ được một trong ba là chặn được.", 0);

  /* ================= MAPPING ================= */
  part = { id: 14, name: "Mapping: 12 chủ đề nối với nhau", page: 1, exam: 0, qs: [], map: true }; DRILL.push(part);
  var F = { 1: "Bản đồ tổng", 2: "Hành trình của một yêu cầu truy cập", 3: "Thấy tình huống → chọn kỹ thuật", 4: "Logic chương Cryptography", 5: "Câu tính toán → công thức nào" };
  function S(p, f, k, q, ok, w, e) { part.qs.push({ h: "Hình " + f + " · " + F[f], doc: "S", p: p, d: "hình " + f, k: k, q: q, o: [ok].concat(w), a: 0, e: e, c: 0 }); }
  S(1, 1, "hash, chữ ký", "Cryptography đóng góp gì cho Blockchain?", "Hash và chữ ký số", ["Mã hóa mọi giao dịch", "Timestamp của Trent", "Secret sharing"], "Cryptography cũng nối sang HE: mã hóa để tính.");
  S(1, 1, "secure aggregation", "HE, SMPC, Blockchain lần lượt góp gì cho Federated Learning?", "Gộp mã hóa; secure aggregation; ghi nhận update", ["Secure aggregation; ghi nhận update; gộp mã hóa", "Thêm nhiễu; gộp mã hóa; ghi nhận update", "Ghi nhận update; thêm nhiễu; secure aggregation"], "Từ FL lại có mũi tên sang DP: thêm nhiễu.");
  S(1, 1, "AC chỉ chặn lúc đọc", "Vì sao từ DAC/MAC/RBAC phải nối tiếp sang IFC?", "AC chỉ chặn lúc đọc, IFC theo dõi sau đó", ["IFC thay thế được AC", "AC không có nhãn", "IFC nhanh hơn AC"], "Câu bẫy quen: có quyền đọc không có nghĩa là được gửi đi.");
  S(1, 1, "chống suy luận", "Data Warehouse nối sang Differential Privacy vì lý do gì?", "Chống suy luận từ số liệu tổng hợp", ["Tăng tốc truy vấn", "Mã hóa dữ liệu lưu", "Phân quyền theo hàng"], "Chủ đề 4 nối sang 9 bằng view, VPD.");
  S(1, 1, "so khớp mã hóa", "Biometric nối với Homomorphic Encryption ở điểm nào?", "So khớp mẫu trên bản mã", ["Sinh khóa từ vân tay", "Kiểm tra người thật", "Đổi token khi lộ"], "Identification & Authentication nối sang Biometric: sinh trắc cần bảo vệ.");
  S(1, 2, "rủi ro cao", "Trong hành trình truy cập, CA thấy rủi ro cao thì sao?", "Khóa hoặc step-up", ["Ghi log rồi cho qua", "Chuyển sang DP", "Cấp quyền theo vai trò"], "CA nằm giữa đăng nhập và phân quyền, theo dõi cả phiên.");
  S(1, 2, "muốn công bố", "Được xem số tổng, rồi muốn công bố ra ngoài. Hai kỹ thuật theo thứ tự?", "Inference control, rồi Differential Privacy", ["Differential Privacy, rồi RBAC", "IFC, rồi blockchain", "TDE, rồi TLS"], "Nhánh từ FGAC: được xem tổng, muốn công bố.");
  S(1, 2, "phát hiện, không tự ngăn chặn", "Điểm cuối của hành trình là gì, làm được gì?", "Audit / forensic logging; phát hiện, không tự ngăn", ["Audit; tự ngăn chặn", "IFC; chỉ ghi log", "DP; phát hiện kẻ gian"], "Cả IFC và DP đều đổ về ô này.");
  S(2, 3, "Một bên", "Một công ty gửi dữ liệu, server tính hộ nhưng không được thấy. Chọn gì?", "Homomorphic Encryption", ["SMPC", "Differential Privacy", "Federated Learning"], "Dấu hiệu: MỘT bên có dữ liệu, một server tính.");
  S(2, 3, "không ai lộ input", "Ba ngân hàng cùng tính tổng nợ xấu, không ai lộ số của mình. Chọn gì?", "SMPC", ["Homomorphic Encryption", "Blockchain", "TLS"], "Dấu hiệu: NHIỀU bên cùng góp input. Nếu cùng train một mô hình thì là Federated Learning.");
  S(2, 3, "không lộ cá nhân", "Bộ Y tế đăng số ca bệnh theo quận mà không lộ ai. Chọn gì?", "Differential Privacy", ["TDE", "SMPC", "IFC"], "Dấu hiệu: CÔNG BỐ thống kê.");
  S(2, 3, "Đọc rồi, không cho gửi", "Nhân viên được đọc bảng lương nhưng không được email ra ngoài. Chọn gì?", "Information Flow Control", ["DAC", "RBAC", "Inference control"], "Dấu hiệu: đọc rồi, không cho gửi.");
  S(2, 3, "vùng phần", "Tính toán trong vùng phần cứng cách ly là gì?", "TEE", ["TDE", "TLS", "TFHE"], "Bốn chữ dễ lẫn: TDE lưu, TLS truyền, TEE phần cứng, TFHE đồng hình.");
  S(2, 4, "lỗi: đổi tên", "Lỗi của P1, P2, P3, P4 lần lượt là gì?", "Khóa yếu; đổi tên; replay; Bob không biết mới cũ", ["Đổi tên; khóa yếu; replay; Bob không biết mới cũ", "Khóa yếu; replay; đổi tên; Bob không biết mới cũ", "Replay; đổi tên; khóa yếu; MITM"], "Mỗi bản sau sửa lỗi bản trước; P5 thêm timestamp.");
  S(2, 5, "Xác suất nói thật p", "Đề cho “xác suất nói thật p” và “tỷ lệ Yes r”. Dùng công thức nào?", "ε = ln(p/(1−p)), θ = (r − (1−p))/(2p − 1)", ["b = Δ/ε, phương sai 2b²", "FAR = kẻ giả ≥ τ, GAR = 1 − FRR", "S = Σ w·điểm − phạt, R = 100 − S"], "Nhìn đề cho gì thì suy ra công thức.");
  S(2, 5, "Nhân bản mã", "Đề ghi “server nhân hai bản mã”. Paillier và ElGamal ra gì?", "Paillier ra tổng; ElGamal ra tích", ["Paillier ra tích; ElGamal ra tổng", "Cả hai ra tổng", "Cả hai ra tích"], "RSA giống ElGamal: ra tích.");

  /* Ba tài liệu theo từng phần: [Sơ đồ, Ghi chú] và chuỗi nhớ (lấy từ Sơ đồ trang 3–4). */
  var M = {
    1: ["tr.3", "", "Bảo vệ cái gì → bị gì → chặn ở đâu"], 2: ["tr.3, tr.2 (hình 4)", "tr.1–3 · BT1–20", "Giữ bí mật → chứng minh ai gửi → trao khóa"],
    3: ["tr.3", "tr.3 · BT21–23", "Định danh → xác thực → phân quyền → theo dõi"], 4: ["tr.3", "tr.3–4 · BT24", "Ai quyết định → dựa trên gì → chi tiết tới đâu"],
    5: ["tr.3", "", "Sổ chung → ai được ghi → tấn công vào đâu"], 6: ["tr.3", "tr.4–5 · BT25–46", "Sinh trắc không đổi được → phải bảo vệ template"],
    7: ["tr.4", "tr.5–6 · BT47–67", "Client mã hóa → server tính → client giải"], 8: ["tr.4", "tr.6–7 · BT100–103", "Init → train tại chỗ → gửi tham số → gộp"],
    9: ["tr.4", "tr.7 · BT68–70", "Nguồn → ETL → kho → truy vấn → báo cáo"], 10: ["tr.4", "tr.7–9 · BT71–99, 127", "Query → Δ → chọn ε → thêm nhiễu → cộng ngân sách"],
    11: ["tr.4", "tr.9–10 · BT104–123", "Nhiều bên → cùng tính f(x) → không lộ input"], 12: ["tr.4", "tr.10–11 · BT124–126, 128–130", "Nguồn → gán nhãn → theo dõi → chặn tại sink"]
  };
  DRILL.forEach(function (P) { if (M[P.id]) { P.so = M[P.id][0]; P.ghi = M[P.id][1]; P.chain = M[P.id][2]; } });
})();
