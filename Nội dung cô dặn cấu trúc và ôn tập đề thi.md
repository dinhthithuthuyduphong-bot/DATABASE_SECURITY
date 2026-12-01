# Nội dung phổ biến cấu trúc và ôn tập đề thi

Tổng cộng là 50 câu, chỉ có 5 câu khó.

Trong 50 câu hỏi đó, nội dung sẽ dàn đều qua các phần sau:
* Phần mở đầu (Introduction) về **Security Architecture** – đây là chương đầu tiên mà cô trình bày.
* Phần **Identification and Authentication**.
* Phần **Cryptography**.
* Phần **Access Control**. Đối với phần Access Control, cô dự định trình bày cho các bạn nhưng thực tế chưa trình bày, nên các câu hỏi ở phần này sẽ rất đơn giản.

Các bạn chỉ cần nắm được ý tưởng về sự khác biệt giữa **DAC** và **MAC**. Cơ bản thì DAC là điều khiển truy cập theo quyền, còn MAC là điều khiển truy cập có gắn nhãn trong đó. Đề sẽ không hỏi sâu về các kỹ thuật được sử dụng trong MAC hay DAC, các bạn chỉ cần hiểu cơ bản thôi.

Đó là các chương quan trọng sẽ xuất hiện trong đề thi. Đồng thời, đề cũng bao gồm những phần mà các bạn đã thuyết trình, cụ thể là:
* **Biometrics**
* **Continuous Authentication** (phần này cũng chỉ chiếm khoảng 3 đến 4 câu hỏi thôi)
* **Information Flow Control**
* **Privacy-Preserving Federated Learning**
* **Differential Privacy** (trong phần này sẽ có câu hỏi tính toán, lấy ví dụ tương tự như phần trình bày của nhóm thứ 5)
* **Homomorphic Encryption**

Tức là tất cả các chủ đề trong phần thuyết trình chuyên đề (topic presentation) đều sẽ được lọc ra để hỏi hết.

Trong đó, ở phần vận dụng sẽ có một số câu liên quan tới **Homomorphic Encryption**. Đặc biệt, các bạn sẽ thấy mình có *traditional homomorphic* và *modern homomorphic*, mà trong đó có *Fully Homomorphic Encryption* với các lược đồ như **BGV**, **BFV**, và **CKKS**. Các bạn cần phải biết những loại đó sẽ phù hợp cho những loại hệ thống nào. Ví dụ, cô có thể cho một hệ thống như *e-voting*, rồi hỏi để đảm bảo tính riêng tư (privacy) khi sử dụng Homomorphic thì nên dùng loại nào cho phù hợp hơn. Hay nếu muốn sử dụng trong *Machine Learning* để bảo mật thông tin riêng tư thì rõ ràng phải sử dụng **CKKS**. Hoặc đề cũng có thể hỏi *bootstrapping* được sử dụng trong Homomorphic Encryption có chức năng là gì. Đó là một số dạng câu hỏi.

Còn về **Differential Privacy**, đề sẽ hỏi một số câu yêu cầu các bạn hiểu được khái niệm của Differential Privacy và ý nghĩa của các tham số như $\epsilon$ (epsilon), $\delta$ (delta). Ví dụ, đề cho một tập dữ liệu (dataset) với một số ràng buộc cụ thể, rồi hỏi mức độ nhạy cảm (*sensitivity / sensitivity level*) là bao nhiêu; từ đó, khi áp dụng cơ chế *Laplace mechanism* thì giá trị $\epsilon$ được tính ra là bao nhiêu. Những dạng này đều có công thức sẵn hết rồi, các bạn chỉ cần áp vào và tính ra thôi.

Cô thấy rằng phần **Homomorphic Encryption** và phần **Differential Privacy** thường sẽ có câu hỏi tính toán và vận dụng, nên các bạn cần tìm hiểu kỹ thêm về hai phần đó. Còn các chủ đề (topic) khác thì hầu như chỉ cần các bạn hiểu được khái niệm và ý tưởng, các câu hỏi sẽ không khó.

Đề có 50 câu nhưng không khó đâu và hoàn toàn là trắc nghiệm. Nhiều khi có một số câu các bạn đọc vào sẽ thấy hơi lạ, nhưng nếu suy luận logic thì vẫn có thể tìm ra đáp án, nên không có gì phải lo lắng cả.

Riêng phần thuyết trình về bài báo khoa học (*paper presentation*) thì sẽ không hỏi. Những năm trước cô có hỏi, nhưng năm nay thì không hỏi nữa. Lý do là hầu như các bài năm nay các bạn chọn hơi phức tạp, mọi người nghe không kịp, nên đề sẽ chỉ hỏi phần *topic presentation* thôi.


Các phần lý thuyết gồm có: **System Architecture** là chương 1, **Identification and Authentication** là chương 2, **Encryption** là chương 3, cộng thêm phần **Access Control** (phần không trình bày trên lớp) là tổng cộng bốn phần.

Còn trong các phần chủ đề thuyết trình có thể được hỏi, cô khuyên các bạn nên tập trung vào **Homomorphic Encryption** và **Differential Privacy**. Hai phần này sẽ có số lượng câu hỏi nhiều hơn một chút so với các phần còn lại (các phần còn lại mỗi phần chỉ có khoảng 3 đến 4 câu).

