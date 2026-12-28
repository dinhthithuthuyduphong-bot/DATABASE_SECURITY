/* Ngân hàng câu hỏi — các chủ đề thuyết trình (topic presentation).
   DP và HE có thêm bộ sinh câu hỏi tính toán với số liệu ngẫu nhiên (BANK.x.gen). */
window.BANK = window.BANK || {};

BANK.bio = {
  title: "Chuyên đề · Biometric Template Protection",
  short: "Biometrics",
  page: "quiz/bio-biometrics.html",
  mcq: [
    { q: "Biometric template là gì?",
      o: ["Tập đặc trưng rút gọn trích từ mẫu sinh trắc, lưu lúc đăng ký để so khớp về sau", "Ảnh gốc khuôn mặt/vân tay lưu nguyên vẹn", "Mật khẩu người dùng tự đặt", "Khóa AES của server"],
      a: 0, e: "Hệ thống không lưu ảnh thô mà lưu template: minutiae (vân tay), IrisCode (mống mắt), embedding 512 chiều (khuôn mặt)." },
    { q: "Verification và identification khác nhau thế nào?",
      o: ["Verification là so khớp 1:1 (“tôi có đúng là người tôi khai không?”); identification là 1:N (“đây là ai?”)", "Verification là 1:N; identification là 1:1", "Hai khái niệm giống nhau", "Identification không cần template"],
      a: 0, e: "1:1 so với một template đã đăng ký; 1:N tìm trong toàn bộ CSDL." },
    { q: "Vì sao template sinh trắc bị lộ nguy hiểm hơn mật khẩu bị lộ?",
      o: ["Không thể đổi đặc điểm sinh trắc, và cùng template có thể dùng để liên kết một người qua nhiều hệ thống", "Vì template dài hơn mật khẩu", "Vì template luôn được mã hóa AES", "Vì sinh trắc chỉ dùng một lần"],
      a: 0, e: "Mật khẩu đổi trong một phút; vân tay/khuôn mặt dùng cả đời. Ngoài ra: tái tạo mẫu từ template, phát lại template, cross-matching, lộ thông tin phụ (tuổi, giới tính)." },
    { q: "Vì sao không thể chỉ băm (SHA-256) template rồi so sánh như mật khẩu?",
      o: ["Hai lần quét cùng một ngón tay không bao giờ giống hệt nhau, còn hàm băm phá hủy tính “gần nhau”", "SHA-256 quá chậm", "SHA-256 không băm được số thực", "Băm làm template dài ra"],
      a: 0, e: "Đổi 1 bit đầu vào → khoảng một nửa số bit băm thay đổi. Matching sinh trắc cần chịu được sai khác nhỏ giữa các lần quét." },
    { q: "Tăng ngưỡng quyết định τ (khắt khe hơn) thì FAR và FRR thay đổi thế nào?",
      o: ["FAR giảm, FRR tăng", "FAR tăng, FRR giảm", "Cả hai cùng giảm", "Cả hai cùng tăng"],
      a: 0, e: "Ngưỡng cao → ít kẻ mạo danh lọt (FAR↓) nhưng người thật bị từ chối nhiều hơn (FRR↑). Chỉnh τ không thể giảm cả hai; chỉ hệ thống tốt hơn mới làm được." },
    { q: "EER (Equal Error Rate) là gì?",
      o: ["Tỷ lệ lỗi tại ngưỡng mà FAR = FRR; càng thấp hệ thống càng tốt", "Tỷ lệ chấp nhận đúng", "Số lần đăng nhập thất bại", "Tỷ lệ mã hóa"],
      a: 0, e: "EER dùng để so sánh hệ thống; triển khai thực tế thường báo FRR tại một FAR cố định." },
    { q: "Ngân hàng nên ưu tiên chỉ số nào khi đặt ngưỡng cho thanh toán?",
      o: ["FAR thấp (ngưỡng cao), chấp nhận người dùng đôi khi phải quét lại", "FRR thấp, chấp nhận kẻ gian lọt", "EER cao", "Không cần ngưỡng"],
      a: 0, e: "Ngân hàng, thanh toán → FAR thấp. Chấm công, cửa văn phòng → FRR thấp." },
    { q: "Bốn yêu cầu của template được bảo vệ theo ISO/IEC 24745 là?",
      o: ["Irreversibility, Unlinkability, Renewability/Revocability, Performance", "Confidentiality, Integrity, Availability, Accountability", "Speed, Size, Cost, Accuracy", "Hashing, Salting, Encryption, Backup"],
      a: 0, e: "Không đảo ngược được; không liên kết được giữa các hệ thống; thu hồi & cấp lại được; vẫn giữ độ chính xác." },
    { q: "Unlinkability nghĩa là gì?",
      o: ["Hai template được bảo vệ của cùng một người ở hai hệ thống không thể liên kết với nhau", "Không thể khôi phục template gốc", "Template bị lộ có thể thu hồi", "Độ chính xác không giảm"],
      a: 0, e: "Ví dụ: hồ sơ ngân hàng và bệnh viện của An không thể ghép lại dù có cả hai CSDL." },
    { q: "BioHashing hoạt động thế nào?",
      o: ["Nhân vector đặc trưng với ma trận ngẫu nhiên sinh từ token của người dùng rồi nhị phân hóa; so khớp bằng khoảng cách Hamming", "Băm vân tay bằng SHA-256", "XOR template với codeword", "Giấu đa thức giữa các điểm nhiễu"],
      a: 0, e: "BioHashing thuộc nhánh feature transformation (salting). Hai yếu tố: sinh trắc + token." },
    { q: "Điểm yếu lớn nhất của BioHashing là gì?",
      o: ["Khi token bị lộ (stolen-token), độ chính xác/bảo mật rơi về mức hệ thống không bảo vệ", "Không thu hồi được", "Rất chậm", "Chỉ dùng cho mống mắt"],
      a: 0, e: "Trong thí nghiệm của nhóm: EER 0,11% khi khóa bí mật, nhưng 0,97% khi khóa bị lộ — còn tệ hơn hệ thống không bảo vệ (0,70%)." },
    { q: "Fuzzy Commitment phù hợp nhất với loại template nào?",
      o: ["Chuỗi bit độ dài cố định như IrisCode", "Tập điểm không thứ tự như minutiae", "Ảnh màu gốc", "Văn bản"],
      a: 0, e: "Fuzzy Commitment: lưu x ⊕ c và h(c), với c là codeword của mã sửa lỗi. Fuzzy Vault mới dành cho tập không thứ tự." },
    { q: "Fuzzy Vault giấu khóa như thế nào?",
      o: ["Khóa là hệ số của đa thức; các điểm thật nằm trên đa thức bị trộn với chaff points", "XOR với IrisCode", "Mã hóa bằng RSA", "Lưu khóa trong token"],
      a: 0, e: "Đa thức bậc n cần n+1 điểm đúng để nội suy (Lagrange). Truy vấn có đủ điểm thật → khôi phục khóa, kiểm tra bằng hash." },
    { q: "Fuzzy Extractor khác key binding ở điểm nào?",
      o: ["Khóa được sinh ra từ chính dữ liệu sinh trắc (key generation), không chọn ngẫu nhiên rồi gắn vào", "Khóa lưu trong CSDL", "Không cần helper data", "Chỉ dùng cho khuôn mặt"],
      a: 0, e: "Gen(w) → (R, P); Rep(w', P) → R. Chỉ lưu P (helper data) và bản mã C; R không bao giờ được lưu." },
    { q: "Ngân hàng muốn đưa việc so khớp khuôn mặt lên cloud không tin cậy và cloud không được thấy template. Chọn phương pháp nào?",
      o: ["Homomorphic encryption (ví dụ CKKS tính tích vô hướng trên bản mã)", "BioHashing", "Fuzzy Commitment", "Lưu template dạng rõ"],
      a: 0, e: "Cosine của embedding đã chuẩn hóa = tích vô hướng → chỉ cần 1 tầng nhân + cộng → CKKS. Đánh đổi: chậm hơn ~144 lần và template lớn hơn ~160 lần trong demo." },
    { q: "Khách đến ATM không mang token, template bị lộ vẫn phải hủy được. Chọn phương pháp nào?",
      o: ["Non-invertible transform (Cartesian/Polar/Functional)", "BioHashing", "Fuzzy Extractor", "Homomorphic encryption"],
      a: 0, e: "Non-invertible transform không cần bí mật phía người dùng (khóa có thể công khai), vẫn cấp lại được; đổi lại giảm độ chính xác." },
    { q: "Fuzzy Commitment với mã lặp ×3 lưu x ⊕ c = 110 101. Lần quét mới x' = 111 010. Khóa khôi phục được là?", c: 1, h: 1,
      o: ["01", "10", "11", "00"],
      a: 0, e: "x' ⊕ (x ⊕ c) = 111010 ⊕ 110101 = 001 111. Lấy đa số từng khối 3 bit: 001 → 0, 111 → 1 → khóa <b>01</b>. Bit lỗi ở khối đầu được mã sửa lỗi sửa." },
    { q: "Vector đặc trưng x = [0,5; 0,3; −0,2; 0,4]. Token sinh r₁ = [0,5; 0,5; 0,5; 0,5], r₂ = [0,5; −0,5; 0,5; −0,5]. Bit = 1 nếu hình chiếu > 0. BioHash là?", c: 1,
      o: ["10", "01", "11", "00"],
      a: 0, e: "r₁·x = 0,5·(0,5+0,3−0,2+0,4) = 0,5 > 0 → 1. r₂·x = 0,5·(0,5−0,3−0,2−0,4) = −0,2 → 0. BioHash = <b>10</b>." }
  ],
  gen: [
    function farfrr(R) {
      var gen = R.pickN([0.95, 0.88, 0.81, 0.77, 0.73, 0.69, 0.66, 0.62, 0.48], 5).sort(function (a, b) { return b - a; });
      var imp = R.pickN([0.12, 0.25, 0.30, 0.38, 0.44, 0.52, 0.58, 0.64, 0.71], 5).sort(function (a, b) { return a - b; });
      var tau = R.pick([0.5, 0.6, 0.65, 0.7]);
      var fa = imp.filter(function (s) { return s >= tau; }).length, fr = gen.filter(function (s) { return s < tau; }).length;
      var ans = "FAR = " + (fa * 20) + "%, FRR = " + (fr * 20) + "%";
      var opts = R.uniqueOpts(ans, [
        "FAR = " + (fr * 20) + "%, FRR = " + (fa * 20) + "%",
        "FAR = " + ((fa + 1) % 6 * 20) + "%, FRR = " + (fr * 20) + "%",
        "FAR = " + (fa * 20) + "%, FRR = " + ((fr + 1) % 6 * 20) + "%",
        "FAR = " + ((5 - fa) * 20) + "%, FRR = " + ((5 - fr) * 20) + "%"]);
      return { c: 1, q: "Thử một bộ so khớp với 5 cặp genuine và 5 cặp impostor (điểm tương đồng):<pre>Genuine : " + gen.join(", ") + "\nImpostor: " + imp.join(", ") + "</pre>Ngưỡng τ = " + tau + " (chấp nhận nếu S ≥ τ). FAR và FRR bằng bao nhiêu?",
        o: opts.o, a: opts.a,
        e: "FAR = số impostor có S ≥ τ / 5 = " + fa + "/5 = " + (fa * 20) + "%.<br>FRR = số genuine có S &lt; τ / 5 = " + fr + "/5 = " + (fr * 20) + "%." };
    }
  ],
  essay: [
    { q: "Trình bày 4 yêu cầu của ISO/IEC 24745 cho template được bảo vệ, mỗi yêu cầu chống lại rủi ro nào?",
      s: "<b>Irreversibility</b>: từ T₁ không khôi phục được T → chống tái tạo mẫu & giả mạo cảm biến.<br><b>Unlinkability</b>: T₁ (ngân hàng) và T₂ (bệnh viện) không liên kết được → chống cross-matching.<br><b>Renewability/Revocability</b>: T₁ lộ thì thu hồi và cấp T₁' bằng khóa mới → giải quyết việc sinh trắc không đổi được.<br><b>Performance</b>: bảo vệ không làm giảm đáng kể FAR/FRR → hệ thống vẫn dùng được.<br>Không phương pháp nào đạt tốt cả 4 → chọn theo kịch bản hoặc kết hợp (hybrid)." },
    { q: "Cho Fuzzy Vault đa thức bậc 1, p(x) = 2x + 3 (khóa (2,3)). Điểm thật tại x = 1, 4, 6; chaff (2,9), (3,4), (5,7), (7,12). Truy vấn chọn x = {1, 4, 5}. Hệ thống có chấp nhận không?",
      s: "Điểm thật: (1,5), (4,11), (6,15). Truy vấn lấy (1,5), (4,11), (5,7).<br>Cặp (1,5),(4,11): hệ số góc (11−5)/(4−1) = 2, tung độ gốc 5−2 = 3 → p(x) = 2x+3 → khóa (2,3), hash khớp → <b>chấp nhận</b>, dù có một phần tử sai (x=5 là chaff).<br>Bậc n càng cao càng cần nhiều điểm đúng: khóa dài hơn, khó giả mạo hơn, nhưng người thật cũng khó mở hơn." },
    { q: "So sánh feature transformation (cancelable biometrics) và biometric cryptosystems.",
      s: "<b>Feature transformation</b>: lưu F(T, K), so khớp trực tiếp trong miền đã biến đổi. Salting/BioHashing (biến đổi khả nghịch, khóa phải bí mật) và non-invertible transform (Cartesian/Polar/Functional, khóa có thể công khai). Dễ thu hồi bằng khóa mới.<br><b>Biometric cryptosystems</b>: không so sánh hai template; lưu helper data; “khớp” = khôi phục đúng khóa. Key binding (Fuzzy Commitment, Fuzzy Vault) và key generation (Fuzzy Extractor). Ưu: giải phóng khóa mật mã; nhược: thiếu unlinkability/renewability sẵn có, dễ bị record multiplicity → cần hybrid." }
  ]
};

BANK.ca = {
  title: "Chuyên đề · Continuous Authentication",
  short: "Continuous Auth",
  page: "quiz/ca-continuous-authentication.html",
  mcq: [
    { q: "Hạn chế chính của xác thực một lần (point-in-time) là gì?",
      o: ["Sau khi đăng nhập, hệ thống tin mặc định suốt phiên nên không phát hiện session hijacking hoặc người khác dùng máy đang mở", "Quá chậm", "Không hỗ trợ mật khẩu", "Không dùng được trên điện thoại"],
      a: 0, e: "Implicit trust trong suốt phiên → lỗ hổng sau “lớp cửa” đầu tiên." },
    { q: "Continuous Authentication là gì?",
      o: ["Liên tục thu thập, phân tích và đánh giá rủi ro danh tính trong suốt phiên, tổng hợp thành trust score", "Yêu cầu nhập mật khẩu mỗi 5 phút", "Chỉ xác thực bằng vân tay khi đăng nhập", "Mã hóa phiên bằng TLS"],
      a: 0, e: "Khi mức tin cậy giảm → yêu cầu xác minh thêm, hạn chế thao tác hoặc kết thúc phiên." },
    { q: "Dwell time trong keystroke dynamics là gì?",
      o: ["Thời gian một phím được giữ từ lúc nhấn đến lúc nhả", "Thời gian giữa hai lần nhấn phím liên tiếp", "Tốc độ di chuột", "Thời gian đăng nhập"],
      a: 0, e: "Dwell time: giữ phím. Flight time: chuyển giữa hai phím (digraph/trigraph latency)." },
    { q: "Dấu hiệu nào thuộc <b>sinh trắc học hành vi</b>?",
      o: ["Nhịp gõ phím, quỹ đạo chuột, dáng đi", "Vân tay, mống mắt", "Địa chỉ IP, giờ truy cập", "Thiết bị đã root hay chưa"],
      a: 0, e: "4 nhóm yếu tố: hành vi, sinh lý (vân tay, khuôn mặt), ngữ cảnh/môi trường (IP, vị trí, thời gian), trạng thái thiết bị." },
    { q: "Continuous Authentication là thành phần cốt lõi của mô hình bảo mật nào?",
      o: ["Zero Trust — “Never trust, always verify”", "Perimeter security truyền thống", "Security through obscurity", "Bell-LaPadula"],
      a: 0, e: "Chuyển từ “Trust, but verify” sang Zero Trust. Ví dụ: Google BeyondCorp." },
    { q: "Theo động cơ tính điểm rủi ro, R(t) = 100 − S(t). Risk = 55 thì hệ thống làm gì?", c: 1,
      o: ["Vùng vàng: tăng tần suất giám sát, thu hẹp quyền giao dịch nhạy cảm", "Vùng xanh: duy trì phiên bình thường", "Vùng đỏ: khóa ngay và bắt step-up authentication", "Đăng xuất toàn bộ người dùng"],
      a: 0, e: "Xanh: Risk &lt; 30. Vàng: 30 ≤ Risk &lt; 70. Đỏ: Risk ≥ 70." },
    { q: "Trust score S = w_b·S_behav + w_p·S_phys + w_c·S_context − Penalty, với w_b = 0,5; w_p = 0,3; w_c = 0,2; S_behav = 40; S_phys = 90; S_context = 50; Penalty = 10. Risk và hành động?", c: 1, h: 1,
      o: ["S = 47, Risk = 53 → vùng vàng", "S = 57, Risk = 43 → vùng vàng", "S = 47, Risk = 53 → vùng đỏ", "S = 67, Risk = 33 → vùng xanh"],
      a: 0, e: "S = 0,5·40 + 0,3·90 + 0,2·50 − 10 = 20 + 27 + 10 − 10 = <b>47</b>. R = 100 − 47 = <b>53</b> → 30 ≤ 53 &lt; 70 → vùng vàng (giám sát tăng cường, hạn chế thao tác nhạy cảm)." },
    { q: "Step-up authentication là gì?",
      o: ["Chỉ yêu cầu xác thực bổ sung khi làm tác vụ nhạy cảm hoặc khi điểm rủi ro tăng", "Đăng nhập lại từ đầu mỗi lần", "Tăng độ dài mật khẩu", "Nâng quyền admin"],
      a: 0, e: "Ví dụ: mở app bằng Face ID; chuyển khoản lớn → quét lại khuôn mặt hoặc FIDO2." },
    { q: "Concept drift gây ra vấn đề gì cho hệ thống CA?",
      o: ["Thói quen người dùng thay đổi (ốm, mệt, dùng một tay) → nhận nhầm chủ tài khoản là kẻ tấn công, FRR tăng", "FAR tăng vì kẻ tấn công giỏi hơn", "Hết pin", "Lộ mật khẩu"],
      a: 0, e: "Cần online/continuous learning, cập nhật hồ sơ theo sliding baseline." },
    { q: "Thách thức nào <b>không</b> được nêu cho Continuous Authentication?",
      o: ["Bắt buộc người dùng nhập OTP liên tục", "Quyền riêng tư khi thu thập liên tục", "Concept drift", "Tốn tài nguyên thiết bị"],
      a: 0, e: "CA hướng tới zero-friction — chạy ngầm, không làm phiền người dùng. 3 thách thức: privacy, concept drift, resource overhead." },
    { q: "“Impossible travel” phát hiện điều gì?",
      o: ["Hai phiên đăng nhập liên tiếp ở hai vị trí quá xa nhau trong thời gian không thể di chuyển", "Người dùng đi công tác", "Mất kết nối mạng", "Thiết bị hết pin"],
      a: 0, e: "Thuộc user profiling (Geo-Network)." },
    { q: "Mô hình ML nào phát hiện bất thường bằng sai số tái tạo (reconstruction error) tăng vọt?",
      o: ["Autoencoder", "Isolation Forest", "One-Class SVM", "Soft voting ensemble"],
      a: 0, e: "Autoencoder học tái tạo hành vi bình thường; hành vi lạ tái tạo kém → lỗi lớn vượt ngưỡng." }
  ],
  essay: [
    { q: "Nêu 4 nhóm yếu tố mà hệ thống Continuous Authentication phân tích, mỗi nhóm một ví dụ.",
      s: "1) <b>Sinh trắc hành vi</b>: nhịp gõ phím (dwell/flight time), quỹ đạo chuột, cử chỉ vuốt, dáng đi qua gia tốc kế.<br>2) <b>Sinh trắc sinh lý</b>: khuôn mặt, vân tay, mống mắt — quét lại khi cần tăng tin cậy.<br>3) <b>Ngữ cảnh & môi trường</b>: vị trí/IP, mạng, giờ truy cập, loại thao tác (đột nhiên tải hàng nghìn hồ sơ).<br>4) <b>Trạng thái thiết bị</b>: thiết bị đã đăng ký, cập nhật, mã hóa; root/thiếu bản vá → yêu cầu xác minh thêm hoặc chặn.<br>Tổng hợp thành trust score; R = 100 − S; xanh &lt;30, vàng 30–70, đỏ ≥70." },
    { q: "Giải thích bài toán đánh đổi Security vs Usability trong CA qua FAR/FRR.",
      s: "FAR = chấp nhận sai / tổng lần kẻ mạo danh thử (rủi ro bảo mật); FRR = từ chối sai / tổng lần người thật truy cập (rủi ro tiện dụng). Chỉnh ngưỡng tin cậy: ngưỡng cao → FAR↓, FRR↑ (Core banking, Cloud); ngưỡng thấp → FRR↓, FAR↑ (đọc báo, dashboard). EER là điểm FAR = FRR, càng thấp càng tốt. Chọn ngưỡng theo độ nhạy cảm của tài nguyên." }
  ]
};

BANK.ifc = {
  title: "Chuyên đề · Information Flow Control trong hệ thống LLM",
  short: "Information Flow Control",
  page: "quiz/ifc-information-flow-control.html",
  mcq: [
    { q: "Access control và IFC trả lời hai câu hỏi khác nhau nào?",
      o: ["AC: “ai được thao tác gì trên tài nguyên nào?”; IFC: “sau khi đọc, thông tin được phép chảy tới đâu?”", "AC: mã hóa thế nào; IFC: lưu ở đâu", "Hai cơ chế giống nhau", "AC dành cho LLM, IFC dành cho CSDL"],
      a: 0, e: "Có quyền đọc dữ liệu gốc không đồng nghĩa với quyền phân phối mọi dữ liệu phát sinh từ nó. Hệ thống an toàn cần cả hai + least privilege." },
    { q: "Hai thuộc tính IFC thường biểu diễn là?",
      o: ["Confidentiality (dữ liệu nhạy cảm không chảy tới người không được phép) và Integrity (dữ liệu không tin cậy không được điều khiển hành động đặc quyền)", "Availability và Performance", "Speed và Cost", "Authentication và Authorization"],
      a: 0, e: "Tương ứng mô hình Bell-LaPadula (bí mật) và Biba (toàn vẹn)." },
    { q: "“Confused deputy” là gì?",
      o: ["Chương trình có đặc quyền hợp lệ bị lừa dùng đặc quyền đó cho bên không có thẩm quyền", "Người dùng quên mật khẩu", "Mô hình LLM bị quá tải", "Hai agent dùng chung bộ nhớ"],
      a: 0, e: "Định nghĩa của Norm Hardy (1988). Trong agent: bộ thực thi tool tin hành động do LLM đề xuất thay vì kiểm tra quyền thực của người dùng." },
    { q: "Đoạn mã sau thuộc loại luồng thông tin nào?<pre>if (pw == \"123456\") { result = 1; }\nsendToServer(result);</pre>",
      o: ["Implicit flow — rò rỉ qua cấu trúc điều khiển", "Explicit flow — gán trực tiếp", "Không có rò rỉ", "Covert timing channel"],
      a: 0, e: "result không được gán từ pw nhưng giá trị phụ thuộc nhánh if theo pw → pc mang nhãn HIGH; HIGH ⊔ LOW = HIGH không được chảy xuống server LOW." },
    { q: "Phép kết hợp nhãn HIGH ⊔ LOW cho kết quả?", c: 1,
      o: ["HIGH", "LOW", "Không xác định", "MEDIUM"],
      a: 0, e: "Join (⊔) lấy cận trên nhỏ nhất trong lưới → dữ liệu trộn từ nguồn mật vẫn là mật." },
    { q: "Jif, JSFlow và HiStar lần lượt thực thi IFC ở mức nào?",
      o: ["Jif: tĩnh, mức ngôn ngữ (compiler); JSFlow: động, trình thông dịch JS; HiStar: mức hệ điều hành/kernel", "Cả ba đều ở mức phần cứng", "Jif: OS; JSFlow: compiler; HiStar: trình duyệt", "Cả ba đều chạy trong LLM"],
      a: 0, e: "Jif phát hiện lỗi trước khi chạy; JSFlow theo dõi lúc chạy; HiStar gán nhãn cho mọi đối tượng kernel (DIFC)." },
    { q: "Trong Jif, luồng confidentiality từ nguồn sang đích hợp lệ khi nào?",
      o: ["Tập người đọc của đích là tập con của nguồn (R_dest ⊆ R_source)", "Tập người đọc của đích lớn hơn nguồn", "Đích không có nhãn", "Luôn hợp lệ"],
      a: 0, e: "Dữ liệu chỉ được chảy tới nơi có chính sách đọc chặt bằng hoặc chặt hơn nguồn. Với integrity, slide 19 ghi M_dest ⊆ M_source, nhưng theo Jif Reference Manual thì chiều đúng là writers(source) ⊆ writers(dest): nguồn kém tin cậy không được ghi vào đích tin cậy." },
    { q: "Declassify và endorse là gì?",
      o: ["Declassify hạ mức bí mật (cho phép tiết lộ có kiểm soát); endorse nâng mức tin cậy (tin dữ liệu sau khi kiểm tra)", "Hai cách mã hóa", "Declassify xóa dữ liệu; endorse sao lưu", "Hai mô hình LLM"],
      a: 0, e: "Ví dụ: lương SECRET → declassify thành khoảng lương PUBLIC; tuổi từ request (LOW integrity) → Validate → endorse → ghi vào DB tin cậy." },
    { q: "“Label creep” là gì?",
      o: ["Mỗi lần LLM đọc thêm dữ liệu mật, nhãn của cả ngữ cảnh tăng lên và không hạ được, cuối cùng hệ thống chặn gần như mọi hành động", "Nhãn bị xóa khi đi qua agent", "Nhãn bị giả mạo", "Nhãn quá dài"],
      a: 0, e: "Hướng xử lý: tách ngữ cảnh, theo dõi nhãn ở mức biến (như CaMeL) thay vì cả hội thoại." },
    { q: "Kiến trúc Dual-LLM tách vai trò thế nào?",
      o: ["Privileged LLM có quyền gọi tool nhưng không thấy dữ liệu ngoài; Quarantined LLM xử lý dữ liệu ngoài nhưng không có tool", "Hai LLM bỏ phiếu", "Một LLM sinh, một LLM dịch", "Một LLM cho người dùng, một cho admin"],
      a: 0, e: "Hạn chế: vẫn bị data-flow manipulation (Q-LLM trích sai tham số, P-LLM gửi file mật cho kẻ tấn công); chi phí token ×2–2,82." },
    { q: "CaMeL đạt kết quả gì trên AgentDojo và đánh đổi ra sao?", h: 1,
      o: ["Chặn 100% tấn công, nhưng tỷ lệ hoàn thành tác vụ giảm từ 86,8% xuống 66,7% và tốn ~2,82× token", "Chặn 50% tấn công, không tốn thêm chi phí", "Không chặn được gì", "Tăng tỷ lệ hoàn thành lên 100%"],
      a: 0, e: "CaMeL tách luồng điều khiển (P-LLM sinh mã Python) khỏi luồng dữ liệu (opaque capabilities); trình thông dịch kiểm tra chính sách. An toàn cao đi kèm giảm utility và tăng chi phí." },
    { q: "Trong sự cố Supabase MCP, vì sao access control không ngăn được rò rỉ?",
      o: ["Agent chạy bằng service_role hợp lệ (bỏ qua RLS), nên “không quyền nào bị vi phạm”", "RLS bị tắt", "Mật khẩu bị lộ", "CSDL không có bảng token"],
      a: 0, e: "Đủ 3 yếu tố rủi ro: dữ liệu không tin cậy (ticket chứa chỉ thị ẩn) + dữ liệu nhạy cảm (integration_tokens) + kênh ghi ra ngoài (support_messages). IFC chặn ở sink: dữ liệu CONFIDENTIAL không được ghi vào nơi khách hàng đọc được." },
    { q: "Theo nhóm, IFC trong LLM agent nên được thực thi ở đâu?",
      o: ["Tại các sink bên ngoài LLM: trước khi gọi tool, gửi dữ liệu ra ngoài, ghi bộ nhớ/CSDL", "Chỉ trong system prompt", "Trong trọng số mô hình", "Không cần thực thi"],
      a: 0, e: "“Bảo mật phải nằm ở hệ thống, không nằm trong prompt.” Chính sách chỉ viết trong prompt mà không có thành phần thực thi thì ít giá trị." },
    { q: "Instruction hierarchy xếp mức ưu tiên thế nào?",
      o: ["System message > User message > Tool outputs", "Tool outputs > User > System", "User > System > Tool", "Tất cả ngang nhau"],
      a: 0, e: "Tool outputs ở mức thấp nhất vì có thể chứa indirect prompt injection. Là phòng thủ heuristic, bản chất xác suất (ε > 0)." },
    { q: "EchoLeak (CVE-2025-32711) là ví dụ của mối đe dọa nào?",
      o: ["Chuyển dữ liệu trái phép ra ngoài (exfiltration) không cần người dùng nhấp chuột", "Rò rỉ dữ liệu huấn luyện", "Tấn công DDoS", "Đầu độc dữ liệu huấn luyện"],
      a: 0, e: "Email độc hại khiến Microsoft 365 Copilot rò rỉ dữ liệu, ví dụ qua link/ảnh markdown mang dữ liệu trong URL." }
  ],
  essay: [
    { q: "Phân tích sự cố Supabase MCP theo góc nhìn IFC (nguồn, sink, nhãn, điểm chặn).",
      s: "Chuỗi sự kiện: (1) kẻ tấn công gửi ticket có chỉ thị ẩn — nguồn <b>UNTRUSTED</b>; (2) developer nhờ agent đọc ticket; agent dùng service_role (bỏ qua RLS) — quyền hợp lệ; (3) agent chạy SELECT * FROM integration_tokens — dữ liệu <b>CONFIDENTIAL</b>; (4) agent INSERT token vào support_messages — sink khách hàng đọc được → rò rỉ.<br>IFC chặn: <i>Confidentiality</i> — dữ liệu CONFIDENTIAL không được chảy tới sink công khai; <i>Integrity</i> — câu lệnh SQL bị dẫn dắt bởi nội dung UNTRUSTED → cần người duyệt (không tự endorse). Thêm least privilege: không cho agent chạy bằng service_role." },
    { q: "Giải thích explicit flow và implicit flow với ví dụ JSFlow; vì sao implicit flow khó phát hiện?",
      s: "Explicit: <code>leaked = pw; sendToServer(leaked)</code> — dữ liệu HIGH gán trực tiếp rồi gửi ra LOW.<br>Implicit: <code>if (pw == '123456') result = 1; sendToServer(result)</code> — không gán pw nhưng giá trị result tiết lộ thông tin về pw. JSFlow gán nhãn cho program counter (pc): trong nhánh phụ thuộc pw, pc = HIGH, nên L(result) = LOW ⊔ HIGH = HIGH ⋢ LOW → chặn. Khó phát hiện vì phải theo dõi cả luồng điều khiển, không chỉ phép gán." }
  ]
};

BANK.dfl = {
  title: "Chuyên đề · Privacy-Preserving trong Decentralized Federated Learning",
  short: "Privacy-Preserving FL",
  page: "quiz/dfl-federated-learning.html",
  mcq: [
    { q: "Federated Learning là gì?",
      o: ["Các thiết bị/tổ chức cùng huấn luyện mô hình chung mà không chia sẻ dữ liệu thô, chỉ gửi tham số hoặc gradient", "Gom toàn bộ dữ liệu về một server rồi huấn luyện", "Mã hóa CSDL bằng AES", "Một loại blockchain"],
      a: 0, e: "Dữ liệu nằm lại tại nguồn; chỉ cập nhật mô hình được truyền." },
    { q: "Thứ tự 4 bước huấn luyện FL cơ bản?",
      o: ["Phân phối mô hình → huấn luyện cục bộ → gửi cập nhật → tổng hợp & cập nhật", "Gửi dữ liệu → huấn luyện tập trung → phân phối → xóa dữ liệu", "Mã hóa → giải mã → huấn luyện → xóa", "Tổng hợp → huấn luyện → phân phối → gửi dữ liệu"],
      a: 0, e: "1 Initialization, 2 Local training, 3 Parameter upload, 4 Aggregation & update." },
    { q: "Hạn chế nào thuộc Centralized FL (CFL)?",
      o: ["Single point of failure và single point of trust: server trung tâm thấy từng cập nhật riêng lẻ", "Không có server nào", "Mọi node thấy cập nhật của hàng xóm", "Không thể huấn luyện"],
      a: 0, e: "Server là mục tiêu giá trị cao (DoS, đánh chặn), các tổ chức ngại chia sẻ qua bên thứ ba." },
    { q: "Vì sao DFL có thể <b>dễ lộ</b> hơn CFL?",
      o: ["Mỗi hàng xóm đều nhận cập nhật thô chưa tổng hợp — mỗi node như một “mini-server”", "Vì DFL dùng nhiều dữ liệu hơn", "Vì DFL không dùng gradient", "Vì DFL luôn mã hóa"],
      a: 0, e: "“The risk is not removed. It is spread to every node.” User-level leakage trở thành năng lực mặc định của mọi node." },
    { q: "Tracker attack trên CSDL: SUM(lương 100 người) = 5.000.000; SUM(lương, trừ An) = 4.950.000. Lương của An?", c: 1,
      o: ["50.000", "4.950.000", "5.000.000", "Không xác định được"],
      a: 0, e: "Hiệu hai truy vấn = 5.000.000 − 4.950.000 = <b>50.000</b>. Chỉ trả kết quả tổng hợp vẫn có thể lộ — giống như suy luận từ cập nhật mô hình trong FL." },
    { q: "Vì sao gradient làm lộ dữ liệu huấn luyện?",
      o: ["Gradient là hàm xác định của dữ liệu; với lớp dense ∂L/∂W = δ·xᵀ nên có thể đọc ngược ra x", "Gradient luôn bằng 0", "Gradient được mã hóa sẵn", "Gradient chỉ chứa nhãn"],
      a: 0, e: "Ngoài ra mô hình ghi nhớ bản ghi hiếm và nhiều vòng = nhiều truy vấn trên cùng dữ liệu." },
    { q: "Honest-but-curious attacker trong DFL tương ứng với ai trong bảo mật CSDL?",
      o: ["DBA có quyền đọc hợp lệ nhưng lén phân tích dữ liệu", "Tài khoản bị chiếm quyền", "Kẻ nghe lén đường truyền chưa mã hóa", "Nhóm người dùng gộp kết quả truy vấn"],
      a: 0, e: "Malicious ≈ tài khoản bị chiếm; Colluding ≈ người dùng gộp kết quả để phá inference control; External ≈ nghe lén lưu lượng CSDL." },
    { q: "Gradient Leakage và Model Inversion khác nhau thế nào?",
      o: ["Gradient leakage dùng gradient trong lúc huấn luyện để tái tạo mẫu cụ thể; model inversion dùng mô hình đã huấn luyện để tái tạo đặc trưng đại diện của một lớp", "Hai tấn công giống hệt nhau", "Model inversion chỉ cần gradient", "Gradient leakage chỉ cho ra nhãn"],
      a: 0, e: "Gradient leakage (DLG, NeurIPS 2019): mức chi tiết gần pixel. Model inversion (Fredrikson CCS'15): ảnh “trung bình” của lớp." },
    { q: "Membership Inference Attack hỏi câu gì?",
      o: ["Bản ghi X có nằm trong tập huấn luyện không?", "Dữ liệu trông như thế nào?", "Tập dữ liệu có thuộc tính gì?", "Đặc trưng đại diện của lớp là gì?"],
      a: 0, e: "Chỉ 1 bit nhưng nghiêm trọng: “bản ghi này đã huấn luyện mô hình ung thư” → bệnh nhân có ung thư. Nguyên nhân gốc: overfitting." },
    { q: "Tấn công nào <b>chỉ tồn tại trong DFL</b>, khai thác topology?",
      o: ["Eclipse và Sybil attack", "SQL injection", "Dictionary attack", "Replay attack"],
      a: 0, e: "Eclipse chiếm mọi kết nối của nạn nhân; Sybil tạo nhiều danh tính giả. Topology chính là bề mặt tấn công." },
    { q: "Kết luận của Yu et al. (2026) về Secure Aggregation trong DFL?",
      o: ["Secure Aggregation một mình không đảm bảo privacy khi topology thưa tạo góc nhìn bất đối xứng", "Secure Aggregation là đủ", "Secure Aggregation làm mất độ chính xác", "Secure Aggregation chỉ dùng cho CFL"],
      a: 0, e: "Bài toán quy về hidden subset sum, giải bằng lattice reduction → cần bảo vệ phía client (ví dụ DP)." },
    { q: "Ghép giai đoạn DFL với kỹ thuật phù hợp: “tính tổng mà không lộ từng đầu vào”?",
      o: ["Secure aggregation / MPC", "Differential Privacy cục bộ", "TEE", "Blockchain"],
      a: 0, e: "Local training → DP/local DP; tính toán trên dữ liệu mã hóa → HE; tổng hợp → Secure aggregation/MPC; thực thi được bảo vệ → TEE; công bố mô hình → DP." },
    { q: "Quy trình DP trong FL gồm bước nào quan trọng để có sensitivity hữu hạn?",
      o: ["Clip (giới hạn chuẩn) cập nhật của mỗi client trước khi cộng nhiễu", "Tăng learning rate", "Dùng dropout cao", "Xóa client yếu"],
      a: 0, e: "Không giới hạn đóng góp thì một client có ảnh hưởng tùy ý → không tính được sensitivity. Sau đó cộng nhiễu và dùng privacy accountant qua các vòng (DP-SGD Abadi 2016; user-level DP McMahan 2018)." },
    { q: "Tăng dropout có giúp chống MIA không (theo Melis et al.)?", h: 1,
      o: ["Không — dropout cao làm AUC tấn công tăng (0,1 → 0,94; 0,9 → 0,99)", "Có, dropout loại bỏ hoàn toàn MIA", "Không ảnh hưởng", "Chỉ có tác dụng với gradient leakage"],
      a: 0, e: "Cảnh báo thứ 2 trong slide: dropout làm mọi chuyện tệ hơn." },
    { q: "Khung DFL + HE (CKKS) + Blockchain (Latif 2025) đạt kết quả nào trên MNIST?",
      o: ["Độ chính xác cuối 98,68%; loại 40/40 cập nhật độc hại, không loại nhầm cập nhật trung thực", "Độ chính xác 42%", "Không phát hiện được cập nhật độc hại", "Không cần thêm chi phí tính toán"],
      a: 0, e: "Đổi lại: mã hóa HE ~0,814 s/cập nhật (hơn cả thời gian huấn luyện cục bộ 0,739 s), đánh giá cập nhật 2,129 s." },
    { q: "Trong thí nghiệm DP-DFL (Aburbeian 2026), MIA trên mô hình có DP cho ROC-AUC khoảng bao nhiêu và nghĩa là gì?",
      o: ["≈ 0,5 — gần đoán ngẫu nhiên, nhưng không chứng minh MIA là bất khả thi", "≈ 1,0 — tấn công hoàn hảo", "≈ 0 — luôn đoán sai", "Không đo được"],
      a: 0, e: "AUC 0,5 = không phân biệt được thành viên/không thành viên với các tấn công đã thử." }
  ],
  essay: [
    { q: "So sánh CFL và DFL về kiến trúc, ưu điểm và rủi ro riêng tư.",
      s: "<b>CFL</b>: topology hình sao, server điều phối chọn client, phát trọng số, tổng hợp. Rủi ro: single point of failure/trust; server thấy từng cập nhật riêng.<br><b>DFL</b>: bỏ server, P2P theo đồ thị, chỉ trao đổi với hàng xóm (average-consensus hoặc optimization-based). Ưu: không có điểm lỗi đơn, phù hợp liên tổ chức. Rủi ro: mọi hàng xóm thấy cập nhật thô (mỗi node = mini-server), tấn công topology (Eclipse, Sybil), collusion không có trọng tài; Secure Aggregation không đủ khi topology thưa.<br>Kết luận: topology là một tham số riêng tư; DFL không miễn nhiễm → vẫn cần DP/HE/SecAgg/TEE." },
    { q: "Đề xuất thiết kế bảo vệ riêng tư cho liên kết các bệnh viện dùng DFL, theo workflow 6 bước của nhóm.",
      s: "1) Tài sản: bản ghi bệnh nhân, cập nhật của từng bệnh viện, mô hình cuối. 2) Đối thủ: hàng xóm tò mò (honest-but-curious), node độc hại, người ngoài truy vấn mô hình. 3) Bảo đảm: chặn suy luận (DP) + bí mật cập nhật khi tổng hợp (HE/SecAgg). 4) Vị trí lộ: cập nhật cục bộ, đường truyền, tổng hợp, mô hình công bố. 5) Đo đánh đổi: accuracy, ε/δ, thời gian, băng thông. 6) Ghi rõ giả định: ngưỡng collusion, ai giữ khóa (threshold key), TEE tin cậy.<br>Gợi ý: clip + DP tại client, tổng hợp bằng HE (CKKS) hoặc SecAgg, kiểm tra cập nhật độc hại, privacy accountant qua các vòng." }
  ]
};

/* ========================== DIFFERENTIAL PRIVACY ========================== */
BANK.dp = {
  title: "Chuyên đề · Differential Privacy (có câu tính toán)",
  short: "Differential Privacy",
  page: "quiz/dp-differential-privacy.html",
  mcq: [
    { q: "Định nghĩa ε-DP: cơ chế ngẫu nhiên M thỏa ε-DP nếu với mọi cặp dataset láng giềng x, x' và mọi tập kết quả S:",
      o: ["Pr[M(x) ∈ S] ≤ e<sup>ε</sup> · Pr[M(x') ∈ S]", "Pr[M(x) ∈ S] = Pr[M(x') ∈ S] + ε", "M(x) = M(x')", "Pr[M(x) ∈ S] ≤ ε · Pr[M(x') ∈ S]"],
      a: 0, e: "Hai “thế giới” x (có Carol) và x' (không có Carol) phải cho phân phối kết quả gần nhau, tỷ lệ tối đa e<sup>ε</sup>." },
    { q: "Hai dataset “láng giềng” (neighboring) là gì?",
      o: ["Hai dataset khác nhau đúng một đơn vị riêng tư (thường là một người)", "Hai dataset có cùng số dòng", "Hai bảng có cùng schema", "Hai dataset lưu trên cùng server"],
      a: 0, e: "Privacy unit phải định nghĩa trước: một dòng, một người hay một hộ gia đình." },
    { q: "ε nhỏ hơn thì điều gì xảy ra?",
      o: ["Riêng tư mạnh hơn, cần nhiều nhiễu hơn, độ chính xác giảm", "Riêng tư yếu hơn, ít nhiễu hơn", "Không ảnh hưởng nhiễu", "Sensitivity tăng"],
      a: 0, e: "Với Laplace b = Δ/ε: ε giảm → b tăng → nhiễu lớn." },
    { q: "ε được xác định như thế nào?",
      o: ["Được CHỌN trước khi công bố như một quyết định cân bằng privacy–utility, không tính từ dữ liệu", "Tính từ giá trị lớn nhất trong dataset", "Bằng sensitivity", "Bằng số dòng dữ liệu"],
      a: 0, e: "ε và δ là tham số chọn; Δq tính từ truy vấn + miền giá trị; nhiễu suy ra từ chúng." },
    { q: "Global sensitivity Δq của truy vấn COUNT (đếm số người thỏa điều kiện) là?", c: 1,
      o: ["1", "0", "n", "∞"],
      a: 0, e: "Thêm/bớt một người làm count thay đổi tối đa 1." },
    { q: "Truy vấn SUM(thu nhập) không giới hạn giá trị có sensitivity bao nhiêu và khắc phục thế nào?",
      o: ["Δq = ∞; clip thu nhập vào [0, B] để Δq = B", "Δq = 1; không cần làm gì", "Δq = 0; thêm nhiễu Gaussian", "Δq = n; chia cho n"],
      a: 0, e: "Một người có thể làm tổng thay đổi tùy ý → ∞. Clip vào [0, B] với B công bố trước." },
    { q: "Chọn B (ngưỡng clip) bằng thu nhập lớn nhất quan sát được trong dữ liệu có sai không?", h: 1,
      o: ["Sai — B phải chọn trước và công khai; dùng giá trị quan sát làm B tự nó làm lộ thông tin về dữ liệu", "Đúng, đó là cách chuẩn", "Đúng nếu dataset lớn", "Không quan trọng"],
      a: 0, e: "Δq tính từ truy vấn + miền cho phép, không lấy từ dataset quan sát." },
    { q: "Cơ chế Laplace cộng nhiễu với tham số scale b bằng bao nhiêu?", c: 1,
      o: ["b = Δq / ε", "b = ε / Δq", "b = Δq · ε", "b = e<sup>ε</sup>"],
      a: 0, e: "M(x) = q(x) + Lap(Δq/ε). Phương sai = 2b², độ lệch chuẩn = √2·b." },
    { q: "Vì sao cơ chế Gaussian không đạt được pure ε-DP mà cần (ε, δ)-DP?",
      o: ["Log-density của Gaussian cong nên privacy loss tăng không giới hạn ở đuôi phân phối", "Gaussian không có trung bình", "Gaussian luôn bằng 0", "Gaussian không phụ thuộc sensitivity"],
      a: 0, e: "Laplace có log-density tuyến tính từng đoạn → privacy loss bị chặn. Gaussian cần δ để bù xác suất nhỏ ở đuôi." },
    { q: "δ trong (ε, δ)-DP có ý nghĩa gì?",
      o: ["Xác suất nhỏ (cộng thêm) mà giới hạn ε có thể bị vượt; δ = 0 là pure ε-DP; thường chọn δ ≪ 1/n", "Số người trong dataset", "Độ nhạy của truy vấn", "Ngân sách tổng"],
      a: 0, e: "Pr[M(x) ∈ S] ≤ e<sup>ε</sup>·Pr[M(x') ∈ S] + δ. δ cho phép dùng Gaussian và composition tốt hơn." },
    { q: "Định lý composition tuần tự nói gì?",
      o: ["Chạy các cơ chế ε₁-DP và ε₂-DP trên cùng dữ liệu cho (ε₁ + ε₂)-DP", "ε lấy giá trị lớn nhất", "ε nhân với nhau", "Riêng tư không thay đổi"],
      a: 0, e: "Tỷ lệ xác suất nhân với nhau (e<sup>ε₁</sup>·e<sup>ε₂</sup>) → ε cộng nhau. Đúng cả khi chọn truy vấn thứ 2 sau khi thấy kết quả thứ nhất." },
    { q: "Truy vấn trên các tập con <b>rời nhau</b> của dataset (parallel composition), mỗi truy vấn ε = 0,5. Tổng chi phí riêng tư?", c: 1,
      o: ["0,5 (lấy max)", "Tổng các ε", "0", "Tích các ε"],
      a: 0, e: "Mỗi người chỉ nằm trong một tập con → chỉ chịu một lần chi phí → max εᵢ." },
    { q: "Post-processing trong DP có tính chất gì?",
      o: ["Xử lý hậu kỳ kết quả DP không làm giảm riêng tư (miễn phí), nhưng có thể làm lệch độ chính xác (ví dụ kẹp số âm về 0)", "Làm mất DP", "Tốn thêm ε", "Bắt buộc cộng thêm nhiễu"],
      a: 0, e: "Census 2020: kẹp nhiễu âm về 0 làm trung bình lệch lên (0,0,0,2,4 → 1,2 thay vì 0)." },
    { q: "k-anonymity yêu cầu gì và yếu ở đâu?",
      o: ["Mỗi bản ghi giống ít nhất k−1 bản ghi khác trên quasi-identifiers; yếu vì phụ thuộc chọn cột và vỡ khi kết hợp nhiều lần công bố", "Mỗi bản ghi được mã hóa k lần", "Cộng nhiễu Laplace k lần", "Xóa k cột"],
      a: 0, e: "Là thuộc tính của bảng, không của kẻ tấn công. Ví dụ Netflix: mọi thuộc tính đều có thể là quasi-identifier; edX: hai bản 5-anonymous chồng lên còn 1 người." },
    { q: "Theo Sweeney, tổ hợp thuộc tính nào định danh duy nhất hơn 60% dân số Mỹ?",
      o: ["ZIP + ngày sinh + giới tính", "Tên + email", "Số CMND", "Họ + nghề nghiệp"],
      a: 0, e: "Không file nào chứa tên + chẩn đoán, nhưng phép JOIN thì có → “The leak happened in the join”." },
    { q: "Hai truy vấn tổng trên S₁ = {1,2,3,4} và S₂ = {2,3,4} cho phép suy ra gì?", c: 1,
      o: ["Giá trị x₁ của người 1 (lấy hiệu)", "Không suy ra được gì", "Giá trị của mọi người", "Chỉ biết n"],
      a: 0, e: "Differencing attack: mọi người khác triệt tiêu. Chỉ giới hạn kích thước tập truy vấn là không đủ." },
    { q: "Kết quả Dinur–Nissim (2003) nói gì?",
      o: ["Trả lời quá nhiều truy vấn với sai số quá nhỏ cho phép tái dựng gần như toàn bộ dataset", "Cộng nhiễu nhỏ là đủ an toàn", "k-anonymity là tối ưu", "Không thể tấn công thống kê tổng hợp"],
      a: 0, e: "Mỗi thống kê là một ràng buộc; giải bằng integer/linear programming hoặc least squares → khôi phục bit nhạy cảm." },
    { q: "Central DP và Local DP khác nhau ở đâu?",
      o: ["Central: curator tin cậy thấy dữ liệu thô và thêm nhiễu khi công bố (utility cao); Local: mỗi người tự ngẫu nhiên hóa trước khi gửi, không cần tin collector (utility thấp hơn)", "Central không có nhiễu", "Local cần server tin cậy", "Hai mô hình giống nhau"],
      a: 0, e: "“Where the noise is added decides who must be trusted.” Demo: tại ε = 1,1, RMSE local 0,385 pp so với central 0,00247 pp." },
    { q: "Randomized response: giữ câu trả lời thật với xác suất 75%, lật với 25%. ε bằng?", c: 1,
      o: ["ln 3 ≈ 1,10", "0,75", "3", "ln 0,25"],
      a: 0, e: "Tỷ lệ khả năng xấu nhất = 0,75/0,25 = 3 → ε = ln 3 ≈ 1,10." },
    { q: "Randomized response với p = 0,75 (giữ thật). Tỷ lệ báo YES quan sát r = 45%. Ước lượng tỷ lệ YES thật θ̂?", c: 1, h: 1,
      o: ["40%", "45%", "50%", "20%"],
      a: 0, e: "r = θ·p + (1−θ)(1−p) → θ̂ = (r − (1−p)) / (2p − 1) = (0,45 − 0,25) / 0,5 = <b>0,40</b>." },
    { q: "Census Mỹ 2020 dùng ε tổng cho dữ liệu redistricting là bao nhiêu và ai chịu thiệt nhiều nhất?",
      o: ["ε = 19,61; các khu vực nhỏ và nhóm thiểu số", "ε = 0,1; thành phố lớn", "ε = 1; không ai", "ε = 1000; người giàu"],
      a: 0, e: "17,14 (persons) + 2,47 (housing) = 19,61, cao hơn nhiều khoảng sách giáo khoa ε ≤ 1. Nhiễu ±5 là 0,025% với 20.000 người nhưng 25% với 20 người." },
    { q: "Accuracy và utility khác nhau thế nào?",
      o: ["Accuracy: ước lượng DP gần giá trị thật bao nhiêu; Utility: dữ liệu còn phục vụ đúng quyết định thực tế không", "Hai khái niệm giống nhau", "Utility là ε", "Accuracy là δ"],
      a: 0, e: "Cùng sai số ±3 người: không đáng kể với khối 10.000 người nhưng có thể đổi kết luận đa số – thiểu số với khối 20 người." },
    { q: "Nếu cơ chế ε-DP với từng cá nhân, thì với một nhóm k người (group privacy) mức bảo đảm là?", c: 1,
      o: ["k·ε", "ε / k", "ε", "ε<sup>k</sup>"],
      a: 0, e: "Đi qua k dataset láng giềng liên tiếp → tỷ lệ nhân e<sup>ε</sup> k lần = e<sup>kε</sup>." },
    { q: "Tại ε = 0,1, tỷ lệ xác suất tối đa giữa hai thế giới láng giềng xấp xỉ?", c: 1,
      o: ["1,105", "0,1", "2,72", "148"],
      a: 0, e: "e<sup>0,1</sup> ≈ 1,105. (ε = 1 → 2,72; ε = 5 → 148: “Carol is easy to spot”.)" }
  ],
  gen: [
    function laplaceScale(R) {
      var d = R.pick([1, 1, 2, 5, 10]), eps = R.pick([0.1, 0.2, 0.5, 1, 2]);
      var b = d / eps, ans = R.fmt(b);
      var o = R.uniqueOpts(ans, [R.fmt(eps / d), R.fmt(d * eps), R.fmt(b * 2), R.fmt(Math.sqrt(2) * b)]);
      return { c: 1, q: "Một truy vấn có sensitivity Δq = " + d + ". Muốn đạt " + R.fmt(eps) + "-DP bằng cơ chế Laplace. Tham số scale b của nhiễu là?",
        o: o.o, a: o.a, e: "b = Δq / ε = " + d + " / " + R.fmt(eps) + " = <b>" + ans + "</b>. Nhiễu ~ Lap(0, " + ans + "), độ lệch chuẩn √2·b ≈ " + R.fmt(Math.sqrt(2) * b) + "." };
    },
    function epsFromSum(R) {
      var lo = 0, hi = R.pick([10, 20, 50, 100, 200]), bScale = R.pick([2, 4, 5, 10, 20, 25, 50]);
      var eps = hi / bScale, ans = R.fmt(eps);
      var o = R.uniqueOpts(ans, [R.fmt(bScale / hi), R.fmt(1 / bScale), R.fmt(hi * bScale), R.fmt(eps / 2)]);
      return { c: 1, h: eps >= 1 ? 0 : 1, q: "Bảng <code>DiemThi</code> chứa điểm rèn luyện mỗi sinh viên, đã được ràng buộc trong đoạn [" + lo + ", " + hi + "]. Truy vấn <code>SELECT SUM(diem) FROM DiemThi</code> được công bố bằng cơ chế Laplace với scale b = " + bScale + ". (a) Sensitivity là bao nhiêu? (b) ε đạt được là?",
        o: o.o.map(function (x) { return "Δq = " + hi + "; ε = " + x; }), a: o.a,
        e: "(a) Thêm/bớt một sinh viên làm tổng thay đổi tối đa bằng giá trị lớn nhất có thể = " + hi + " → Δq = " + hi + ".<br>(b) b = Δq/ε ⇒ ε = Δq / b = " + hi + " / " + bScale + " = <b>" + ans + "</b>." };
    },
    function meanSens(R) {
      var n = R.pick([50, 100, 200, 500, 1000]), lo = R.pick([0, 0, 18]), hi = lo + R.pick([10, 50, 100]);
      var s = (hi - lo) / n, ans = R.fmt(s);
      var o = R.uniqueOpts(ans, [R.fmt(hi - lo), R.fmt(hi / n), R.fmt(1 / n), R.fmt((hi - lo) / (n - 1) * 2)]);
      return { c: 1, h: 1, q: "Dataset có đúng n = " + n + " bản ghi (n công khai, láng giềng = thay đổi giá trị của một người). Mỗi giá trị bị ràng buộc trong [" + lo + ", " + hi + "]. Sensitivity của truy vấn AVG là?",
        o: o.o, a: o.a, e: "AVG = SUM/n. Đổi giá trị một người thay đổi SUM tối đa (" + hi + " − " + lo + ") = " + (hi - lo) + " → Δ(AVG) = " + (hi - lo) + " / " + n + " = <b>" + ans + "</b>." };
    },
    function budget(R) {
      var total = R.pick([1, 1.5, 2]), qs = R.pickN([0.1, 0.2, 0.25, 0.3, 0.35, 0.4], 3);
      var used = qs.reduce(function (s, x) { return s + x; }, 0), rem = Math.round((total - used) * 100) / 100;
      var ans = R.fmt(rem);
      var o = R.uniqueOpts(ans, [R.fmt(total), R.fmt(Math.max.apply(null, qs)), R.fmt(Math.round((total - Math.max.apply(null, qs)) * 100) / 100), R.fmt(Math.round(used * 100) / 100)]);
      return { c: 1, q: "Tổng privacy budget ε = " + R.fmt(total) + ". Đã trả lời 3 truy vấn trên cùng dữ liệu với ε lần lượt " + qs.map(R.fmt).join(", ") + ". Ngân sách còn lại (sequential composition)?",
        o: o.o, a: o.a, e: "Sequential composition: ε cộng dồn = " + qs.map(R.fmt).join(" + ") + " = " + R.fmt(Math.round(used * 100) / 100) + ". Còn lại " + R.fmt(total) + " − " + R.fmt(Math.round(used * 100) / 100) + " = <b>" + ans + "</b>" + (rem < 0 ? " (âm → đã vượt ngân sách, phải từ chối truy vấn)" : "") + "." };
    },
    function rrEps(R) {
      var p = R.pick([0.6, 0.7, 0.75, 0.8, 0.9]), ratio = p / (1 - p), eps = Math.log(ratio);
      var ans = "ln(" + R.fmt(ratio) + ") ≈ " + R.fmt(eps);
      var o = R.uniqueOpts(ans, ["ln(" + R.fmt(p) + ") ≈ " + R.fmt(Math.log(p)), R.fmt(p), R.fmt(ratio), "ln(" + R.fmt(1 / (1 - p)) + ") ≈ " + R.fmt(Math.log(1 / (1 - p)))]);
      return { c: 1, q: "Trong randomized response, mỗi người trả lời đúng sự thật với xác suất p = " + R.fmt(p) + " và nói ngược lại với xác suất " + R.fmt(1 - p) + ". Mức ε (local DP) là?",
        o: o.o, a: o.a, e: "ε = ln( p / (1−p) ) = ln(" + R.fmt(p) + " / " + R.fmt(1 - p) + ") = ln(" + R.fmt(ratio) + ") ≈ <b>" + R.fmt(eps) + "</b>." };
    },
    function rrEst(R) {
      var p = R.pick([0.75, 0.8, 0.9]), theta = R.pick([0.1, 0.2, 0.3, 0.4, 0.6]);
      var r = Math.round((theta * p + (1 - theta) * (1 - p)) * 1000) / 1000;
      var ans = R.pct(theta);
      var o = R.uniqueOpts(ans, [R.pct(r), R.pct(Math.round((r - (1 - p)) * 1000) / 1000), R.pct(Math.round(r / p * 1000) / 1000), R.pct(1 - theta)]);
      return { c: 1, h: 1, q: "Khảo sát “Bạn từng gian lận thi cử?” dùng randomized response: giữ câu trả lời thật với xác suất p = " + R.fmt(p) + ". Tỷ lệ YES nhận được là r = " + R.pct(r) + ". Ước lượng không chệch tỷ lệ YES thật?",
        o: o.o, a: o.a, e: "r = θ·p + (1−θ)(1−p) ⇒ θ̂ = (r − (1−p)) / (2p − 1) = (" + R.fmt(r) + " − " + R.fmt(1 - p) + ") / " + R.fmt(2 * p - 1) + " = <b>" + ans + "</b>." };
    },
    function countMulti(R) {
      var k = R.pick([2, 3, 5]), eps = R.pick([0.5, 1, 2]);
      var b = k / eps, ans = "Δq = " + k + ", b = " + R.fmt(b);
      var o = R.uniqueOpts(ans, ["Δq = 1, b = " + R.fmt(1 / eps), "Δq = " + k + ", b = " + R.fmt(eps / k), "Δq = 1, b = " + R.fmt(eps), "Δq = " + k + ", b = " + R.fmt(k * eps)]);
      return { c: 1, q: "Bảng <code>LuotKham</code>: mỗi bệnh nhân có <b>tối đa " + k + " lượt khám</b> (đã giới hạn). Truy vấn COUNT(*) số lượt khám được công bố với ε = " + R.fmt(eps) + " bằng Laplace. Sensitivity và scale b?",
        o: o.o, a: o.a, e: "Privacy unit là <i>một bệnh nhân</i>; bỏ một bệnh nhân làm COUNT giảm tối đa " + k + " → Δq = " + k + ". b = Δq/ε = " + k + "/" + R.fmt(eps) + " = <b>" + R.fmt(b) + "</b>." };
    },
    function ratioEps(R) {
      var eps = R.pick([0.1, 0.5, 1, 2, 3]), v = Math.exp(eps);
      var ans = R.fmt(v);
      var o = R.uniqueOpts(ans, [R.fmt(eps), R.fmt(1 + eps / 10), R.fmt(Math.exp(eps / 2)), R.fmt(Math.exp(eps * 2))]);
      return { c: 1, q: "Với cơ chế " + R.fmt(eps) + "-DP, một kết quả có thể có xác suất xuất hiện tối đa gấp bao nhiêu lần giữa hai thế giới láng giềng?",
        o: o.o, a: o.a, e: "Tỷ lệ tối đa = e<sup>ε</sup> = e<sup>" + R.fmt(eps) + "</sup> ≈ <b>" + ans + "</b>." };
    },
    function laplaceTail(R) {
      var b = R.pick([1, 2, 5, 10]), t = b * R.pick([1, 2, 3]);
      var p = Math.exp(-t / b), ans = R.pct(p);
      var o = R.uniqueOpts(ans, [R.pct(Math.exp(-t / b) / 2), R.pct(1 - p), R.pct(Math.exp(-b / t)), R.pct(t / b / 10)]);
      return { c: 1, h: 1, q: "Nhiễu Laplace Lap(0, b) với b = " + b + ". Xác suất để |nhiễu| > " + t + " là bao nhiêu? (Gợi ý: Pr[|Y| > t] = e<sup>−t/b</sup>)",
        o: o.o, a: o.a, e: "Pr[|Y| > t] = e<sup>−t/b</sup> = e<sup>−" + t + "/" + b + "</sup> = e<sup>−" + (t / b) + "</sup> ≈ <b>" + ans + "</b>." };
    }
  ],
  essay: [
    { q: "Bảng <code>NhanVien(id, phong, luong)</code>, lương được clip vào [0, 50] (triệu đồng). Công bố (1) COUNT nhân viên phòng IT với ε₁ = 0,5 và (2) SUM lương phòng IT với ε₂ = 1. Tính sensitivity, scale Laplace của từng truy vấn và tổng ε. Nếu ngân sách ε = 2, còn bao nhiêu?",
      s: "(1) COUNT: Δ = 1 → b₁ = 1/0,5 = <b>2</b>.<br>(2) SUM với lương ∈ [0, 50]: Δ = 50 → b₂ = 50/1 = <b>50</b>.<br>Hai truy vấn trên cùng dữ liệu → sequential composition: ε = 0,5 + 1 = <b>1,5</b>. Ngân sách còn 2 − 1,5 = <b>0,5</b>.<br>Nếu muốn AVG = SUM/COUNT: đây là post-processing của hai kết quả DP → không tốn thêm ε." },
    { q: "Giải thích vì sao k-anonymity thất bại nhưng DP chịu được composition. Cho ví dụ.",
      s: "k-anonymity là thuộc tính <i>của bảng</i>: mỗi bản ghi lẫn trong nhóm ≥ k theo quasi-identifier. Mỗi lần công bố kiểm tra riêng lẻ; chồng hai bản 5-anonymous (edX: tổ hợp khóa học và nhân khẩu học + 1 khóa) có thể thu giao về 1 người. Ngoài ra không có cột nào là “không phải quasi-identifier” (Netflix: lịch sử đánh giá đủ định danh).<br>DP là thuộc tính <i>của cơ chế</i>: mỗi lần công bố có giới hạn tỷ lệ e<sup>εᵢ</sup>; các tỷ lệ nhân lại nên ε cộng: 0,5 + 0,3 = 0,8 → tổng mất mát biết trước, bất kể kẻ tấn công có thêm dữ liệu phụ gì." },
    { q: "Randomized response với đồng xu: tung đồng xu, ngửa → trả lời thật; sấp → tung lần nữa, ngửa trả lời YES, sấp trả lời NO. Tính P(YES | thật YES), P(YES | thật NO), ε, và công thức ước lượng.",
      s: "P(YES | YES) = 1/2 + 1/2·1/2 = <b>3/4</b>. P(YES | NO) = 1/2·1/2 = <b>1/4</b>.<br>ε = ln( (3/4) / (1/4) ) = <b>ln 3 ≈ 1,10</b> (cũng là tỷ lệ cho câu trả lời NO).<br>Gọi r = tỷ lệ YES nhận được: r = 3/4·θ + 1/4·(1−θ) = 1/4 + θ/2 → θ̂ = 2r − 1/2 = (r − 0,25)/0,5. Ví dụ r = 45% → θ̂ = 40%.<br>Mỗi câu trả lời đều có thể chối (plausible deniability); cần nhiều người để ước lượng chính xác: N = 10.000 thì SD ≈ 0,87 điểm %." },
    { q: "So sánh cơ chế Laplace và Gaussian (công thức, loại DP đạt được, khi nào dùng).",
      s: "<b>Laplace</b>: M(x) = q(x) + Lap(Δ₁/ε), Δ₁ là L1-sensitivity; đạt pure ε-DP (δ = 0); log-density tuyến tính → privacy loss bị chặn.<br><b>Gaussian</b>: M(x) = q(x) + N(0, σ²), σ ≥ Δ₂·√(2 ln(1,25/δ)) / ε (ε &lt; 1), Δ₂ là L2-sensitivity; đạt (ε, δ)-DP; đuôi mỏng hơn, composition tốt hơn (RDP, zCDP), hay dùng trong DP-SGD và vector nhiều chiều.<br>Chọn Laplace cho truy vấn đơn, đếm, cần bảo đảm thuần; Gaussian cho nhiều chiều / huấn luyện mô hình." }
  ]
};

/* ========================== HOMOMORPHIC ENCRYPTION ========================== */
BANK.he = {
  title: "Chuyên đề · Homomorphic Encryption (có câu vận dụng)",
  short: "Homomorphic Encryption",
  page: "quiz/he-homomorphic-encryption.html",
  mcq: [
    { q: "Mã hóa đồng hình (HE) là gì?",
      o: ["Cho phép tính toán trực tiếp trên bản mã; giải mã kết quả trùng với phép toán trên bản rõ: Dec(Enc(a) ⊛ Enc(b)) = a ∘ b", "Mã hóa hai lần với hai khóa", "Băm dữ liệu trước khi lưu", "Mã hóa chỉ khi lưu trữ"],
      a: 0, e: "Server tính được nhưng không có sk → không đọc được dữ liệu." },
    { q: "Khoảng trống mà HE lấp vào so với TDE (mã hóa khi lưu) và TLS (mã hóa khi truyền) là gì?",
      o: ["Dữ liệu đang được xử lý (data in use)", "Dữ liệu khi sao lưu", "Dữ liệu trong email", "Dữ liệu đã xóa"],
      a: 0, e: "TDE vẫn phải giải mã vào RAM để tính SUM; TLS để server thấy dữ liệu rõ. HE bảo vệ cả 3 trạng thái: lưu trữ, truyền, xử lý." },
    { q: "Hệ mã PHE nào có tính đồng hình <b>cộng</b>?",
      o: ["Paillier", "RSA", "ElGamal (bản gốc)", "Goldwasser–Micali"],
      a: 0, e: "Paillier: cộng. RSA, ElGamal: nhân. Goldwasser–Micali: XOR trên bit." },
    { q: "Trong Paillier, phép nào trên bản mã tương ứng với phép <b>cộng</b> bản rõ?",
      o: ["Nhân hai bản mã modulo n²: Enc(m₁)·Enc(m₂) mod n² = Enc(m₁ + m₂)", "Cộng hai bản mã", "XOR hai bản mã", "Chia hai bản mã"],
      a: 0, e: "Ngoài ra Enc(m)<sup>k</sup> mod n² = Enc(k·m) — nhân bản rõ với hằng số. CryptDB dùng Paillier cho SUM." },
    { q: "Vì sao PHE không tính được SUM(Luong × HeSo) khi cả hai cột đều mã hóa?",
      o: ["Vì PHE chỉ hỗ trợ một loại phép toán (cộng HOẶC nhân)", "Vì PHE quá chậm", "Vì PHE không có khóa công khai", "Vì SQL không hỗ trợ"],
      a: 0, e: "Cần cả nhân (Luong × HeSo) lẫn cộng (SUM) → cần SHE/FHE." },
    { q: "SHE (Somewhat HE) khác FHE thế nào?",
      o: ["SHE hỗ trợ cộng và nhân nhưng giới hạn số tầng nhân; FHE không giới hạn nhờ bootstrapping", "SHE chỉ cộng; FHE chỉ nhân", "SHE nhanh hơn PHE", "FHE không có nhiễu"],
      a: 0, e: "Ví dụ SHE: BGN (2005) — cộng không giới hạn + 1 phép nhân. “FHE hiện đại = SHE + bootstrapping”." },
    { q: "Bootstrapping trong HE có chức năng gì?",
      o: ["“Làm mới” bản mã bằng cách đánh giá mạch giải mã một cách đồng hình, giảm nhiễu để tiếp tục tính toán không giới hạn", "Sinh cặp khóa mới", "Nén bản mã", "Giải mã dữ liệu tại server"],
      a: 0, e: "Gentry 2009. Nhiễu tăng sau mỗi phép tính (nhân tăng rất nhanh); vượt ngưỡng sẽ giải mã sai. Bootstrapping đắt (2011: ~30 phút/bit; 2021: 18 s cho 32.768 số trên CPU). Lưu ý: với CKKS, bootstrapping không phục hồi độ chính xác đã mất." },
    { q: "Ai đề xuất lược đồ FHE đầu tiên và vào năm nào?",
      o: ["Craig Gentry, 2009 (ideal lattices + bootstrapping)", "Rivest–Shamir–Adleman, 1978", "Paillier, 1999", "Diffie–Hellman, 1976"],
      a: 0, e: "Ý tưởng “privacy homomorphisms” từ Rivest, Adleman & Dertouzos 1978; FHE khả thi đầu tiên: Gentry STOC 2009." },
    { q: "Điểm khác biệt cốt lõi giữa BFV/BGV và CKKS?",
      o: ["BFV/BGV: số nguyên modulo t, kết quả chính xác; CKKS: số thực/phức, kết quả gần đúng", "BFV/BGV: số thực; CKKS: số nguyên", "CKKS không hỗ trợ nhân", "BFV không dùng lattice"],
      a: 0, e: "Chọn lược đồ theo kiểu dữ liệu và yêu cầu độ chính xác." },
    { q: "Hệ thống e-voting cần cộng phiếu (0/1) một cách chính xác mà không lộ phiếu từng người. Lựa chọn HE phù hợp?",
      o: ["HE cộng chính xác trên số nguyên: Paillier (PHE) hoặc BFV/BGV", "CKKS vì làm việc với số thực", "RSA vì đồng hình nhân", "Không cần HE, dùng TLS là đủ"],
      a: 0, e: "Kiểm phiếu chỉ cần tổng chính xác → đồng hình cộng; PHE cộng (Paillier) nhanh, gọn — bảng so sánh trong slide ghi ứng dụng của PHE là “CryptDB, bầu cử điện tử”; nếu cần FHE thì BFV/BGV (exact). CKKS cho kết quả gần đúng → không phù hợp đếm phiếu." },
    { q: "Muốn huấn luyện/suy luận mô hình Machine Learning trên dữ liệu bệnh án đã mã hóa, nên dùng lược đồ nào?",
      o: ["CKKS", "BGV", "Paillier", "Goldwasser–Micali"],
      a: 0, e: "ML làm việc với số thực, chấp nhận sai số nhỏ, nhiều phép nhân ma trận → CKKS (ví dụ hồi quy logistic iDASH 2017, CryptoNets, HE cho Transformer)." },
    { q: "Ngân hàng cần tính tổng số dư (số nguyên, đơn vị đồng) và lãi theo công thức đa thức, yêu cầu kết quả CHÍNH XÁC tuyệt đối. Chọn?",
      o: ["BFV hoặc BGV", "CKKS", "RSA", "ElGamal"],
      a: 0, e: "Cần cả cộng và nhân, kết quả chính xác trên số nguyên → BFV/BGV." },
    { q: "Trong BFV, với m = 7, Δ = 100, nhiễu e = 3: giá trị trung gian khi giải mã là 703. Khôi phục m bằng cách nào?", c: 1,
      o: ["round(703 / 100) = 7 (scale xuống và làm tròn)", "703 mod 17 = 6", "703 − 100 = 603", "703 / 3 ≈ 234"],
      a: 0, e: "BFV mã hóa m ở bit cao: Δ·m + e → chia Δ và làm tròn. BGV mã hóa m + t·e → lấy mod t." },
    { q: "Trong BGV với t = 17, m = 7, e = 3: giá trị trung gian m + t·e = 58. Khôi phục m?", c: 1,
      o: ["58 mod 17 = 7", "round(58/17) = 3", "58 − 3 = 55", "58 / 7 ≈ 8"],
      a: 0, e: "BGV đặt m ở bit thấp, nhiễu nhân với t → lấy mod t loại nhiễu." },
    { q: "Relinearization trong BFV/BGV làm gì?",
      o: ["Giảm số thành phần bản mã sau phép nhân từ 3 về 2", "Tăng nhiễu", "Đổi từ số nguyên sang số thực", "Sinh khóa bí mật"],
      a: 0, e: "(b₁ + a₁s)(b₂ + a₂s) = d₀ + d₁s + d₂s² → cần evaluation key đưa về dạng 2 thành phần. Modulus switching quản lý nhiễu; bootstrapping làm mới bản mã." },
    { q: "Rescaling trong CKKS có tác dụng gì?",
      o: ["Sau phép nhân scale thành Δ², chia cho qᵢ ≈ Δ để đưa scale về Δ; mỗi lần tiêu thụ một level", "Tăng độ chính xác vô hạn", "Chuyển sang số nguyên", "Giải mã một phần"],
      a: 0, e: "Ví dụ 1,25 × 2,40 ≈ 3,00 — sai lệch ở các chữ số rất nhỏ." },
    { q: "“Leveled FHE” nghĩa là gì?",
      o: ["Biết trước độ sâu mạch cần tính nên chọn tham số đủ lớn, không cần bootstrapping", "FHE có nhiều mức khóa", "FHE chỉ cho phép cộng", "FHE dùng cho nhiều người dùng"],
      a: 0, e: "Ví dụ face matching: tích vô hướng chỉ cần 1 tầng nhân → leveled HE là đủ." },
    { q: "Packing (SIMD/batching) cho phép gì?",
      o: ["Gói nhiều giá trị vào các slot của một bản mã và tính song song theo từng slot", "Nén khóa công khai", "Giảm nhiễu về 0", "Mã hóa theo từng bit"],
      a: 0, e: "[2,3,4] × [5,6,7] = [10,18,28]; với BFV t = 17 → [10, 1, 11]." },
    { q: "Vì sao CKKS/BFV/BGV được coi là kháng lượng tử, còn RSA/Paillier thì không?", h: 1,
      o: ["Chúng dựa trên Ring-LWE (lattice + nhiễu) — chưa có thuật toán lượng tử hiệu quả; RSA/Paillier dựa trên phân tích thừa số bị thuật toán Shor phá", "Vì bản mã lớn hơn", "Vì chúng dùng AES", "Vì chúng không có khóa công khai"],
      a: 0, e: "b = a·s + e (mod q): không có e thì khử Gauss tìm ra s; có nhiễu nhỏ thành bài toán lattice khó. Cùng họ với NIST ML-KEM (FIPS 203)." },
    { q: "Hàm phi tuyến như ReLU, sigmoid, softmax được xử lý thế nào trong HE?",
      o: ["Xấp xỉ bằng đa thức (ví dụ CryptoNets thay ReLU bằng x²; σ(z) ≈ 0,5 + 0,150z − 0,0016z³)", "Tính trực tiếp như bản rõ", "Giải mã rồi tính", "Bỏ qua"],
      a: 0, e: "HE chỉ có cộng và nhân → mọi hàm phải là đa thức." },
    { q: "Tính x⁸ trên bản mã cần độ sâu nhân (multiplicative depth) tối thiểu là?", c: 1, h: 1,
      o: ["3", "7", "8", "1"],
      a: 0, e: "Bình phương liên tiếp: x² (depth 1) → x⁴ (depth 2) → x⁸ (depth 3). Độ sâu = ⌈log₂ 8⌉ = 3; nhân tuần tự 7 lần sẽ tốn depth 7." },
    { q: "Textbook RSA có đồng hình nhân nhưng vì sao không an toàn cho dữ liệu thật?",
      o: ["Vì là mã tất định: Enc(10) luôn ra cùng bản mã, kẻ tấn công so sánh được", "Vì không có khóa", "Vì quá nhanh", "Vì chỉ mã được số chẵn"],
      a: 0, e: "HE thực tế (Paillier, BFV, CKKS) là xác suất (probabilistic) — cùng bản rõ cho nhiều bản mã khác nhau." },
    { q: "Trong mô hình truy vấn trên bản mã (CryptDB), cột PhongBan được mã hóa tất định (deterministic) để làm gì?",
      o: ["So sánh bằng trong mệnh đề WHERE (PhongBan = 'IT')", "Tính SUM", "Tính trung bình", "Ký số"],
      a: 0, e: "Cột Luong dùng Paillier (HOM_SUM); cột PhongBan dùng mã tất định cho phép so sánh bằng." },
    { q: "Trong quy trình HE, server dùng khóa nào để tính toán trên bản mã?",
      o: ["Evaluation key (evk) — server không có và không cần secret key", "Secret key sk", "Khóa AES của client", "Không cần khóa nào cho mọi phép"],
      a: 0, e: "KeyGen sinh pk, sk, evk; client giữ sk, Enc bằng pk, server Eval bằng evk, client Dec bằng sk." },
    { q: "Lược đồ FHE nào nổi bật với bootstrapping rất nhanh (&lt; 0,1 s) trên từng bit, hợp cho phép so sánh/mạch Boolean?",
      o: ["TFHE", "CKKS", "Paillier", "BGN"],
      a: 0, e: "TFHE (Chillotti et al., ASIACRYPT 2016)." }
  ],
  gen: [
    function rsaToy(R) {
      var sets = [{ p: 7, q: 13, e: 5 }, { p: 5, q: 11, e: 3 }, { p: 11, q: 13, e: 7 }];
      var S = R.pick(sets), n = S.p * S.q;
      var a = R.pick([2, 3, 4]), b = R.pick([2, 3, 5]);
      while (a * b >= n) b = 2;
      var ca = R.modpow(a, S.e, n), cb = R.modpow(b, S.e, n), prod = (ca * cb) % n;
      var ans = String(a * b);
      var o = R.uniqueOpts(ans, [String(a + b), String(prod), String((a * b) % 7 + 1), String(ca + cb)]);
      return { c: 1, q: "Dùng RSA đồ chơi n = " + S.p + "·" + S.q + " = " + n + ", e = " + S.e + ". Client gửi Enc(" + a + ") = " + ca + " và Enc(" + b + ") = " + cb + ". Server nhân hai bản mã: " + ca + "·" + cb + " mod " + n + " = " + prod + ". Client giải mã " + prod + " được giá trị nào?",
        o: o.o, a: o.a, e: "RSA đồng hình nhân: Enc(a)·Enc(b) = a<sup>e</sup>b<sup>e</sup> = (ab)<sup>e</sup> = Enc(a·b) (mod n). Vậy Dec(" + prod + ") = " + a + "·" + b + " = <b>" + ans + "</b>. Server không biết " + a + ", " + b + " hay " + ans + "." };
    },
    function paillierSum(R) {
      var vals = R.pickN([12, 15, 18, 20, 25, 30, 7, 9], 3), k = R.pick([2, 3, 10]);
      var sum = vals.reduce(function (s, x) { return s + x; }, 0);
      var ans = String(sum * k);
      var o = R.uniqueOpts(ans, [String(sum), String(sum + k), String(vals[0] * vals[1] * vals[2]), String(sum * k * k)]);
      return { c: 1, h: 1, q: "Cột Luong (triệu đồng) mã hóa bằng Paillier: c₁ = Enc(" + vals[0] + "), c₂ = Enc(" + vals[1] + "), c₃ = Enc(" + vals[2] + "). Server tính C = (c₁·c₂·c₃)<sup>" + k + "</sup> mod n². Client giải mã C được?",
        o: o.o, a: o.a, e: "Nhân bản mã ⇒ cộng bản rõ: c₁·c₂·c₃ = Enc(" + vals.join(" + ") + ") = Enc(" + sum + "). Lũy thừa k ⇒ nhân với hằng: Enc(" + sum + ")<sup>" + k + "</sup> = Enc(" + k + "·" + sum + ") = Enc(<b>" + ans + "</b>)." };
    },
    function bfvDecode(R) {
      var m = R.pick([3, 5, 6, 7, 9, 11]), delta = R.pick([100, 1000]), e = R.pick([2, 3, 4, -3, -2]);
      var v = delta * m + e, ans = String(m);
      var o = R.uniqueOpts(ans, [String(m + 1), String(v % 17), String(Math.floor(v / (delta + 10))), String(e)]);
      return { c: 1, q: "BFV với Δ = " + delta + ". Khi giải mã thu được giá trị trung gian Δ·m + e = " + v + " (|e| nhỏ). Thông điệp m là?",
        o: o.o, a: o.a, e: "BFV: m = round(" + v + " / " + delta + ") = round(" + R.fmt(v / delta) + ") = <b>" + m + "</b>. Nhiễu e = " + e + " bị loại nhờ làm tròn (cần |e| &lt; Δ/2)." };
    },
    function bgvDecode(R) {
      var t = R.pick([17, 13, 19]), m = R.pick([2, 4, 5, 7, 9]), e = R.pick([2, 3, 4]);
      var v = m + t * e, ans = String(m);
      var o = R.uniqueOpts(ans, [String(e), String(Math.round(v / t)), String(v - t), String((v + 1) % t)]);
      return { c: 1, q: "BGV với modulus bản rõ t = " + t + ". Giá trị trung gian khi giải mã là m + t·e = " + v + ". Thông điệp m là?",
        o: o.o, a: o.a, e: "BGV: m = " + v + " mod " + t + " = <b>" + m + "</b> (nhiễu t·e = " + t * e + " bị loại khi lấy mod t)." };
    },
    function simd(R) {
      var t = 17, A = [R.pick([2, 3, 4]), R.pick([3, 5, 6]), R.pick([4, 6, 7])], B = [R.pick([5, 6]), R.pick([6, 7]), R.pick([7, 8])];
      var P = A.map(function (x, i) { return x * B[i]; }), M = P.map(function (x) { return x % t; });
      var ans = "[" + M.join(", ") + "]";
      var o = R.uniqueOpts(ans, ["[" + P.join(", ") + "]", "[" + A.map(function (x, i) { return (x + B[i]) % t; }).join(", ") + "]", "[" + M.slice().reverse().join(", ") + "]", "[" + P.map(function (x) { return x % 16; }).join(", ") + "]"]);
      return { c: 1, q: "BFV với t = 17, packing 3 slot: Enc([" + A.join(", ") + "]) × Enc([" + B.join(", ") + "]) (nhân theo từng slot). Giải mã được?",
        o: o.o, a: o.a, e: "Nhân từng slot: [" + P.join(", ") + "], rồi lấy mod 17: <b>" + ans + "</b>. (CKKS sẽ cho kết quả gần đúng thay vì modulo.)" };
    },
    function depth(R) {
      var k = R.pick([4, 8, 16, 32]), d = Math.round(Math.log(k) / Math.log(2));
      var ans = String(d);
      var o = R.uniqueOpts(ans, [String(k - 1), String(k), String(d + 1), String(k / 2)]);
      return { c: 1, q: "Muốn tính x<sup>" + k + "</sup> trên bản mã. Độ sâu nhân (multiplicative depth) tối thiểu là?",
        o: o.o, a: o.a, e: "Bình phương liên tiếp: mỗi tầng nhân đôi số mũ → depth = log₂ " + k + " = <b>" + d + "</b>. Nhân tuần tự x·x·…·x cần depth " + (k - 1) + " → tốn nhiễu hơn nhiều." };
    }
  ],
  essay: [
    { q: "So sánh PHE, SHE và FHE (phép toán, hiệu năng, kích thước bản mã, ví dụ, câu SQL phù hợp).",
      s: "<table><tr><th>Tiêu chí</th><th>PHE</th><th>SHE</th><th>FHE</th></tr><tr><td>Phép toán</td><td>Chỉ cộng HOẶC nhân</td><td>Cộng + nhân, giới hạn độ sâu</td><td>Cộng + nhân không giới hạn</td></tr><tr><td>Hiệu năng</td><td>Nhanh nhất</td><td>Trung bình</td><td>Chậm nhất (bootstrapping)</td></tr><tr><td>Bản mã</td><td>Nhỏ</td><td>Lớn</td><td>Rất lớn</td></tr><tr><td>Ví dụ</td><td>Paillier (+), RSA/ElGamal (×), GM (XOR)</td><td>BGN; BGV/BFV chưa bootstrap</td><td>Gentry, BGV, BFV, CKKS, TFHE</td></tr><tr><td>SQL</td><td>SUM, COUNT, AVG</td><td>SUM(Luong×HeSo), phương sai</td><td>Truy vấn tùy ý (lý thuyết)</td></tr><tr><td>Ứng dụng</td><td>CryptDB, e-voting</td><td>Thống kê, ML đơn giản</td><td>AI/ML riêng tư</td></tr></table>Đánh đổi: càng nhiều phép toán càng chậm — chọn lược đồ theo câu truy vấn cần hỗ trợ." },
    { q: "Với mỗi hệ thống sau, chọn lược đồ HE và giải thích: (a) e-voting, (b) dự đoán nghỉ việc bằng hồi quy logistic trên cloud, (c) tính tổng lương phòng ban trong CryptDB, (d) so khớp khuôn mặt trên cloud, (e) tính lãi chính xác trên số dư nguyên.",
      s: "(a) <b>Paillier</b> (PHE cộng) hoặc BFV/BGV: chỉ cần cộng phiếu chính xác; nhanh, gọn.<br>(b) <b>CKKS</b>: số thực, chấp nhận sai số; z = w·x + b rồi xấp xỉ sigmoid bằng đa thức bậc 3; packing mỗi cột một bản mã.<br>(c) <b>Paillier</b>: CryptDB dùng Paillier cho SUM; cột PhongBan mã tất định để so sánh bằng.<br>(d) <b>CKKS</b> (leveled): cosine của embedding chuẩn hóa = tích vô hướng, 1 tầng nhân, không cần bootstrapping.<br>(e) <b>BFV/BGV</b>: cần cả cộng và nhân với kết quả chính xác trên số nguyên." },
    { q: "Giải thích nhiễu trong HE dựa trên lattice: vì sao có nhiễu, nhiễu tăng thế nào, và ba kỹ thuật quản lý nhiễu.",
      s: "Bản mã Ring-LWE: b = −a·s + m + e (mod q); nhiễu e nhỏ làm bài toán tìm s khó (kể cả với máy lượng tử) — không có e thì khử Gauss tìm ra s.<br>Cộng hai bản mã: nhiễu cộng (tăng chậm). Nhân: nhiễu nhân với nhau (tăng rất nhanh) và bản mã thành 3 thành phần. Nhiễu vượt ngưỡng → giải mã sai.<br>Quản lý: (1) <b>Relinearization</b> đưa bản mã 3 → 2 thành phần; (2) <b>Modulus switching</b> (BGV/BFV) / <b>Rescaling</b> (CKKS) chuyển xuống modulus nhỏ hơn, giữ nhiễu tương đối nhỏ, mỗi lần tiêu tốn một level; (3) <b>Bootstrapping</b> làm mới bản mã để tính tiếp không giới hạn. Leveled HE: biết trước depth → bỏ bootstrapping." },
    { q: "Thực hiện Paillier đồ chơi: p = 5, q = 7, g = n + 1, λ = lcm(4, 6) = 12. Mã hóa m₁ = 4 (r = 2), m₂ = 9 (r = 3); nhân hai bản mã và giải mã.",
      s: "n = 35, n² = 1225. μ = (L(g<sup>λ</sup> mod n²))<sup>−1</sup> mod n với L(u) = (u−1)/n. g<sup>12</sup> = (1+n)<sup>12</sup> ≡ 1 + 12n = 421 (mod n²) → L = 12 → μ = 12<sup>−1</sup> mod 35 = <b>3</b> (12·3 = 36 ≡ 1).<br>Enc(m) = g<sup>m</sup>·r<sup>n</sup> mod n²: c₁ = Enc(4; r=2) = <b>88</b>, c₂ = Enc(9; r=3) = <b>712</b>.<br>C = c₁·c₂ mod 1225 = 62656 mod 1225 = <b>181</b>.<br>Dec: L(181<sup>12</sup> mod 1225)·μ mod 35 = <b>13</b> = 4 + 9 ✓. Server chỉ thấy 88, 712, 181." }
  ]
};
