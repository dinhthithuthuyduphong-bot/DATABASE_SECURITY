# DATABASE_SECURITY — Ôn thi cuối kỳ Bảo mật Cơ sở dữ liệu (CO5157)

Tài liệu ôn tập cho môn Bảo mật CSDL (TS. Nguyễn Thị Ái Thảo): slide bài giảng, slide các nhóm thuyết trình và một **trang web ôn tập tương tác** (HTML, chạy trực tiếp trên trình duyệt, không cần cài đặt).

## Trang web ôn tập

| File | Nội dung |
|---|---|
| [`index.html`](index.html) | **Lý thuyết** đầy đủ bằng tiếng Việt cho 10 phần thi, công thức giải thích từng ký hiệu, hình minh họa và ô tính toán tương tác (chmod, RSA, Bell-LaPadula, FAR/FRR, trust score, Laplace, privacy budget, randomized response, Paillier, BFV/BGV). Cuối trang có **bảng công thức tổng hợp**. |
| [`quiz/`](quiz/) | 10 trang con, mỗi chương một trang: **trắc nghiệm lý thuyết** + **tự luận/bài tập**. Làm xong bấm **OK** → hiện đáp án và lời giải chi tiết. Trang DP, HE, Biometrics có câu tính toán sinh số liệu ngẫu nhiên mỗi lần làm lại. |
| [`de-thi-thu.html`](de-thi-thu.html) | **Đề thi thử 50 câu** mô phỏng đúng mô tả của cô: 50 câu trắc nghiệm, 5 câu khó, rải đều các phần, DP/HE nhiều câu hơn; có đồng hồ, chấm điểm, thống kê theo phần, lời giải từng câu. Mỗi lần bấm “Tạo đề mới” ra một đề khác. |
| `assets/` | CSS và JavaScript dùng chung (ngân hàng câu hỏi `bank-core.js`, `bank-topics.js`; engine `quiz.js`). |

**Cách mở:** tải repo về (Code → Download ZIP) rồi mở `index.html` bằng trình duyệt. Hoặc bật GitHub Pages (Settings → Pages → Deploy from branch `main`, thư mục `/root`) để có link web.

Danh sách trang luyện tập: [Chương 1](quiz/ch1-security-architecture.html) · [Chương 2](quiz/ch2-authentication.html) · [Chương 3](quiz/ch3-cryptography.html) · [Access Control](quiz/ac-access-control.html) · [Biometrics](quiz/bio-biometrics.html) · [Continuous Auth](quiz/ca-continuous-authentication.html) · [IFC](quiz/ifc-information-flow-control.html) · [Privacy-Preserving FL](quiz/dfl-federated-learning.html) · [Differential Privacy](quiz/dp-differential-privacy.html) · [Homomorphic Encryption](quiz/he-homomorphic-encryption.html)

---

## Cấu trúc đề thi (theo lời cô dặn)

- **50 câu, hoàn toàn trắc nghiệm**, chỉ **5 câu khó**. Câu lạ thì suy luận logic.
- Nội dung rải đều qua:
  - **4 phần lý thuyết cô giảng**: (1) Security/System Architecture, (2) Identification & Authentication, (3) Cryptography/Encryption, (4) Access Control — phần 4 cô chưa giảng nên hỏi rất đơn giản: chỉ cần phân biệt **DAC = điều khiển truy cập theo quyền** và **MAC = điều khiển truy cập có gắn nhãn**.
  - **6 chủ đề thuyết trình (topic presentation)**: Biometrics, Continuous Authentication (~3–4 câu), Information Flow Control, Privacy-Preserving Federated Learning, **Differential Privacy**, **Homomorphic Encryption**. Mỗi chủ đề khoảng 3–4 câu, riêng **DP và HE nhiều hơn** và có câu **tính toán/vận dụng**.
- **Không hỏi** phần paper presentation năm nay.

Ma trận **do mình ước lượng** cho đề thi thử (cô chỉ nói 50 câu, 5 câu khó, rải đều, DP/HE nhiều hơn, mỗi chủ đề khác ~3–4 câu; số câu từng phần dưới đây không phải con số của cô): Ch1 5 · Ch2 5 · Ch3 5 · AC 3 · Biometrics 3 · CA 3 · IFC 4 · DFL 4 · **DP 9** · **HE 9** = 50 (5 câu khó: 2 DP, 2 HE, 1 phần khác).

### Trọng tâm Homomorphic Encryption
- Phân biệt **traditional HE (PHE)**: RSA, ElGamal (nhân), Paillier (cộng), Goldwasser–Micali (XOR) với **SHE** (giới hạn độ sâu, ví dụ BGN) và **FHE hiện đại**: **BGV, BFV** (số nguyên mod t, kết quả **chính xác**) và **CKKS** (số thực, kết quả **gần đúng**).
- **Chọn lược đồ cho hệ thống**: e-voting (chỉ cộng phiếu, cần chính xác) → Paillier hoặc BFV/BGV; **Machine Learning** riêng tư → **CKKS**; tiền/số dư cần chính xác → BFV/BGV; so khớp khuôn mặt (tích vô hướng số thực) → CKKS.
- **Bootstrapping**: “làm mới” bản mã bằng cách đánh giá đồng hình mạch giải mã → giảm nhiễu để tính tiếp **không giới hạn** (biến SHE thành FHE, Gentry 2009); rất tốn thời gian.
- Nhiễu (Ring-LWE), relinearization, modulus switching, rescaling (CKKS), leveled FHE, packing/SIMD, kháng lượng tử.

### Trọng tâm Differential Privacy
- Ý nghĩa **ε** (nhỏ → riêng tư mạnh → nhiều nhiễu; chọn trước, không tính từ dữ liệu) và **δ** (khe hở xác suất rất nhỏ; δ = 0 là pure ε-DP).
- Dạng bài: cho dataset có ràng buộc → tính **sensitivity** → dùng **Laplace mechanism** tính ε hoặc scale b.

## Công thức cần thuộc

| Chủ đề | Công thức |
|---|---|
| ε-DP | Pr[M(x) ∈ S] ≤ e^ε · Pr[M(x′) ∈ S] (+ δ với (ε, δ)-DP) |
| Sensitivity | COUNT: 1 · SUM với giá trị ∈ [0, B]: B · AVG (n công khai, giá trị ∈ [a, b]): (b − a)/n · mỗi người tối đa k dòng: k |
| Laplace | b = Δq / ε ⇔ ε = Δq / b; Var = 2b²; Pr[\|Y\| > t] = e^(−t/b) |
| Gaussian | σ ≥ Δ₂ · √(2 ln(1,25/δ)) / ε → (ε, δ)-DP |
| Composition | tuần tự: Σεᵢ · song song (tập rời nhau): max εᵢ · nhóm k người: kε · post-processing không tốn ε |
| Randomized response | ε = ln(p/(1 − p)) (p = 0,75 → ln 3 ≈ 1,10); θ̂ = (r − (1 − p)) / (2p − 1) |
| HE | Dec(Enc(a) ⊛ Enc(b)) = a ∘ b; RSA: Enc(a)·Enc(b) = Enc(ab); Paillier: Enc(a)·Enc(b) = Enc(a + b), Enc(a)^k = Enc(ka) |
| BFV / BGV | BFV: m = round((Δm + e)/Δ) · BGV: m = (m + t·e) mod t |
| Độ sâu nhân | x^k cần ⌈log₂ k⌉ tầng nhân |
| RSA | n = pq, φ = (p−1)(q−1), d = e⁻¹ mod φ, c = m^e mod n, m = c^d mod n |
| chmod | chữ số = 4r + 2w + 1x (owner–group–others) |
| FAR / FRR | FAR = impostor có S ≥ τ / N_imp; FRR = genuine có S < τ / N_gen; EER khi FAR = FRR |
| Continuous Auth | S = Σ wᵢ·Sᵢ − Penalty; R = 100 − S (< 30 xanh, 30–70 vàng, ≥ 70 đỏ) |
| BLP / Biba | BLP: no read up, no write down · Biba: no read down, no write up |

## Tóm tắt từng phần

**Chương 1 – Security Architecture.** Hệ thống thông tin (Data, Procedures, Hardware, Software, Network, People); chức năng DBMS; C.I.A (Confidentiality, Integrity, Availability) và ví dụ vi phạm; Information vs Data vs Database security; Information Security Architecture; 4 biện pháp: access control, encryption, inference control, flow control; security access points (People, Applications, Network — nhạy cảm nhất, OS, DBMS, Data files, Data); gap → vulnerability → threat → risk → breach; phương pháp luận Identification → Assessment → Design → Implementation → Evaluation → Auditing.

**Chương 2 – Identification & Authentication (slide OSS).** Identification → Authentication → Authorization; 3 nhóm yếu tố (biết/có/là) và MFA; OS = tòa nhà ngân hàng, CSDL = két sắt; services, files, memory; Kerberos (ticket), LDAP, NTLM (challenge/response), PKI, RADIUS, SSL, SRP; digital token, smart card; password policy (aging, reuse, history, complexity, logon retries, SSO); quyền file và chmod; FTP; email security.

**Chương 3 – Cryptography & key exchange.** Đối xứng (DES 64/56 bit, 3DES E-D-E, AES/Rijndael 128/192/256) vs bất đối xứng (RSA); hybrid scheme (TLS); chữ ký số (authentication, integrity, non-repudiation); chứng chỉ, PKI, CA; 3 thuộc tính kênh khóa; perfect encryption; Dolev-Yao (Malice có thể / không thể); các giao thức “Session key from Trent”, message authentication, replay attack, Needham-Schroeder challenge-response, timestamp |Clock − T| < Δt₁ + Δt₂, tấn công giao thức khóa công khai (sau 17 năm) và bản sửa.

**Access Control.** DAC (owner, GRANT/REVOKE, ACL; yếu trước Trojan horse) vs MAC (nhãn, clearance, TS > S > C > U; Bell-LaPadula, Biba); RBAC; least privilege.

**Biometric Template Protection.** Template; 1:1 vs 1:N; vì sao lộ template nguy hiểm, vì sao hash/AES không đủ; FAR, FRR, EER; 4 yêu cầu ISO/IEC 24745 (irreversibility, unlinkability, renewability, performance); BioHashing, non-invertible transform, Fuzzy Commitment, Fuzzy Vault, Fuzzy Extractor, HE (CKKS); chọn phương pháp theo kịch bản.

**Continuous Authentication.** Hạn chế xác thực một lần (session hijacking); 4 nhóm yếu tố (hành vi: dwell/flight time; sinh lý; ngữ cảnh; thiết bị); trust score, vùng rủi ro, step-up authentication; Zero Trust; ML (OC-SVM, Isolation Forest, Autoencoder); thách thức: privacy, concept drift, tài nguyên.

**Information Flow Control (LLM).** AC vs IFC; confused deputy; confidentiality & integrity; BLP, Biba, Clark-Wilson; Jif (tĩnh), JSFlow (động, explicit/implicit flow), HiStar (OS); declassify/endorse; prompt injection, exfiltration (EchoLeak); Dual-LLM, CaMeL (chặn 100% AgentDojo, utility 86,8% → 66,7%, 2,82× token), reference monitor; case Supabase MCP; label creep.

**Privacy-Preserving DFL.** FL 4 bước; CFL vs DFL; tracker attack; gradient leakage (∂L/∂W = δ·xᵀ); honest-but-curious, malicious, colluding, external; gradient inversion, membership inference, property inference, model inversion; Eclipse/Sybil; Secure Aggregation chưa đủ; DP, HE, SecAgg/MPC, TEE theo từng giai đoạn; kết quả thực nghiệm.

**Differential Privacy.** Linkage attack (ZIP + ngày sinh + giới tính), k-anonymity và hai vết nứt, differencing & reconstruction attack (Dinur–Nissim); ε-DP, (ε, δ)-DP; sensitivity; Laplace, Gaussian; composition & privacy budget; post-processing; central vs local DP, randomized response; Census 2020 (ε = 19,61, accuracy ≠ utility).

**Homomorphic Encryption.** CSDL trên cloud & data in use; KeyGen/Enc/Eval/Dec; PHE/SHE/FHE; Paillier, RSA; nhiễu & bootstrapping; BGV/BFV vs CKKS; relinearization, modulus switching, rescaling; packing; chọn lược đồ cho e-voting, ML, ngân hàng; Ring-LWE và kháng lượng tử.

## Nguồn tài liệu trong repo

- `Slides/`: Chương 1 Security Architecture, Chương 2 OS Security (Identification & Authentication), Chương 3 Cryptography.
- `Presentations/`: 1. Biometric Template Protection · 2. Continuous Authentication · 3. Information Flow Control in LLM systems · 4. Privacy Preserving in DFL · 5. Differential Privacy · 6. Homomorphic Encryption.
- File `Nội dung cô dặn cấu trúc và ôn tập đề thi.md`.

## REFERENCES

TEXTBOOKS:
1) Hassan A. Afyouni: Database Security and Auditing: Protecting Data Integrity and Accessibility, Database 11.12 (2006): 13.
2) Mark Stamp: Information Security: Principles and Practice, John Wiley & Sons, 2011.
3) Michael Gertz, Sushil Jajodia: Handbook of Database Security: Applications and Trends, Springer Science & Business Media, 2007.
4) Katharine Jarmul: Practical Data Privacy: Enhancing Privacy and Security in Data, O'Reilly Media, Inc., 2023.
5) Bertino, Elisa, Gabriel Ghinita, and Ashish Kamra: Access control for databases: Concepts and systems. Foundations and Trends in Databases 3.1-2 (2011): 1-148.
6) Diaz, C. Database Security: Problems and Solutions (C. Diaz, Ed.; 1st ed.). Mercury Learning & Information. 2022. https://doi.org/10.1515/9781683926627
