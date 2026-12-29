# DATABASE_SECURITY — Ôn thi cuối kỳ Bảo mật Cơ sở dữ liệu (CO5157)

Tài liệu ôn tập cho môn Bảo mật CSDL (TS. Nguyễn Thị Ái Thảo): slide bài giảng, slide các nhóm thuyết trình và một **trang web ôn tập tương tác** (HTML, chạy trực tiếp trên trình duyệt, không cần cài đặt).

## Trang web ôn tập

Link GitHub Pages: https://dinhthithuthuyduphong-bot.github.io/DATABASE_SECURITY/

| File | Nội dung |
|---|---|
| [`index.html`](index.html) | **Lý thuyết** đầy đủ bằng tiếng Việt cho 12 phần thi, công thức giải thích từng ký hiệu, hình minh họa, ô tính toán tương tác, **bảng lộ trình ôn có lưu tiến độ** và **bảng công thức tổng hợp** (in ra được — đề cho mang tài liệu giấy). |
| [`on-nhanh.html`](on-nhanh.html) | **Ôn nhanh 30 phút/phần theo cheatsheet**: 202 câu tra cheatsheet, thêm vòng 2 gồm 57 câu theo Ghi chú ôn thi và 16 câu mapping theo Sơ đồ liên kết chủ đề; mỗi câu chỉ rõ note ở trang, cột nào. |
| [`quiz/`](quiz/) | 13 trang **ngân hàng câu hỏi đầy đủ** (≈ 500 câu trắc nghiệm phủ mọi ý trong slide + câu tính toán sinh số liệu ngẫu nhiên) và tự luận. Bấm **OK** → hiện đáp án và lời giải chi tiết; bấm **Luyện lại các câu sai** để làm lại tới khi đúng hết. |
| [`de-thi-thu.html`](de-thi-thu.html) | **Đề thi thử 50 câu / 70 phút** theo đúng số câu từng phần cô công bố; chấm điểm theo 12 phần, lời giải từng câu, mỗi lần một đề khác. |
| `assets/` | CSS và JavaScript dùng chung (ngân hàng câu hỏi `bank-*.js`, engine `quiz.js`). |

**Lộ trình ôn:** đọc lý thuyết từng phần → làm hết ngân hàng câu hỏi phần đó, luyện lại câu sai tới khi đúng hết → làm đề thi thử 50 câu trong 70 phút.

---

## Cấu trúc đề thi chính thức (thông báo của cô)

**50 câu trắc nghiệm, 70 phút, được mang mọi tài liệu giấy vào phòng thi.**

| # | Phần | Số câu | Trang luyện |
|---|---|---|---|
| 1 | Introduction (Security Architecture) | 8 | [Luyện](quiz/ch1-security-architecture.html) |
| 2 | Cryptography | 6 | [Luyện](quiz/ch3-cryptography.html) |
| 3 | Identification & Authentication (gồm Continuous Authentication) | 4 | [Chương 2](quiz/ch2-authentication.html) · [Continuous Auth](quiz/ca-continuous-authentication.html) |
| 4 | DAC-MAC | 3 | [Luyện](quiz/ac-access-control.html) |
| 5 | Blockchain | 2 | [Luyện](quiz/bc-blockchain.html) |
| 6 | Biometric Template Protection | 5 | [Luyện](quiz/bio-biometrics.html) |
| 7 | Homomorphic Encryption | 5 | [Luyện](quiz/he-homomorphic-encryption.html) |
| 8 | Federated Learning | 3 | [Luyện](quiz/dfl-federated-learning.html) |
| 9 | Security in Data Warehouse | 2 | [Luyện](quiz/dw-data-warehouse.html) |
| 10 | Differential Privacy | 7 | [Luyện](quiz/dp-differential-privacy.html) |
| 11 | Secure Multiparty Computation | 1 | [Luyện](quiz/smc-multiparty-computation.html) |
| 12 | Information Flow Control | 4 | [Luyện](quiz/ifc-information-flow-control.html) |

Lời dặn trước đó của cô vẫn áp dụng: chỉ khoảng 5 câu khó, câu lạ thì suy luận logic, không hỏi paper presentation; DAC-MAC chỉ cần phân biệt **DAC = theo quyền**, **MAC = có gắn nhãn**. Đề thi thử đặt 5 câu khó ở DP, HE, Biometrics — đây là giả định của trang, cô không nói câu khó nằm ở phần nào.

> **Phần 9 Security in Data Warehouse không có slide** — nội dung và câu hỏi viết từ kiến thức chuẩn (đặc trưng kho dữ liệu, rủi ro, kỹ thuật inference control), tham chiếu sách số 3 của môn.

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
| Blockchain BFT | 2/3 phải đồng ý; PBFT chịu f node gian lận khi n ≥ 3f + 1 |
| Shamir (t, n) | f(x) = S + a₁x + … + aₜ₋₁x^(t−1), S = f(0); cần ≥ t mảnh |
| Additive / Beaver | [x + y] = [x] + [y]; [xy] = [w] + d[v] + e[u] + de, d = x − u, e = y − v |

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

**Blockchain Security.** Lý do ra đời; hash chain → integrity, chữ ký → authentication, consensus → agreement, replication → availability, không có confidentiality; public/consortium/private; PoW/PoS/BFT; smart contract và The DAO; tấn công vào khóa, mã, validator (Mt. Gox, Ronin, 51%); trilemma.

**Security in Data Warehouse** (chưa có slide). Inmon: subject-oriented, integrated, time-variant, non-volatile; ETL, OLAP, star schema; rủi ro tập trung dữ liệu, insider, suy diễn qua tổng hợp/drill-down; RBAC/row-level, masking, kiểm toán; inference control: query set size restriction (k ≤ |tập| ≤ n − k), overlap control, cell suppression, auditing, data/output perturbation (swapping, DP).

**Secure Multiparty Computation.** Bài toán triệu phú Yao; correctness & privacy; semi-honest vs malicious; honest majority (t < n/2) vs dishonest majority; Shamir secret sharing; Oblivious Transfer; garbled circuits; additive sharing, Beaver triple; PSI, PIR; trade-off.

**Homomorphic Encryption.** CSDL trên cloud & data in use; KeyGen/Enc/Eval/Dec; PHE/SHE/FHE; Paillier, RSA; nhiễu & bootstrapping; BGV/BFV vs CKKS; relinearization, modulus switching, rescaling; packing; chọn lược đồ cho e-voting, ML, ngân hàng; Ring-LWE và kháng lượng tử.

## Nguồn tài liệu trong repo

- `Slides/`: Chương 1 Security Architecture, Chương 2 OS Security (Identification & Authentication), Chương 3 Cryptography.
- `Presentations/`: 1. Biometric Template Protection · 2. Continuous Authentication · 3. Information Flow Control in LLM systems · 4. Privacy Preserving in DFL · 5. Differential Privacy · 6. Homomorphic Encryption · 7. Secure Multiparty Computation · 8. Blockchain Security.
- File `Nội dung cô dặn cấu trúc và ôn tập đề thi.md`.

## REFERENCES

TEXTBOOKS:
1) Hassan A. Afyouni: Database Security and Auditing: Protecting Data Integrity and Accessibility, Database 11.12 (2006): 13.
2) Mark Stamp: Information Security: Principles and Practice, John Wiley & Sons, 2011.
3) Michael Gertz, Sushil Jajodia: Handbook of Database Security: Applications and Trends, Springer Science & Business Media, 2007.
4) Katharine Jarmul: Practical Data Privacy: Enhancing Privacy and Security in Data, O'Reilly Media, Inc., 2023.
5) Bertino, Elisa, Gabriel Ghinita, and Ashish Kamra: Access control for databases: Concepts and systems. Foundations and Trends in Databases 3.1-2 (2011): 1-148.
6) Diaz, C. Database Security: Problems and Solutions (C. Diaz, Ed.; 1st ed.). Mercury Learning & Information. 2022. https://doi.org/10.1515/9781683926627
