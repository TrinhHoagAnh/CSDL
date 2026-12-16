window.CSDL_DATA.chapters.push({
  "id": "ch5",
  "number": 5,
  "title": "Phụ thuộc hàm, Bao đóng & Tìm khóa",
  "shortTitle": "Phụ thuộc hàm & Tìm khóa",
  "icon": "🔗",
  "color": "#d97706",
  "summary": "Khái niệm phụ thuộc hàm (FD), hệ tiên đề Armstrong, bao đóng tập thuộc tính, thuật toán tìm mọi khóa dự bị, phủ tối thiểu và phép chiếu tập FD.",
  "theory": [
    {
      "heading": "1. Phụ thuộc hàm (FD) & Ngữ nghĩa nghiệp vụ",
      "points": [
        "<strong>Lý do cần FD:</strong> Phát hiện nguyên nhân gốc rễ của dư thừa dữ liệu và các dị thường (cập nhật, xóa) khi bảng tồn tại FD có vế trái không phải siêu khóa.",
        "<strong>Định nghĩa hình thức:</strong> <code>X → Y</code> thỏa mãn trên quan hệ <code>R</code> nếu với mọi thể hiện hợp lệ <code>r</code> và mọi cặp bộ <code>t₁, t₂ ∈ r</code>, khi <code>t₁[X] = t₂[X]</code> thì buộc phải có <code>t₁[Y] = t₂[Y]</code>. Trong đó <code>X</code> là vế trái (<em>determinant</em>), <code>Y</code> là vế phải (<em>dependent</em>).",
        "<strong>Bác bỏ vs Khẳng định:</strong> Một bảng dữ liệu cụ thể <strong>chỉ có thể bác bỏ</strong> một FD (chỉ cần tìm 1 phản ví dụ), tuyệt đối <strong>không bao giờ khẳng định</strong> được FD. Nguồn duy nhất để xác định FD là ngữ nghĩa nghiệp vụ.",
        "<strong>Phân loại & Tách/Hợp:</strong> FD tầm thường có <code>Y ⊆ X</code>; hoàn toàn không tầm thường khi <code>X ∩ Y = ∅</code>. Được phép tách/hợp vế phải (<code>X → A₁...Aₙ ⇔ X → A₁, ..., X → Aₙ</code>), nhưng <strong>không có</strong> quy tắc tách vế trái (<code>AB → C</code> không suy ra <code>A → C</code>)."
      ],
      "example": "Trong bảng <code>DonHang(MaDH, MaKH, TenKH, NgayDat)</code>, quy tắc nghiệp vụ mỗi khách hàng có một tên duy nhất cho ta FD <code>MaKH → TenKH</code>. Dù bảng hiện tại tình cờ mọi đơn hàng đặt cùng ngày đều của cùng một khách, ta vẫn không thể kết luận <code>NgayDat → MaKH</code>."
    },
    {
      "heading": "2. Hệ tiên đề Armstrong & Quy tắc suy diễn",
      "points": [
        "<strong>Hệ tiên đề Armstrong</strong> gồm 3 tiên đề, vừa <em>đúng đắn</em> (mọi FD suy ra đều đúng) vừa <em>đầy đủ</em> (suy ra được mọi FD hợp lệ):",
        "<strong>Phản xạ (Reflexivity):</strong> Nếu <code>Y ⊆ X</code> thì <code>X → Y</code> (sinh ra các FD tầm thường).",
        "<strong>Tăng cường (Augmentation):</strong> Nếu <code>X → Y</code> thì <code>XZ → YZ</code> với mọi tập thuộc tính <code>Z</code>.",
        "<strong>Bắc cầu (Transitivity):</strong> Nếu <code>X → Y</code> và <code>Y → Z</code> thì <code>X → Z</code>.",
        "<strong>5 quy tắc thứ cấp hay dùng:</strong> Hợp (<code>X → Y, X → Z ⇒ X → YZ</code>), Tách (<code>X → YZ ⇒ X → Y, X → Z</code>), Bắc cầu giả (<code>X → Y, YZ → W ⇒ XZ → W</code>), Tích lũy (<code>X → YZ, Z → W ⇒ X → YZW</code>) và Tổ hợp (<code>X → Y, Z → W ⇒ XZ → YW</code>)."
      ],
      "example": "Từ <code>MaSV → MaLop</code> và <code>MaLop → TenKhoa</code>, áp dụng tiên đề Bắc cầu ta suy ra ngay <code>MaSV → TenKhoa</code> mà không cần lưu riêng quy tắc này."
    },
    {
      "heading": "3. Khóa, Siêu khóa & Bao đóng tập thuộc tính {X}⁺",
      "points": [
        "<strong>Siêu khóa & Khóa dự bị:</strong> <code>K</code> là siêu khóa nếu <code>K → R</code> (tức <code>{K}⁺ = R</code>). <strong>Khóa (khóa dự bị)</strong> là siêu khóa tối thiểu (bỏ bất kỳ thuộc tính nào khỏi <code>K</code> thì không còn là siêu khóa). Thuộc tính nằm trong ít nhất một khóa dự bị gọi là <strong>thuộc tính khóa (prime)</strong>; ngược lại là không khóa.",
        "<strong>Bao đóng tập thuộc tính <code>{X}⁺</code>:</strong> Là tập mọi thuộc tính bị xác định hàm bởi <code>X</code> dưới tập FD <code>F</code>. Cần phân biệt với <code>F⁺</code> (bao đóng tập FD — tập mọi FD suy diễn được từ <code>F</code>).",
        "<strong>Thuật toán tính <code>{X}⁺</code>:</strong> Khởi tạo <code>Z = X</code>; lặp lại việc thêm <code>B</code> vào <code>Z</code> nếu có FD <code>A → B ∈ F</code> thỏa <code>A ⊆ Z</code> cho tới khi <code>Z</code> không tăng thêm. Thuật toán luôn dừng sau tối đa <code>|R| - |X|</code> bước, không phụ thuộc thứ tự duyệt FD, và luôn có <code>X ⊆ {X}⁺</code>.",
        "<strong>3 ứng dụng cốt lõi:</strong> (1) Kiểm tra <code>X → Y ∈ F⁺</code> bằng cách xem <code>Y ⊆ {X}⁺</code>; (2) Kiểm tra siêu khóa (<code>{X}⁺ = R</code>); (3) Kiểm tra khóa dự bị (là siêu khóa và bỏ từng thuộc tính thì bao đóng không còn bằng <code>R</code>)."
      ],
      "example": "Với <code>R(A, B, C, D)</code> và <code>F = {A → B, B → C}</code>, ta tính <code>{A}⁺ = {A, B, C} ≠ R</code> nên <code>A</code> chưa phải siêu khóa. Thêm <code>D</code> vào ta có <code>{A, D}⁺ = {A, B, C, D} = R</code>, và cả <code>{A}⁺, {D}⁺</code> đều khác <code>R</code> nên <code>AD</code> là khóa."
    },
    {
      "heading": "4. Thuật toán tìm tất cả các khóa của quan hệ",
      "points": [
        "<strong>Phân nhóm 4 tập rời nhau</strong> (sau khi tách vế phải và bỏ FD tầm thường): <strong>L</strong> (chỉ xuất hiện ở vế trái), <strong>N</strong> (không xuất hiện trong FD nào), <strong>R</strong> (chỉ ở vế phải), <strong>M</strong> (xuất hiện ở cả hai vế).",
        "<strong>3 bổ đề nền tảng:</strong> (1) Mọi thuộc tính trong <code>K₀ = L ∪ N</code> đều bắt buộc có mặt trong <em>mọi khóa</em> (nhóm <code>N</code> rất hay bị bỏ sót!); (2) Mọi thuộc tính trong <code>R</code> <em>không bao giờ</em> thuộc khóa nào; (3) Chỉ cần kết hợp thêm các tập con của <code>M</code>.",
        "<strong>Quy trình tìm khóa:</strong> Tính <code>{K₀}⁺</code>. Nếu <code>{K₀}⁺ = R</code> thì <code>K₀</code> là khóa duy nhất và dừng ngay. Ngược lại, duyệt các tập con <code>Xᵢ ⊆ M</code> theo kích thước tăng dần, kiểm tra <code>{K₀ ∪ Xᵢ}⁺ = R</code>; nếu đúng và không chứa bất kỳ khóa nhỏ hơn nào đã tìm thấy thì <code>K₀ ∪ Xᵢ</code> là một khóa dự bị."
      ],
      "example": "Cho <code>R(A, B, C, D, E)</code> với <code>F = {A → B, BC → D}</code>. Ta có <code>L = {A, C}</code>, <code>R = {D}</code>, <code>M = {B}</code>, <code>N = {E}</code>. Đặt <code>K₀ = L ∪ N = {A, C, E}</code>. Vì <code>{A, C, E}⁺ = {A, B, C, D, E} = R</code> nên <code>ACE</code> là khóa duy nhất."
    },
    {
      "heading": "5. Tương đương tập FD & Phủ tối thiểu (Minimal Cover)",
      "points": [
        "<strong>Hai tập FD tương đương:</strong> <code>S ≡ T</code> khi <code>S⁺ = T⁺</code>. Để kiểm tra, chỉ cần chứng minh mọi FD trong <code>S</code> đều suy diễn được từ <code>T</code> (bằng bao đóng) và ngược lại. Khi đó <code>S</code> được gọi là một <em>phủ (cover)</em> của <code>T</code>.",
        "<strong>3 điều kiện của Phủ tối thiểu <code>G</code>:</strong> (1) Mọi FD đều có vế phải đúng 1 thuộc tính; (2) Không thể xóa bất kỳ FD nào khỏi <code>G</code> mà vẫn giữ nguyên <code>G⁺</code>; (3) Không thể xóa bất kỳ thuộc tính nào ở vế trái của FD nào mà vẫn giữ nguyên <code>G⁺</code>.",
        "<strong>Lưu ý quan trọng:</strong> Phủ tối thiểu <strong>không duy nhất</strong> (thứ tự rút gọn khác nhau có thể cho ra các phủ tối thiểu khác nhau nhưng đều tương đương). Luôn kiểm tra trên tập FD <em>hiện hành</em> để tránh lập luận vòng quanh."
      ],
      "example": "Với <code>F = {A → B, B → C, C → A, A → C, B → A, C → B}</code>, ta có hai phủ tối thiểu khác nhau cùng tương đương <code>F</code>: <code>{A → B, B → C, C → A}</code> và <code>{A → C, C → B, B → A}</code>."
    },
    {
      "heading": "6. Phép chiếu tập FD xuống quan hệ con",
      "points": [
        "<strong>Bài toán:</strong> Khi tách <code>R</code> thành bảng con <code>R₁ = π_L(R)</code> chỉ giữ tập thuộc tính <code>L ⊆ R</code>, cần tìm tập FD <code>F₁</code> đúng trên <code>R₁</code>.",
        "<strong>Bẫy thường gặp:</strong> Chỉ giữ lại các FD trong <code>F</code> có cả hai vế nằm trong <code>L</code> là <strong>sai</strong>, vì có thể bỏ sót các FD bắc cầu 'đi vòng' qua các thuộc tính bị loại khỏi <code>L</code>.",
        "<strong>Thuật toán chuẩn:</strong> Với mỗi tập con khác rỗng <code>X ⊂ L</code>, tính bao đóng <code>{X}⁺</code> dựa trên <strong>toàn bộ tập FD gốc <code>F</code></strong> của <code>R</code>. Với mỗi <code>A ∈ ({X}⁺ ∩ L) \\ X</code>, ghi nhận FD không tầm thường <code>X → A</code>, cuối cùng rút gọn các FD dư thừa."
      ],
      "example": "Với <code>R(A, B, C)</code> và <code>F = {A → B, B → C}</code>, khi chiếu xuống <code>R₁(A, C)</code>, dù <code>B</code> bị loại nhưng tính <code>{A}⁺ = {A, B, C}</code> vẫn giữ lại được FD <code>A → C</code> trên <code>R₁</code>."
    }
  ],
  "questions": [
    {
      "id": "ch5_q1",
      "q": "Nguyên nhân gốc rễ gây ra dư thừa dữ liệu và các dị thường (cập nhật, xóa) trong một bảng quan hệ là gì?",
      "options": [
        "Tồn tại phụ thuộc hàm có vế trái không phải là siêu khóa",
        "Bảng có quá nhiều thuộc tính kiểu chuỗi ký tự",
        "Bảng không có khóa ngoại tham chiếu sang bảng khác",
        "Số lượng dòng dữ liệu trong bảng vượt quá một triệu dòng"
      ],
      "answer": 0,
      "explain": "Khi tồn tại FD X → Y mà X không phải siêu khóa, cùng một giá trị X có thể lặp lại ở nhiều dòng kéo theo giá trị Y bị lặp lại, gây dư thừa và dị thường sửa/xóa."
    },
    {
      "id": "ch5_q2",
      "q": "Theo định nghĩa hình thức, phụ thuộc hàm X → Y thỏa mãn trên lược đồ quan hệ R khi nào?",
      "options": [
        "Khi trên ít nhất một thể hiện r của R, mọi cặp bộ giống nhau ở X đều giống nhau ở Y",
        "Khi tập giá trị của X và Y luôn có số phần tử bằng nhau",
        "Khi trên mọi thể hiện hợp lệ r của R, với mọi t₁, t₂ ∈ r: t₁[Y] = t₂[Y] ⇒ t₁[X] = t₂[X]",
        "Khi trên mọi thể hiện hợp lệ r của R, với mọi t₁, t₂ ∈ r: t₁[X] = t₂[X] ⇒ t₁[Y] = t₂[Y]"
      ],
      "answer": 3,
      "explain": "FD X → Y phải đúng trên MỌI thể hiện hợp lệ (không chỉ một thể hiện cụ thể) với chiều suy ra từ giống nhau ở X sang giống nhau ở Y."
    },
    {
      "id": "ch5_q3",
      "q": "Trong phụ thuộc hàm X → Y, vế trái X và vế phải Y lần lượt được gọi là gì?",
      "options": [
        "Thuộc tính bị phụ thuộc (dependent) và thuộc tính xác định (determinant)",
        "Khóa chính (primary key) và khóa ngoại (foreign key)",
        "Siêu khóa (superkey) và thuộc tính không khóa (non-prime)",
        "Vế xác định (determinant) và vế phụ thuộc (dependent)"
      ],
      "answer": 3,
      "explain": "Trong X → Y, X là determinant (vế xác định) còn Y là dependent (vế phụ thuộc vào X)."
    },
    {
      "id": "ch5_q4",
      "q": "Quan sát một bảng dữ liệu cụ thể (một thể hiện r của R) có thể giúp ta kết luận điều gì về một phụ thuộc hàm X → Y?",
      "options": [
        "Có thể khẳng định chắc chắn X → Y đúng nếu không thấy dòng nào vi phạm",
        "Vừa có thể khẳng định vừa có thể bác bỏ X → Y tùy số lượng dòng",
        "Không thể khẳng định cũng không thể bác bỏ X → Y",
        "Chỉ có thể bác bỏ X → Y (nếu tìm thấy 1 phản ví dụ), không bao giờ khẳng định được"
      ],
      "answer": 3,
      "explain": "Một thể hiện dữ liệu cụ thể chỉ cần 1 cặp dòng có t₁[X] = t₂[X] nhưng t₁[Y] ≠ t₂[Y] để bác bỏ X → Y; nhưng không có phản ví dụ vẫn không chứng minh được nó đúng ở tương lai."
    },
    {
      "id": "ch5_q5",
      "q": "Nguồn duy nhất và chính xác để xác định các phụ thuộc hàm của một lược đồ CSDL là gì?",
      "options": [
        "Ngữ nghĩa và quy tắc nghiệp vụ của bài toán thực tế",
        "Chạy truy vấn SELECT DISTINCT trên dữ liệu mẫu hiện có",
        "Kiểu dữ liệu (INT, VARCHAR, DATE) của từng cột",
        "Thứ tự khai báo các cột trong lệnh CREATE TABLE"
      ],
      "answer": 0,
      "explain": "Phụ thuộc hàm là ràng buộc toàn vẹn phản ánh quy luật của thế giới thực, nên chỉ có thể xác định từ ngữ nghĩa nghiệp vụ."
    },
    {
      "id": "ch5_q6",
      "q": "Cho thể hiện của bảng R(A, B, C) gồm 3 bộ: (1, 2, 3), (1, 2, 4), (2, 2, 3). Phụ thuộc hàm nào sau đây CHẮC CHẮN bị bác bỏ bởi thể hiện này?",
      "options": [
        "C → B",
        "AB → C",
        "BC → A",
        "Cả AB → C và BC → A đều bị bác bỏ"
      ],
      "answer": 3,
      "explain": "Cặp (1,2,3) và (1,2,4) cùng AB=(1,2) nhưng C khác nhau (3≠4) ⇒ bác bỏ AB → C. Cặp (1,2,3) và (2,2,3) cùng BC=(2,3) nhưng A khác nhau (1≠2) ⇒ bác bỏ BC → A."
    },
    {
      "id": "ch5_q7",
      "q": "Phụ thuộc hàm X → Y được gọi là tầm thường (trivial) khi nào?",
      "options": [
        "Khi X ∩ Y = ∅",
        "Khi X là khóa chính của quan hệ",
        "Khi X ⊆ Y",
        "Khi Y ⊆ X"
      ],
      "answer": 3,
      "explain": "FD X → Y là tầm thường khi vế phải là tập con của vế trái (Y ⊆ X), vì nó luôn đúng với mọi dữ liệu."
    },
    {
      "id": "ch5_q8",
      "q": "Phụ thuộc hàm nào sau đây là hoàn toàn không tầm thường (completely nontrivial)?",
      "options": [
        "AB → BC",
        "ABC → A",
        "AB → AB",
        "AB → CD"
      ],
      "answer": 3,
      "explain": "FD X → Y hoàn toàn không tầm thường khi X ∩ Y = ∅. Với AB → CD ta có {A, B} ∩ {C, D} = ∅. (AB → BC chỉ là không tầm thường một phần vì chung B)."
    },
    {
      "id": "ch5_q9",
      "q": "Phát biểu nào sau đây SAI về quy tắc tách và hợp phụ thuộc hàm?",
      "options": [
        "X → ABC tương đương với tập {X → A, X → B, X → C}",
        "Nếu có X → A và X → B thì suy ra X → AB",
        "Mọi tập FD đều có thể viết lại sao cho vế phải của mỗi FD chỉ có 1 thuộc tính",
        "Từ AB → C luôn suy ra được A → C và B → C"
      ],
      "answer": 3,
      "explain": "Chỉ có quy tắc tách vế phải, KHÔNG có quy tắc tách vế trái. Ví dụ (MaSV, MaMH) → Diem không hề suy ra MaSV → Diem."
    },
    {
      "id": "ch5_q10",
      "q": "Tại sao trong thực hành thiết kế CSDL ta thường tách vế phải mọi FD về dạng chỉ có 1 thuộc tính?",
      "options": [
        "Vì quy tắc tách/hợp đảm bảo tương đương hoàn toàn và giúp các thuật toán (tìm khóa, phủ tối thiểu, chuẩn hóa) đơn giản hơn",
        "Vì vế phải chỉ được phép chứa khóa ngoại",
        "Vì SQL không hỗ trợ ràng buộc có nhiều cột ở vế phải",
        "Vì làm vậy sẽ tự động biến quan hệ đạt dạng chuẩn BCNF"
      ],
      "answer": 0,
      "explain": "Nhờ quy tắc tách/hợp vế phải, dạng 1 thuộc tính ở vế phải tương đương logic 100% với dạng gốc và thuận tiện cho phân tích toán học."
    },
    {
      "id": "ch5_q11",
      "q": "Với bảng DiemThi(MaSV, MaMH, HocKy, Diem), biết (MaSV, MaMH, HocKy) → Diem. Điều nào sau đây là ĐÚNG?",
      "options": [
        "Chắc chắn suy ra MaSV → Diem",
        "Chắc chắn suy ra (MaSV, MaMH) → Diem",
        "FD này là một phụ thuộc hàm tầm thường",
        "Không thể tách vế trái thành các FD con nếu không có thêm giả thiết nghiệp vụ"
      ],
      "answer": 3,
      "explain": "Không được tách vế trái FD. Một sinh viên có thể học lại cùng một môn ở hai học kỳ khác nhau với hai điểm khác nhau."
    },
    {
      "id": "ch5_q12",
      "q": "Trong một quan hệ R có n thuộc tính, phụ thuộc hàm A → A có thể được suy diễn từ tập FD rỗng F = ∅ không?",
      "options": [
        "Có, theo tiên đề Phản xạ vì {A} ⊆ {A}",
        "Không, vì F rỗng nên không có FD nào đúng",
        "Chỉ đúng khi A là khóa chính",
        "Chỉ đúng khi A không chứa giá trị NULL"
      ],
      "answer": 0,
      "explain": "Theo tiên đề Phản xạ (Y ⊆ X ⇒ X → Y), mọi FD tầm thường đều nằm trong ∅⁺."
    },
    {
      "id": "ch5_q13",
      "q": "Hệ tiên đề Armstrong gồm ba tiên đề cơ bản nào?",
      "options": [
        "Phản xạ, Tăng cường, Bắc cầu",
        "Hợp, Tách, Bắc cầu",
        "Phản xạ, Đối xứng, Bắc cầu",
        "Tăng cường, Bắc cầu giả, Tổ hợp"
      ],
      "answer": 0,
      "explain": "Ba tiên đề gốc của Armstrong là: Phản xạ (Reflexivity), Tăng cường (Augmentation) và Bắc cầu (Transitivity)."
    },
    {
      "id": "ch5_q14",
      "q": "Tính 'đầy đủ' (completeness) của hệ tiên đề Armstrong có nghĩa là gì?",
      "options": [
        "Mọi FD sinh ra bởi hệ tiên đề đều đúng trên mọi thể hiện",
        "Hệ tiên đề chỉ áp dụng cho các bảng đã đạt 3NF",
        "Không thể bỏ bớt tiên đề nào trong 3 tiên đề",
        "Mọi FD suy diễn logic được từ F đều có thể chứng minh được bằng 3 tiên đề Armstrong"
      ],
      "answer": 3,
      "explain": "Tính đúng đắn (soundness) đảm bảo mọi thứ suy ra đều đúng; tính đầy đủ (completeness) đảm bảo mọi FD đúng (thuộc F⁺) đều suy ra được bằng Armstrong."
    },
    {
      "id": "ch5_q15",
      "q": "Quy tắc Bắc cầu giả (Pseudotransitivity) được phát biểu chính xác như thế nào?",
      "options": [
        "Nếu X → Y và Y → Z thì X → Z",
        "Nếu X → Y và Z → W thì XZ → YW",
        "Nếu X → Y và YZ → W thì XZ → W",
        "Nếu X → YZ và Z → W thì X → W"
      ],
      "answer": 2,
      "explain": "Bắc cầu giả: từ X → Y, tăng cường Z ta được XZ → YZ; kết hợp YZ → W theo bắc cầu ta thu được XZ → W."
    },
    {
      "id": "ch5_q16",
      "q": "Cho X → Y và Z → W. Quy tắc Tổ hợp (Composition) cho phép suy ra FD nào?",
      "options": [
        "XZ → YW",
        "XY → ZW",
        "X → YW",
        "XZ → Y"
      ],
      "answer": 0,
      "explain": "Từ X → Y tăng cường Z được XZ → YZ; từ Z → W tăng cường Y được YZ → YW; theo bắc cầu suy ra XZ → YW."
    },
    {
      "id": "ch5_q17",
      "q": "Từ X → Y và X → Z, ta chứng minh X → YZ bằng các tiên đề Armstrong theo trình tự nào?",
      "options": [
        "Chỉ cần dùng tiên đề Phản xạ",
        "Tăng cường X cho X → Y được X → XY; tăng cường Y cho X → Z được XY → YZ; rồi Bắc cầu",
        "Tăng cường Z cho X → Y được XZ → YZ; rồi Phản xạ",
        "Dùng tiên đề Đối xứng để đảo Y → X rồi Bắc cầu"
      ],
      "answer": 1,
      "explain": "X → Y ⇒(tăng cường X) XX → XY hay X → XY; X → Z ⇒(tăng cường Y) XY → YZ; Bắc cầu cho X → YZ."
    },
    {
      "id": "ch5_q18",
      "q": "Quy tắc Tích lũy (Accumulation) phát biểu rằng: nếu X → YZ và Z → W thì suy ra được gì?",
      "options": [
        "X → YZW",
        "Y → W",
        "XW → YZ",
        "Z → XY"
      ],
      "answer": 0,
      "explain": "Từ Z → W tăng cường YZ được YZ → YZW; kết hợp X → YZ theo bắc cầu suy ra X → YZW."
    },
    {
      "id": "ch5_q19",
      "q": "Cho tập FD F = {A → B, BC → D}. FD nào sau đây được suy ra trực tiếp nhờ quy tắc Bắc cầu giả?",
      "options": [
        "A → D",
        "AC → D",
        "AB → D",
        "B → D"
      ],
      "answer": 1,
      "explain": "Áp dụng bắc cầu giả cho A → B và BC → D (thay B bởi A) ta thu được AC → D."
    },
    {
      "id": "ch5_q20",
      "q": "Sự khác biệt giữa Siêu khóa (Superkey) và Khóa dự bị (Candidate Key) là gì?",
      "options": [
        "Siêu khóa chỉ có 1 thuộc tính, còn khóa dự bị có nhiều thuộc tính",
        "Khóa dự bị là siêu khóa tối thiểu (không chứa tập con thực sự nào cũng là siêu khóa)",
        "Siêu khóa có thể chứa NULL, còn khóa dự bị thì không",
        "Một bảng chỉ có 1 siêu khóa nhưng có nhiều khóa dự bị"
      ],
      "answer": 1,
      "explain": "Mọi khóa dự bị đều là siêu khóa, nhưng phải tối thiểu: bỏ bất kỳ thuộc tính nào khỏi nó thì không còn xác định được toàn bộ quan hệ R."
    },
    {
      "id": "ch5_q21",
      "q": "Thuộc tính khóa (prime attribute) được định nghĩa là gì?",
      "options": [
        "Thuộc tính thuộc khóa chính duy nhất do người thiết kế chọn",
        "Thuộc tính có kiểu số nguyên tự tăng",
        "Thuộc tính nằm trong ít nhất một khóa dự bị của quan hệ",
        "Thuộc tính nằm trong mọi siêu khóa của quan hệ"
      ],
      "answer": 2,
      "explain": "Một thuộc tính là prime (thuộc tính khóa) nếu nó xuất hiện trong ít nhất một khóa dự bị (candidate key) bất kỳ của quan hệ."
    },
    {
      "id": "ch5_q22",
      "q": "Nếu K là một khóa dự bị của R và A là một thuộc tính không thuộc K, thì K ∪ {A} là gì?",
      "options": [
        "Một khóa dự bị khác của R",
        "Một siêu khóa của R nhưng KHÔNG phải khóa dự bị",
        "Không phải là siêu khóa của R",
        "Tập thuộc tính không khóa của R"
      ],
      "answer": 1,
      "explain": "Vì K → R nên theo tăng cường K ∪ {A} → R (là siêu khóa), nhưng không tối thiểu vì chứa tập con thực sự K đã là siêu khóa."
    },
    {
      "id": "ch5_q23",
      "q": "Một lược đồ quan hệ R(A, B, C) không có phụ thuộc hàm không tầm thường nào (F = ∅). Khóa dự bị của R là gì?",
      "options": [
        "Không tồn tại khóa dự bị nào",
        "Cả A, B, C đều là 3 khóa dự bị riêng lẻ",
        "Toàn bộ tập thuộc tính {A, B, C}",
        "Tập rỗng ∅"
      ],
      "answer": 2,
      "explain": "Khi F = ∅, mọi thuộc tính thuộc nhóm N (không xuất hiện trong FD nào), nên khóa duy nhất là toàn bộ R = {A, B, C}."
    },
    {
      "id": "ch5_q24",
      "q": "Nếu quan hệ R có 2 khóa dự bị là {A, B} và {B, C} trên R(A, B, C, D), tập các thuộc tính không khóa (non-prime) là gì?",
      "options": [
        "{D}",
        "{A, C, D}",
        "{A, D}",
        "{C, D}"
      ],
      "answer": 0,
      "explain": "Các thuộc tính khóa (prime) là hợp của mọi khóa dự bị: {A, B} ∪ {B, C} = {A, B, C}. Do đó chỉ có D là thuộc tính không khóa."
    },
    {
      "id": "ch5_q25",
      "q": "Số lượng siêu khóa của quan hệ R(A, B, C, D) nếu A là khóa dự bị duy nhất là bao nhiêu?",
      "options": [
        "4",
        "8",
        "15",
        "16"
      ],
      "answer": 1,
      "explain": "Mọi siêu khóa phải chứa A và có thể kết hợp với bất kỳ tập con nào của {B, C, D}. Số siêu khóa = 2³ = 8."
    },
    {
      "id": "ch5_q26",
      "q": "Khẳng định nào sau đây là ĐÚNG về quan hệ giữa hai khóa dự bị khác nhau K₁ và K₂ của cùng một bảng R?",
      "options": [
        "K₁ và K₂ luôn phải rời nhau (K₁ ∩ K₂ = ∅)",
        "K₁ và K₂ luôn có số lượng thuộc tính bằng nhau",
        "Không khóa nào là tập con của khóa kia (K₁ ⊄ K₂ và K₂ ⊄ K₁)",
        "K₁ ∪ K₂ luôn bằng toàn bộ tập thuộc tính R"
      ],
      "answer": 2,
      "explain": "Do tính tối thiểu của khóa dự bị, không thể có K₁ ⊂ K₂. Tuy nhiên K₁ và K₂ hoàn toàn có thể chồng lấp hoặc khác số lượng thuộc tính."
    },
    {
      "id": "ch5_q27",
      "q": "Sự khác nhau căn bản giữa bao đóng tập thuộc tính {X}⁺ và bao đóng tập phụ thuộc hàm F⁺ là gì?",
      "options": [
        "{X}⁺ là một tập các thuộc tính; F⁺ là một tập các phụ thuộc hàm",
        "{X}⁺ là tập các phụ thuộc hàm; F⁺ là tập các thuộc tính",
        "{X}⁺ luôn lớn hơn F⁺ về số phần tử",
        "Hai khái niệm này hoàn toàn đồng nhất"
      ],
      "answer": 0,
      "explain": "{X}⁺ ⊆ R là tập các thuộc tính bị X xác định hàm; còn F⁺ là tập tất cả các FD có thể suy diễn logic từ F."
    },
    {
      "id": "ch5_q28",
      "q": "Thuật toán tính bao đóng {X}⁺ trên quan hệ R với tập FD F có tính chất nào sau đây?",
      "options": [
        "Kết quả phụ thuộc vào thứ tự duyệt các FD trong F",
        "Có thể lặp vô hạn nếu tập FD chứa chu trình như A → B, B → A",
        "Luôn dừng sau tối đa |R| - |X| vòng lặp mở rộng, không phụ thuộc thứ tự duyệt và luôn có X ⊆ {X}⁺",
        "Chỉ chạy đúng khi F đã là phủ tối thiểu"
      ],
      "answer": 2,
      "explain": "Mỗi vòng lặp thực sự thêm ít nhất 1 thuộc tính mới từ R \\ X nên tối đa |R| - |X| bước mở rộng là dừng, kết quả duy nhất bất kể thứ tự duyệt FD."
    },
    {
      "id": "ch5_q29",
      "q": "Cho R(A, B, C, D, E) và F = {A → B, BC → D, D → E}. Bao đóng {A, C}⁺ bằng tập nào?",
      "options": [
        "{A, B, C}",
        "{A, B, C, D}",
        "{A, C, D, E}",
        "{A, B, C, D, E}"
      ],
      "answer": 3,
      "explain": "Bước 0: {A, C}. Dùng A → B được {A, B, C}. Dùng BC → D được {A, B, C, D}. Dùng D → E được {A, B, C, D, E} = R."
    },
    {
      "id": "ch5_q30",
      "q": "Cho R(A, B, C, D, E) và F = {AB → C, C → D, B → E, E → A}. Tính bao đóng {B}⁺:",
      "options": [
        "{B, E, A}",
        "{A, B, C, E}",
        "{A, B, C, D, E}",
        "{B, E}"
      ],
      "answer": 2,
      "explain": "{B} →(B→E) {B, E} →(E→A) {A, B, E} →(AB→C) {A, B, C, E} →(C→D) {A, B, C, D, E}. Vậy B là một khóa dự bị của R."
    },
    {
      "id": "ch5_q31",
      "q": "Cho R(A, B, C, D, E) và F = {A → BC, CD → E, B → D, E → A}. FD nào sau đây suy diễn được từ F?",
      "options": [
        "B → E",
        "C → A",
        "A → E",
        "D → B"
      ],
      "answer": 2,
      "explain": "Tính {A}⁺: {A} → {A, B, C} (A→BC) → {A, B, C, D} (B→D) → {A, B, C, D, E} (CD→E). Vì E ∈ {A}⁺ nên A → E suy diễn được từ F."
    },
    {
      "id": "ch5_q32",
      "q": "Cho R(A, B, C, D, E, G) và F = {AB → C, C → A, BC → D, ACD → B, BE → C, CE → AG, CG → BD}. Bao đóng {B, D}⁺ là:",
      "options": [
        "{B, D}",
        "{A, B, C, D}",
        "{B, C, D}",
        "{A, B, C, D, E, G}"
      ],
      "answer": 0,
      "explain": "Không có FD nào trong F có vế trái là tập con của {B, D}. Do đó thuật toán dừng ngay ở bước khởi tạo: {B, D}⁺ = {B, D}."
    },
    {
      "id": "ch5_q33",
      "q": "Cho R(A, B, C, D, E, G) và F = {A → B, B → C, CD → E, E → G}. Tập thuộc tính {A, D} có phải siêu khóa của R không?",
      "options": [
        "Không, vì thiếu G",
        "Không, vì thiếu B và C",
        "Có, vì {A, D}⁺ = {A, B, C, D, E, G} = R",
        "Không thể kết luận bằng bao đóng"
      ],
      "answer": 2,
      "explain": "{A, D} →(A→B) {A, B, D} →(B→C) {A, B, C, D} →(CD→E) {A, B, C, D, E} →(E→G) {A, B, C, D, E, G} = R. Nên {A, D} là siêu khóa."
    },
    {
      "id": "ch5_q34",
      "q": "Để kiểm tra một tập X có phải là KHÓA DỰ BỊ của R hay không bằng bao đóng, ta cần kiểm tra điều kiện nào?",
      "options": [
        "Chỉ cần {X}⁺ = R",
        "{X}⁺ = R và với mọi thuộc tính A ∈ X, {X \\ {A}}⁺ ≠ R",
        "{X}⁺ ≠ R và mọi thuộc tính A ∈ X đều có {A}⁺ ≠ R",
        "Tồn tại ít nhất một A ∈ X sao cho {X \\ {A}}⁺ ≠ R"
      ],
      "answer": 1,
      "explain": "{X}⁺ = R đảm bảo X là siêu khóa; còn {X \\ {A}}⁺ ≠ R với MỌI A ∈ X đảm bảo tính tối thiểu (không bỏ bớt được thuộc tính nào)."
    },
    {
      "id": "ch5_q35",
      "q": "Trong thuật toán tìm tất cả các khóa bằng phân hoạch 4 nhóm L, N, R, M, những thuộc tính thuộc nhóm nào CHẮC CHẮN nằm trong mọi khóa dự bị?",
      "options": [
        "Chỉ nhóm L (chỉ xuất hiện ở vế trái)",
        "Nhóm L ∪ M",
        "Nhóm L ∪ N (chỉ ở vế trái hợp với không xuất hiện trong FD nào)",
        "Nhóm N ∪ R"
      ],
      "answer": 2,
      "explain": "Các thuộc tính ở L và N không bao giờ xuất hiện ở vế phải của FD không tầm thường nào, nên không thể được suy ra từ thuộc tính khác ⇒ buộc phải có mặt trong mọi khóa."
    },
    {
      "id": "ch5_q36",
      "q": "Trong thuật toán tìm khóa, nhóm thuộc tính R (chỉ xuất hiện ở vế phải của các FD không tầm thường) có vai trò gì?",
      "options": [
        "Không thuộc bất kỳ khóa dự bị nào của quan hệ",
        "Bắt buộc thuộc ít nhất một khóa dự bị",
        "Luôn nằm trong mọi siêu khóa",
        "Phải kết hợp với nhóm N để tạo khóa"
      ],
      "answer": 0,
      "explain": "Thuộc tính chỉ ở vế phải không giúp suy ra thuộc tính mới nào khi nằm ở vế trái, đồng thời luôn tự được sinh ra từ các thuộc tính khác, nên không bao giờ nằm trong khóa dự bị."
    },
    {
      "id": "ch5_q37",
      "q": "Cho R(A, B, C, D, E) và F = {A → B, BC → D}. Khóa dự bị của R là gì?",
      "options": [
        "Chỉ có {A, C}",
        "Chỉ có {A, C, E}",
        "Hai khóa {A, C, E} và {B, C, E}",
        "Chỉ có {A, B, C, E}"
      ],
      "answer": 1,
      "explain": "Phân nhóm: L={A, C}, R={D}, M={B}, N={E}. K₀ = L ∪ N = {A, C, E}. Tính {A, C, E}⁺ = {A, B, C, D, E} = R ⇒ {A, C, E} là khóa duy nhất (nhớ không bỏ sót E ∈ N!)."
    },
    {
      "id": "ch5_q38",
      "q": "Cho R(A, B, C, D) và F = {A → B, B → C, C → A}. Tập tất cả các khóa dự bị của R là:",
      "options": [
        "{A}, {B}, {C}",
        "{A, D}, {B, D}, {C, D}",
        "{A, B, C, D}",
        "Chỉ có {A, D}"
      ],
      "answer": 1,
      "explain": "L = ∅, R = ∅, M = {A, B, C}, N = {D}. K₀ = {D}, {D}⁺ = {D} ≠ R. Thử thêm 1 thuộc tính từ M: {AD}⁺ = {BD}⁺ = {CD}⁺ = R. Vậy có 3 khóa: AD, BD, CD."
    },
    {
      "id": "ch5_q39",
      "q": "Cho R(A, B, C, D, E) và F = {AB → C, C → A, BC → D, D → E}. Tất cả các khóa dự bị của R là:",
      "options": [
        "Chỉ có AB",
        "AB và BC",
        "AB, BC và BD",
        "AB, BC và CD"
      ],
      "answer": 1,
      "explain": "L = {B}, N = ∅, R = {E}, M = {A, C, D}. {B}⁺ = {B}. Thử thêm 1 phần tử từ M: {AB}⁺ = R (khóa), {BC}⁺ = R (khóa), {BD}⁺ = {B, D, E} ≠ R. Tập con cỡ 2 của M đều chứa A hoặc C nên không tối thiểu. Kết quả: AB và BC."
    },
    {
      "id": "ch5_q40",
      "q": "Cho R(A, B, C, D) và F = {AB → C, C → D, D → A}. Quan hệ R có bao nhiêu khóa dự bị?",
      "options": [
        "1 khóa (AB)",
        "2 khóa (AB, BC)",
        "3 khóa (AB, BC, BD)",
        "4 khóa (AB, BC, BD, CD)"
      ],
      "answer": 2,
      "explain": "L = {B}, N = ∅, R = ∅, M = {A, C, D}. {B}⁺ = {B}. Thử thêm 1 phần tử từ M: {AB}⁺ = R, {BC}⁺ = {B, C, D, A} = R, {BD}⁺ = {B, D, A, C} = R. Vậy có 3 khóa: AB, BC, BD."
    },
    {
      "id": "ch5_q41",
      "q": "Cho R(A, B, C, D) và F = {A → B, B → C, C → D, D → A}. Số lượng khóa dự bị của R là:",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 3,
      "explain": "Vì các FD tạo thành một chu trình kín qua cả 4 thuộc tính, nên {A}⁺ = {B}⁺ = {C}⁺ = {D}⁺ = R. Có 4 khóa dự bị: A, B, C, D."
    },
    {
      "id": "ch5_q42",
      "q": "Trong thuật toán tìm khóa, nếu đặt K₀ = L ∪ N và tính được {K₀}⁺ = R, ta có thể kết luận ngay điều gì?",
      "options": [
        "K₀ là khóa dự bị duy nhất của quan hệ R",
        "Vẫn phải duyệt thêm tất cả các tập con của M để tìm khóa khác",
        "Quan hệ R không có khóa nào",
        "Nhóm M chắc chắn phải là tập rỗng"
      ],
      "answer": 0,
      "explain": "Vì K₀ = L ∪ N buộc phải có mặt trong MỌI khóa, nên nếu chính K₀ đã là siêu khóa thì mọi tập lớn hơn K₀ đều không tối thiểu ⇒ K₀ là khóa duy nhất."
    },
    {
      "id": "ch5_q43",
      "q": "Hai tập phụ thuộc hàm S và T trên cùng lược đồ R được gọi là tương đương (S ≡ T) khi nào?",
      "options": [
        "Khi S và T có cùng số lượng phụ thuộc hàm",
        "Khi mọi thuộc tính xuất hiện trong S cũng xuất hiện trong T",
        "Khi S⁺ = T⁺ (mọi FD của S suy ra từ T và mọi FD của T suy ra từ S)",
        "Khi S là tập con của T"
      ],
      "answer": 2,
      "explain": "S và T tương đương khi chúng có cùng bao đóng tập FD (S⁺ = T⁺), nghĩa là S là phủ của T và T cũng là phủ của S."
    },
    {
      "id": "ch5_q44",
      "q": "Điều kiện nào KHÔNG nằm trong định nghĩa của phủ tối thiểu (minimal cover) G?",
      "options": [
        "Vế phải của mỗi FD trong G chỉ gồm đúng 1 thuộc tính",
        "Không thể xóa bất kỳ FD nào khỏi G mà tập còn lại vẫn tương đương G",
        "Không thể bỏ bất kỳ thuộc tính nào ở vế trái của một FD mà vẫn tương đương G",
        "Phủ tối thiểu của một tập FD F luôn là duy nhất"
      ],
      "answer": 3,
      "explain": "Phủ tối thiểu KHÔNG duy nhất! Tùy thứ tự rút gọn FD dư thừa hoặc thuộc tính dư ở vế trái mà có thể thu được nhiều phủ tối thiểu khác nhau."
    },
    {
      "id": "ch5_q45",
      "q": "Tìm phủ tối thiểu của tập FD F = {A → BC, B → C, A → B, AB → C}:",
      "options": [
        "{A → B, B → C}",
        "{A → B, A → C}",
        "{A → B, B → C, AB → C}",
        "{A → BC, B → C}"
      ],
      "answer": 0,
      "explain": "Tách vế phải: {A → B, A → C, B → C, AB → C}. Rút gọn vế trái AB → C còn B → C (hoặc A → C), thu được {A → B, A → C, B → C}. Vì A → C suy ra từ A → B và B → C nên xóa A → C ⇒ còn {A → B, B → C}."
    },
    {
      "id": "ch5_q46",
      "q": "Khi rút gọn để tìm phủ tối thiểu của F = {A → B, B → A, B → C, C → B, A → C, C → A}, tại sao không được đồng thời xóa cả A → C lẫn B → C trong cùng một bước dựa trên tập F ban đầu?",
      "options": [
        "Vì B → C không suy ra được từ các FD còn lại",
        "Vì dễ mắc lỗi lập luận vòng quanh: sau khi xóa một FD, FD kia có thể không còn dư thừa trên tập hiện tại nữa",
        "Vì không được phép xóa quá 1 FD khỏi tập F",
        "Vì chỉ được xóa các FD có 2 thuộc tính ở vế trái"
      ],
      "answer": 1,
      "explain": "Luôn phải kiểm tra tính dư thừa lần lượt trên tập FD HIỆN TẠI (đã xóa các FD trước đó), nếu kiểm tra song song trên tập gốc sẽ xóa quá tay gây mất tương đương."
    },
    {
      "id": "ch5_q47",
      "q": "Khi chiếu tập FD F của quan hệ R xuống quan hệ con R₁ = π_L(R) (với L ⊆ R), tại sao ta phải tính bao đóng {X}⁺ dựa trên TOÀN BỘ F của R?",
      "options": [
        "Để giảm số lượng thuộc tính trong L",
        "Vì các FD gốc chỉ nằm trong L không đủ; có thể tồn tại FD bắc cầu 'đi vòng' qua thuộc tính bị loại khỏi L",
        "Vì các FD trong R₁ không thể chứa thuộc tính khóa",
        "Để đảm bảo R₁ luôn có đúng 1 khóa duy nhất"
      ],
      "answer": 1,
      "explain": "Ví dụ R(A,B,C) có A → B, B → C. Nếu chiếu xuống R₁(A,C) mà chỉ nhặt FD gốc trong {A,C} sẽ ra ∅, bỏ sót A → C được suy ra bắc cầu qua B."
    },
    {
      "id": "ch5_q48",
      "q": "Cho R(A, B, C, D) với F = {A → B, B → C, C → D}. Kết quả chiếu F xuống quan hệ con R₁(A, C, D) (dạng tối giản) là:",
      "options": [
        "{C → D}",
        "{A → C, C → D}",
        "{A → D, C → D}",
        "∅ (không có FD không tầm thường nào)"
      ],
      "answer": 1,
      "explain": "Trên R: {A}⁺ = {A, B, C, D} ⇒ trong R₁ có A → C, A → D; {C}⁺ = {C, D} ⇒ C → D; {D}⁺ = {D}. Vì A → D suy ra từ A → C và C → D, dạng tối giản là {A → C, C → D}."
    },
    {
      "id": "ch5_q49",
      "q": "Cho R(A, B, C) với F = {A → B, B → C, C → A}. Khi chiếu F xuống R₁(A, C), tập FD không tầm thường thu được là:",
      "options": [
        "{C → A}",
        "{A → C}",
        "{A → C, C → A}",
        "∅"
      ],
      "answer": 2,
      "explain": "Trên R: {A}⁺ = {A, B, C} ⇒ giao với {A, C} cho A → C; {C}⁺ = {C, A, B} ⇒ cho C → A. Vậy tập FD chiếu là {A → C, C → A}."
    },
    {
      "id": "ch5_q50",
      "q": "Cho R(A, B, C, D) với F = {AB → C, C → D, D → A}. Phép chiếu tối giản của F xuống R₁(A, B, D) là:",
      "options": [
        "{D → A}",
        "{D → A, AB → D}",
        "{D → A, BD → A}",
        "{AB → D}"
      ],
      "answer": 1,
      "explain": "Tính bao đóng trên R cho các tập con của {A,B,D}: {D}⁺={D,A} ⇒ D → A; {AB}⁺={A,B,C,D} ⇒ AB → D; {BD}⁺={B,D,A,C} ⇒ BD → A (dư vì có D → A). Vậy kết quả tối giản là {D → A, AB → D}."
    }
  ]
});
