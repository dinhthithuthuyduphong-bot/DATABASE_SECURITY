/* Bộ câu rút gọn đi theo đúng thứ tự cheatsheet (CHEATSHEET · BẢO MẬT CSDL · FINAL, 15 trang).
   P(số phần, tên, trang bắt đầu, số câu trong đề) mở một phần; H(tiêu đề con trong cheatsheet);
   Q(trang, cột "T"/"P", chữ cần dò, câu hỏi, đáp án đúng, [3 nhiễu], giải thích ngắn, "c" nếu là câu tính). */
window.DRILL = [];
(function () {
  var part, head;
  window.DP = function (id, name, page, exam) { part = { id: id, name: name, page: page, exam: exam, qs: [] }; DRILL.push(part); };
  window.DH = function (h) { head = h; };
  window.DQ = function (p, d, k, q, ok, wrong, e, f) { part.qs.push({ h: head, p: p, d: d, k: k, q: q, o: [ok].concat(wrong), a: 0, e: e, c: f === "c" ? 1 : 0 }); };
})();
(function (P, H, Q) {

/* ================= 1 ================= */
P(1, "Introduction: kiến trúc an ninh + OS security", 2, 8);
H("Bối cảnh & Hệ thống thông tin");
Q(2, "T", "Thành phần IS (6)", "Hệ thống thông tin có 6 thành phần. Thứ nào nằm trong đó nhưng KHÔNG nằm trong danh sách thành phần DB management?", "People", ["Database servers", "Procedures", "Hardware"], "IS: Data, Procedures, Hardware, Software, Network, People. DB management thay People bằng database servers.");
Q(2, "T", "Tactical", "Cấp quản lý Tactical (giữa) ứng với kiểu quyết định và loại hệ thống nào?", "Semi-structured, MIS", ["Unstructured, DSS", "Structured, TPS", "Semi-structured, DSS"], "Strategic: unstructured, DSS. Tactical: semi-structured, MIS. Operational: structured, TPS.");
H("Information Security & CIA");
Q(2, "T", "Data security", "Khái niệm nào có cùng mục tiêu với information security nhưng tập trung vào data at rest?", "Data security", ["Database security", "Network security", "Physical security"], "Database security cũng cùng mục tiêu, nhưng phạm vi là môi trường CSDL.");
Q(2, "T", "Công nghệ mã hóa", "Theo sơ đồ slide, cryptography technology và authentication technology lần lượt xếp ở cột nào?", "Integrity và Availability", ["Confidentiality và Integrity", "Confidentiality và Availability", "Integrity và Confidentiality"], "Đây là ô BẪY: mã hóa ở cột Integrity; authentication/authorization ở cột Availability.");
Q(2, "T", "Mức mật (cao", "Thứ tự mức mật từ cao xuống thấp là gì?", "Classified, Restricted, Internal, External, Unclassified", ["Restricted, Classified, Internal, External, Unclassified", "Classified, Internal, Restricted, External, Unclassified", "Classified, Restricted, External, Internal, Unclassified"], "Càng cao: kiểm soát càng nhiều, người truy cập càng ít.");
H("Mất toàn vẹn (Integrity)");
Q(2, "T", "Data anomalies", "Sửa một bản lặp nhưng các bản khác không đổi. Đây là lỗi nào?", "Data anomalies", ["Redundant data", "Invalid data", "Read inconsistency"], "Redundant: một dữ liệu lưu nhiều nơi. Inconsistent: các bản dư thừa không giống nhau.");
Q(2, "T", "Read inconsistency", "Read inconsistency và non-concurrency có nguyên nhân chung nào?", "DBMS không hoặc yếu hỗ trợ read consistency", ["Thiết kế không chuẩn hóa", "User nhập sai dữ liệu", "Ứng dụng không validate"], "Redundant, inconsistent, anomalies: do không chuẩn hóa. Invalid: do nhập sai, app không validate.");
Q(2, "T", "Lý do mất Availability", "Lý do nào sau đây được nêu là làm mất Availability?", "Chính sách bảo mật quá chặt, khó hiểu", ["Phân loại dữ liệu quá nhiều mức", "Lưu dữ liệu dư thừa", "Dùng chữ ký số"], "Bốn lý do: tấn công ngoài, không có DR, chính sách quá chặt/khó hiểu, xác thực cài kém.");
H("Threat · Vulnerability · Risk · Breach");
Q(2, "P", "Security risk", "Đội IT biết một lỗ hổng nhưng vẫn để ngỏ. Thuật ngữ đúng là gì?", "Security risk", ["Security gap", "Security threat", "Security breach"], "Risk = known gap left open. Breach = sự cố đã dẫn tới truy cập trái phép.");
Q(2, "P", "1 Security Gap", "Chuỗi dẫn tới vi phạm toàn vẹn dữ liệu theo đúng thứ tự slide là gì?", "Gap, Vulnerability, Threat, Risk, Breach", ["Vulnerability, Gap, Threat, Risk, Breach", "Gap, Threat, Vulnerability, Risk, Breach", "Gap, Vulnerability, Risk, Threat, Breach"], "Xem ô NOTE ở đầu cột phải.");
Q(2, "P", "InfoSec Architecture", "Information Security Architecture bảo vệ cái gì?", "Tài sản logic và vật lý, ở mọi layer", ["Chỉ dữ liệu at rest", "Chỉ mạng và hệ điều hành", "Chỉ tài sản vật lý"], "Có 7 thành phần, từ policies & procedures tới auditing procedures & tools.");
H("Security Measures");
Q(2, "P", "4 biện pháp CSDL", "Bốn biện pháp an ninh CSDL là gì?", "Access control, data encryption, inference control, flow control", ["Access control, firewall, backup, anti-virus", "Encryption, auditing, inference control, VPN", "Access control, encryption, backup, flow control"], "Backup, anti-virus, firewall, human aspects thuộc nhóm “đo mức an toàn hệ thống”.");
Q(2, "P", "anti-spyware", "Bộ ba detect, quarantine, remove là của biện pháp nào?", "Anti-spyware", ["Anti-virus", "Firewall", "Data backup"], "Anti-virus: identify, prevent, eliminate.");
H("Database Security — Access points");
Q(2, "P", "Access point nhạy cảm nhất", "Access point nào nhạy cảm nhất, và nên làm gì với kích thước access point?", "Network; thu nhỏ để giảm rủi ro", ["Data files; mở rộng để dễ quản lý", "People; thu nhỏ để giảm rủi ro", "OS; giữ nguyên"], "Dữ liệu cần bảo vệ cao nhất nên access point phải nhỏ.");
Q(2, "P", "resource limits", "Audit, resource limits và password policy là phương pháp của lớp nào?", "DBMS", ["Applications", "Data files", "Network"], "Applications: SSO, business rules. Network: firewall, VPN. Data files: permission, monitoring, encryption.");
Q(2, "P", "Methodology", "Trong methodology, bước DB security nào ứng với Testing của SDLC?", "Evaluation", ["Assessment", "Implementation", "Auditing"], "Planning–Identification, Analysis–Assessment, Design–Design, Coding–Implementation, Testing–Evaluation, Maintenance–Auditing.");
H("Operating System Security");
Q(2, "P", "Môi trường OS security", "Ba thành phần của môi trường OS security, và thành phần chính, là gì?", "Services, Files, Memory; chính là Services", ["Hardware, OS, Software; chính là OS", "Services, Files, Memory; chính là Files", "Users, Roles, Files; chính là Users"], "Hardware/OS/Software là 3 lớp của OS, dễ nhầm với 3 thành phần môi trường bảo mật.");
Q(3, "T", "upload chỉ ghi", "Best practice cho FTP là gì?", "Tách 2 thư mục: upload chỉ ghi, download chỉ đọc", ["Dùng anonymous FTP cho nội bộ", "Đăng nhập bằng root", "Một thư mục đọc và ghi, có log"], "FTP gửi username/password dạng rõ; nên dùng Secure FTP, tài khoản hạn chế, log & scan.");
Q(3, "T", "User administration", "Việc nào đúng với quản trị user?", "Bắt đổi password ở lần đăng nhập đầu", ["Cấp quyền trên mọi máy cho tiện", "Giữ default password để dễ hỗ trợ", "Giữ mở account không dùng"], "Còn có: đặt tên nhất quán, khóa account không dùng, cấp quyền theo từng host, audit ngẫu nhiên.");
Q(3, "T", "Password policy", "Password policy được gọi là gì, và tốt nhất khi nào?", "Tuyến phòng thủ đầu tiên; khớp sứ mệnh công ty và thực thi mọi cấp", ["Tuyến phòng thủ cuối; chỉ áp cho admin", "Tuyến phòng thủ đầu tiên; chỉ áp cho nhân viên mới", "Biện pháp phụ; tùy phòng ban"], "Practices: aging, reuse, history, encryption, storage & protection, complexity, logon retries, SSO.");
Q(3, "T", "Lỗ hổng Windows", "BIND DNS, RPC, Apache, Sendmail nằm trong danh sách lỗ hổng của hệ nào?", "UNIX", ["Windows", "Cả hai", "Chỉ thiết bị mạng"], "Windows: IIS, MSSQL, IE, RAS, MDAC, WSH, Outlook, P2P, SNMP. SNMP có ở cả hai danh sách.");
Q(3, "T", "không đặt mail server", "Khuyến nghị đúng về mail server là gì?", "Không đặt cùng máy chứa dữ liệu nhạy cảm", ["Đặt cùng máy CSDL để dễ giám sát", "Công bố cấu hình kỹ thuật", "Tắt hẳn email trong công ty"], "Cũng không tiết lộ chi tiết kỹ thuật của mail server.");

/* ================= 2 ================= */
P(2, "Cryptography & giao thức trao đổi khóa", 3, 6);
H("Khái niệm, thuật toán");
Q(3, "T", "Hybrid", "Hybrid scheme (TLS/SSL) dùng hai loại mã thế nào?", "Asymmetric mã khóa, symmetric mã dữ liệu", ["Symmetric mã khóa, asymmetric mã dữ liệu", "Asymmetric cho cả hai", "Symmetric cho cả hai"], "Symmetric nhanh nhưng khó phân phối khóa; asymmetric ngược lại.");
Q(3, "T", "Brute-force", "DES có block và key bao nhiêu bit?", "Block 64, key 56", ["Block 56, key 64", "Block 128, key 56", "Block 64, key 128"], "Brute-force hiện chỉ vài giờ.", "c");
Q(3, "T", "Ek3(Dk2(Ek1(m)))", "Mã hóa 3DES c = E<sub>k3</sub>(D<sub>k2</sub>(E<sub>k1</sub>(m))). Giải mã là gì?", "m = D<sub>k1</sub>(E<sub>k2</sub>(D<sub>k3</sub>(c)))", ["m = D<sub>k3</sub>(E<sub>k2</sub>(D<sub>k1</sub>(c)))", "m = E<sub>k1</sub>(D<sub>k2</sub>(E<sub>k3</sub>(c)))", "m = D<sub>k1</sub>(D<sub>k2</sub>(D<sub>k3</sub>(c)))"], "Cheatsheet ghi “EDE, giải ngược lại”: bỏ lớp ngoài cùng trước.", "c");
Q(3, "T", "Slide: Rijndael", "Đề hỏi đúng chữ “AES standard block size” (không phải Rijndael). Chọn gì?", "128 bit", ["64 bit", "128, 192 hoặc 256 bit", "256 bit"], "Ô BẪY: Rijndael cho chọn block 128/192/256; chuẩn AES (FIPS 197) cố định block 128.");
H("Chữ ký số, certificate, TLS");
Q(3, "T", "Digital signature", "Chữ ký số KHÔNG cung cấp thuộc tính nào?", "Confidentiality", ["Authentication", "Integrity", "Non-repudiation"], "Ai có public key cũng verify được, nội dung không bị giấu.");
Q(3, "T", "Mã hóa bí mật", "Alice gửi Bob một file vừa bí mật vừa có chữ ký. Hai khóa Alice dùng để mã hóa và để ký là gì?", "Mã bằng public của Bob, ký bằng private của Alice", ["Mã bằng private của Alice, ký bằng public của Bob", "Mã bằng public của Alice, ký bằng private của Alice", "Mã bằng public của Bob, ký bằng private của Bob"], "Mã: public người NHẬN. Ký: private người GỬI. Verify: public người gửi.");
Q(3, "T", "Digital certificate", "Certificate chứa những gì?", "Tên & URL CA, public key, chủ sở hữu, hiệu lực", ["Tên CA, private key, chủ sở hữu, hiệu lực", "Public key, password, hiệu lực", "Session key, chủ sở hữu, URL"], "CA ký lên từng certificate. Private key không bao giờ nằm trong đó.");
Q(3, "T", "pre-master", "Trong handshake TLS, pre-master secret được gửi thế nào?", "Client sinh, mã bằng public key của server", ["Server sinh, mã bằng public key của client", "CA sinh, gửi cho hai bên", "Gửi rõ kèm số ngẫu nhiên"], "Xảy ra ở pha P3; sau đó hai bên tính master secret và chuyển sang kênh đối xứng.");
H("Kênh khóa, Perfect encryption, Dolev-Yao");
Q(3, "P", "3 tính chất kênh khóa", "Ba tính chất của kênh khóa: chỉ A, B (và TTP) biết K; A, B chắc bên kia biết K; và gì nữa?", "K phải mới (fresh)", ["K phải dài ít nhất 256 bit", "K phải do Alice sinh", "K phải được CA ký"], "Tính mới là chỗ các giao thức P3, P4 bị tấn công.");
Q(3, "P", "Malice (Dolev-Yao)", "Theo Dolev-Yao, Malice KHÔNG thể làm gì?", "Đoán số ngẫu nhiên từ không gian đủ lớn", ["Lấy mọi message trên mạng", "Mạo danh gửi tin cho bất kỳ ai", "Mở phiên như một user hợp lệ"], "Cũng không thể giải mã thiếu khóa, tìm private từ public, đọc vùng nhớ riêng.");
H("Chuỗi giao thức P1–P5");
Q(3, "P", "Alice tự sinh K", "P1 “From Alice to Bob” bị thay vì lý do gì?", "K do Alice tự sinh có thể không đủ mạnh", ["Bị replay khóa cũ", "Trent bị giả mạo", "Bob không có khóa với Trent"], "Lỗi P1 dẫn tới P2: để Trent sinh khóa.");
Q(3, "P", "Trent cần tên Alice", "Ở bản sửa “Alice, {Bob}<sub>KAT</sub>”, sao không mã hóa luôn chữ Alice?", "Trent cần biết dùng khóa nào để giải", ["Để Bob đọc được", "Để giảm thời gian mã hóa", "Vì tên Alice là nonce"], "Mỗi user có một khóa riêng với Trent.");
Q(3, "P", "replay attack", "P3 “Message Authentication” chống sửa tin nhưng vẫn bị gì?", "Replay hai khối cũ chứa K′", ["Malice đổi Bob thành Malice", "Malice đoán nonce", "Alice tự sinh khóa yếu"], "Đổi tên Bob là lỗi của P2. P3 bị phát lại khóa cũ.");
Q(3, "P", "chỉ bảo đảm độ mới cho Alice", "P4 Needham–Schroeder đối xứng vẫn bị tấn công vì nonce N<sub>A</sub> chỉ bảo đảm độ mới cho ai?", "Alice, không cho Bob", ["Bob, không cho Alice", "Trent", "Cả Alice và Bob"], "Malice thay bước ③ bằng vé cũ {K′, Alice}. Sửa: thêm message Bob–Trent hoặc timestamp.");
Q(3, "P", "Clock", "Điều kiện chấp nhận timestamp T là gì?", "|Clock − T| &lt; Δt1 + Δt2", ["|Clock − T| &gt; Δt1 + Δt2", "Clock = T", "|Clock + T| &lt; Δt1"], "Tìm ở P5 Timestamp.", "c");
H("Public-key Needham–Schroeder, RSA, DH");
Q(3, "P", "phát hiện sau 17 năm", "Trong tấn công giao thức khóa công khai (phát hiện sau 17 năm), Alice vô tình đóng vai gì?", "Oracle giải nonce giúp Malice", ["TTP cấp khóa", "Người ký certificate", "Nạn nhân bị đoán private key"], "Alice mở phiên với Malice, Malice chuyển tiếp sang Bob dưới danh Alice.");
Q(3, "P", "Bản tinh chỉnh", "Bản tinh chỉnh của giao thức khóa công khai bổ sung điều gì?", "Data integrity", ["Timestamp", "Khóa đối xứng", "Thêm một TTP"], "Bản tinh chỉnh lồng thêm lớp [ ] vào từng message.");
Q(13, "T", "RSA đầy đủ", "RSA p=3, q=11, e=3. Tìm d.", "7", ["3", "11", "20"], "φ = 2·10 = 20; 3·7 = 21 ≡ 1 (mod 20). Công thức ở cuối trang 3, ví dụ giải sẵn ở mục A trang 13.", "c");
Q(13, "T", "Diffie", "Diffie–Hellman p=23, g=5, a=6, b=15. Khóa chung K?", "2", ["8", "19", "5"], "A = 5⁶ mod 23 = 8; B = 5¹⁵ mod 23 = 19; K = 19⁶ mod 23 = 2. Dễ bị man-in-the-middle nếu không xác thực.", "c");

/* ================= 3 ================= */
P(3, "Identification & Authentication (+ Continuous)", 4, 4);
H("Khái niệm và yếu tố");
Q(4, "T", "chỉ thực hiện SAU", "Thứ tự đúng là gì?", "Identification, Authentication, Authorization", ["Authentication, Identification, Authorization", "Identification, Authorization, Authentication", "Authorization, Authentication, Identification"], "Khai danh tính, chứng minh, rồi mới xét được làm gì.");
Q(4, "T", "Type II", "OTP và smart card thuộc loại yếu tố nào?", "Type II: bạn có", ["Type I: bạn biết", "Type III: bạn là", "Không phải yếu tố xác thực"], "Type I: password, PIN. Type III: vân tay, mặt.");
H("Phương thức xác thực");
Q(4, "T", "dùng ticket", "Kerberos, LDAP, NTLM lần lượt nhận dạng bằng từ khóa nào?", "Ticket; thư mục tập trung; challenge/response", ["Challenge/response; ticket; thư mục tập trung", "Thư mục tập trung; challenge/response; ticket", "Ticket; challenge/response; thư mục tập trung"], "Nơi phát triển: MIT; Univ. of Michigan; Microsoft.");
Q(4, "T", "Password không lưu cục bộ", "Phương thức nào không lưu password cục bộ, theo slide chống brute force và dictionary?", "SRP", ["RADIUS", "SSL", "PKI"], "RADIUS: thiết bị mạng, xác thực tập trung. PKI: user giữ private key.");
Q(4, "T", "MFA =", "Tổ hợp nào là MFA?", "Password + vân tay", ["Password + PIN", "Hai password khác nhau", "PIN + câu hỏi bí mật"], "Phải khác loại yếu tố. OAuth 2.0 cũng ở ô này: là ủy quyền, không phải xác thực.");
H("Continuous Authentication: khái niệm, tín hiệu");
Q(4, "T", "Never trust", "CA là lõi của mô hình nào, và khẩu hiệu là gì?", "Zero Trust; “Never trust, always verify”", ["Zero Trust; “Trust, but verify”", "Perimeter; “Never trust, always verify”", "Defense in depth; “Trust, but verify”"], "“Trust, but verify” là câu cũ. Xác thực truyền thống: point-in-time, implicit trust.");
Q(4, "T", "KHÔNG tự chứng minh danh tính", "Nhóm tín hiệu nào chỉ hỗ trợ quyết định, KHÔNG tự chứng minh danh tính?", "Device posture", ["Behavioral biometrics", "Physiological biometrics", "Keystroke dynamics"], "Đây cũng là một dòng trong bảng bẫy trang 13.");
Q(4, "T", "Dwell time", "Dwell time và flight time khác nhau thế nào?", "Dwell: giữ một phím; flight: chuyển giữa hai phím", ["Dwell: chuyển giữa hai phím; flight: giữ một phím", "Dwell: tốc độ chuột; flight: tốc độ gõ", "Dwell: thời gian phiên; flight: thời gian đăng nhập"], "Digraph/trigraph latency chính là flight time.");
Q(4, "T", "PAD ISO 30107-3", "Chuẩn chống ảnh in, video replay, mặt nạ 3D là gì?", "PAD ISO 30107-3", ["ISO/IEC 24745", "ISO/IEC 30136", "FIPS 203"], "24745: bảo vệ template. 30136: đánh giá full disclosure. FIPS 203: ML-KEM.");
Q(4, "T", "Risk Engine", "Luồng kiến trúc CA là gì?", "Thu thập, Analytics Engine, Risk Engine, Policy Enforcer", ["Thu thập, Risk Engine, Analytics Engine, Policy Enforcer", "Policy Enforcer, Analytics Engine, Risk Engine, thu thập", "Analytics Engine, thu thập, Policy Enforcer, Risk Engine"], "Tầng thu thập còn chuẩn hóa, khử PII, chỉ lưu vector.");
H("ML, profiling, điểm rủi ro");
Q(4, "P", "One-Class SVM", "Mô hình nào chỉ học mẫu của chính chủ?", "One-Class SVM", ["Isolation Forest", "LSTM/GRU", "Ensemble soft voting"], "Autoencoder: reconstruction error tăng khi kẻ lạ. Online learning: chống concept drift.");
Q(4, "P", "bẫy biên", "w = (0,5; 0,3; 0,2), điểm (80; 90; 60), Penalty = 9. R và vùng?", "R = 30, Vàng", ["R = 30, Xanh", "R = 70, Đỏ", "R = 21, Xanh"], "S = 40 + 27 + 12 − 9 = 70; R = 30. Xanh là R &lt; 30 nên đúng 30 đã là Vàng.", "c");
H("Xử lý phiên, đánh giá, thực tế");
Q(4, "P", "privilege throttling", "Cho đọc nhưng khóa ghi trong lúc chờ xác minh gọi là gì?", "Privilege throttling", ["Instant session kill", "Forced step-up", "Forensic logging"], "Session kill: hủy access và refresh token.");
Q(4, "P", "BeyondCorp", "Nhân viên tắt antivirus thì bị thu hồi quyền ngay. Ví dụ của hệ thống nào?", "Google BeyondCorp", ["BioCatch", "TypingDNA", "NuData"], "BioCatch/NuData: ngân hàng. TypingDNA: khóa máy khi nhịp gõ lạ.");
Q(4, "P", "concept drift (ốm", "User ốm nên gõ khác thường, bị từ chối. Hiện tượng và chỉ số tăng?", "Concept drift, FRR tăng", ["Concept drift, FAR tăng", "Session hijacking, FRR tăng", "Impossible travel, FAR tăng"], "FAR gắn với bảo mật, FRR gắn với tiện dụng.");

/* ================= 4 ================= */
P(4, "DAC – MAC – RBAC – Quản lý quyền (+ FGAC)", 4, 3);
H("Bảng so sánh DAC / MAC / RBAC");
Q(4, "P", "Chính sách trung tâm", "Trong mô hình nào user tự cấp quyền tiếp được cho người khác?", "DAC", ["MAC", "RBAC", "Cả ba"], "DAC dựa trên danh tính + privilege; MAC dựa trên nhãn; RBAC dựa trên role.");
Q(4, "P", "Trojan horse", "Điểm yếu đặc trưng của DAC, MAC, RBAC lần lượt là gì?", "Trojan horse; covert channel; role explosion", ["Covert channel; role explosion; Trojan horse", "Role explosion; Trojan horse; covert channel", "Trojan horse; role explosion; covert channel"], "Dòng “Yếu” của bảng.");
H("4.1 DAC");
Q(4, "P", "Cắt theo cột", "Cắt ma trận truy cập theo cột và theo hàng ra gì?", "Cột: ACL; hàng: capability list", ["Cột: capability list; hàng: ACL", "Cột: role; hàng: nhãn", "Cả hai đều là ACL"], "ACL gắn với object, capability gắn với subject.");
Q(5, "T", "REVOKE GRANT OPTION FOR", "Muốn Bob vẫn SELECT được nhưng không cấp tiếp nữa, dùng lệnh nào?", "REVOKE GRANT OPTION FOR SELECT … CASCADE", ["REVOKE SELECT … CASCADE", "REVOKE SELECT … RESTRICT", "DENY SELECT …"], "REVOKE SELECT … CASCADE bỏ cả quyền Bob và quyền Bob đã cấp tiếp.");
Q(5, "T", "Bài đồ thị cấp quyền", "A→B (t10), A→C (t20), B→D (t30), D→E (t40), C→D (t50). Tại t60, A thu của B kiểu CASCADE. Theo System R, E thế nào?", "Mất, vì lúc t40 D chỉ có quyền từ B", ["Còn, vì D vẫn có quyền từ C", "Mất, vì D mất hết quyền", "Còn, vì E không nhận từ B"], "System R xét timestamp. DBMS không xét timestamp (vd PostgreSQL) thì E còn.", "c");
Q(5, "T", "Closed policy", "Closed policy là gì?", "Không có quyền thì cấm", ["Không có lệnh cấm thì cho", "Lệnh cấm luôn thắng", "Chỉ owner được truy cập"], "Open policy: không có lệnh cấm thì cho. Negative authorization: DENY.");
H("4.2 MAC");
Q(5, "T", "Dominance", "(L1, C1) dominate (L2, C2) khi nào?", "L1 ≥ L2 và C1 ⊇ C2", ["L1 ≥ L2 và C1 ⊆ C2", "L1 ≥ L2 hoặc C1 ⊇ C2", "L1 = L2 và C1 = C2"], "Không bên nào dominate thì không so sánh được.", "c");
Q(5, "T", "No read up", "BLP và Biba cấm gì khi đọc?", "BLP: read up; Biba: read down", ["BLP: read down; Biba: read up", "Cả hai cấm read up", "Cả hai cấm read down"], "Khi ghi: BLP cấm write down, Biba cấm write up.");
Q(5, "T", "Bài lattice (BLP)", "BLP, S = (Secret, {A,B}). Với object (Top Secret, {A,B,C}) thì sao?", "Không đọc được, ghi được", ["Đọc được, không ghi được", "Không đọc, không ghi", "Đọc và ghi được"], "Object dominate S: cấm read up, cho write up.", "c");
Q(5, "T", "Polyinstantiation", "User U ghi vào hàng đã có giá trị mật cấp C. DBMS giữ cả hai hàng cùng khóa ở hai mức. Đây là gì?", "Polyinstantiation", ["Covert channel", "Recursive revoke", "Dynamic SoD"], "Từ chối thì lộ có dữ liệu mật; ghi đè thì mất dữ liệu C.");
H("4.3 RBAC");
Q(5, "P", "RBAC1 RBAC0", "RBAC96: mô hình nào có role hierarchy nhưng không có constraints?", "RBAC1", ["RBAC0", "RBAC2", "RBAC3"], "RBAC2 = RBAC0 + constraints; RBAC3 = RBAC1 + RBAC2.");
Q(5, "P", "SSD (static SoD)", "Được gán cả hai role xung đột nhưng không được kích hoạt trong cùng phiên. Đây là gì?", "Dynamic SoD (DSD)", ["Static SoD (SSD)", "Cardinality", "Prerequisite role"], "SSD: cấm gán cùng lúc.");
H("4.4 Quản lý quyền trong DBMS");
Q(5, "P", "WITH ADMIN OPTION", "Oracle: thu system privilege đã cấp WITH ADMIN OPTION thì người được cấp tiếp ra sao?", "Vẫn còn, không thu dây chuyền", ["Mất theo dây chuyền", "Lệnh bị lỗi", "Chuyển sang PUBLIC"], "Object privilege có GRANT OPTION thì mới thu dây chuyền. Ô BẪY đầu mục này.");
Q(5, "P", "thắng GRANT", "SQL Server: DENY và REVOKE khác nhau thế nào?", "DENY cấm và thắng GRANT; REVOKE gỡ GRANT hoặc DENY", ["DENY gỡ GRANT; REVOKE cấm hẳn", "Hai lệnh như nhau", "REVOKE thắng DENY"], "Ngoại lệ: GRANT mức cột thắng DENY mức bảng; DENY không áp với owner và sysadmin.");
H("FGAC");
Q(5, "P", "Truman", "Hỏi “bao nhiêu bệnh nhân?”, hệ thống âm thầm trả 1 dù thật là 2. Đây là kiểu nào?", "Truman", ["Non-Truman", "Predicated grant", "Hippocratic DB"], "Non-Truman: không trả đúng được thì từ chối.");
Q(5, "P", "Luôn trả bảng rỗng", "Luôn trả bảng rỗng thì vi phạm tiêu chí nào?", "Maximum", ["Sound", "Secure", "Cả sound và secure"], "Vẫn sound và secure. Che bằng NULL có thể vi phạm sound với truy vấn phủ định.");
Q(6, "T", "20:00", "Bác sĩ Minh (ca 08–17, chưa có quyền ghi chú tâm lý) đọc hồ sơ An lúc 20:00. Kết quả?", "Deny", ["Xem được, che ghi chú", "Xem đầy đủ", "Hàng không được trả về"], "10:00 thì cho xem và mask ghi chú; đọc Bình (không phụ trách) thì hàng không trả về.");

/* ================= 5 ================= */
P(5, "Blockchain Security", 6, 2);
H("Mục tiêu, mốc, ứng dụng");
Q(6, "T", "Haber & Stornetta", "Ý tưởng chuỗi hash (1991) và PoW (1992) lần lượt của ai?", "Haber & Stornetta; Dwork & Naor", ["Dwork & Naor; Haber & Stornetta", "Nakamoto; Buterin", "Haber & Stornetta; Nakamoto"], "1999 PBFT, 2008 Bitcoin, 2015 Ethereum, 2022 sang PoS.");
H("4 cơ chế, thêm block");
Q(6, "T", "Agreement (không double spending)", "Cơ chế nào cho Agreement, tức không double spending?", "Consensus", ["Hash chain", "Digital signatures", "Replication"], "Hash chain: integrity. Chữ ký số: authentication. Replication: availability.");
Q(6, "T", "KHÔNG có confidentiality", "Thuộc tính nào blockchain KHÔNG có mặc định?", "Confidentiality", ["Integrity", "Availability", "Authentication"], "Mọi node đọc được dữ liệu.");
Q(6, "T", "xác nhận ≈ 1 giờ", "Bitcoin: thứ tự thêm block và thời gian coi như chốt?", "Send, Check, Bundle, Compete, Accept; khoảng 1 giờ", ["Send, Bundle, Check, Compete, Accept; khoảng 10 phút", "Check, Send, Compete, Bundle, Accept; khoảng 1 giờ", "Send, Check, Bundle, Compete, Accept; khoảng 12 giây"], "6 xác nhận × 10 phút. 12 giây là của Ethereum.", "c");
H("Loại blockchain, consensus");
Q(6, "T", "Thành viên thông", "Rủi ro chính của Consortium là gì, ví dụ là gì?", "Thành viên thông đồng; Hyperledger Fabric", ["Chủ sở hữu viết lại dữ liệu; sổ nội bộ", "Bị chiếm đa số; Bitcoin", "Thành viên thông đồng; Ethereum"], "Public: chiếm đa số. Private: chủ sở hữu viết lại.");
Q(6, "T", "2/3 đồng ý", "Consensus nào cần 2/3 đồng ý, final ngay, chỉ hợp nhóm nhỏ đã biết?", "Voting (BFT)", ["PoW", "PoS", "Capability-based"], "PoW tốn năng lượng; PoS người giàu có tiếng nói nhiều nhất.");
Q(6, "P", "Algorand", "Algorand chọn leader thế nào?", "Xổ số bí mật, thành viên tự biết riêng", ["Xổ số tính toán", "Validator ngẫu nhiên mỗi 12 giây", "Leader luân phiên"], "Vì tự biết riêng nên không thể bị nhắm trước.");
H("Smart contract, tấn công, sự cố");
Q(6, "P", "reentrancy", "Nguyên nhân The DAO 2016?", "Gửi tiền trước khi cập nhật số dư", ["Lộ private key", "Tấn công 51%", "Mất 5/9 validator keys"], "Gọi là reentrancy. 51%: Ethereum Classic 2020. 5/9 keys: Ronin 2022.");
Q(6, "P", "Kết nối nhiều peer", "Phòng thủ cho Eclipse và cho 51% lần lượt là gì?", "Kết nối nhiều peer; chờ nhiều xác nhận", ["Chờ nhiều xác nhận; kết nối nhiều peer", "Hardware wallet; audit", "Audit; multi-sig"], "Bảng tấn công theo lớp.");
Q(6, "P", "trilemma", "Ba đỉnh của trilemma, và điểm yếu thật của các sự cố?", "Decentralized, Secure, Scalable; keys, code, validators", ["Private, Secure, Cheap; mật mã bị phá", "Decentralized, Private, Fast; hàm băm yếu", "Decentralized, Secure, Scalable; mật mã bị phá"], "Không vụ nào phá mật mã.");

/* ================= 6 ================= */
P(6, "Biometric Template Protection", 6, 5);
H("Template, vì sao lộ là nguy");
Q(6, "P", "bit string cố", "Dạng template của vân tay, iris, face lần lượt là gì?", "Minutiae; IrisCode bit string; embedding số thực", ["IrisCode; minutiae; embedding", "Embedding; minutiae; bit string", "Ảnh gốc; bit string; ảnh gốc"], "Vân tay (x, y, θ, type); face 512-D. Verification là 1:1, identification là 1:N.");
Q(6, "P", "mất “độ gần”", "Vì sao không so khớp bằng SHA-256 của template?", "Hai lần quét luôn khác nhau, hash mất “độ gần”", ["SHA-256 quá chậm", "Hash làm lộ template gốc", "Hash cần khóa bí mật"], "AES cũng không ổn: phải giải mã mỗi lần so, plaintext nằm trong RAM.");
Q(6, "P", "10 triệu/lần", "QĐ 2345/QĐ-NHNN yêu cầu xác thực khuôn mặt khi nào?", "Trên 10 triệu/lần hoặc trên 20 triệu/ngày", ["Trên 20 triệu/lần hoặc trên 10 triệu/ngày", "Mọi giao dịch", "Trên 5 triệu/lần"], "Cùng chỗ: GDPR Art. 9, NĐ 13/2023, OPM 5.6M, BioStar 2 27.8M.");
H("Đánh giá FAR / FRR / EER / GAR");
Q(6, "P", "τ↑", "Tăng ngưỡng τ (dùng similarity) thì sao?", "FAR giảm, FRR tăng", ["FAR tăng, FRR giảm", "Cả hai giảm", "Cả hai tăng"], "Banking cần FAR thấp nên τ cao. Nếu dùng distance thì chiều ngược lại.");
Q(6, "P", "EER=20%", "Genuine {.55 .64 .78 .85 .92}, impostor {.10 .25 .38 .52 .70}, τ = 0,7. FAR/FRR?", "20% / 40%", ["0% / 40%", "20% / 20%", "40% / 0%"], "0,70 ≥ 0,70 vẫn được nhận nên FAR = 1/5. FRR: 0,55 và 0,64 bị loại, 2/5.", "c");
H("4 yêu cầu ISO/IEC 24745");
Q(6, "P", "mated vs non", "Yêu cầu nào muốn phân bố mated và non-mated chồng lên nhau?", "Unlinkability", ["Irreversibility", "Renewability", "Performance"], "Ngược với nhận dạng, vốn muốn genuine và impostor tách xa.");
Q(7, "T", "Hủy, cấp", "T₁ lộ thì hủy và cấp mới bằng khóa khác. Yêu cầu nào?", "Renewability / Revocability", ["Unlinkability", "Irreversibility", "Performance"], "Đạt khi template cũ bị coi như người lạ. Phần đầu bảng nằm cuối trang 6.");
H("Threat model");
Q(7, "T", "BTP nhắm 6–7", "Trong 8 điểm tấn công (Ratha), BTP nhắm điểm nào, và sensor giả (điểm 1) chống bằng gì?", "Điểm 6–7; liveness", ["Điểm 1–2; liveness", "Điểm 6–7; mã hóa kênh", "Điểm 3 và 5; secure code"], "Kênh 2, 4, 7, 8: mã hóa kênh, timestamp, challenge-response.");
Q(7, "T", "stolen-token", "Đánh giá scheme dùng khóa mà không xét stolen-token thì sao?", "Độ chính xác là “ảo”", ["FAR luôn bằng 0 là đúng", "Vẫn đủ kết luận an toàn", "Chỉ ảnh hưởng tốc độ"], "Mức mạnh nhất: full disclosure (ISO/IEC 30136, Kerckhoffs).");
H("4 nhóm phương pháp, BioHashing, Non-invertible");
Q(7, "T", "Salting: biến đổi", "Khóa của salting và của non-invertible transform cần giữ thế nào?", "Salting: bí mật; non-invertible: có thể công khai", ["Salting: công khai; non-invertible: bí mật", "Cả hai phải bí mật", "Cả hai công khai"], "Salting khả nghịch; non-invertible là many-to-one.");
Q(7, "T", "y = R", "BioHash: x = [.5 .3 −.2 .4], r₁ = [.5 .5 .5 .5], r₂ = [.5 −.5 .5 −.5]. Kết quả?", "10", ["01", "11", "00"], "r₁·x = 0,5 → 1; r₂·x = −0,2 → 0.", "c");
Q(7, "T", "Chính xác nhất", "Trong Cartesian, Polar, Functional, loại nào chính xác nhất và nhược điểm của nó?", "Functional; không gian khóa hiệu dụng nhỏ", ["Polar; sector nhỏ gần tâm", "Cartesian; điểm gần biên nhảy xa", "Functional; phụ thuộc định vị tâm"], "Dùng cho watch list sân bay vì không bắt mang token.");
H("Fuzzy Commitment / Vault / Extractor");
Q(7, "T", "Fuzzy Commitment (binding)", "Fuzzy Commitment lặp ×3: lưu 110101, quét x′ = 111010. Khóa?", "01", ["10", "11", "00"], "x′ ⊕ lưu = 001111 → majority 0, 1. Bài giải sẵn số 9 ở trang 13.", "c");
Q(7, "P", "điểm thật + chaff", "Fuzzy Vault hợp với loại dữ liệu nào?", "Tập không thứ tự, kích thước thay đổi (minutiae)", ["Bit string cố định (IrisCode)", "Vector số thực 512-D", "Password"], "IrisCode hợp Fuzzy Commitment. Bậc n cần n+1 điểm.");
Q(7, "P", "record multiplicity (2 vault", "Có hai vault cùng một ngón, so điểm trùng để lọc chaff. Tấn công nào?", "Record multiplicity", ["Stolen key inversion", "Blended substitution", "Hill-climbing"], "Blended substitution: thay chaff bằng điểm của attacker.");
Q(7, "P", "Gen(w)", "Fuzzy Extractor: Gen(w) → (R, P). Thứ nào công khai, thứ nào không bao giờ lưu?", "P công khai, R không lưu", ["R công khai, P không lưu", "Cả hai công khai", "Cả hai được lưu mã hóa"], "R sinh lại bằng Rep(w′, P).");
Q(7, "P", "w′⊕P=000101", "Fuzzy Extractor lặp ×3: P = 011100, w′ = 011001. w = ?", "011011", ["011001", "000111", "111000"], "w′⊕P = 000101 → c = 000111 → w = P⊕c.", "c");
H("Hybrid, HE cho template, chọn phương pháp");
Q(7, "P", "password hardening", "Trong password hardening (Nandakumar), salting và mã hóa chống gì?", "Salting: record multiplicity; mã hóa: substitution & key inversion", ["Salting: key inversion; mã hóa: record multiplicity", "Cả hai chỉ chống replay", "Salting: spoofing; mã hóa: nghe lén"], "Hợp khi 2 vault đối tác không được liên kết nhưng vẫn nhả khóa.");
Q(7, "P", "hill-climbing", "HE cho template: vì sao so ngưỡng khó, và lộ điểm s thì bị gì?", "Step function không phải đa thức; bị hill-climbing", ["Cần chia; bị replay", "Khóa quá dài; bị spoofing", "Không có phép cộng; bị cross-matching"], "Cách xử lý: xấp xỉ đa thức hoặc garbled circuit.");
Q(7, "P", "Watch list sân bay", "Ghép: ATM có thẻ + PIN; watch list sân bay; cloud không tin cậy.", "BioHashing; non-invertible; HE", ["Non-invertible; BioHashing; HE", "HE; Fuzzy Vault; BioHashing", "BioHashing; HE; non-invertible"], "Bảng “Tình huống → Chọn” ở cuối cột phải.");
Q(7, "P", "tệ hơn gốc", "EER thí nghiệm: không bảo vệ, BioHashing khóa bí mật, BioHashing khóa bị trộm?", "0,70%; 0,11%; 0,97%", ["0,97%; 0,11%; 0,70%", "0,11%; 0,70%; 0,97%", "0,70%; 0,97%; 0,11%"], "EER thấp là nhờ yếu tố thứ hai, không phải nhận mặt tốt hơn (ô BẪY đầu trang 8).");
})(DP, DH, DQ);
