/* Bộ câu rút gọn theo cheatsheet — phần 7–12 và mục A, B, D, E. Cú pháp: xem drill-bank-1.js. */
(function (P, H, Q) {

/* ================= 7 ================= */
P(7, "Homomorphic Encryption", 8, 5);
H("Định nghĩa, vì sao cần, truy vấn");
Q(8, "T", "KHÔNG có sk", "Server chạy Eval bằng khóa nào?", "evk, không có sk", ["sk", "Cả pk và sk", "Khóa AES chung"], "KeyGen ra (pk, sk, evk); Enc và Dec do client làm.");
Q(8, "T", "khoảng trống data in use", "HE lấp khoảng trống nào mà TDE và TLS không che?", "Data in use", ["Data at rest", "Data in transit", "Backup"], "TDE giải mã vào RAM khi tính; TLS thì server thấy rõ.");
Q(8, "T", "mã hóa tất định", "CryptDB: cột Luong để SUM và cột PhongBan để WHERE = 'IT' mã bằng gì?", "Luong: Paillier; PhongBan: mã tất định", ["Luong: mã tất định; PhongBan: Paillier", "Cả hai: CKKS", "Luong: RSA; PhongBan: Paillier"], "Mã tất định cho phép so bằng. HOM_SUM = nhân ciphertext mod n².");
H("PHE / SHE / FHE");
Q(8, "T", "CỘNG: Enc(a)", "Paillier: nhân hai ciphertext Enc(12)·Enc(30) mod n² rồi giải mã ra gì?", "42", ["360", "18", "2,5"], "Nhân ciphertext ứng với cộng bản rõ.", "c");
Q(8, "T", "Goldwasser", "Ghép phép đồng hình: Paillier, RSA/ElGamal, Goldwasser–Micali.", "Cộng; nhân; XOR", ["Nhân; cộng; XOR", "Cộng; XOR; nhân", "XOR; nhân; cộng"], "Bảng PHE.");
Q(8, "T", "BGN 2005", "SHE BGN 2005 làm được gì?", "Cộng không giới hạn, 1 phép nhân", ["Nhân không giới hạn, 1 phép cộng", "Chỉ cộng", "Cộng và nhân không giới hạn"], "SQL hợp SHE: SUM(Luong×HeSo), phương sai.");
Q(8, "T", "FHE hiện đại", "Khi nào KHÔNG cần bootstrapping?", "Leveled: biết trước độ sâu", ["Khi mạch sâu tùy ý", "Khi dữ liệu là số thực", "Khi dùng nhiều slot"], "FHE hiện đại = SHE + bootstrapping.");
H("Nhiễu & Bootstrapping");
Q(8, "T", "Bootstrapping là gì", "Bootstrapping là gì?", "Chạy mạch giải mã trên ciphertext để giảm nhiễu", ["Server giải mã rồi mã lại", "Nén ciphertext cho nhanh", "Đổi khóa bí mật định kỳ"], "Server vẫn không biết plaintext hay sk. Là phép đắt nhất.");
Q(8, "T", "không phục hồi", "Câu nào ĐÚNG về bootstrapping và nhiễu?", "Với CKKS, nó không phục hồi độ chính xác đã mất", ["Nó giúp mọi phép tính nhanh hơn", "Paillier cần nó khi cộng nhiều", "Server thấy plaintext trong lúc chạy"], "RSA/Paillier không có nhiễu; nhiễu chỉ ở HE lattice.");
Q(8, "T", "Relinearization", "Relinearization, modulus switching, rescaling lần lượt làm gì?", "Giảm 3 xuống 2 thành phần; hạ modulus; đưa Δ² về ≈Δ", ["Hạ modulus; đưa Δ² về ≈Δ; giảm 3 xuống 2", "Đưa Δ² về ≈Δ; giảm 3 xuống 2; hạ modulus", "Làm mới ciphertext; hạ modulus; làm tròn"], "Rescaling là của CKKS và tiêu 1 level mỗi lần.");
H("BFV · BGV · CKKS");
Q(8, "T", "Số nguyên mod t", "Kiểu dữ liệu và độ chính xác của BFV/BGV so với CKKS?", "Số nguyên mod t, chính xác; số thực, gần đúng", ["Số thực, chính xác; số nguyên, gần đúng", "Số nguyên, gần đúng; số thực, chính xác", "Cả hai chính xác"], "Cả ba đều dựa trên Ring-LWE.");
Q(8, "P", "703", "BFV: Δ = 100, giá trị giải mã trung gian là 703. m = ?", "7", ["3", "70", "6"], "round(703/100) = 7; nhiễu là 3.", "c");
Q(8, "P", "58 mod 17", "BGV: t = 17, giá trị trung gian 58. m = ?", "7", ["3", "41", "10"], "58 mod 17 = 7. BGV đặt nhiễu là bội của t.", "c");
Q(8, "P", "[10,1,11]", "SIMD mod 17: [2,3,4] × [5,6,7] = ?", "[10, 1, 11]", ["[10, 18, 28]", "[7, 9, 11]", "[10, 1, 28]"], "Từng slot: 10, 18, 28, rồi mod 17.", "c");
H("Vận dụng: chọn loại nào?");
Q(8, "P", "Kiểm phiếu điện tử", "Kiểm phiếu điện tử (chỉ cộng phiếu) theo cheatsheet chọn gì?", "PHE (Paillier)", ["CKKS", "RSA", "TFHE"], "Nếu đề chỉ cho các lược đồ FHE: chọn BFV/BGV vì cần số nguyên chính xác.");
Q(8, "P", "logistic regression, face cosine", "Logistic regression riêng tư và tổng tiền cần chính xác tuyệt đối: chọn lần lượt?", "CKKS; BFV/BGV", ["BFV/BGV; CKKS", "Paillier; CKKS", "TFHE; ElGamal"], "ML số thực chấp nhận sai số: CKKS. So sánh/cổng boolean: TFHE.");
Q(8, "P", "thay ReLU", "CryptoNets xử lý ReLU thế nào?", "Thay bằng x²", ["Tính bằng TFHE", "Giải mã tại server", "Bỏ lớp phi tuyến"], "Mọi hàm phi tuyến phải xấp xỉ bằng đa thức.");
H("Kháng lượng tử, toy RSA, hạn chế");
Q(8, "P", "Grover chỉ", "Shor và Grover ảnh hưởng thế nào?", "Shor phá RSA, ECC, Paillier; Grover chỉ cần tăng độ dài khóa", ["Grover phá RSA; Shor chỉ cần tăng khóa", "Cả hai phá Ring-LWE", "Shor phá AES; Grover phá RSA"], "CKKS/BFV/BGV dựa Ring-LWE nên an toàn hậu lượng tử, cùng nền ML-KEM (FIPS 203).");
Q(8, "P", "Toy RSA", "Toy RSA n = 91: Enc(2) = 32, Enc(5) = 31. Nhân rồi giải mã ra gì?", "10", ["7", "82", "992"], "32·31 = 992 ≡ 82; giải 82 ra 10 = 2×5. RSA đồng hình nhân.", "c");
Q(8, "P", "Textbook RSA tất định", "Vì sao textbook RSA không an toàn dùng thật?", "Tất định: cùng bản rõ cho cùng bản mã", ["Có nhiễu tích lũy", "Không có public key", "Ciphertext quá lớn"], "BFV/CKKS là mã xác suất.");
Q(8, "P", "so sánh/sắp xếp/JOIN khó", "Hạn chế nào của HE được nêu?", "So sánh, sắp xếp, JOIN khó", ["Không cộng được", "Không bảo vệ khi truyền", "Không hỗ trợ SUM"], "Còn: chậm hơn nhiều bậc, ciphertext lớn, quản lý khóa và tham số phức tạp.");

/* ================= 8 ================= */
P(8, "(Decentralized) Federated Learning", 9, 3);
H("FL, CFL vs DFL");
Q(9, "T", "Initialization", "Bốn bước FL theo thứ tự?", "Initialization, Local training, Parameter upload, Aggregation", ["Local training, Initialization, Aggregation, Parameter upload", "Initialization, Parameter upload, Local training, Aggregation", "Aggregation, Initialization, Local training, Parameter upload"], "Chỉ gửi parameters/gradients, không gửi raw data.");
Q(9, "T", "Mọi hàng xóm", "Ai thấy update riêng lẻ trong CFL và trong DFL?", "CFL: chỉ server; DFL: mọi hàng xóm", ["CFL: mọi client; DFL: không ai", "CFL: chỉ server; DFL: không ai", "Cả hai: chỉ server"], "Ô BẪY: bỏ server không đồng nghĩa với bảo vệ update.");
H("Vì sao rò, attacker, tấn công");
Q(9, "T", "An=50.000", "SUM(all) = 5.000.000, SUM(name≠'An') = 4.950.000. Tấn công gì, An nhận bao nhiêu?", "Tracker attack; 50.000", ["Tracker attack; 495.000", "Membership inference; 50.000", "SQL injection; 50.000"], "Model update rò theo cách tương tự.", "c");
Q(9, "T", "DBA tò mò", "Honest-but-curious và colluding tương ứng ai trong CSDL?", "DBA tò mò; user gộp kết quả", ["Account bị chiếm; nghe lén", "User gộp kết quả; DBA tò mò", "Nghe lén; account bị chiếm"], "Malicious ≈ account bị chiếm; external ≈ nghe lén.");
Q(9, "T", "Record X có", "“Record X có trong tập train không?” là tấn công nào, độ khó?", "MIA; dễ nhất", ["Model inversion; trung bình", "Gradient leakage; cao", "Property inference; dễ nhất"], "Bảng 4 cột: hỏi gì, ra gì, đầu vào, khó, mức độ.");
Q(9, "T", "Đại diện", "Gradient leakage và model inversion khác nhau ở đầu ra thế nào?", "Mẫu cụ thể; đại diện của lớp", ["Đại diện của lớp; mẫu cụ thể", "Có/không; mẫu cụ thể", "Thuộc tính toàn cục; có/không"], "Gradient lấy trong lúc train; inversion dùng model/API đã train.");
Q(9, "T", "quantization (tốt nhất)", "SoK 2025: phòng thủ tình cờ nào tốt nhất và nào thất bại trước GIA?", "Quantization tốt nhất; flat clipping thất bại", ["Flat clipping tốt nhất; quantization thất bại", "Top-k tốt nhất; Gaussian thất bại", "Dropout tốt nhất; top-k thất bại"], "GIA sụp khi local steps ≥ 2–4, batch ≥ 50.");
Q(9, "T", "Dropout làm MIA", "Câu nào đúng về phòng MIA?", "Dropout làm MIA tệ hơn", ["Secure aggregation một mình là đủ", "Anomaly detection chặn được tấn công passive", "Model tổng quát tốt thì miễn nhiễm"], "Các phương án sai nằm trong ô BẪY và bảng Phòng MIA.");
H("Topology, kỹ thuật bảo vệ");
Q(9, "P", "chiếm mọi kết nối", "Eclipse và Sybil khác nhau thế nào?", "Chiếm mọi kết nối của nạn nhân; tạo nhiều danh tính giả", ["Tạo nhiều danh tính giả; chiếm mọi kết nối", "Đầu độc model; đọc gradient", "Suy topology; chọn hàng xóm"], "Đây là tấn công riêng của DFL.");
Q(9, "P", "Cô lập phần cứng", "Ghép giai đoạn với kỹ thuật: peer aggregation; protected execution; release model.", "Secure aggregation/MPC; TEE; DP", ["TEE; DP; HE", "DP; TEE; secure aggregation", "HE; MPC; TEE"], "Local training: DP/local DP. Encrypted computation: HE.");
Q(9, "P", "không clip thì", "Trong DP cho DFL, vì sao phải clip update?", "Không clip thì không có sensitivity hữu hạn", ["Để giảm băng thông", "Để giải mã được tổng", "Để chọn client"], "Thứ tự: sample, train, clip, aggregate + noise, accounting.");
Q(9, "P", "40/40", "Latif 2025 (CKKS + Blockchain PBFT) đạt gì?", "98,68%, chặn 40/40 update độc", ["42,10% tại ε = 0,5", "96,34% tại ε = 1", "98,87% không bảo vệ"], "42,10% và 98,87% là của Aburbeian 2026; 96,34% là PrivateDFL.");
Q(9, "P", "DP không phát hiện", "DP có phát hiện update độc hại không, cần gì thêm?", "Không; cần anomaly detection + reputation", ["Có; không cần gì thêm", "Không; cần tăng ε", "Có, nếu δ = 0"], "Cũng nằm trong bảng câu dễ sai trang 13.");

/* ================= 9 ================= */
P(9, "Security in Data Warehouse", 9, 2);
H("Đặc trưng, OLTP vs OLAP");
Q(9, "P", "non-volatile", "Bốn đặc trưng của data warehouse (Inmon)?", "Subject-oriented, integrated, time-variant, non-volatile", ["Subject-oriented, normalized, real-time, volatile", "Integrated, encrypted, time-variant, volatile", "Subject-oriented, integrated, real-time, non-volatile"], "Non-volatile: đã nạp thì không sửa, chủ yếu đọc.");
Q(10, "T", "Lo ngại chính", "Lo ngại chính của OLTP và của DW/OLAP?", "Toàn vẹn, sẵn sàng; bí mật, inference", ["Bí mật, inference; toàn vẹn, sẵn sàng", "Cả hai: sẵn sàng", "Cả hai: toàn vẹn"], "Bảng bắt đầu ở cuối trang 9, dòng này ở đầu trang 10.");
H("Kiến trúc, tầng rủi ro, công cụ");
Q(10, "T", "drill-down", "Thao tác cube nào dễ làm lộ dữ liệu nhất?", "Drill-down", ["Roll-up", "Pivot", "Gộp theo năm"], "Roll-up gộp lên nên an toàn hơn. Snowflake: dimension được chuẩn hóa.");
Q(10, "T", "xóa staging", "Biện pháp cho tầng Nguồn → ETL/staging là gì?", "TLS, kiểm tra toàn vẹn, xóa staging", ["TDE, mã hóa backup", "Inference control", "Fine-grained auditing"], "TDE: lưu trữ. Inference control: truy vấn/OLAP. FGA: vận hành.");
Q(10, "T", "VPD = hàm", "Oracle VPD làm gì?", "Tự nối mệnh đề WHERE vào câu SQL", ["Mã hóa cột trên đĩa", "Gắn nhãn lên từng hàng", "Audit theo nội dung"], "TDE: mã trên đĩa. OLS: nhãn từng hàng. FGA: audit theo nội dung.");
H("OLAP inference, chống suy luận");
Q(10, "T", "nữ duy nhất", "SUM(lương phòng IT) − SUM(lương phòng IT, nam) lộ lương nữ duy nhất. Tấn công gì?", "Differencing (tấn công hiệu)", ["Linkage", "Covert channel", "Replay"], "Đây là suy luận từ tổng hợp; cấm xem cột lương vẫn lộ.");
Q(10, "T", "k ≤ |C|", "N = 200, ngưỡng k = 10. Kích thước tập truy vấn được phép?", "10 đến 190", ["10 đến 200", "0 đến 190", "Đúng 10"], "k ≤ |C| ≤ N − k; chặn cả tập quá lớn.", "c");
Q(10, "T", "Audit phát hiện", "Câu nào đúng về audit?", "Phát hiện, không tự ngăn chặn", ["Tự ngăn mọi truy vấn lạm dụng", "Thay được access control", "Chỉ ghi lỗi hệ thống"], "Monitoring: theo dõi, cảnh báo thời gian thực. Aggregation problem: nhiều mẩu ít nhạy gộp thành nhạy.");

/* ================= 10 ================= */
P(10, "Differential Privacy", 10, 7);
H("Vì sao các cách cũ thất bại");
Q(10, "T", "ZIP + ngày sinh", "Xóa tên rồi công bố bị phá bằng gì?", "Linkage qua ZIP + ngày sinh + giới tính", ["Downcoding", "Composition attack", "Dinur–Nissim"], "Hơn 60% dân Mỹ bị định danh duy nhất; rò xảy ra ở phép join.");
Q(10, "T", "Harvard–MIT edX", "Hai bản 5-anonymous giao nhau còn 1 người. Tấn công gì?", "Composition attack", ["Linkage attack", "Downcoding", "Reconstruction"], "Netflix: dùng IMDb, thuộc tính nào cũng có thể là QI.");
Q(10, "T", "k-anonymity là tính chất", "k-anonymity và DP là tính chất của cái gì?", "Của bảng; của cơ chế", ["Của cơ chế; của bảng", "Cả hai của bảng", "Cả hai của attacker"], "Vì vậy k-anonymity phải đoán attacker biết gì.");
H("Tấn công trên dữ liệu tổng hợp");
Q(10, "P", "Dinur–Nissim 2003", "Dinur–Nissim cho thấy điều gì?", "Nhiễu nhỏ vẫn bị tái dựng gần hết", ["Nhiễu nhỏ là đủ an toàn", "Chỉ câu trả lời chính xác mới nguy hiểm", "Chỉ tập nhỏ mới bị lộ"], "Điều kiện: sai số E = o(√n).");
Q(10, "P", "NP-hard", "Cách giải tái dựng nào NP-hard, cách nào có nghiệm đóng?", "Integer programming; least squares", ["Linear programming; integer programming", "Least squares; linear programming", "Integer programming; linear programming"], "LP nới x̂ ∈ [0,1] rồi làm tròn, thời gian đa thức.");
H("Định nghĩa, tham số");
Q(10, "P", "privacy loss tối đa", "ε nhỏ hơn thì sao?", "Riêng tư mạnh hơn, nhiều nhiễu hơn", ["Riêng tư yếu hơn, ít nhiễu hơn", "Riêng tư mạnh hơn, ít nhiễu hơn", "Không ảnh hưởng nhiễu"], "Và utility thấp hơn.");
Q(10, "P", "CHỌN rất nhỏ", "ε, δ, Δq: cái nào chọn, cái nào tính?", "ε và δ chọn; Δq tính từ query + domain", ["ε và Δq chọn; δ tính", "δ và Δq tính từ data; ε chọn", "Cả ba tính từ data"], "δ ≪ 1/n; ví dụ n = 100.000 chọn δ = 10⁻⁶.");
Q(10, "P", "2.72", "ε = 1 thì tỷ lệ xác suất tối đa giữa hai thế giới là bao nhiêu?", "≈ 2,72", ["≈ 1,105", "≈ 7,39", "≈ 1"], "Tra dòng ε → e^ε: 0,1 → 1,105; 1 → 2,72; 2 → 7,39; 5 → 148.", "c");
H("Sensitivity");
Q(11, "T", "COUNT (", "COUNT số người đậu, n = 20 triệu. Δq?", "1", ["20 triệu", "1/20 triệu", "∞"], "Không phụ thuộc n.", "c");
Q(11, "T", "max(|a|,|b|)", "SUM với giá trị ∈ [−5, 10]. Δq khi thêm/bớt 1 người, và khi thay thế 1 người?", "10; 15", ["15; 10", "10; 10", "5; 15"], "Thêm/bớt: max(|a|,|b|) = 10. Thay thế: b − a = 15.", "c");
Q(11, "T", "(b−a)/n", "Trung bình điểm [0, 10], n = 50 cố định công khai. Δq?", "0,2", ["10", "0,02", "1"], "(b − a)/n = 10/50. Mean là trường hợp duy nhất phụ thuộc n.", "c");
Q(11, "T", "Histogram", "Histogram (L1): Δ khi thêm/bớt và khi thay thế 1 người?", "1 và 2", ["2 và 1", "1 và 1", "k và 1"], "Thay thế: một ô giảm 1, một ô tăng 1.", "c");
Q(11, "T", "KHÔNG lấy max quan", "Ngưỡng clip B lấy từ đâu?", "Định trước và công khai", ["Max quan sát trong dữ liệu", "Trung bình của dữ liệu", "Bằng 1/ε"], "Lấy max quan sát tự nó đã làm lộ dữ liệu.");
H("Cơ chế Laplace / Gaussian / Exponential");
Q(11, "T", "Laplace (ε-DP thuần)", "Tổng lương clip [0, 50], ε = 0,5. Scale b?", "100", ["25", "50", "0,01"], "b = Δ/ε = 50/0,5. Các bài giải sẵn ở mục A trang 13.", "c");
Q(13, "T", "3. Ngược", "COUNT công bố với nhiễu Lap(4). ε = ?", "0,25", ["4", "0,5", "2"], "ε = Δ/b = 1/4.", "c");
Q(11, "T", "Exponential mechanism", "Cần chọn một đáp án không phải số (vd màu được thích nhất). Cơ chế nào?", "Exponential", ["Laplace", "Gaussian", "Randomized response"], "Pr ∝ exp(ε·u/2Δu).");
Q(11, "T", "không thể đạt pure", "Vì sao Gaussian không đạt pure ε-DP?", "Privacy loss tăng ở đuôi, không bị chặn", ["Vì variance quá nhỏ", "Vì chỉ dùng cho số nguyên", "Vì không phụ thuộc sensitivity"], "Laplace: loss bị chặn ≤ Δ/b. Gaussian dùng Δ₂, đạt (ε, δ)-DP.");
H("Composition & Budget");
Q(11, "T", "query 4 cần 0.3", "Budget 1,0; đã dùng 0,3 + 0,25 + 0,35. Query tiếp cần 0,3?", "Từ chối, còn 0,1", ["Cho phép, còn 0,1", "Cho phép vì mỗi query < 1", "Từ chối, còn 0"], "Sequential: cộng ε, đúng cả khi adaptive.", "c");
Q(11, "T", "Parallel (trên các tập", "Ba query ε = 0,2; 0,5; 0,3 trên ba tập RỜI nhau. Tổng ε? Và nhóm k người?", "0,5; kε", ["1,0; ε", "1,0; kε", "0,2; ε/k"], "Parallel lấy max; group privacy nhân k.", "c");
H("Central vs Local, Randomized Response");
Q(11, "T", "rồi mới thêm nhiễu = Central", "Server nhận raw data rồi mới thêm nhiễu là mô hình nào?", "Central DP", ["Local DP", "Randomized response", "Không phải DP"], "Local: nhiễu thêm ở thiết bị user trước khi gửi.");
Q(11, "T", "giữ 75%", "RR giữ thật 75%, quan sát r = 45% YES. ε và θ̂?", "ln 3; 40%", ["ln 3; 45%", "ln 4; 40%", "0,75; 20%"], "ε = ln(0,75/0,25); θ̂ = (0,45 − 0,25)/0,5.", "c");
H("US Census 2020");
Q(11, "P", "Chỉ Measure", "TopDown: bước nào tốn privacy?", "Chỉ Measure", ["Measure và Publish", "Chỉ Reconstruct", "Cả ba bước"], "Hai bước sau là post-processing. ε redistricting = 19,61.");
Q(11, "P", "nơi nhỏ, nhóm thiểu", "Vì sao nơi nhỏ, nhóm thiểu số chịu thiệt?", "Nhiễu không scale theo kích thước", ["ε của họ lớn hơn", "Họ không được đếm", "Sensitivity của họ lớn hơn"], "±3 người: 0,03% với 10.000 người, 15% với 20 người.");

/* ================= 11 ================= */
P(11, "Secure Multiparty Computation", 11, 1);
H("Bài toán, đối thủ");
Q(11, "P", "Correctness + Privacy", "Hai yêu cầu của SMPC?", "Correctness và Privacy", ["Correctness và Availability", "Privacy và Fairness", "Integrity và Performance"], "Bài toán triệu phú Yao 1982; thay cho TTP.");
Q(11, "P", "ORAM", "HE, searchable encryption, ORAM chống loại đối thủ nào?", "Semi-honest", ["Malicious", "Dishonest majority malicious", "Kẻ nghe lén bên ngoài"], "Malicious: ZKP, chữ ký số + hash, verifiable MPC, MAC.");
Q(11, "P", "t < n/2", "Honest majority là gì, và xử lý kẻ gian ra sao?", "t &lt; n/2; bỏ phiếu/sửa lỗi", ["t &lt; n/3; hủy giao thức", "t ≤ n − 1; bỏ phiếu", "t &lt; n/2; chỉ abort"], "Dishonest majority (tới n−1): chỉ abort, rất chậm.");
H("Shamir, OT, Garbled, Beaver");
Q(11, "P", "S=8·2+11·(−1)=5", "Shamir t = 2, mảnh (1, 8) và (2, 11). S = ?", "5", ["3", "19", "8"], "S = 8·2 + 11·(−1).", "c");
Q(12, "T", "OT 1-of-2", "Oblivious Transfer 1-of-2: ai không biết gì?", "Sender không biết b; receiver không biết m còn lại", ["Sender không biết m; receiver không biết b", "Cả hai biết hết", "Chỉ receiver bị giấu"], "Bob gửi 2 public key, 1 thật 1 rác.");
Q(12, "T", "bảng 4 ciphertext", "Garbled circuit: mỗi dây và mỗi cổng có gì?", "2 nhãn; bảng 4 ciphertext", ["1 nhãn; bảng 2 ciphertext", "4 nhãn; bảng 2 ciphertext", "2 nhãn; bảng 2 ciphertext"], "Cần đủ 2 nhãn đầu vào mới mở được 1 ô.");
Q(12, "T", "6+6+4+4=20", "Beaver triple (2, 3, 6), x = 4, y = 5. d, e và xy?", "2, 2, 20", ["2, 3, 20", "6, 8, 26", "2, 2, 16"], "xy = w + d·v + e·u + d·e. Cộng thì làm cục bộ, 0 message.", "c");
Q(12, "T", "PSI: tìm giao", "PSI và PIR khác nhau thế nào?", "PSI: tìm giao 2 tập; PIR: lấy DB[i] mà giấu i", ["PSI: giấu chỉ số; PIR: tìm giao", "Cả hai ẩn danh user", "PSI: cộng số; PIR: nhân số"], "PIR che chỉ số, không ẩn danh user. PSI vẫn có thể lộ kích thước.");

/* ================= 12 ================= */
P(12, "Information Flow Control", 12, 4);
H("IFC vs Access control");
Q(12, "T", "Thông tin được chảy", "Access control và IFC trả lời câu hỏi nào?", "Ai được làm gì; thông tin được chảy tới đâu", ["Thông tin chảy tới đâu; ai được làm gì", "Ai đăng nhập; mã hóa thế nào", "Cả hai: ai được đọc"], "IFC bổ sung, không thay thế AC.");
Q(12, "T", "Sink", "Trong agent, email gửi ra ngoài và RAG lần lượt là gì?", "Sink; source", ["Source; sink", "Cả hai là source", "Cả hai là sink"], "Source: DB, RAG, email, tool output. Sink: email ra ngoài, ghi/xóa DB, shared memory.");
H("Mô hình cổ điển, Jif / JSFlow / HiStar");
Q(12, "T", "Clark–Wilson (integrity", "CDI, TP, IVP là của mô hình nào?", "Clark–Wilson", ["Brewer–Nash", "Biba", "Goguen–Meseguer"], "Brewer–Nash: Chinese Wall. Goguen–Meseguer: noninterference.");
Q(12, "T", "Static", "Jif, JSFlow, HiStar thực thi kiểu gì?", "Static; dynamic; OS kernel", ["Dynamic; static; OS kernel", "OS kernel; static; dynamic", "Static; OS kernel; dynamic"], "Trusted: compiler; interpreter; kernel.");
Q(12, "P", "Rdest ⊆ Rsrc", "Jif confidentiality: luồng src → dest hợp lệ khi tập reader thế nào?", "R<sub>dest</sub> ⊆ R<sub>src</sub>", ["R<sub>src</sub> ⊆ R<sub>dest</sub>", "Hai tập rời nhau", "Không cần điều kiện"], "Phần integrity: slide 19 ghi ngược, xem ghi chú ⚠ ngay bên dưới và bảng ở trang 14.");
Q(12, "P", "nhãn pc", "if (pw == \"123456\") result = 1; rồi gửi result ra ngoài. Loại luồng và vì sao bị chặn?", "Implicit; nhãn pc = HIGH", ["Explicit; result gán từ pw", "Implicit; result là LOW", "Explicit; pc = LOW"], "L(result) ⊔ L(pc) = HIGH.");
Q(12, "P", "thread tự taint", "HiStar: thread tự taint lên {Alice} thì sao?", "Đọc được file {Alice}, không ghi ra public", ["Đọc được và ghi ra public", "Không đọc được, ghi được", "Bị kernel dừng"], "Thread nhãn {} thì không đọc được file {Alice}.");
Q(12, "P", "BẪY declassify", "Declassify và endorse thay đổi gì?", "Hạ confidentiality; nâng integrity", ["Nâng confidentiality; hạ integrity", "Hạ integrity; nâng confidentiality", "Cả hai hạ nhãn"], "Ví dụ: salary → salary_range; validate(age) rồi vào DB.");
H("LLM Agent: khái niệm, đe dọa");
Q(12, "P", "Hardy 1988", "Chương trình có quyền hợp lệ bị lừa dùng quyền sai ngữ cảnh. Đây là gì?", "Confused deputy", ["Prompt injection", "Exfiltration", "Label creep"], "Có thể xảy ra không cần LLM. Prompt injection có thể kích hoạt nó.");
Q(12, "P", "4 tầng phòng thủ", "Dual-LLM và CaMeL thuộc tầng phòng thủ nào?", "L3 Agent runtime", ["L1 Application & Prompt", "L2 Foundation model", "L4 OS & Tool gateway"], "L1: guardrails. L2: attention taint. L4: reference monitor, FIDES, SecGPT.");
Q(12, "P", "EchoLeak", "EchoLeak (CVE-2025-32711) là ví dụ của gì?", "Exfiltration zero-click ở M365 Copilot", ["Rò giữa tenant ở vector DB", "Membership inference", "Data poisoning"], "Kênh thường gặp: markdown image/link chứa data trong URL.");
H("Bảng phòng thủ, case, vấn đề mở");
Q(12, "P", "P-LLM có tool", "Dual-LLM: LLM nào có tool, LLM nào đọc dữ liệu ngoài?", "P-LLM có tool; Q-LLM đọc dữ liệu ngoài", ["Q-LLM có tool; P-LLM đọc dữ liệu ngoài", "Cả hai có tool", "Cả hai đọc dữ liệu ngoài"], "Hạn chế: data-flow manipulation, lọt 1 vụ.");
Q(13, "T", "86.8→66.7%", "CaMeL đạt gì và đánh đổi gì?", "0 vụ lọt; utility 86,8 xuống 66,7%", ["Lọt 1 vụ; utility giữ nguyên", "0 vụ lọt; utility tăng", "44/44 thất thủ; 1× chi phí"], "Bảng cắt sang trang 13. Reference monitor: 1,10–1,15×, bị label creep.");
Q(13, "T", "service_role", "Supabase MCP: vì sao access control không chặn được?", "Agent dùng service_role hợp lệ, bỏ qua RLS", ["RLS cấu hình sai", "Password bị lộ", "CSDL không mã hóa"], "IFC chặn vì dữ liệu CONFIDENTIAL chảy vào sink khách đọc được.");
Q(13, "T", "3 vấn đề mở", "Ba vấn đề mở của IFC?", "Label creep, declassify, multi-agent", ["Label creep, bootstrapping, topology", "Declassify, reentrancy, multi-agent", "Prompt injection, DoS, label creep"], "Hướng xử lý: nhãn mức biến; người duyệt + log; nhãn đi kèm trong MCP/A2A.");

/* ================= A B D E ================= */
P(13, "Mục A, B, D, E: bài tính, bẫy, câu lạ", 13, 0);
H("A · Bảng công thức & bài tính mẫu");
Q(13, "T", "7. FAR/FRR", "Genuine {.95 .81 .73 .66 .48}, impostor {.12 .30 .44 .58 .69}, τ = 0,5. FAR/FRR?", "40% / 20%", ["20% / 40%", "40% / 0%", "20% / 20%"], "Bài mẫu số 7.", "c");
Q(13, "T", "6. RR p=0.9", "RR p = 0,9, r = 0,34. θ̂?", "30%", ["34%", "24%", "27%"], "(0,34 − 0,1)/0,8 = 0,3.", "c");
H("B · Tổng hợp bẫy & tra nhanh");
Q(13, "P", "Post-processing", "Post-processing có tốn thêm ε không, và rủi ro là gì?", "Không tốn; có thể gây bias", ["Tốn thêm ε; không có rủi ro", "Không tốn; làm mất DP", "Tốn gấp đôi; gây bias"], "Bảng “Câu dễ sai”.");
Q(13, "P", "Never trust", "Muốn tra nhanh “thấy từ khóa thì nghĩ tới gì” thì mở bảng ở đâu?", "Mục B, cột phải trang 13, tiếp sang trang 14", ["Mục C trang 15", "Mục E trang 14", "Mục A trang 13"], "Mục C là index theo trang; mục B cho thẳng đáp án.");
Q(14, "T", "Chỗ slide ghi sai", "Bảng “Chỗ slide ghi sai / dễ nhầm” có bao nhiêu chỗ và ở đâu?", "5 chỗ, trang 14 cột trái", ["3 chỗ, trang 13 cột phải", "5 chỗ, trang 15", "7 chỗ, trang 12"], "IFC s.19, SMPC s.18, SMPC s.28, Clark–Wilson IVP, block của AES.");
H("D · Câu lạ / ngoài slide");
Q(14, "T", "Mất đĩa, backup", "TDE KHÔNG giải quyết được gì?", "SQL injection, user hợp lệ lạm quyền", ["Mất đĩa", "Mất bản backup", "Trộm ổ cứng"], "Bảng công cụ: giải quyết được gì / không giải quyết gì.");
Q(14, "T", "Đánh cắp DB gốc", "DP KHÔNG chống được gì?", "Đánh cắp DB gốc, update độc hại", ["Suy luận từ kết quả công bố", "Differencing attack", "Linkage attack"], "Mỗi công cụ một dòng; HE cũng không chống suy luận từ output.");
Q(14, "P", "IPS (chặn)", "Worm, virus, trojan khác nhau thế nào?", "Tự lây; cần file chủ; giả phần mềm tốt", ["Cần file chủ; tự lây; giả phần mềm tốt", "Giả phần mềm tốt; cần file chủ; tự lây", "Tự lây; giả phần mềm tốt; cần file chủ"], "Cùng chỗ: IDS phát hiện, IPS chặn; số khóa đối xứng n(n−1)/2.");
H("E · Đề cương, ngoài 14 slide");
Q(14, "P", "fail-safe", "“Mặc định từ chối” là nguyên tắc nào của Saltzer & Schroeder?", "Fail-safe defaults", ["Complete mediation", "Open design", "Economy of mechanism"], "Complete mediation: kiểm tra mọi truy cập.");
Q(14, "P", "Always Encrypted", "SQL Server: tính năng nào giải mã ở client, server không thấy bản rõ?", "Always Encrypted", ["Dynamic Data Masking", "TDE", "Row-Level Security"], "Dynamic Data Masking chỉ che khi hiển thị.");
})(DP, DH, DQ);
