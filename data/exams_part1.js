window.CSDL_DATA.exams.push(
  {
    id: "exam1",
    number: 1,
    title: "Đề tổng hợp số 1",
    subtitle: "Củng cố khái niệm nền tảng & mô hình hóa dữ liệu",
    durationMinutes: 30,
    difficulty: "Cơ bản",
    questions: [
      {
        id: "ex1_q1",
        chapter: 1,
        q: "Trong hệ quản trị cơ sở dữ liệu (DBMS), dữ liệu mô tả cấu trúc, kiểu dữ liệu và các ràng buộc của cơ sở dữ liệu được gọi là gì?",
        options: [
          "Siêu dữ liệu (Metadata)",
          "Thể hiện dữ liệu (Instance)",
          "Chỉ mục dữ liệu (Index)",
          "Nhật ký giao dịch (Transaction Log)"
        ],
        answer: 0,
        explain: "Metadata (siêu dữ liệu) là 'dữ liệu về dữ liệu', được lưu trong từ điển dữ liệu (System Catalog) để mô tả lược đồ, kiểu dữ liệu và ràng buộc."
      },
      {
        id: "ex1_q2",
        chapter: 1,
        q: "Kiến trúc 3 mức ANSI-SPARC của hệ cơ sở dữ liệu bao gồm ba mức nào?",
        options: [
          "Mức phần cứng, mức hệ điều hành, mức ứng dụng",
          "Mức ngoài (External), mức khái niệm (Conceptual), mức trong (Internal)",
          "Mức người dùng, mức mạng, mức lưu trữ đám mây",
          "Mức bảng, mức khung nhìn, mức chỉ mục"
        ],
        answer: 1,
        explain: "Kiến trúc ANSI-SPARC gồm 3 mức: Mức ngoài (khung nhìn người dùng), Mức khái niệm (lược đồ logic toàn cục) và Mức trong (tổ chức lưu trữ vật lý)."
      },
      {
        id: "ex1_q3",
        chapter: 1,
        q: "Sự khác biệt cốt lõi giữa Lược đồ (Schema) và Thể hiện (Instance) của một cơ sở dữ liệu là gì?",
        options: [
          "Schema thay đổi liên tục theo từng giây, còn Instance cố định hoàn toàn",
          "Schema là dữ liệu thực tế trên đĩa, còn Instance là sơ đồ thiết kế",
          "Schema mô tả cấu trúc logic và ít thay đổi, còn Instance là tập dữ liệu tại một thời điểm cụ thể và thay đổi thường xuyên",
          "Schema chỉ tồn tại trong mô hình ER, còn Instance chỉ tồn tại trong SQL"
        ],
        answer: 2,
        explain: "Schema là bản thiết kế cấu trúc dữ liệu (ít biến đổi), còn Instance (trạng thái CSDL) là ảnh chụp toàn bộ dữ liệu thực tế tại một thời điểm."
      },
      {
        id: "ex1_q4",
        chapter: 1,
        q: "Trong DBMS, thành phần nào chịu trách nhiệm quản lý việc nạp các trang dữ liệu từ đĩa cứng lên bộ nhớ chính (RAM) và quyết định trang nào cần thay thế khi bộ đệm đầy?",
        options: [
          "Query Parser (Bộ phân tích cú pháp)",
          "Transaction Scheduler (Bộ lập lịch)",
          "Data Dictionary (Từ điển dữ liệu)",
          "Buffer Manager (Bộ quản lý bộ đệm)"
        ],
        answer: 3,
        explain: "Buffer Manager quản lý vùng nhớ đệm (buffer pool) trong RAM, điều phối việc đọc/ghi trang dữ liệu giữa đĩa cứng và RAM (dùng các thuật toán như LRU)."
      },
      {
        id: "ex1_q5",
        chapter: 2,
        q: "Trong mô hình thực thể - liên kết (ER), thuộc tính 'Tuổi' có thể được tính toán từ thuộc tính 'Ngày sinh' thuộc loại thuộc tính nào?",
        options: [
          "Thuộc tính dẫn xuất (Derived attribute)",
          "Thuộc tính phức hợp (Composite attribute)",
          "Thuộc tính đa trị (Multivalued attribute)",
          "Thuộc tính khóa (Key attribute)"
        ],
        answer: 0,
        explain: "Thuộc tính dẫn xuất có giá trị suy ra được từ các thuộc tính khác hoặc từ hệ thống, thường được biểu diễn bằng hình elip nét đứt trong sơ đồ ER."
      },
      {
        id: "ex1_q6",
        chapter: 2,
        q: "Một thực thể yếu (Weak Entity) trong mô hình ER có đặc điểm nào sau đây?",
        options: [
          "Không có bất kỳ thuộc tính nào",
          "Không có khóa chính riêng đủ để định danh duy nhất mà phụ thuộc vào thực thể chủ thông qua liên kết định danh",
          "Luôn có bậc liên kết lớn hơn hoặc bằng 3",
          "Không bao giờ tham gia đầy đủ vào liên kết với thực thể chủ"
        ],
        answer: 1,
        explain: "Thực thể yếu chỉ có khóa bộ phận (discriminator/partial key), luôn tham gia đầy đủ (total participation) vào liên kết định danh với thực thể chủ."
      },
      {
        id: "ex1_q7",
        chapter: 2,
        q: "Trong sơ đồ ER, ký hiệu đường nối đôi (hoặc ràng buộc min = 1) giữa tập thực thể E và tập liên kết R biểu thị điều gì?",
        options: [
          "Tập thực thể E có nhiều khóa chính",
          "Liên kết R là liên kết đệ quy",
          "Tập thực thể E tham gia đầy đủ (Total Participation) vào liên kết R",
          "Tập thực thể E tham gia một phần (Partial Participation) vào liên kết R"
        ],
        answer: 2,
        explain: "Đường nối đôi (tham gia đầy đủ) bắt buộc mọi thực thể thuộc E phải xuất hiện trong ít nhất một thể hiện của liên kết R."
      },
      {
        id: "ex1_q8",
        chapter: 2,
        q: "Trong mô hình EER (mở rộng), khi một thực thể thuộc lớp cha KHÔNG ĐƯỢC PHÉP đồng thời thuộc nhiều hơn một lớp con trong cùng một chuyên biệt hóa, ràng buộc này gọi là gì?",
        options: [
          "Chồng lấn (Overlapping)",
          "Toàn phần (Total)",
          "Bộ phận (Partial)",
          "Rời nhau (Disjoint)"
        ],
        answer: 3,
        explain: "Ràng buộc Disjoint (ký hiệu 'd') quy định một thực thể lớp cha chỉ có thể thuộc tối đa một lớp con; ngược lại Overlapping (ký hiệu 'o') cho phép thuộc nhiều lớp con."
      },
      {
        id: "ex1_q9",
        chapter: 3,
        q: "Ai là người đề xuất Mô hình dữ liệu Quan hệ (Relational Data Model) vào năm 1970?",
        options: [
          "Edgar F. Codd",
          "Peter Chen",
          "Raymond Boyce",
          "Jim Gray"
        ],
        answer: 0,
        explain: "Edgar F. Codd công bố bài báo kinh điển 'A Relational Model of Data for Large Shared Data Banks' năm 1970, đặt nền móng cho mô hình quan hệ."
      },
      {
        id: "ex1_q10",
        chapter: 3,
        q: "Trong mô hình quan hệ, 'Bậc' (Degree) và 'Lực lượng' (Cardinality) của một quan hệ lần lượt là gì?",
        options: [
          "Số bộ (hàng) và số thuộc tính (cột)",
          "Số thuộc tính (cột) và số bộ (hàng)",
          "Số khóa chính và số khóa ngoại",
          "Số bảng trong CSDL và số liên kết giữa chúng"
        ],
        answer: 1,
        explain: "Bậc (Degree) là số lượng thuộc tính (cột) của lược đồ quan hệ; Lực lượng (Cardinality) là số lượng bộ (hàng) hiện có trong quan hệ."
      },
      {
        id: "ex1_q11",
        chapter: 3,
        q: "Theo ràng buộc toàn vẹn thực thể (Entity Integrity) trong mô hình quan hệ, khẳng định nào sau đây là đúng?",
        options: [
          "Giá trị khóa ngoại không bao giờ được phép mang giá trị NULL",
          "Mọi thuộc tính không khóa đều không được trùng lặp",
          "Không có bất kỳ thuộc tính nào thuộc khóa chính được phép mang giá trị NULL",
          "Mỗi bảng chỉ được phép có đúng một khóa ngoại"
        ],
        answer: 2,
        explain: "Toàn vẹn thực thể yêu cầu các thuộc tính tạo nên khóa chính (Primary Key) không được nhận giá trị NULL để đảm bảo định danh duy nhất mọi bộ."
      },
      {
        id: "ex1_q12",
        chapter: 3,
        q: "Khi ánh xạ một tập liên kết nhị phân nhiều-nhiều (M:N) từ mô hình ER sang mô hình quan hệ, ta thực hiện như thế nào?",
        options: [
          "Gộp hai bảng thực thể lại thành một bảng duy nhất",
          "Thêm khóa chính của bảng bên trái làm khóa ngoại vào bảng bên phải",
          "Bỏ qua liên kết vì mô hình quan hệ không hỗ trợ liên kết M:N",
          "Tạo một quan hệ (bảng) mới chứa khóa chính của cả hai thực thể tham gia làm khóa ngoại (và hợp lại làm khóa chính), kèm các thuộc tính của liên kết"
        ],
        answer: 3,
        explain: "Bước 5 của thuật toán ánh xạ 7 bước quy định mọi liên kết M:N đều phải tạo bảng riêng có khóa chính là tổ hợp các khóa chính của các thực thể tham gia."
      },
      {
        id: "ex1_q13",
        chapter: 4,
        q: "Tập 5 phép toán cơ sở (nguyên thủy) của Đại số Quan hệ bao gồm những phép toán nào?",
        options: [
          "Chọn (σ), Chiếu (π), Tích Đề-các (×), Hợp (∪), Hiệu (−)",
          "Chọn (σ), Chiếu (π), Kết tự nhiên (⋈), Giao (∩), Chia (÷)",
          "Hợp (∪), Giao (∩), Hiệu (−), Chia (÷), Đổi tên (ρ)",
          "Chọn (σ), Kết theta (⋈_θ), Kết ngoài, Hợp (∪), Giao (∩)"
        ],
        answer: 0,
        explain: "5 phép toán cơ sở là σ, π, ×, ∪, −. Các phép khác như giao (∩), kết (⋈), chia (÷) đều có thể biểu diễn lại thông qua 5 phép cơ sở này."
      },
      {
        id: "ex1_q14",
        chapter: 4,
        q: "Để thực hiện phép hợp (R ∪ S) hoặc phép hiệu (R − S) giữa hai quan hệ R và S, điều kiện khả hợp (Union Compatibility) yêu cầu điều gì?",
        options: [
          "R và S phải có cùng số lượng bộ (lực lượng)",
          "R và S phải có cùng bậc (số thuộc tính) và các thuộc tính tương ứng phải có cùng miền giá trị",
          "R và S phải có cùng khóa chính",
          "R và S phải có ít nhất một bộ dữ liệu giống nhau"
        ],
        answer: 1,
        explain: "Hai quan hệ khả hợp khi chúng có cùng số cột (bậc) và miền giá trị của từng cặp cột tương ứng là tương thích nhau."
      },
      {
        id: "ex1_q15",
        chapter: 4,
        q: "Phép toán nào trong Đại số Quan hệ được dùng để chọn ra một tập con các cột (thuộc tính) của quan hệ và tự động loại bỏ các bộ trùng lặp?",
        options: [
          "Phép chọn (σ)",
          "Phép đổi tên (ρ)",
          "Phép chiếu (π)",
          "Phép tích Đề-các (×)"
        ],
        answer: 2,
        explain: "Phép chiếu π (Projection) trích xuất các thuộc tính được chỉ định và vì kết quả là một tập hợp trong đại số quan hệ nên các bộ trùng lặp bị loại bỏ."
      },
      {
        id: "ex1_q16",
        chapter: 4,
        q: "Trong MySQL, sự khác biệt chính giữa ràng buộc PRIMARY KEY và UNIQUE trên một cột là gì?",
        options: [
          "PRIMARY KEY cho phép trùng lặp, còn UNIQUE thì không",
          "UNIQUE chỉ dùng được cho kiểu số nguyên, còn PRIMARY KEY dùng cho mọi kiểu",
          "Một bảng có thể có nhiều PRIMARY KEY nhưng chỉ có tối đa một UNIQUE",
          "PRIMARY KEY không cho phép NULL và mỗi bảng chỉ có tối đa một khóa chính; UNIQUE cho phép giá trị NULL (trong MySQL cho phép nhiều NULL) và một bảng có thể có nhiều ràng buộc UNIQUE"
        ],
        answer: 3,
        explain: "Mỗi bảng chỉ có tối đa 1 PRIMARY KEY (bắt buộc NOT NULL + duy nhất). Ngược lại, có thể khai báo nhiều ràng buộc UNIQUE và UNIQUE cho phép NULL."
      },
      {
        id: "ex1_q17",
        chapter: 5,
        q: "Phụ thuộc hàm X → Y được thỏa mãn trên một quan hệ r khi nào?",
        options: [
          "Với mọi cặp bộ t1, t2 thuộc r, nếu t1[X] = t2[X] thì bắt buộc t1[Y] = t2[Y]",
          "Với mọi cặp bộ t1, t2 thuộc r, nếu t1[Y] = t2[Y] thì bắt buộc t1[X] = t2[X]",
          "Tập thuộc tính X luôn là tập con của Y",
          "Mọi giá trị trong X đều là duy nhất trong toàn bộ quan hệ r"
        ],
        answer: 0,
        explain: "Theo định nghĩa, X → Y nghĩa là giá trị của X xác định duy nhất giá trị của Y: hễ hai bộ giống nhau trên X thì phải giống nhau trên Y."
      },
      {
        id: "ex1_q18",
        chapter: 5,
        q: "Ba tiên đề cơ bản trong hệ tiên đề Armstrong cho phụ thuộc hàm là gì?",
        options: [
          "Hợp, Phân rã, Giả bắc cầu",
          "Phản xạ (Reflexivity), Tăng trưởng (Augmentation), Bắc cầu (Transitivity)",
          "Phản xạ, Đối xứng, Bắc cầu",
          "Chọn, Chiếu, Kết nối"
        ],
        answer: 1,
        explain: "Hệ tiên đề Armstrong gồm 3 tiên đề cơ bản: Phản xạ (Y ⊆ X ⇒ X → Y), Tăng trưởng (X → Y ⇒ XZ → YZ), Bắc cầu (X → Y và Y → Z ⇒ X → Z)."
      },
      {
        id: "ex1_q19",
        chapter: 5,
        q: "Cho lược đồ quan hệ R(A, B, C, D) với tập phụ thuộc hàm F = {A → B, B → C}. Bao đóng {A}⁺ của tập thuộc tính {A} đối với F là gì?",
        options: [
          "{A, B}",
          "{A, C}",
          "{A, B, C}",
          "{A, B, C, D}"
        ],
        answer: 2,
        explain: "Bắt đầu từ {A}. Dùng A → B được {A, B}. Dùng B → C được {A, B, C}. Không còn phụ thuộc hàm nào áp dụng được nữa nên {A}⁺ = {A, B, C}."
      },
      {
        id: "ex1_q20",
        chapter: 6,
        q: "Một lược đồ quan hệ đạt Dạng chuẩn 1 (1NF) khi thỏa mãn điều kiện nào?",
        options: [
          "Không có phụ thuộc hàm bắc cầu",
          "Không có phụ thuộc hàm bộ phận vào khóa",
          "Mọi thuộc tính đều là khóa chính",
          "Mọi thuộc tính chỉ nhận các giá trị nguyên tố (đơn trị, không phân chia được thành tập hợp hay bảng lồng)"
        ],
        answer: 3,
        explain: "1NF yêu cầu miền giá trị của mọi thuộc tính phải là nguyên tố (atomic), không chứa thuộc tính đa trị hay nhóm lặp."
      },
      {
        id: "ex1_q21",
        chapter: 6,
        q: "Khi xóa sinh viên cuối cùng của một lớp học trong bảng chưa chuẩn hóa khiến thông tin về tên lớp và phòng học của lớp đó cũng bị mất theo, hiện tượng này gọi là gì?",
        options: [
          "Dị thường xóa (Deletion Anomaly)",
          "Dị thường chèn (Insertion Anomaly)",
          "Dị thường cập nhật (Update Anomaly)",
          "Đọc bẩn (Dirty Read)"
        ],
        answer: 0,
        explain: "Deletion Anomaly xảy ra khi việc xóa một bản ghi làm mất ngoài ý muốn thông tin về một thực thể khác được lưu chung trong bảng."
      },
      {
        id: "ex1_q22",
        chapter: 6,
        q: "Phân rã một lược đồ quan hệ R thành R1 và R2 được gọi là 'kết nối không mất thông tin' (Lossless Join) khi nào?",
        options: [
          "Số cột của R1 và R2 bằng nhau",
          "Với mọi quan hệ r hợp lệ của R, phép kết tự nhiên π_R1(r) ⋈ π_R2(r) cho lại đúng quan hệ r ban đầu (không sinh bộ giả)",
          "Tập thuộc tính của R1 và R2 hoàn toàn rời nhau",
          "Mọi phụ thuộc hàm đều nằm gọn trong R1"
        ],
        answer: 1,
        explain: "Lossless Join đảm bảo khi chiếu r lên R1, R2 rồi kết tự nhiên trở lại ta thu được chính xác r mà không phát sinh bộ giả (spurious tuples)."
      },
      {
        id: "ex1_q23",
        chapter: 7,
        q: "Thứ tự thực thi logic đúng của các mệnh đề trong một câu truy vấn SQL cơ bản là gì?",
        options: [
          "SELECT → FROM → WHERE → DISTINCT → ORDER BY",
          "FROM → SELECT → WHERE → ORDER BY → DISTINCT",
          "FROM → WHERE → SELECT → DISTINCT → ORDER BY",
          "WHERE → FROM → SELECT → ORDER BY → DISTINCT"
        ],
        answer: 2,
        explain: "HQT CSDL xử lý logic theo thứ tự: xác định nguồn dữ liệu (FROM) → lọc dòng (WHERE) → tính toán/chọn cột (SELECT) → khử trùng (DISTINCT) → sắp xếp (ORDER BY)."
      },
      {
        id: "ex1_q24",
        chapter: 7,
        q: "Trong SQL, để kiểm tra một cột `Email` có mang giá trị NULL hay không, cách viết nào sau đây là đúng chuẩn?",
        options: [
          "WHERE Email = NULL",
          "WHERE Email == NULL",
          "WHERE Email <> NULL",
          "WHERE Email IS NULL"
        ],
        answer: 3,
        explain: "Mọi phép so sánh (=, <>, !=) với NULL đều trả về UNKNOWN chứ không phải TRUE. Phải dùng toán tử IS NULL hoặc IS NOT NULL."
      },
      {
        id: "ex1_q25",
        chapter: 7,
        q: "Trong mệnh đề LIKE của SQL, ký tự đại diện `%` và `_` lần lượt có ý nghĩa gì?",
        options: [
          "`%` đại diện cho chuỗi bất kỳ (0 hoặc nhiều ký tự); `_` đại diện cho đúng 1 ký tự bất kỳ",
          "`%` đại diện cho đúng 1 ký tự; `_` đại diện cho 0 hoặc nhiều ký tự",
          "`%` đại diện cho chữ số; `_` đại diện cho khoảng trắng",
          "Cả `%` và `_` đều đại diện cho 1 hoặc nhiều ký tự"
        ],
        answer: 0,
        explain: "Trong SQL chuẩn, `%` khớp với chuỗi có độ dài bất kỳ (kể cả chuỗi rỗng), còn `_` khớp với chính xác một ký tự đơn."
      },
      {
        id: "ex1_q26",
        chapter: 7,
        q: "Sự khác biệt giữa toán tử tập hợp `UNION` và `UNION ALL` trong SQL là gì?",
        options: [
          "`UNION` gộp các cột, còn `UNION ALL` gộp các hàng",
          "`UNION` tự động loại bỏ các dòng trùng lặp, còn `UNION ALL` giữ nguyên tất cả kể cả dòng trùng lặp",
          "`UNION ALL` chỉ hoạt động khi có mệnh đề ORDER BY",
          "`UNION` nhanh hơn `UNION ALL` vì không cần kiểm tra trùng lặp"
        ],
        answer: 1,
        explain: "`UNION` thực hiện khử trùng (tốn thêm chi phí sắp xếp/băm), trong khi `UNION ALL` nối thẳng hai tập kết quả và giữ nguyên các bản sao."
      },
      {
        id: "ex1_q27",
        chapter: 8,
        q: "Bốn tính chất ACID của một giao dịch (Transaction) trong CSDL là viết tắt của những từ nào?",
        options: [
          "Accuracy, Consistency, Integrity, Data",
          "Atomicity, Concurrency, Isolation, Dependency",
          "Atomicity, Consistency, Isolation, Durability",
          "Availability, Consistency, Isolation, Durability"
        ],
        answer: 2,
        explain: "ACID gồm: Atomicity (Nguyên tử), Consistency (Nhất quán), Isolation (Cô lập), Durability (Bền vững)."
      },
      {
        id: "ex1_q28",
        chapter: 8,
        q: "Lệnh SQL nào dùng để hoàn tác (hủy bỏ) toàn bộ các thay đổi đã thực hiện trong giao dịch hiện tại kể từ lúc bắt đầu giao dịch?",
        options: [
          "COMMIT",
          "SAVEPOINT",
          "TRUNCATE",
          "ROLLBACK"
        ],
        answer: 3,
        explain: "ROLLBACK hủy bỏ các thao tác ghi chưa được xác nhận của giao dịch hiện tại và đưa CSDL về trạng thái nhất quán trước đó."
      },
      {
        id: "ex1_q29",
        chapter: 8,
        q: "Sự khác biệt giữa câu lệnh `DELETE FROM SinhVien` và `DROP TABLE SinhVien` là gì?",
        options: [
          "`DELETE` chỉ xóa dữ liệu (các dòng) và giữ nguyên cấu trúc bảng; `DROP TABLE` xóa cả dữ liệu lẫn định nghĩa cấu trúc bảng khỏi CSDL",
          "`DELETE` xóa cấu trúc bảng, còn `DROP TABLE` chỉ xóa các dòng",
          "`DROP TABLE` cho phép dùng mệnh đề WHERE để lọc dòng cần xóa",
          "Hai câu lệnh có tác dụng hoàn toàn giống nhau"
        ],
        answer: 0,
        explain: "DELETE thuộc nhóm DML (chỉ xóa bản ghi), còn DROP TABLE thuộc nhóm DDL (xóa toàn bộ bảng, cấu trúc, chỉ mục và dữ liệu)."
      },
      {
        id: "ex1_q30",
        chapter: 8,
        q: "Tính chất Nguyên tử (Atomicity) trong ACID đảm bảo điều gì cho một giao dịch?",
        options: [
          "Mỗi bảng chỉ được chứa giá trị đơn trị",
          "Tất cả các thao tác trong giao dịch phải được thực hiện trọn vẹn, hoặc không có thao tác nào có hiệu lực nếu xảy ra lỗi",
          "Nhiều giao dịch chạy đồng thời không nhìn thấy dữ liệu của nhau",
          "Dữ liệu sau khi COMMIT sẽ không bị mất khi mất điện"
        ],
        answer: 1,
        explain: "Atomicity ('tất cả hoặc không gì cả') đảm bảo giao dịch không bao giờ dừng lại ở trạng thái dở dang."
      }
    ]
  },
  {
    id: "exam2",
    number: 2,
    title: "Đề tổng hợp số 2",
    subtitle: "Nắm chắc ánh xạ ER, đại số quan hệ & SQL cơ bản",
    durationMinutes: 30,
    difficulty: "Cơ bản",
    questions: [
      {
        id: "ex2_q1",
        chapter: 1,
        q: "Trong quản trị hệ thống CSDL, sự khác biệt chính giữa vai trò DA (Data Administrator) và DBA (Database Administrator) là gì?",
        options: [
          "DA chịu trách nhiệm quản lý chính sách, chuẩn hóa và hoạch định dữ liệu ở mức nghiệp vụ; DBA chịu trách nhiệm kỹ thuật như cài đặt, sao lưu, phân quyền và tối ưu hiệu năng DBMS",
          "DA viết câu lệnh SQL, còn DBA chỉ thiết kế giao diện web",
          "DBA làm việc ở mức nghiệp vụ, còn DA quản trị phần cứng máy chủ",
          "DA và DBA là hai tên gọi hoàn toàn giống nhau"
        ],
        answer: 0,
        explain: "DA tập trung vào quản trị tài nguyên dữ liệu ở góc độ chiến lược/nghiệp vụ, còn DBA đảm nhiệm vận hành kỹ thuật hệ quản trị CSDL."
      },
      {
        id: "ex2_q2",
        chapter: 1,
        q: "Cấu trúc chỉ mục phổ biến nhất được các DBMS sử dụng để tăng tốc độ tìm kiếm theo khoảng (range query) và tìm kiếm chính xác trên đĩa cứng là gì?",
        options: [
          "Danh sách liên kết đơn (Linked List)",
          "Cây B-tree / B+-tree",
          "Ngăn xếp (Stack)",
          "Hàng đợi vòng (Circular Queue)"
        ],
        answer: 1,
        explain: "B-tree và đặc biệt là B+-tree có chiều cao thấp, cân bằng tốt, giảm tối đa số lần truy cập đĩa I/O và hỗ trợ duyệt tuần tự theo khoảng rất nhanh."
      },
      {
        id: "ex2_q3",
        chapter: 1,
        q: "Ưu điểm nổi bật của mô hình DBaaS (Database as a Service) so với triển khai On-Premise truyền thống là gì?",
        options: [
          "Người dùng tự quản lý hoàn toàn phần cứng máy chủ tại văn phòng",
          "Không cần kết nối mạng vẫn có thể truy cập từ xa",
          "Giảm gánh nặng vận hành hạ tầng (sao lưu, vá lỗi, mở rộng tự động) và thanh toán linh hoạt theo mức sử dụng",
          "Luôn có chi phí đầu tư ban đầu cao hơn On-Premise"
        ],
        answer: 2,
        explain: "DBaaS (như Amazon RDS, Google Cloud SQL) do nhà cung cấp đám mây quản lý hạ tầng, tự động sao lưu/cập nhật và mở rộng linh hoạt."
      },
      {
        id: "ex2_q4",
        chapter: 2,
        q: "Trong mô hình ER, một liên kết mà trong đó cùng một tập thực thể đóng hai vai trò khác nhau (ví dụ: Nhân viên quản lý Nhân viên) được gọi là gì?",
        options: [
          "Liên kết bậc ba (Ternary relationship)",
          "Liên kết yếu (Weak relationship)",
          "Liên kết tổng hợp (Aggregation)",
          "Liên kết đệ quy (Recursive / Unary relationship)"
        ],
        answer: 3,
        explain: "Liên kết đệ quy (bậc 1) kết nối các thực thể trong cùng một tập thực thể với nhau, thường cần ghi rõ tên vai trò (role name) trên hai nhánh."
      },
      {
        id: "ex2_q5",
        chapter: 2,
        q: "Trong sơ đồ ER, thuộc tính của một tập liên kết 1:N có thể được chuyển sang đặt tại đâu mà không làm mất ngữ nghĩa?",
        options: [
          "Đặt tại tập thực thể phía N (nhiều)",
          "Đặt tại tập thực thể phía 1",
          "Bắt buộc phải tạo thêm thực thể yếu",
          "Không bao giờ được chuyển thuộc tính của liên kết"
        ],
        answer: 0,
        explain: "Với liên kết 1:N, mỗi thực thể phía N chỉ liên kết với tối đa 1 thực thể phía 1, nên thuộc tính của liên kết có thể chuyển về phía N."
      },
      {
        id: "ex2_q6",
        chapter: 2,
        q: "Kỹ thuật Aggregation (Tập hợp hóa) trong mô hình EER được sử dụng trong trường hợp nào?",
        options: [
          "Khi cần tách một thuộc tính phức hợp thành nhiều thuộc tính đơn",
          "Khi cần biểu diễn một liên kết giữa một thực thể với một tập liên kết khác",
          "Khi cần gom nhiều thuộc tính thành khóa chính",
          "Khi cần chuyển đổi từ sơ đồ ER sang sơ đồ lớp UML"
        ],
        answer: 1,
        explain: "ER chuẩn không cho phép liên kết trực tiếp giữa hai tập liên kết; Aggregation đóng gói một tập liên kết (cùng các thực thể tham gia) thành một thực thể trừu tượng để tham gia liên kết khác."
      },
      {
        id: "ex2_q7",
        chapter: 2,
        q: "Trong mô hình ER, khóa chính của một tập liên kết nhị phân 1:1 (không có thực thể yếu) có thể chọn là gì?",
        options: [
          "Bắt buộc phải là hợp của cả hai khóa chính",
          "Một thuộc tính bất kỳ của liên kết",
          "Khóa chính của một trong hai tập thực thể tham gia",
          "Tập liên kết 1:1 không có khóa"
        ],
        answer: 2,
        explain: "Vì mỗi thực thể bên này tương ứng tối đa 1 thực thể bên kia, khóa chính của bên nào cũng xác định duy nhất một thể hiện liên kết."
      },
      {
        id: "ex2_q8",
        chapter: 3,
        q: "Khi ánh xạ một thuộc tính đa trị (Multivalued Attribute) của thực thể E từ mô hình ER sang mô hình quan hệ (Bước 6), ta thực hiện thế nào?",
        options: [
          "Lưu tất cả các giá trị vào một cột chuỗi ngăn cách bằng dấu phẩy",
          "Tạo nhiều cột đánh số như SDT1, SDT2, SDT3 trong bảng E",
          "Xóa bỏ thuộc tính đa trị đó",
          "Tạo một bảng mới gồm khóa chính của E (làm khóa ngoại) kết hợp với thuộc tính đa trị đó; cả hai cột hợp thành khóa chính của bảng mới"
        ],
        answer: 3,
        explain: "Để đảm bảo 1NF (giá trị nguyên tố), mỗi thuộc tính đa trị được tách thành bảng riêng với khóa chính là (PK_của_E, Giá_trị_đa_trị)."
      },
      {
        id: "ex2_q9",
        chapter: 3,
        q: "Chính sách xử lý khóa ngoại `ON DELETE SET NULL` có tác dụng gì khi xóa một bản ghi ở bảng cha?",
        options: [
          "Tự động gán giá trị NULL cho cột khóa ngoại ở các bản ghi bảng con đang tham chiếu tới bản ghi cha bị xóa",
          "Tự động xóa luôn tất cả các bản ghi bảng con đang tham chiếu",
          "Ngăn không cho phép xóa bản ghi cha nếu còn bản ghi con tham chiếu",
          "Tự động gán giá trị mặc định (DEFAULT) cho khóa ngoại ở bảng con"
        ],
        answer: 0,
        explain: "ON DELETE SET NULL giữ lại bản ghi con nhưng ngắt liên kết bằng cách đặt cột khóa ngoại của chúng thành NULL (cột FK phải cho phép NULL)."
      },
      {
        id: "ex2_q10",
        chapter: 3,
        q: "Khi ánh xạ mô hình chuyên biệt hóa EER (lớp cha và các lớp con) sang mô hình quan hệ theo Phương án A (8A - Multiple relations: Superclass and Subclasses), cấu trúc các bảng thu được là gì?",
        options: [
          "Chỉ tạo bảng cho các lớp con, bỏ bảng lớp cha",
          "Tạo một bảng cho lớp cha chứa các thuộc tính chung và khóa chính, cùng các bảng riêng cho từng lớp con chứa khóa chính lớp cha (vừa là PK vừa là FK) và thuộc tính riêng của lớp con đó",
          "Gộp toàn bộ thuộc tính của lớp cha và tất cả lớp con vào một bảng duy nhất có cột phân loại (type)",
          "Gộp toàn bộ vào một bảng duy nhất có nhiều cột cờ boolean cho từng lớp con"
        ],
        answer: 1,
        explain: "Phương án A (tổng quát nhất, áp dụng được cho mọi loại disjoint/overlapping, total/partial) tạo 1 bảng lớp cha và m bảng lớp con chia sẻ cùng khóa chính."
      },
      {
        id: "ex2_q11",
        chapter: 3,
        q: "Đặc tính nào sau đây KHÔNG thuộc 7 đặc tính chuẩn của một quan hệ (Relation) trong lý thuyết mô hình quan hệ thuần túy?",
        options: [
          "Thứ tự các bộ (hàng) không quan trọng",
          "Thứ tự các thuộc tính (cột) không quan trọng",
          "Cho phép tồn tại nhiều bộ giống hệt nhau hoàn toàn trong cùng một quan hệ",
          "Mỗi ô chỉ chứa một giá trị nguyên tố (đơn trị)"
        ],
        answer: 2,
        explain: "Trong lý thuyết quan hệ, một quan hệ là một tập hợp (set) nên không cho phép các bộ trùng lặp hoàn toàn (khác với bảng SQL thực tế là multiset/bag nếu không có PK/UNIQUE)."
      },
      {
        id: "ex2_q12",
        chapter: 4,
        q: "Phép chia (R ÷ S) trong Đại số Quan hệ thường được sử dụng để trả lời dạng câu hỏi nào?",
        options: [
          "Tìm các bản ghi thỏa mãn ít nhất một điều kiện",
          "Tìm các bản ghi không xuất hiện trong bảng S",
          "Tính trung bình cộng của một cột số",
          "Tìm các đối tượng trong R có liên kết với TẤT CẢ các đối tượng trong S"
        ],
        answer: 3,
        explain: "Phép chia (Division) biểu diễn lượng từ phổ quát 'với mọi' (∀), ví dụ: tìm sinh viên đã học TẤT CẢ các môn bắt buộc."
      },
      {
        id: "ex2_q13",
        chapter: 4,
        q: "Trong tối ưu hóa cây biểu thức Đại số Quan hệ, nguyên tắc heuristic quan trọng nhất để giảm kích thước dữ liệu trung gian là gì?",
        options: [
          "Đẩy phép chọn (σ) và phép chiếu (π) xuống càng gần các nút lá (quan hệ gốc) càng tốt trước khi thực hiện phép kết (⋈) hoặc tích Đề-các (×)",
          "Luôn thực hiện tích Đề-các (×) trước rồi mới thực hiện phép chọn (σ)",
          "Đẩy phép chọn (σ) lên sát nút gốc của cây biểu thức",
          "Chuyển mọi phép kết tự nhiên thành phép hợp"
        ],
        answer: 0,
        explain: "Đẩy σ và π xuống sớm giúp loại bỏ các hàng và cột không cần thiết ngay từ đầu, làm giảm mạnh chi phí I/O và bộ nhớ cho phép kết."
      },
      {
        id: "ex2_q14",
        chapter: 4,
        q: "Trong Đại số Quan hệ, nếu quan hệ R có 4 bộ, 3 thuộc tính và quan hệ S có 5 bộ, 2 thuộc tính, thì tích Đề-các R × S sẽ có bao nhiêu bộ và bao nhiêu thuộc tính?",
        options: [
          "9 bộ, 5 thuộc tính",
          "20 bộ, 5 thuộc tính",
          "20 bộ, 6 thuộc tính",
          "9 bộ, 6 thuộc tính"
        ],
        answer: 1,
        explain: "Tích Đề-các ghép từng bộ của R với từng bộ của S: số bộ = |R| × |S| = 4 × 5 = 20; số thuộc tính = deg(R) + deg(S) = 3 + 2 = 5."
      },
      {
        id: "ex2_q15",
        chapter: 4,
        q: "Lỗ hổng bảo mật SQL Injection xảy ra chủ yếu do nguyên nhân nào và biện pháp phòng chống chuẩn mực nhất là gì?",
        options: [
          "Do bảng thiếu khóa chính; phòng chống bằng cách tạo chỉ mục B-tree",
          "Do dùng sai kiểu dữ liệu ngày tháng; phòng chống bằng chuẩn ISO 8601",
          "Do ghép trực tiếp chuỗi đầu vào của người dùng vào câu lệnh SQL; phòng chống bằng Prepared Statements (truy vấn tham số hóa)",
          "Do dùng LEFT JOIN thay vì INNER JOIN; phòng chống bằng cách viết lại truy vấn"
        ],
        answer: 2,
        explain: "Prepared Statements tách biệt hoàn toàn mã lệnh SQL và dữ liệu tham số, khiến dữ liệu nhập vào không bao giờ bị trình phân tích hiểu nhầm thành lệnh SQL."
      },
      {
        id: "ex2_q16",
        chapter: 5,
        q: "Trong hệ thống quy tắc suy diễn phụ thuộc hàm, quy tắc Hợp (Union) phát biểu điều gì?",
        options: [
          "Nếu X → YZ thì X → Y và X → Z",
          "Nếu X → Y và Y → Z thì X → Z",
          "Nếu X → Y và YW → Z thì XW → Z",
          "Nếu X → Y và X → Z thì X → YZ"
        ],
        answer: 3,
        explain: "Quy tắc Hợp (Union): từ X → Y và X → Z suy ra X → YZ (ngược lại với quy tắc Phân rã - Decomposition)."
      },
      {
        id: "ex2_q17",
        chapter: 5,
        q: "Khi dùng phương pháp phân loại thuộc tính L, M, R, N để tìm mọi khóa ứng viên của lược đồ R(U, F), tập L (Left - chỉ xuất hiện ở vế trái của các FD không tầm thường) có tính chất gì?",
        options: [
          "Mọi thuộc tính trong L chắc chắn phải có mặt trong TẤT CẢ các khóa ứng viên (tương tự tập N)",
          "Các thuộc tính trong L không bao giờ nằm trong bất kỳ khóa ứng viên nào",
          "Tập L luôn tự nó là một khóa ứng viên mà không cần kiểm tra bao đóng",
          "Tập L chỉ dùng để kiểm tra dạng chuẩn 1NF"
        ],
        answer: 0,
        explain: "Các thuộc tính chỉ xuất hiện ở vế trái (L) hoặc không xuất hiện ở đâu (N) không thể được suy ra từ thuộc tính khác, nên bắt buộc phải thuộc mọi khóa ứng viên."
      },
      {
        id: "ex2_q18",
        chapter: 5,
        q: "Để chứng minh một phụ thuộc hàm A → B KHÔNG đúng trên một quan hệ r cho trước, ta cần làm gì?",
        options: [
          "Kiểm tra xem A có phải là khóa chính hay không",
          "Chỉ ra một phản ví dụ gồm hai bộ t1, t2 thuộc r sao cho t1[A] = t2[A] nhưng t1[B] ≠ t2[B]",
          "Chứng minh tất cả các giá trị trong cột B đều khác nhau",
          "Chỉ ra hai bộ có t1[A] ≠ t2[A] nhưng t1[B] = t2[B]"
        ],
        answer: 1,
        explain: "Chỉ cần một cặp bộ có cùng giá trị A nhưng khác giá trị B là đủ để bác bỏ A → B. Lưu ý hai bộ khác A nhưng cùng B không vi phạm A → B."
      },
      {
        id: "ex2_q19",
        chapter: 6,
        q: "Một lược đồ quan hệ đã đạt 1NF sẽ đạt Dạng chuẩn 2 (2NF) khi nào?",
        options: [
          "Không có phụ thuộc bắc cầu của thuộc tính không khóa vào khóa",
          "Mọi vế trái của phụ thuộc hàm không tầm thường đều là siêu khóa",
          "Không có thuộc tính không khóa nào phụ thuộc hàm bộ phận (phụ thuộc vào một tập con thực sự) của bất kỳ khóa ứng viên nào",
          "Lược đồ chỉ có đúng một khóa ứng viên"
        ],
        answer: 2,
        explain: "2NF loại bỏ phụ thuộc hàm bộ phận (partial dependency) của các thuộc tính không khóa (non-prime) vào một phần của khóa ứng viên."
      },
      {
        id: "ex2_q20",
        chapter: 6,
        q: "Nếu một lược đồ quan hệ R đã đạt 1NF và mọi khóa ứng viên của R đều chỉ gồm ĐÚNG MỘT thuộc tính, khẳng định nào sau đây luôn đúng?",
        options: [
          "R chắc chắn đạt BCNF",
          "R chắc chắn đạt 3NF",
          "R không thể đạt 2NF",
          "R chắc chắn đạt 2NF"
        ],
        answer: 3,
        explain: "Khi khóa chỉ có 1 thuộc tính thì không tồn tại tập con thực sự khác rỗng của khóa, do đó không thể xảy ra phụ thuộc bộ phận → tự động đạt 2NF."
      },
      {
        id: "ex2_q21",
        chapter: 6,
        q: "Theo định nghĩa hiện đại, một lược đồ quan hệ R đạt Dạng chuẩn 3 (3NF) khi với mọi phụ thuộc hàm không tầm thường X → A (với A ∉ X) trong F⁺, ít nhất một trong hai điều kiện nào thỏa mãn?",
        options: [
          "X là siêu khóa của R, HOẶC A là thuộc tính khóa (prime attribute)",
          "X là thuộc tính không khóa, HOẶC A là siêu khóa",
          "X là siêu khóa của R, VÀ A là thuộc tính không khóa",
          "X chỉ gồm 1 thuộc tính, HOẶC A phụ thuộc đầy đủ vào X"
        ],
        answer: 0,
        explain: "Định nghĩa hiện đại của 3NF: với mọi X → A không tầm thường, hoặc X là siêu khóa, hoặc A là thuộc tính khóa (thuộc ít nhất một khóa ứng viên)."
      },
      {
        id: "ex2_q22",
        chapter: 6,
        q: "Điều kiện để một lược đồ quan hệ R đạt dạng chuẩn Boyce-Codd (BCNF) là gì?",
        options: [
          "Mọi thuộc tính không khóa không phụ thuộc bắc cầu vào khóa",
          "Với mọi phụ thuộc hàm không tầm thường X → Y trong F⁺, X bắt buộc phải là siêu khóa của R",
          "Mọi phụ thuộc hàm đều có vế phải là thuộc tính khóa",
          "R không có quá 3 thuộc tính"
        ],
        answer: 1,
        explain: "BCNF chặt hơn 3NF: bỏ điều kiện nới lỏng 'A là thuộc tính khóa', yêu cầu vế trái X của mọi FD không tầm thường đều phải là siêu khóa."
      },
      {
        id: "ex2_q23",
        chapter: 7,
        q: "Khi sử dụng bí danh cột (column alias) được định nghĩa trong mệnh đề `SELECT` (ví dụ: `SELECT Luong * 12 AS ThuNhap`), mệnh đề nào sau đây trong SQL chuẩn CÓ THỂ tham chiếu trực tiếp đến bí danh `ThuNhap`?",
        options: [
          "Mệnh đề FROM",
          "Mệnh đề WHERE",
          "Mệnh đề ORDER BY",
          "Tất cả các mệnh đề FROM, WHERE và ORDER BY"
        ],
        answer: 2,
        explain: "Vì thứ tự thực thi logic là FROM → WHERE → SELECT → ORDER BY, nên bí danh tạo ở SELECT chỉ có hiệu lực ở ORDER BY (không dùng được ở WHERE)."
      },
      {
        id: "ex2_q24",
        chapter: 7,
        q: "Trong phép kết `A LEFT JOIN B ON A.id = B.id`, kết quả trả về sẽ chứa những dòng nào?",
        options: [
          "Chỉ những dòng khớp điều kiện ở cả hai bảng A và B",
          "Tất cả các dòng của bảng B, và các cột của A là NULL nếu không khớp",
          "Tích Đề-các của mọi dòng trong A và B",
          "Tất cả các dòng của bảng A; với những dòng của A không khớp dòng nào ở B, các cột của B được điền giá trị NULL"
        ],
        answer: 3,
        explain: "LEFT (OUTER) JOIN bảo toàn toàn bộ các hàng của bảng bên trái (A) và điền NULL cho các cột của bảng bên phải (B) nếu không tìm thấy bản ghi khớp."
      },
      {
        id: "ex2_q25",
        chapter: 7,
        q: "Trong SQL, cách viết khoảng thời gian an toàn nhất cho kiểu `TIMESTAMP` / `DATETIME` để lấy toàn bộ giao dịch trong tháng 3 năm 2026 (tránh bỏ sót phần mili-giây cuối ngày 31/03) là gì?",
        options: [
          "`WHERE created_at >= '2026-03-01' AND created_at < '2026-04-01'`",
          "`WHERE created_at BETWEEN '2026-03-01' AND '2026-03-31'`",
          "`WHERE created_at LIKE '2026-03%'`",
          "`WHERE created_at > '2026-03-01' AND created_at <= '2026-03-31'`"
        ],
        answer: 0,
        explain: "Khoảng nửa mở `[start, next_month)` với chuẩn ISO 8601 bao trọn đến từng micro/mili-giây cuối ngày 31/03 và vẫn tận dụng được chỉ mục (index)."
      },
      {
        id: "ex2_q26",
        chapter: 7,
        q: "Để tìm các chuỗi có chứa đúng ký tự dấu gạch dưới `_` (ví dụ `USER_01`) bằng toán tử `LIKE`, ta cần làm gì?",
        options: [
          "Viết `LIKE '%_%'` vì `_` chỉ là ký tự bình thường",
          "Khai báo ký tự thoát bằng mệnh đề `ESCAPE`, ví dụ `LIKE '%\\_%' ESCAPE '\\'`",
          "Dùng dấu `=` thay cho `LIKE`",
          "Viết `LIKE '%__%'` để khớp ký tự gạch dưới"
        ],
        answer: 1,
        explain: "Vì `_` là ký tự đại diện khớp 1 ký tự bất kỳ trong LIKE, cần dùng `ESCAPE` để vô hiệu hóa tính năng đại diện của nó."
      },
      {
        id: "ex2_q27",
        chapter: 8,
        q: "Câu lệnh `UPDATE NhanVien SET Luong = Luong * 1.1` (KHÔNG có mệnh đề `WHERE`) sẽ gây ra hậu quả gì?",
        options: [
          "Báo lỗi cú pháp vì UPDATE bắt buộc phải có WHERE",
          "Chỉ cập nhật dòng đầu tiên trong bảng NhanVien",
          "Tăng lương thêm 10% cho TẤT CẢ các dòng hiện có trong bảng NhanVien",
          "Không cập nhật dòng nào cả"
        ],
        answer: 2,
        explain: "Khi bỏ qua mệnh đề WHERE trong UPDATE (hoặc DELETE), lệnh sẽ tác động lên toàn bộ các bản ghi trong bảng."
      },
      {
        id: "ex2_q28",
        chapter: 8,
        q: "Mệnh đề `SAVEPOINT sp1` trong quản lý giao dịch SQL được dùng để làm gì?",
        options: [
          "Lưu vĩnh viễn giao dịch xuống đĩa giống như COMMIT",
          "Tự động tạo bản sao lưu (backup) toàn bộ cơ sở dữ liệu",
          "Khóa toàn bộ bảng không cho người dùng khác đọc",
          "Đánh dấu một điểm mốc trung gian trong giao dịch để có thể hoàn tác một phần bằng `ROLLBACK TO sp1` mà không hủy cả giao dịch"
        ],
        answer: 3,
        explain: "SAVEPOINT tạo điểm khôi phục cục bộ bên trong giao dịch, cho phép quay lui từng phần bằng ROLLBACK TO SAVEPOINT."
      },
      {
        id: "ex2_q29",
        chapter: 8,
        q: "Ràng buộc `CHECK (Diem >= 0 AND Diem <= 10)` khi khai báo trong `CREATE TABLE` thuộc loại ràng buộc toàn vẹn nào?",
        options: [
          "Toàn vẹn miền giá trị (Domain / Tuple-level integrity)",
          "Toàn vẹn tham chiếu (Referential integrity)",
          "Toàn vẹn thực thể (Entity integrity)",
          "Toàn vẹn cô lập giao dịch"
        ],
        answer: 0,
        explain: "Ràng buộc CHECK kiểm soát giá trị hợp lệ của cột hoặc quan hệ giữa các cột trên cùng một dòng (thuộc nhóm toàn vẹn miền/bộ)."
      },
      {
        id: "ex2_q30",
        chapter: 8,
        q: "Hiện tượng đọc bẩn (Dirty Read) trong thực thi giao dịch đồng thời xảy ra khi nào?",
        options: [
          "Giao dịch đọc dữ liệu từ bảng chưa có chỉ mục",
          "Giao dịch T2 đọc phải dữ liệu đã bị giao dịch T1 sửa đổi nhưng T1 chưa COMMIT (và sau đó T1 có thể ROLLBACK)",
          "Giao dịch T1 đọc cùng một dòng hai lần và thấy hai giá trị khác nhau do T2 đã COMMIT ở giữa",
          "Hai giao dịch cùng cập nhật một dòng làm mất kết quả của giao dịch ghi trước"
        ],
        answer: 1,
        explain: "Dirty Read xảy ra khi một giao dịch đọc dữ liệu 'chưa xác nhận' (uncommitted) từ giao dịch khác."
      }
    ]
  },
  {
    id: "exam3",
    number: 3,
    title: "Đề tổng hợp số 3",
    subtitle: "Luyện tập phụ thuộc hàm, chuẩn hóa & logic ba giá trị",
    durationMinutes: 30,
    difficulty: "Trung bình",
    questions: [
      {
        id: "ex3_q1",
        chapter: 1,
        q: "Độc lập dữ liệu vật lý (Physical Data Independence) trong kiến trúc 3 mức ANSI-SPARC có nghĩa là gì?",
        options: [
          "Có thể thay đổi lược đồ mức trong (cấu trúc lưu trữ, chỉ mục) mà không cần sửa đổi lược đồ khái niệm và các ứng dụng ở mức ngoài",
          "Có thể thêm cột mới vào bảng mà không ảnh hưởng đến đĩa cứng",
          "Người dùng có thể truy cập dữ liệu mà không cần DBMS",
          "Dữ liệu được lưu trữ độc lập trên nhiều máy chủ đám mây khác nhau"
        ],
        answer: 0,
        explain: "Độc lập dữ liệu vật lý tách biệt mức khái niệm khỏi mức trong: thay đổi cách lưu trữ vật lý (tổ chức file, thêm index) không làm hỏng lược đồ logic hay ứng dụng."
      },
      {
        id: "ex3_q2",
        chapter: 1,
        q: "Trong bộ xử lý truy vấn (Query Processor) của DBMS, vai trò của Query Optimizer (Bộ tối ưu hóa truy vấn) là gì?",
        options: [
          "Kiểm tra quyền truy cập của người dùng đối với bảng",
          "Dựa trên thống kê dữ liệu để ước lượng chi phí và chọn ra kế hoạch thực thi (execution plan) hiệu quả nhất trong số nhiều kế hoạch tương đương",
          "Ghi nhật ký WAL xuống đĩa trước khi sửa trang dữ liệu",
          "Chuyển đổi sơ đồ ER thành câu lệnh CREATE TABLE"
        ],
        answer: 1,
        explain: "Query Optimizer sinh ra các kế hoạch thực thi khả dĩ, ước lượng chi phí I/O & CPU dựa trên thống kê (catalog statistics) và chọn kế hoạch tối ưu nhất."
      },
      {
        id: "ex3_q3",
        chapter: 1,
        q: "Tại sao hệ thống tệp phẳng (File-based system) truyền thống dễ gặp tình trạng dư thừa và bất nhất dữ liệu hơn so với DBMS?",
        options: [
          "Vì hệ thống tệp không thể lưu được văn bản tiếng Việt",
          "Vì hệ thống tệp không chạy được trên hệ điều hành Windows",
          "Vì mỗi ứng dụng tự định nghĩa và lưu bản sao tệp dữ liệu riêng lẻ, thiếu cơ chế quản lý tập trung và kiểm soát ràng buộc nhất quán",
          "Vì hệ thống tệp không cho phép sao lưu dữ liệu"
        ],
        answer: 2,
        explain: "Trong hệ thống tệp truyền thống, dữ liệu bị phân tán theo từng chương trình ứng dụng, dẫn đến trùng lặp (redundancy) và mâu thuẫn khi cập nhật không đồng bộ."
      },
      {
        id: "ex3_q4",
        chapter: 2,
        q: "So sánh ký hiệu bản số (Cardinality / Multiplicity) giữa sơ đồ ER truyền thống (kiểu Chen) và sơ đồ lớp UML, điểm khác biệt dễ gây nhầm lẫn nhất là gì?",
        options: [
          "UML không hỗ trợ biểu diễn liên kết nhiều-nhiều",
          "Sơ đồ ER không có khái niệm thực thể",
          "UML chỉ dùng được cho cơ sở dữ liệu NoSQL",
          "Vị trí ghi cặp số (min..max): trong chuẩn UML (và ký hiệu (min,max) kiểu Elmasri) vị trí đặt cặp số ở hai đầu liên kết thường ngược phía nhau so với cách đọc 1:N của Chen"
        ],
        answer: 3,
        explain: "Trong UML, multiplicity đặt ở đầu đối diện (bên cạnh lớp đích: 1 Phòng ban có 1..* Nhân viên thì 1..* đặt sát Nhân viên), còn ký hiệu (min,max) của Elmasri đặt sát thực thể tham gia."
      },
      {
        id: "ex3_q5",
        chapter: 2,
        q: "Trong mô hình EER, một chuyên biệt hóa có tính chất `Total` (đường nối đôi từ lớp cha đến vòng tròn) và `Overlapping` (chữ `o`) biểu thị quy tắc nghiệp vụ nào?",
        options: [
          "Mọi thực thể lớp cha bắt buộc phải thuộc ít nhất một lớp con, và có thể thuộc đồng thời nhiều lớp con",
          "Mọi thực thể lớp cha chỉ thuộc đúng một lớp con duy nhất",
          "Một thực thể lớp cha có thể không thuộc lớp con nào, nhưng nếu thuộc thì chỉ thuộc tối đa một lớp con",
          "Một thực thể lớp cha không được thuộc lớp con nào cả"
        ],
        answer: 0,
        explain: "Total bắt buộc mọi thực thể lớp cha phải xuất hiện ở ít nhất 1 lớp con; Overlapping cho phép thuộc nhiều hơn 1 lớp con."
      },
      {
        id: "ex3_q6",
        chapter: 2,
        q: "Khi một tập thực thể yếu W phụ thuộc vào thực thể chủ O (khóa chính K_O) và có khóa bộ phận là P_W, khóa chính đầy đủ của W khi chuyển sang bảng quan hệ là gì?",
        options: [
          "Chỉ gồm P_W",
          "Tổ hợp (K_O, P_W)",
          "Chỉ gồm K_O",
          "Một thuộc tính dẫn xuất bất kỳ của W"
        ],
        answer: 1,
        explain: "Khóa bộ phận P_W chỉ phân biệt các thực thể yếu cùng thuộc một thực thể chủ, nên khóa chính đầy đủ phải là (K_O, P_W)."
      },
      {
        id: "ex3_q7",
        chapter: 3,
        q: "Trong ánh xạ chuyên biệt hóa EER sang mô hình quan hệ, Phương án B (8B - chỉ tạo bảng cho các lớp con, không tạo bảng lớp cha) chỉ nên áp dụng khi chuyên biệt hóa thỏa mãn điều kiện nào?",
        options: [
          "Partial và Overlapping",
          "Total và Overlapping",
          "Total và Disjoint (nếu không thì thực thể chỉ ở lớp cha bị mất hoặc thực thể thuộc nhiều lớp con bị lặp thuộc tính chung)",
          "Bất kỳ loại chuyên biệt hóa nào cũng dùng tốt Phương án B"
        ],
        answer: 2,
        explain: "Phương án B đẩy thuộc tính lớp cha xuống từng bảng lớp con: nếu Partial sẽ mất thực thể không thuộc lớp con nào; nếu Overlapping sẽ gây dư thừa thuộc tính lớp cha ở nhiều bảng."
      },
      {
        id: "ex3_q8",
        chapter: 3,
        q: "'Bài toán con gà - quả trứng' (Chicken-and-Egg Problem) trong thiết kế CSDL quan hệ xảy ra khi nào?",
        options: [
          "Khi một bảng có quá nhiều cột kiểu VARCHAR",
          "Khi hai bảng không có liên kết nào với nhau",
          "Khi khóa chính là số tự tăng AUTO_INCREMENT",
          "Khi tồn tại vòng phụ thuộc khóa ngoại bắt buộc (NOT NULL) giữa hai bảng (ví dụ PhongBan tham chiếu TruongPhong và NhanVien tham chiếu PhongBan), gây khó khăn khi chèn dữ liệu ban đầu"
        ],
        answer: 3,
        explain: "Vòng lặp FK NOT NULL khiến không thể INSERT bản ghi đầu tiên vào bảng nào trước. Cách giải quyết: cho phép 1 FK tạm thời NULL rồi UPDATE sau, hoặc dùng ràng buộc DEFERRABLE."
      },
      {
        id: "ex3_q9",
        chapter: 3,
        q: "Khi ánh xạ liên kết 1:1 giữa thực thể A (tham gia một phần) và thực thể B (tham gia đầy đủ) sang mô hình quan hệ bằng cách dùng khóa ngoại, cách chọn nào là tối ưu nhất để tránh giá trị NULL?",
        options: [
          "Đặt khóa chính của A làm khóa ngoại (kèm UNIQUE, NOT NULL) trong bảng B",
          "Đặt khóa chính của B làm khóa ngoại trong bảng A",
          "Tạo thêm bảng thứ ba chứa khóa chính của cả A và B",
          "Xóa bảng A và giữ lại bảng B"
        ],
        answer: 0,
        explain: "Đặt khóa ngoại ở phía tham gia đầy đủ (B) đảm bảo mọi bản ghi của B đều có giá trị FK (không bị NULL), còn đặt ở phía tham gia một phần (A) sẽ sinh nhiều NULL."
      },
      {
        id: "ex3_q10",
        chapter: 3,
        q: "Nếu một liên kết bậc ba (Ternary relationship) giữa A, B, C được ánh xạ sang mô hình quan hệ (Bước 7), bảng mới được tạo ra sẽ có cấu trúc như thế nào?",
        options: [
          "Chỉ chứa khóa chính của A và B",
          "Chứa khóa chính của cả A, B, C làm các khóa ngoại, kèm thuộc tính của liên kết; khóa chính thường là tổ hợp (PK_A, PK_B, PK_C) (hoặc tập con tùy bản số)",
          "Đặt khóa ngoại trực tiếp vào bảng C mà không cần tạo bảng mới",
          "Gộp cả 3 bảng A, B, C thành 1 bảng duy nhất"
        ],
        answer: 1,
        explain: "Bước 7 của thuật toán ánh xạ tạo một quan hệ mới cho liên kết bậc n ≥ 3, gồm khóa ngoại trỏ tới cả n thực thể tham gia và các thuộc tính riêng của liên kết."
      },
      {
        id: "ex3_q11",
        chapter: 4,
        q: "Biểu thức Đại số Quan hệ nào sau đây tương đương với phép giao `R ∩ S` (giả sử R và S khả hợp)?",
        options: [
          "R ∪ S",
          "R × S",
          "R − (R − S)",
          "(R − S) ∪ (S − R)"
        ],
        answer: 2,
        explain: "R − S là phần chỉ có ở R mà không có ở S. Lấy R trừ đi phần đó sẽ còn lại đúng phần chung R ∩ S."
      },
      {
        id: "ex3_q12",
        chapter: 4,
        q: "Trong Đại số Quan hệ, điều kiện `R ⊆ S` (mọi bộ của R đều thuộc S) có thể được biểu diễn thành ràng buộc dạng rỗng nào?",
        options: [
          "R ∪ S = ∅",
          "S − R = ∅",
          "R ∩ S = ∅",
          "R − S = ∅"
        ],
        answer: 3,
        explain: "R là tập con của S khi và chỉ khi không có phần tử nào thuộc R mà lại không thuộc S, tức là R − S = ∅."
      },
      {
        id: "ex3_q13",
        chapter: 4,
        q: "Theo Định lý Aho-Ullman (1979), hạn chế kinh điển về sức mạnh biểu diễn của Đại số Quan hệ chuẩn là gì, và SQL hiện đại khắc phục bằng cú pháp nào?",
        options: [
          "Đại số Quan hệ chuẩn không thể tính bao đóng bắc cầu (truy vấn đệ quy trên đồ thị/cây phân cấp có độ sâu bất định); SQL khắc phục bằng `WITH RECURSIVE`",
          "Đại số Quan hệ chuẩn không thể thực hiện phép trừ tập hợp; SQL khắc phục bằng `EXCEPT`",
          "Đại số Quan hệ chuẩn không thể đổi tên cột; SQL khắc phục bằng `AS`",
          "Đại số Quan hệ chuẩn không thể thực hiện phép chọn; SQL khắc phục bằng `WHERE`"
        ],
        answer: 0,
        explain: "Định lý Aho-Ullman chứng minh bao đóng bắc cầu (transitive closure) không biểu diễn được bằng công thức đại số quan hệ hữu hạn; SQL:1999 bổ sung `WITH RECURSIVE`."
      },
      {
        id: "ex3_q14",
        chapter: 4,
        q: "Trong 5 phép toán cơ sở của Đại số Quan hệ, phép toán nào KHÔNG có tính đơn điệu (monotonicity) — nghĩa là khi thêm dữ liệu vào quan hệ đầu vào, kết quả đầu ra có thể bị mất đi bộ đã có?",
        options: [
          "Phép chọn (σ)",
          "Phép hiệu (−)",
          "Phép hợp (∪)",
          "Phép tích Đề-các (×)"
        ],
        answer: 1,
        explain: "Trong R − S, nếu ta thêm bộ mới vào S thì một số bộ trước đây thuộc kết quả R − S có thể bị loại bỏ → phép hiệu (và phép chia dùng phép hiệu) không đơn điệu."
      },
      {
        id: "ex3_q15",
        chapter: 5,
        q: "Cho lược đồ R(A, B, C, D, E) và tập FD: F = {A → B, BC → D, D → E}. Bao đóng `{A, C}⁺` bằng bao nhiêu?",
        options: [
          "{A, B, C}",
          "{A, C, D}",
          "{A, B, C, D, E}",
          "{A, B, C, D}"
        ],
        answer: 2,
        explain: "Bắt đầu {A, C} → (A → B) được {A, B, C} → (BC → D) được {A, B, C, D} → (D → E) được {A, B, C, D, E}. Do đó {A, C} là siêu khóa (và cũng là khóa ứng viên)."
      },
      {
        id: "ex3_q16",
        chapter: 5,
        q: "Cho lược đồ R(A, B, C, D) và tập FD: F = {AB → C, C → D, D → A}. Tất cả các khóa ứng viên của R là gì?",
        options: [
          "Chỉ có {A, B}",
          "{A, B} và {B, C}",
          "{A, B}, {A, C}, {A, D}",
          "{A, B}, {B, C}, {B, D}"
        ],
        answer: 3,
        explain: "Phân loại: B chỉ ở vế trái (L) → B phải có trong mọi khóa. Kiểm tra {B}⁺ = {B}. Thử thêm từng thuộc tính ở M = {A, C, D}: {A,B}⁺ = ABCD, {B,C}⁺ = ABCD, {B,D}⁺ = ABCD."
      },
      {
        id: "ex3_q17",
        chapter: 5,
        q: "Ba điều kiện bắt buộc để một tập phụ thuộc hàm Fc là Phủ tối thiểu (Canonical Cover / Minimal Cover) của F là gì?",
        options: [
          "(1) Mọi FD có vế phải gồm đúng 1 thuộc tính; (2) Không có thuộc tính dư thừa ở vế trái; (3) Không có FD dư thừa trong tập Fc",
          "(1) Mọi FD có vế trái gồm 1 thuộc tính; (2) Không có vòng lặp; (3) Số lượng FD nhỏ hơn số thuộc tính",
          "(1) Fc chỉ chứa các FD tầm thường; (2) Mọi vế trái là khóa chính; (3) Vế phải là thuộc tính không khóa",
          "(1) Không có thuộc tính lặp ở vế phải; (2) Không có phép bắc cầu; (3) Phải chứa ít nhất 3 tiên đề Armstrong"
        ],
        answer: 0,
        explain: "Phủ tối thiểu Fc tương đương với F và thỏa mãn 3 tính chất: vế phải đơn (singleton), vế trái tối giản (no extraneous attributes), và không có FD nào suy ra được từ các FD còn lại."
      },
      {
        id: "ex3_q18",
        chapter: 5,
        q: "Cho tập FD: F = {A → B, B → C, A → C, AB → D}. Sau khi rút gọn thành phủ tối thiểu, phụ thuộc hàm nào chắc chắn bị loại bỏ hoặc rút gọn?",
        options: [
          "Loại bỏ A → B và giữ nguyên AB → D",
          "Loại bỏ A → C (dư do bắc cầu A → B → C) và rút gọn AB → D thành A → D (vì B dư ở vế trái do A → B)",
          "Loại bỏ B → C vì đã có A → C",
          "Không thể rút gọn thêm vì F đã tối thiểu"
        ],
        answer: 1,
        explain: "Vì A → B và B → C nên A → C dư thừa. Trong AB → D, ta có {A}⁺ (với F) chứa B nên B dư ở vế trái, rút gọn thành A → D. Phủ tối thiểu: {A → B, B → C, A → D}."
      },
      {
        id: "ex3_q19",
        chapter: 6,
        q: "Cho lược đồ R(A, B, C) với tập FD: F = {AB → C, C → B}. Khẳng định nào sau đây là ĐÚNG về dạng chuẩn cao nhất của R?",
        options: [
          "R chỉ đạt 1NF, chưa đạt 2NF",
          "R chỉ đạt 2NF, chưa đạt 3NF",
          "R đạt 3NF nhưng KHÔNG đạt BCNF",
          "R đạt cả 3NF lẫn BCNF"
        ],
        answer: 2,
        explain: "Các khóa ứng viên là {A, B} và {A, C}. Xét C → B: C không phải siêu khóa nên vi phạm BCNF; nhưng B là thuộc tính khóa (thuộc khóa AB) nên vẫn thỏa mãn 3NF."
      },
      {
        id: "ex3_q20",
        chapter: 6,
        q: "Sự đánh đổi (trade-off) kinh điển giữa phân rã về Dạng chuẩn 3 (3NF) và phân rã về BCNF là gì?",
        options: [
          "Phân rã về BCNF luôn bảo toàn phụ thuộc nhưng mất thông tin; phân rã về 3NF thì ngược lại",
          "Phân rã về 3NF luôn loại bỏ hoàn toàn mọi dư thừa dữ liệu tốt hơn BCNF",
          "Cả 3NF và BCNF đều không đảm bảo kết nối không mất thông tin",
          "Phân rã về 3NF (thuật toán tổng hợp) luôn đảm bảo cả kết nối không mất thông tin VÀ bảo toàn phụ thuộc; phân rã về BCNF luôn đảm bảo không mất thông tin nhưng đôi khi KHÔNG bảo toàn được mọi phụ thuộc hàm"
        ],
        answer: 3,
        explain: "Đây là kết quả lý thuyết quan trọng nhất của Chương 6: 3NF đạt cả lossless + dependency preservation; BCNF đạt lossless nhưng có thể đánh mất dependency preservation (như ví dụ AB → C, C → B)."
      },
      {
        id: "ex3_q21",
        chapter: 6,
        q: "Phân rã lược đồ R thành hai lược đồ con R1 và R2 là 'kết nối không mất thông tin' (Lossless Join) đối với tập FD F khi và chỉ khi thỏa mãn điều kiện nào?",
        options: [
          "(R1 ∩ R2) → R1 thuộc F⁺ HOẶC (R1 ∩ R2) → R2 thuộc F⁺",
          "R1 ∩ R2 = ∅",
          "R1 ∪ R2 ⊂ R",
          "Cả R1 và R2 đều đạt BCNF"
        ],
        answer: 0,
        explain: "Định lý phân rã nhị phân lossless: giao của R1 và R2 phải là siêu khóa của ít nhất một trong hai lược đồ con R1 hoặc R2."
      },
      {
        id: "ex3_q22",
        chapter: 6,
        q: "Cho R(A, B, C, D) với F = {A → B, B → C}. Ta phân rã R thành R1(A, B), R2(B, C) và R3(A, D). Phép chiếu của F lên các lược đồ con này có bảo toàn phụ thuộc hàm không?",
        options: [
          "Không, vì bị mất phụ thuộc A → C",
          "Có, vì A → B nằm trong R1 và B → C nằm trong R2, hợp lại suy diễn được toàn bộ F",
          "Không, vì R3 không có phụ thuộc hàm nào",
          "Không thể xác định vì thiếu dữ liệu thực tế"
        ],
        answer: 1,
        explain: "F1 = {A → B}, F2 = {B → C}, F3 = ∅. Rõ ràng (F1 ∪ F2 ∪ F3)⁺ = F⁺ nên phân rã bảo toàn phụ thuộc hàm (và cũng không mất thông tin vì R1 ∩ R2 = B → C và R1 ∩ R3 = A → B)."
      },
      {
        id: "ex3_q23",
        chapter: 7,
        q: "Trong Logic ba giá trị (3-Valued Logic: TRUE, FALSE, UNKNOWN) của SQL, kết quả của hai biểu thức `(TRUE OR UNKNOWN)` và `(FALSE AND UNKNOWN)` lần lượt là gì?",
        options: [
          "UNKNOWN và UNKNOWN",
          "TRUE và UNKNOWN",
          "TRUE và FALSE",
          "FALSE và TRUE"
        ],
        answer: 2,
        explain: "TRUE OR bất kỳ giá trị nào cũng là TRUE; FALSE AND bất kỳ giá trị nào cũng là FALSE. Chỉ khi `TRUE AND UNKNOWN` hoặc `FALSE OR UNKNOWN` mới cho UNKNOWN."
      },
      {
        id: "ex3_q24",
        chapter: 7,
        q: "Điều gì sẽ xảy ra khi chạy truy vấn `SELECT MaSV FROM SinhVien WHERE MaSV NOT IN (SELECT MaSV FROM DangKy)` nếu cột `DangKy.MaSV` có chứa ít nhất MỘT giá trị `NULL`?",
        options: [
          "Trả về các sinh viên chưa đăng ký môn nào, bỏ qua dòng NULL",
          "Báo lỗi runtime 'NullPointerException'",
          "Trả về toàn bộ sinh viên trong bảng SinhVien",
          "Trả về TẬP RỖNG (0 dòng) vì mọi phép so sánh `x <> NULL` đều cho UNKNOWN khiến cả biểu thức AND trở thành UNKNOWN hoặc FALSE"
        ],
        answer: 3,
        explain: "Đây là cái bẫy kinh điển của `NOT IN` gặp NULL: `x NOT IN (1, NULL)` tương đương `x <> 1 AND x <> NULL`, không bao giờ đạt TRUE nên mệnh đề WHERE lọc sạch toàn bộ kết quả. Giải pháp: dùng `NOT EXISTS` hoặc lọc `IS NOT NULL` trong truy vấn con."
      },
      {
        id: "ex3_q25",
        chapter: 7,
        q: "Khi sắp xếp tăng dần (`ORDER BY col ASC`) mà KHÔNG chỉ định `NULLS FIRST` / `NULLS LAST`, vị trí mặc định của giá trị NULL khác nhau giữa các DBMS như thế nào?",
        options: [
          "MySQL và SQL Server xếp NULL lên đầu (coi nhỏ nhất); PostgreSQL và Oracle xếp NULL xuống cuối (coi lớn nhất)",
          "Tất cả mọi DBMS đều xếp NULL lên đầu",
          "Tất cả mọi DBMS đều xếp NULL xuống cuối",
          "PostgreSQL và MySQL xếp NULL lên đầu; Oracle và SQL Server xếp xuống cuối"
        ],
        answer: 0,
        explain: "Chuẩn SQL để mở cho từng HQT: MySQL/SQL Server/SQLite mặc định ASC cho NULL lên đầu; PostgreSQL/Oracle mặc định ASC cho NULL xuống cuối."
      },
      {
        id: "ex3_q26",
        chapter: 7,
        q: "Để liệt kê tất cả các cặp nhân viên khác nhau làm cùng phòng ban mà KHÔNG bị lặp cặp đảo ngược (ví dụ chỉ lấy `(NV01, NV02)`, không lấy thêm `(NV02, NV01)`) và không ghép một người với chính mình, điều kiện tự kết nối (Self-Join) tối ưu là gì?",
        options: [
          "`e1.MaPB = e2.MaPB AND e1.MaNV <> e2.MaNV`",
          "`e1.MaPB = e2.MaPB AND e1.MaNV < e2.MaNV`",
          "`e1.MaPB = e2.MaPB AND e1.MaNV = e2.MaNV`",
          "`e1.MaPB < e2.MaPB AND e1.MaNV <> e2.MaNV`"
        ],
        answer: 1,
        explain: "Dùng `e1.MaNV < e2.MaNV` trên khóa chính vừa loại bỏ tự ghép (e1 = e2), vừa loại bỏ cặp đối xứng (NV02, NV01)."
      },
      {
        id: "ex3_q27",
        chapter: 8,
        q: "Cơ chế Write-Ahead Logging (WAL) trong DBMS hoạt động theo nguyên tắc cốt lõi nào để đảm bảo Atomicity và Durability?",
        options: [
          "Ghi trang dữ liệu xuống đĩa trước, sau đó mới ghi nhật ký giao dịch",
          "Chỉ ghi nhật ký giao dịch vào RAM, không bao giờ ghi xuống đĩa",
          "Mọi bản ghi nhật ký (log record) mô tả thay đổi phải được ghi bền vững xuống đĩa TRƯỚC KHI trang dữ liệu tương ứng được ghi đè xuống đĩa (và trước khi báo COMMIT thành công)",
          "Tự động xóa toàn bộ nhật ký ngay khi có sự cố mất điện"
        ],
        answer: 2,
        explain: "WAL bắt buộc log phải xuống đĩa trước trang dữ liệu, giúp hệ thống có thể UNDO các giao dịch chưa commit và REDO các giao dịch đã commit khi phục hồi sau sự cố."
      },
      {
        id: "ex3_q28",
        chapter: 8,
        q: "Trong phục hồi giao dịch dựa trên nhật ký (Log-based Recovery), hai thao tác `UNDO` và `REDO` lần lượt áp dụng cho những giao dịch nào khi hệ thống khởi động lại sau sự cố sập nguồn?",
        options: [
          "UNDO cho giao dịch đã COMMIT; REDO cho giao dịch chưa COMMIT",
          "Cả UNDO và REDO đều chỉ áp dụng cho giao dịch đã ROLLBACK",
          "Không cần UNDO, chỉ cần REDO toàn bộ nhật ký",
          "UNDO cho giao dịch chưa kịp COMMIT (đảm bảo Atomicity); REDO cho giao dịch đã COMMIT nhưng dữ liệu có thể chưa kịp xả từ RAM xuống đĩa (đảm bảo Durability)"
        ],
        answer: 3,
        explain: "UNDO hoàn tác các thay đổi dở dang của giao dịch chưa commit; REDO phát lại các thay đổi của giao dịch đã commit để tránh mất dữ liệu."
      },
      {
        id: "ex3_q29",
        chapter: 8,
        q: "Khả năng hoàn tác (ROLLBACK) câu lệnh `TRUNCATE TABLE` khác nhau như thế nào giữa các hệ quản trị CSDL?",
        options: [
          "Trong PostgreSQL và SQL Server, `TRUNCATE` nằm trong giao dịch và có thể ROLLBACK; trong MySQL (InnoDB) và Oracle, `TRUNCATE` là lệnh DDL gây implicit commit nên KHÔNG thể ROLLBACK",
          "Mọi HQT CSDL đều cho phép ROLLBACK lệnh `TRUNCATE`",
          "Không có HQT CSDL nào cho phép ROLLBACK lệnh `TRUNCATE`",
          "MySQL cho phép ROLLBACK `TRUNCATE`, còn PostgreSQL thì không"
        ],
        answer: 0,
        explain: "PostgreSQL và SQL Server hỗ trợ transactional DDL cho TRUNCATE (ROLLBACK được), còn MySQL và Oracle tự động commit trước/sau TRUNCATE nên không rollback được."
      },
      {
        id: "ex3_q30",
        chapter: 8,
        q: "Hiện tượng 'Đọc không lặp lại' (Non-Repeatable Read) xảy ra khi nào?",
        options: [
          "Giao dịch T1 đọc dữ liệu chưa COMMIT của T2",
          "Giao dịch T1 đọc một dòng dữ liệu, sau đó T2 cập nhật (hoặc xóa) dòng đó và COMMIT; khi T1 đọc lại đúng dòng đó lần thứ hai thì nhận được giá trị khác",
          "Giao dịch T1 chạy câu truy vấn phạm vi hai lần và thấy xuất hiện thêm dòng mới do T2 vừa INSERT và COMMIT",
          "Giao dịch T1 bị treo vĩnh viễn do Deadlock"
        ],
        answer: 1,
        explain: "Non-Repeatable Read liên quan đến việc sửa/xóa dòng đã đọc giữa hai lần đọc; còn việc xuất hiện dòng mới thỏa điều kiện phạm vi là Phantom Read."
      }
    ]
  },
  {
    id: "exam4",
    number: 4,
    title: "Đề tổng hợp số 4",
    subtitle: "Tổng hợp tình huống thiết kế CSDL, JOIN và giao dịch ACID",
    durationMinutes: 30,
    difficulty: "Trung bình",
    questions: [
      {
        id: "ex4_q1",
        chapter: 1,
        q: "Trong kiến trúc 3 mức ANSI-SPARC, Độc lập dữ liệu logic (Logical Data Independence) khó đạt được hơn Độc lập dữ liệu vật lý vì lý do nào?",
        options: [
          "Vì các ứng dụng và khung nhìn mức ngoài phụ thuộc chặt chẽ vào cấu trúc logic (tên bảng, cột, mối quan hệ) của lược đồ khái niệm",
          "Vì phần cứng đĩa cứng thay đổi liên tục hơn phần mềm",
          "Vì DBMS không hỗ trợ tạo khung nhìn (VIEW)",
          "Vì mức ngoài nằm phía dưới mức trong"
        ],
        answer: 0,
        explain: "Thay đổi ở mức khái niệm (như tách bảng, xóa cột) dễ ảnh hưởng trực tiếp tới câu truy vấn của ứng dụng mức ngoài trừ khi có lớp khung nhìn (VIEW) che chắn tốt."
      },
      {
        id: "ex4_q2",
        chapter: 1,
        q: "Trong DBMS, thành phần Storage Manager (Bộ quản lý lưu trữ) đảm nhiệm nhóm chức năng nào sau đây?",
        options: [
          "Phân tích cú pháp câu lệnh SQL và sinh cây biểu thức đại số quan hệ",
          "Tổ chức tệp dữ liệu trên đĩa, quản lý chỉ mục, cấp phát không gian trang (page) và phối hợp với Buffer Manager để đọc/ghi dữ liệu bền vững",
          "Thiết kế giao diện nhập liệu cho người dùng cuối",
          "Chuyển đổi sơ đồ EER thành các câu lệnh DDL"
        ],
        answer: 1,
        explain: "Storage Manager làm cầu nối giữa dữ liệu lưu trên thiết bị lưu trữ thứ cấp (đĩa/SSD) với các thành phần xử lý truy vấn và giao dịch phía trên."
      },
      {
        id: "ex4_q3",
        chapter: 1,
        q: "Khi một doanh nghiệp xử lý dữ liệu tài chính nhạy cảm yêu cầu tuân thủ nghiêm ngặt quy định lưu trữ dữ liệu tại chỗ (data residency), kiểm soát toàn diện phần cứng và mạng nội bộ, mô hình triển khai nào thường được ưu tiên?",
        options: [
          "Lưu trữ trên tệp Excel chia sẻ công khai",
          "Chỉ dùng bộ nhớ tạm RAM không lưu đĩa",
          "Triển khai On-Premise (tại chỗ trên hạ tầng riêng của doanh nghiệp)",
          "Sử dụng DBaaS đa thuê bao (multi-tenant) công cộng không mã hóa"
        ],
        answer: 2,
        explain: "On-Premise trao quyền kiểm soát tối đa về phần cứng, bảo mật vật lý và tuân thủ pháp lý dữ liệu, đổi lại chi phí vận hành và đầu tư ban đầu cao hơn."
      },
      {
        id: "ex4_q4",
        chapter: 1,
        q: "Trong quy trình xử lý một câu truy vấn SQL của Query Processor, thứ tự các bước chính là gì?",
        options: [
          "Thực thi kế hoạch → Tối ưu hóa → Phân tích cú pháp",
          "Ghi nhật ký WAL → Phân tích cú pháp → Nạp Buffer",
          "Tối ưu hóa → Viết lại SQL → Kiểm tra quyền",
          "Phân tích cú pháp & ngữ nghĩa (Parsing/Validation) → Tối ưu hóa truy vấn (Optimization) → Thực thi kế hoạch (Execution Engine)"
        ],
        answer: 3,
        explain: "Query Processor phân tích cú pháp/kiểm tra lược đồ (Parser), chọn kế hoạch thực thi chi phí thấp nhất (Optimizer), rồi chạy kế hoạch đó (Execution Engine)."
      },
      {
        id: "ex4_q5",
        chapter: 2,
        q: "Trong một hệ thống quản lý bán hàng, mỗi `DonHang` gồm nhiều `SanPham` và mỗi `SanPham` có thể nằm trong nhiều `DonHang`. Thuộc tính `SoLuongMua` và `DonGiaBan` nên được đặt ở đâu trong sơ đồ ER?",
        options: [
          "Đặt làm thuộc tính của tập liên kết M:N giữa `DonHang` và `SanPham`",
          "Đặt làm thuộc tính của tập thực thể `DonHang`",
          "Đặt làm thuộc tính của tập thực thể `SanPham`",
          "Đặt làm thuộc tính đa trị của `KhachHang`"
        ],
        answer: 0,
        explain: "Số lượng mua và đơn giá bán tại thời điểm mua phụ thuộc vào cả cặp (DonHang, SanPham) nên bắt buộc phải là thuộc tính của tập liên kết M:N."
      },
      {
        id: "ex4_q6",
        chapter: 2,
        q: "Trong thiết kế ER, `DiaChi` gồm các thành phần nhỏ hơn là `SoNha`, `Duong`, `Quan`, `ThanhPho`. Thuộc tính `DiaChi` thuộc loại nào?",
        options: [
          "Thuộc tính dẫn xuất (Derived)",
          "Thuộc tính phức hợp (Composite)",
          "Thuộc tính đa trị (Multivalued)",
          "Thuộc tính khóa bộ phận (Partial key)"
        ],
        answer: 1,
        explain: "Thuộc tính phức hợp (Composite) có thể phân rã thành các thuộc tính thành phần đơn giản hơn mang ý nghĩa độc lập."
      },
      {
        id: "ex4_q7",
        chapter: 2,
        q: "Một bệnh viện quản lý `BenhNhan` có thể điều trị bởi nhiều `BacSi` theo từng đợt. Nếu chỉ dùng liên kết 2 ngôi trực tiếp giữa `BenhNhan` và `BacSi`, hạn chế gì sẽ xảy ra khi một bệnh nhân khám cùng một bác sĩ nhiều lần vào các ngày khác nhau?",
        options: [
          "Không thể lưu tên của bác sĩ",
          "Không thể lưu địa chỉ của bệnh nhân",
          "Một tập liên kết chuẩn chỉ cho phép tối đa một cặp (BenhNhan, BacSi) duy nhất, nên không lưu được nhiều lần khám trùng cặp; cần biến 'Lần khám' thành thực thể (hoặc thực thể yếu/liên kết kèm thời gian)",
          "Không có hạn chế nào vì liên kết M:N tự động lưu trùng cặp"
        ],
        answer: 2,
        explain: "Trong ER chuẩn, tập liên kết là tập hợp các bộ khóa thực thể nên cặp (MaBN, MaBS) là duy nhất. Để ghi nhận nhiều lần khám giữa cùng 1 BN và 1 BS, cần tách thành thực thể `LanKham` (hoặc thêm `NgayGioKham` vào khóa)."
      },
      {
        id: "ex4_q8",
        chapter: 2,
        q: "Khi so sánh hai hướng tiếp cận thiết kế phân cấp lớp trong EER: Chuyên biệt hóa (Specialization) đi theo hướng nào và Tổng quát hóa (Generalization) đi theo hướng nào?",
        options: [
          "Cả hai đều đi từ trên xuống dưới (top-down)",
          "Cả hai đều đi từ dưới lên trên (bottom-up)",
          "Chuyên biệt hóa đi từ dưới lên; Tổng quát hóa đi từ trên xuống",
          "Chuyên biệt hóa đi từ trên xuống (từ lớp cha tách ra các lớp con dựa trên đặc trưng riêng); Tổng quát hóa đi từ dưới lên (gom các thực thể có điểm chung thành lớp cha)"
        ],
        answer: 3,
        explain: "Specialization là quá trình top-down (phân nhóm lớp cha thành lớp con), còn Generalization là quá trình bottom-up (trừu tượng hóa các lớp có thuộc tính chung lên lớp cha)."
      },
      {
        id: "ex4_q9",
        chapter: 3,
        q: "Khi ánh xạ chuyên biệt hóa EER sang mô hình quan hệ bằng Phương án C (8C - Một bảng duy nhất kèm 1 cột phân loại `Type`) và Phương án D (8D - Một bảng duy nhất kèm nhiều cột cờ boolean), sự khác biệt về phạm vi áp dụng là gì?",
        options: [
          "Phương án C chỉ áp dụng cho chuyên biệt hóa Rời nhau (Disjoint); Phương án D áp dụng được cho Chồng lấn (Overlapping)",
          "Phương án C chỉ áp dụng cho Chồng lấn (Overlapping); Phương án D chỉ áp dụng cho Rời nhau (Disjoint)",
          "Cả Phương án C và D đều không bao giờ sinh giá trị NULL",
          "Phương án C tạo ra nhiều bảng hơn Phương án A"
        ],
        answer: 0,
        explain: "Một cột `Type` đơn chỉ lưu được 1 giá trị nên chỉ dùng cho Disjoint (8C); nhiều cột cờ boolean (`LaKySu`, `LaQuanLy`...) cho phép bật đồng thời nhiều cờ nên dùng cho Overlapping (8D)."
      },
      {
        id: "ex4_q10",
        chapter: 3,
        q: "Trong bảng SQL thực tế (ví dụ MySQL, PostgreSQL) so với khái niệm Quan hệ (Relation) trong lý thuyết của Codd, điểm khác biệt quan trọng nào sau đây là ĐÚNG?",
        options: [
          "Bảng SQL không hỗ trợ khóa ngoại",
          "Bảng SQL về bản chất là một đa tập (multiset/bag) cho phép chứa các hàng trùng lặp nếu không khai báo PRIMARY KEY/UNIQUE, và thứ tự cột được xác định khi dùng `SELECT *`",
          "Bảng SQL không cho phép giá trị NULL trong bất kỳ cột nào",
          "Quan hệ trong lý thuyết của Codd cho phép các hàng trùng lặp nhau"
        ],
        answer: 1,
        explain: "Lý thuyết quan hệ coi quan hệ là tập hợp (set, không trùng bộ), còn SQL coi bảng là đa tập (bag, cho phép trùng nếu không có ràng buộc khóa)."
      },
      {
        id: "ex4_q11",
        chapter: 3,
        q: "Cho bảng `PhongBan(MaPB PK, TenPB)` và `NhanVien(MaNV PK, TenNV, MaPB FK REFERENCES PhongBan(MaPB) ON DELETE RESTRICT)`. Điều gì xảy ra nếu ta chạy lệnh xóa một phòng ban đang có 5 nhân viên thuộc phòng đó?",
        options: [
          "Phòng ban và cả 5 nhân viên đều bị xóa",
          "Phòng ban bị xóa, cột MaPB của 5 nhân viên đổi thành NULL",
          "HQT CSDL từ chối thao tác xóa và báo lỗi vi phạm ràng buộc toàn vẹn tham chiếu",
          "Phòng ban bị xóa, 5 nhân viên vẫn giữ mã phòng cũ không tồn tại"
        ],
        answer: 2,
        explain: "Chính sách `ON DELETE RESTRICT` (hoặc `NO ACTION`) ngăn chặn việc xóa bản ghi cha nếu vẫn còn bản ghi con đang tham chiếu tới nó."
      },
      {
        id: "ex4_q12",
        chapter: 3,
        q: "Trong thuật toán ánh xạ 7 bước từ ER sang mô hình quan hệ, bước ánh xạ thuộc tính phức hợp (Composite attribute) như `HoTen(Ho, TenDem, Ten)` của một thực thể được xử lý thế nào?",
        options: [
          "Tạo một bảng riêng cho thuộc tính phức hợp đó",
          "Chỉ giữ lại tên thuộc tính cha `HoTen` và bỏ các thuộc tính con",
          "Lưu dưới dạng JSON bắt buộc",
          "Chỉ đưa các thuộc tính thành phần đơn (nguyên tố) `Ho`, `TenDem`, `Ten` trở thành các cột của bảng thực thể tương ứng"
        ],
        answer: 3,
        explain: "Trong Bước 1 ánh xạ thực thể mạnh, thuộc tính phức hợp được làm phẳng thành các cột đơn thành phần để đảm bảo 1NF."
      },
      {
        id: "ex4_q13",
        chapter: 4,
        q: "Trong MySQL, để lưu trữ chính xác giá trị tiền tệ (ví dụ `1250000.50`) mà KHÔNG gặp sai số làm tròn dấu phẩy động nhị phân, nên chọn kiểu dữ liệu nào?",
        options: [
          "`DECIMAL(15, 2)` (hoặc `NUMERIC(15, 2)`)",
          "`FLOAT`",
          "`DOUBLE`",
          "`VARCHAR(50)`"
        ],
        answer: 0,
        explain: "FLOAT và DOUBLE lưu số thực dấu phẩy động nhị phân (IEEE 754) nên có sai số làm tròn; DECIMAL/NUMERIC lưu số thập phân chính xác (fixed-point), là chuẩn cho tiền tệ."
      },
      {
        id: "ex4_q14",
        chapter: 4,
        q: "Trong bài toán bảo vệ quyền riêng tư dữ liệu (Data Privacy), tiêu chuẩn `k-anonymity` đảm bảo điều gì cho một tập dữ liệu đã ẩn danh trước khi công bố?",
        options: [
          "Mọi cột trong bảng đều được mã hóa bằng khóa k bit",
          "Mỗi bản ghi trong bảng không thể phân biệt được với ít nhất (k − 1) bản ghi khác xét trên tổ hợp các thuộc tính bán định danh (quasi-identifiers như ngày sinh, giới tính, mã bưu điện)",
          "Bảng chỉ được phép chứa tối đa k hàng dữ liệu",
          "Chỉ có tối đa k người dùng được quyền truy vấn bảng"
        ],
        answer: 1,
        explain: "k-anonymity (Samarati & Sweeney) yêu cầu mọi lớp tương đương theo quasi-identifiers phải có kích thước ≥ k, ngăn kẻ tấn công tái định danh cá nhân bằng cách ghép bảng ngoài."
      },
      {
        id: "ex4_q15",
        chapter: 4,
        q: "Sự khác biệt giữa phép Kết tự nhiên (`R ⋈ S`) và phép Kết theta (`R ⋈_θ S`) trong Đại số Quan hệ là gì?",
        options: [
          "Kết tự nhiên chỉ kết được hai bảng không có cột chung",
          "Kết theta tự động loại bỏ các cột trùng tên, còn Kết tự nhiên thì giữ cả hai cột",
          "Kết tự nhiên tự động so sánh bằng trên TẤT CẢ các thuộc tính cùng tên giữa R và S và chỉ giữ 1 bản sao mỗi cột chung; Kết theta cho phép điều kiện so sánh θ tổng quát (=, <, >, ≤, ≥, ≠) và giữ nguyên tất cả các cột của cả hai bảng",
          "Hai phép toán hoàn toàn tương đương nhau trong mọi trường hợp"
        ],
        answer: 2,
        explain: "Natural Join là trường hợp đặc biệt của Equi-Join trên mọi cột trùng tên kèm phép chiếu khử cột lặp; Theta Join dùng điều kiện θ bất kỳ và giữ đầy đủ cột của R và S."
      },
      {
        id: "ex4_q16",
        chapter: 5,
        q: "Cho lược đồ R(A, B, C, D) và tập FD: F = {A → B, B → C, C → D}. Khi chiếu tập F lên lược đồ con R1(A, C, D), phép chiếu F_R1 (không tính FD tầm thường) chứa phụ thuộc hàm nào sau đây?",
        options: [
          "Chỉ có C → D (vì A → B và B → C bị mất do không có B trong R1)",
          "Chỉ có A → D",
          "Không có phụ thuộc hàm nào",
          "A → C, C → D (và A → D suy ra từ bắc cầu)"
        ],
        answer: 3,
        explain: "Phép chiếu FD lên R1 lấy mọi FD trong F⁺ (chứ không chỉ nhìn trực tiếp trong F) mà cả hai vế đều nằm trong R1. Vì A → B và B → C nên A → C ∈ F⁺ và nằm gọn trong R1!"
      },
      {
        id: "ex4_q17",
        chapter: 5,
        q: "Quy tắc Giả bắc cầu (Pseudotransitivity) trong suy diễn phụ thuộc hàm được phát biểu như thế nào?",
        options: [
          "Nếu X → Y và WY → Z thì WX → Z",
          "Nếu X → Y và Y → Z thì Z → X",
          "Nếu XY → Z thì X → Z và Y → Z",
          "Nếu X → YZ thì X → Y"
        ],
        answer: 0,
        explain: "Giả bắc cầu: từ X → Y nhân thêm W được WX → WY (tăng trưởng), kết hợp WY → Z theo bắc cầu suy ra WX → Z."
      },
      {
        id: "ex4_q18",
        chapter: 5,
        q: "Cho lược đồ R(A, B, C, D, E) với F = {A → B, C → D}. Lược đồ R có duy nhất một khóa ứng viên là gì?",
        options: [
          "{A, C}",
          "{A, C, E}",
          "{A, B, C, D}",
          "{E}"
        ],
        answer: 1,
        explain: "Phân loại: L = {A, C}, R = {B, D}, M = ∅, N = {E}. Mọi khóa phải chứa L ∪ N = {A, C, E}. Kiểm tra {A, C, E}⁺ = {A, B, C, D, E} = U → khóa duy nhất là {A, C, E}."
      },
      {
        id: "ex4_q19",
        chapter: 6,
        q: "Cho lược đồ `HoaDon(MaHD, MaSP, TenSP, SoLuong, DonGia)` với tập FD: `{MaHD, MaSP} → SoLuong` và `MaSP → TenSP, DonGia`. Khóa ứng viên duy nhất là `{MaHD, MaSP}`. Lược đồ này vi phạm dạng chuẩn nào đầu tiên?",
        options: [
          "Vi phạm 1NF vì có thuộc tính đa trị",
          "Đạt 2NF nhưng vi phạm 3NF",
          "Vi phạm 2NF vì `TenSP` và `DonGia` (thuộc tính không khóa) phụ thuộc bộ phận vào một phần của khóa là `MaSP`",
          "Đạt chuẩn BCNF"
        ],
        answer: 2,
        explain: "Vì MaSP ⊂ {MaHD, MaSP} mà `MaSP → TenSP, DonGia`, đây là phụ thuộc hàm bộ phận vào khóa → vi phạm 2NF."
      },
      {
        id: "ex4_q20",
        chapter: 6,
        q: "Trong Thuật toán Tổng hợp 3NF (3NF Synthesis Algorithm) từ phủ tối thiểu Fc, bước cuối cùng cần kiểm tra và bổ sung thêm một lược đồ con chứa một khóa ứng viên K của R khi nào?",
        options: [
          "Luôn luôn phải thêm bảng khóa K kể cả khi đã có bảng chứa siêu khóa",
          "Khi tập Fc rỗng",
          "Khi số bảng tạo ra là số lẻ",
          "Khi chưa có lược đồ con nào được tạo ra chứa trọn vẹn một khóa ứng viên của R (để đảm bảo tính chất kết nối không mất thông tin - Lossless Join)"
        ],
        answer: 3,
        explain: "Nếu không có bảng con nào chứa siêu khóa của R, phép kết các bảng con sẽ mất tính Lossless Join. Bổ sung bảng chứa một khóa K đảm bảo phân rã luôn Lossless."
      },
      {
        id: "ex4_q21",
        chapter: 6,
        q: "Khi thực hiện Thuật toán phân rã BCNF cho lược đồ R có phụ thuộc hàm không tầm thường X → Y vi phạm BCNF (X không phải siêu khóa của R), ta tách R thành hai lược đồ con nào?",
        options: [
          "R1 = X ∪ Y (hoặc X⁺) và R2 = (R − Y) ∪ X (giữ lại X làm cầu nối chung)",
          "R1 = X và R2 = Y",
          "R1 = R − X và R2 = X ∪ Y",
          "R1 = R − Y và R2 = Y"
        ],
        answer: 0,
        explain: "Tách R thành R1 = X ∪ Y và R2 = (R − Y) ∪ X đảm bảo R1 ∩ R2 = X, mà X → Y nên X → R1, do đó phép tách luôn Lossless Join."
      },
      {
        id: "ex4_q22",
        chapter: 6,
        q: "Cho lược đồ `SinhVien(MaSV, HoTen, MaKhoa, TenKhoa)` với khóa chính `MaSV` và các FD: `MaSV → HoTen, MaKhoa` và `MaKhoa → TenKhoa`. Lược đồ này đạt dạng chuẩn cao nhất là gì?",
        options: [
          "Chỉ đạt 1NF",
          "Đạt 2NF nhưng KHÔNG đạt 3NF (do có phụ thuộc bắc cầu MaSV → MaKhoa → TenKhoa)",
          "Đạt 3NF nhưng KHÔNG đạt BCNF",
          "Đạt BCNF"
        ],
        answer: 1,
        explain: "Khóa gồm 1 thuộc tính (`MaSV`) nên tự động đạt 2NF. Tuy nhiên `MaKhoa → TenKhoa` có vế trái không phải siêu khóa và vế phải `TenKhoa` là thuộc tính không khóa → vi phạm 3NF."
      },
      {
        id: "ex4_q23",
        chapter: 7,
        q: "Xét hai câu truy vấn sau trên bảng `PhongBan PB` và `NhanVien NV`: (1) `SELECT * FROM PB LEFT JOIN NV ON PB.MaPB = NV.MaPB AND NV.Luong > 2000` và (2) `SELECT * FROM PB LEFT JOIN NV ON PB.MaPB = NV.MaPB WHERE NV.Luong > 2000`. Sự khác biệt về kết quả là gì?",
        options: [
          "Hai câu truy vấn luôn cho kết quả giống hệt nhau",
          "Câu (1) báo lỗi cú pháp vì không được đặt điều kiện lọc cột trong mệnh đề ON",
          "Câu (1) vẫn giữ lại tất cả các phòng ban (kể cả phòng không có ai lương > 2000, cột NV điền NULL); Câu (2) lọc điều kiện ở WHERE sau khi JOIN nên loại bỏ hết các dòng có NV.Luong là NULL, biến LEFT JOIN thành INNER JOIN",
          "Câu (2) giữ lại các phòng ban không có nhân viên, còn Câu (1) thì loại bỏ"
        ],
        answer: 2,
        explain: "Đây là bẫy SQL cực kỳ quan trọng: điều kiện trên bảng phải đặt ở `ON` chỉ quyết định việc ghép dòng; đặt ở `WHERE` sẽ lọc sau khi ghép và loại bỏ toàn bộ dòng NULL do LEFT JOIN sinh ra."
      },
      {
        id: "ex4_q24",
        chapter: 7,
        q: "Phép toán tập hợp `EXCEPT` trong SQL chuẩn (tương đương `MINUS` trong Oracle) trả về kết quả gì cho `Q1 EXCEPT Q2`?",
        options: [
          "Các dòng xuất hiện trong cả Q1 và Q2",
          "Các dòng xuất hiện trong Q1 hoặc Q2",
          "Các dòng xuất hiện trong Q2 nhưng không có trong Q1",
          "Các dòng xuất hiện trong Q1 nhưng KHÔNG xuất hiện trong Q2 (đã khử trùng)"
        ],
        answer: 3,
        explain: "EXCEPT biểu diễn phép hiệu tập hợp (Q1 − Q2) và mặc định loại bỏ bản sao trùng lặp (trừ khi dùng `EXCEPT ALL`)."
      },
      {
        id: "ex4_q25",
        chapter: 7,
        q: "Trong SQL, `FULL OUTER JOIN` giữa bảng A và bảng B trả về kết quả nào?",
        options: [
          "Tất cả các dòng khớp nhau giữa A và B, cộng thêm các dòng chỉ có ở A (phần B là NULL) và các dòng chỉ có ở B (phần A là NULL)",
          "Chỉ các dòng không khớp nhau giữa A và B",
          "Tích Đề-các giữa A và B",
          "Chỉ các dòng có giá trị NULL ở cả A và B"
        ],
        answer: 0,
        explain: "FULL OUTER JOIN là sự kết hợp của cả LEFT OUTER JOIN và RIGHT OUTER JOIN, bảo toàn toàn bộ dòng của cả hai phía."
      },
      {
        id: "ex4_q26",
        chapter: 7,
        q: "Toán tử tập hợp `INTERSECT` trong SQL tương ứng với phép toán nào trong Đại số Quan hệ?",
        options: [
          "Phép hợp (∪)",
          "Phép giao (∩)",
          "Phép hiệu (−)",
          "Phép chia (÷)"
        ],
        answer: 1,
        explain: "INTERSECT lấy tập các bộ cùng xuất hiện trong cả hai tập kết quả truy vấn, tương ứng phép giao (∩)."
      },
      {
        id: "ex4_q27",
        chapter: 8,
        q: "Hiện tượng 'Bóng ma' (Phantom Read) xảy ra trong tình huống nào sau đây?",
        options: [
          "Giao dịch đọc phải một dòng đang bị khóa",
          "Giao dịch cập nhật đè lên dữ liệu chưa COMMIT của giao dịch khác",
          "Giao dịch T1 chạy cùng một truy vấn lọc theo điều kiện phạm vi (ví dụ `WHERE Luong > 1000`) hai lần; ở giữa hai lần đọc, T2 chèn (INSERT) thêm một dòng mới thỏa điều kiện và COMMIT, khiến lần đọc thứ hai của T1 thấy xuất hiện thêm dòng 'bóng ma'",
          "Bảng bị xóa mất bằng lệnh DROP TABLE"
        ],
        answer: 2,
        explain: "Phantom Read xảy ra khi tập hợp các dòng thỏa mãn một điều kiện `WHERE` thay đổi (thêm/bớt dòng) do giao dịch khác INSERT/DELETE và COMMIT."
      },
      {
        id: "ex4_q28",
        chapter: 8,
        q: "Theo chuẩn ANSI SQL-92, trong 4 mức cô lập giao dịch (`READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`), mức cô lập nào là mức THẤP NHẤT đảm bảo ngăn chặn được hiện tượng Dirty Read?",
        options: [
          "`READ UNCOMMITTED`",
          "`REPEATABLE READ`",
          "`SERIALIZABLE`",
          "`READ COMMITTED`"
        ],
        answer: 3,
        explain: "`READ COMMITTED` đảm bảo giao dịch chỉ đọc dữ liệu đã được COMMIT (ngăn Dirty Read), nhưng vẫn có thể gặp Non-Repeatable Read và Phantom Read."
      },
      {
        id: "ex4_q29",
        chapter: 8,
        q: "Cơ chế MVCC (Multi-Version Concurrency Control) được dùng trong PostgreSQL và MySQL InnoDB có ưu điểm nổi bật nào so với cơ chế khóa truyền thống (2PL - Lock-based)?",
        options: [
          "Thao tác đọc (SELECT) đọc trên ảnh chụp phiên bản (snapshot) nên KHÔNG chặn thao tác ghi, và thao tác ghi KHÔNG chặn thao tác đọc, giúp tăng mạnh thông lượng đồng thời",
          "Không cần dùng đến bất kỳ loại khóa nào kể cả khi hai giao dịch cùng UPDATE một dòng",
          "Không cần dùng nhật ký WAL để phục hồi sau sự cố",
          "Luôn tự động đảm bảo mức SERIALIZABLE mà không cần thêm kiểm tra nào"
        ],
        answer: 0,
        explain: "Điểm mạnh cốt lõi của MVCC là 'readers don't block writers, writers don't block readers' nhờ lưu giữ nhiều phiên bản của cùng một dòng dữ liệu."
      },
      {
        id: "ex4_q30",
        chapter: 8,
        q: "Để cài đặt một ràng buộc toàn vẹn phức tạp liên quan đến nhiều bảng (ví dụ: tổng số lượng đặt hàng trong bảng `ChiTietDH` không được vượt quá tồn kho trong bảng `SanPham`), công cụ nào thường được sử dụng thực tế trong các DBMS phổ biến như MySQL/PostgreSQL (khi `CREATE ASSERTION` chưa được hỗ trợ rộng rãi)?",
        options: [
          "Ràng buộc `NOT NULL`",
          "Trigger (trình kích hoạt) kết hợp giao dịch / kiểm soát đồng thời",
          "Ràng buộc `UNIQUE`",
          "Ràng buộc `DEFAULT`"
        ],
        answer: 1,
        explain: "Ràng buộc `CHECK` chỉ kiểm tra trong phạm vi một dòng của một bảng; `CREATE ASSERTION` có trong chuẩn SQL nhưng hầu hết DBMS thương mại chưa hỗ trợ nên thực tế thường dùng Trigger hoặc logic trong Transaction/Stored Procedure."
      }
    ]
  },
  {
    id: "exam5",
    number: 5,
    title: "Đề tổng hợp số 5",
    subtitle: "Đề chuẩn giữa kỳ — tổng quát toàn bộ 8 chương",
    durationMinutes: 30,
    difficulty: "Trung bình",
    questions: [
      {
        id: "ex5_q1",
        chapter: 1,
        q: "Trong hệ quản trị CSDL, tính chất nào giúp các ứng dụng không bị ảnh hưởng khi DBA tạo thêm chỉ mục B+-tree mới hoặc chuyển tệp dữ liệu sang ổ SSD khác?",
        options: [
          "Độc lập dữ liệu vật lý (Physical Data Independence)",
          "Độc lập dữ liệu logic (Logical Data Independence)",
          "Tính nguyên tử (Atomicity)",
          "Tính khả hợp (Union Compatibility)"
        ],
        answer: 0,
        explain: "Thay đổi ở mức trong (thêm index, đổi tổ chức lưu trữ) không yêu cầu sửa lược đồ khái niệm hay ứng dụng — đó chính là Độc lập dữ liệu vật lý."
      },
      {
        id: "ex5_q2",
        chapter: 1,
        q: "Mục đích chính của Từ điển dữ liệu (System Catalog / Data Dictionary) trong một DBMS là gì?",
        options: [
          "Lưu trữ bản sao lưu toàn bộ ảnh và video của người dùng",
          "Lưu trữ siêu dữ liệu (metadata) về tên bảng, kiểu cột, ràng buộc, chỉ mục, quyền truy cập và thống kê phân bố dữ liệu phục vụ cho Parser và Optimizer",
          "Thay thế hoàn toàn cho bộ nhớ RAM của máy chủ",
          "Mã hóa mật khẩu mạng Wi-Fi của máy chủ"
        ],
        answer: 1,
        explain: "System Catalog lưu toàn bộ metadata và thống kê (statistics) giúp DBMS kiểm tra cú pháp, thực thi ràng buộc, phân quyền và tối ưu hóa truy vấn."
      },
      {
        id: "ex5_q3",
        chapter: 1,
        q: "Trong cây chỉ mục B+-tree được sử dụng rộng rãi ở các DBMS (như InnoDB, PostgreSQL), điểm khác biệt quan trọng so với B-tree truyền thống giúp duyệt truy vấn theo khoảng (`BETWEEN`, `>`, `<`) cực nhanh là gì?",
        options: [
          "B+-tree không có nút gốc",
          "B+-tree chỉ lưu được tối đa 2 khóa ở mỗi nút",
          "Tất cả con trỏ dữ liệu (hoặc bản ghi) đều nằm ở các nút lá và các nút lá được liên kết tuần tự với nhau thành danh sách liên kết",
          "B+-tree không cần cân bằng chiều cao cây"
        ],
        answer: 2,
        explain: "Trong B+-tree, các nút trong chỉ chứa khóa dẫn đường (tăng bậc phân nhánh, giảm chiều cao cây), còn các nút lá chứa dữ liệu và nối tiếp nhau nên quét khoảng chỉ cần đi ngang qua tầng lá."
      },
      {
        id: "ex5_q4",
        chapter: 1,
        q: "Trách nhiệm nào sau đây thuộc về Người quản trị cơ sở dữ liệu (DBA)?",
        options: [
          "Quyết định chiến lược marketing dựa trên doanh thu",
          "Thiết kế logo và giao diện người dùng cho ứng dụng di động",
          "Xây dựng thuật toán học máy từ dữ liệu đã xuất ra file CSV",
          "Cấp phát quyền truy cập, cấu hình sao lưu/phục hồi (backup/recovery), giám sát và tối ưu hiệu năng hệ quản trị CSDL"
        ],
        answer: 3,
        explain: "DBA chịu trách nhiệm kỹ thuật trực tiếp trên DBMS: cài đặt, phân quyền, bảo mật, sao lưu - phục hồi, giám sát tài nguyên và tinh chỉnh hiệu năng."
      },
      {
        id: "ex5_q5",
        chapter: 2,
        q: "Trong một mô hình ER quản lý dự án, một `NhanVien` có thể tham gia nhiều `DuAn` (tối thiểu 0), và mỗi `DuAn` phải có ít nhất 1 `NhanVien` tham gia. Khẳng định nào đúng về tính tham gia (Participation)?",
        options: [
          "`NhanVien` tham gia một phần (Partial); `DuAn` tham gia đầy đủ (Total)",
          "`NhanVien` tham gia đầy đủ (Total); `DuAn` tham gia một phần (Partial)",
          "Cả `NhanVien` và `DuAn` đều tham gia đầy đủ",
          "Cả `NhanVien` và `DuAn` đều tham gia một phần"
        ],
        answer: 0,
        explain: "Min = 0 ứng với tham gia một phần (có nhân viên chưa tham gia dự án nào); Min = 1 ứng với tham gia đầy đủ (mọi dự án đều phải có nhân viên)."
      },
      {
        id: "ex5_q6",
        chapter: 2,
        q: "Trong sơ đồ ER, biểu tượng hình chữ nhật viền đôi và hình thoi viền đôi lần lượt dùng để biểu diễn đối tượng nào?",
        options: [
          "Thuộc tính đa trị và thuộc tính dẫn xuất",
          "Tập thực thể yếu (Weak Entity) và Tập liên kết định danh (Identifying Relationship)",
          "Lớp cha và lớp con trong EER",
          "Liên kết đệ quy và liên kết bậc ba"
        ],
        answer: 1,
        explain: "Theo ký pháp Chen chuẩn: hình chữ nhật nét đôi là tập thực thể yếu, hình thoi nét đôi là tập liên kết định danh nối thực thể yếu với thực thể chủ."
      },
      {
        id: "ex5_q7",
        chapter: 2,
        q: "Trong một trường đại học, tập thực thể `Nguoi` được chuyên biệt hóa thành `SinhVien` và `GiangVien`. Biết một giảng viên trẻ vẫn có thể đồng thời đang học cao học (là sinh viên), và trong trường còn có nhân viên hành chính không thuộc hai nhóm trên. Chuyên biệt hóa này thuộc loại nào?",
        options: [
          "Total và Disjoint",
          "Total và Overlapping",
          "Partial và Overlapping",
          "Partial và Disjoint"
        ],
        answer: 2,
        explain: "Có người không thuộc lớp con nào (nhân viên hành chính) → Partial; có người thuộc đồng thời cả hai lớp con → Overlapping."
      },
      {
        id: "ex5_q8",
        chapter: 2,
        q: "Xét tập liên kết nhị phân 1:N giữa `PhongBan` (phía 1) và `NhanVien` (phía N). Khóa chính của tập liên kết này là gì?",
        options: [
          "Khóa chính của `PhongBan`",
          "Hợp khóa chính của cả `PhongBan` và `NhanVien`",
          "Một thuộc tính bất kỳ của `PhongBan`",
          "Khóa chính của `NhanVien` (phía N)"
        ],
        answer: 3,
        explain: "Mỗi `NhanVien` chỉ thuộc tối đa một `PhongBan`, nên biết `MaNV` là xác định duy nhất một cặp liên kết `(MaNV, MaPB)`."
      },
      {
        id: "ex5_q9",
        chapter: 3,
        q: "Trong 3 loại ràng buộc toàn vẹn cốt lõi của mô hình quan hệ (Domain, Entity Integrity, Referential Integrity), Toàn vẹn tham chiếu (Referential Integrity) quy định điều gì cho giá trị khóa ngoại (Foreign Key)?",
        options: [
          "Giá trị khóa ngoại ở bảng tham chiếu phải khớp với một giá trị khóa chính (hoặc khóa duy nhất) đang tồn tại ở bảng được tham chiếu, HOẶC phải là NULL (nếu cột FK cho phép NULL)",
          "Giá trị khóa ngoại bắt buộc phải khác NULL ở mọi bảng",
          "Giá trị khóa ngoại phải là duy nhất trong bảng tham chiếu",
          "Giá trị khóa ngoại phải lớn hơn giá trị khóa chính"
        ],
        answer: 0,
        explain: "Toàn vẹn tham chiếu đảm bảo không tồn tại 'tham chiếu treo' (dangling reference): FK phải trỏ tới bản ghi hợp lệ ở bảng cha hoặc mang giá trị NULL."
      },
      {
        id: "ex5_q10",
        chapter: 3,
        q: "Trong thuật toán ánh xạ 7 bước từ ER sang mô hình quan hệ, khi ánh xạ một liên kết 1:N (không có thực thể yếu) bằng cách đặt khóa ngoại, ta đặt khóa ngoại ở đâu?",
        options: [
          "Đặt khóa chính của bảng phía N làm khóa ngoại vào bảng phía 1",
          "Đặt khóa chính của bảng phía 1 làm khóa ngoại vào bảng phía N (cùng các thuộc tính đơn của liên kết nếu có)",
          "Bắt buộc phải tạo một bảng thứ ba cho mọi liên kết 1:N",
          "Đặt khóa ngoại ở cả hai bảng phía 1 và phía N"
        ],
        answer: 1,
        explain: "Bước 4 của thuật toán ánh xạ quy định: với liên kết 1:N, đưa khóa chính phía 1 sang làm khóa ngoại ở bảng phía N để đảm bảo mỗi ô chỉ chứa 1 giá trị đơn (1NF)."
      },
      {
        id: "ex5_q11",
        chapter: 3,
        q: "Khi ánh xạ một thực thể yếu `ThanNhan(TenTN, QuanHe)` phụ thuộc vào thực thể chủ `NhanVien(MaNV, HoTen)` sang mô hình quan hệ (Bước 2), lược đồ bảng `ThanNhan` thu được là gì?",
        options: [
          "`ThanNhan(TenTN PK, QuanHe)`",
          "`ThanNhan(MaNV PK, QuanHe)`",
          "`ThanNhan(MaNV FK, TenTN, QuanHe)` với khóa chính tổ hợp `PRIMARY KEY (MaNV, TenTN)`",
          "Gộp toàn bộ vào bảng `NhanVien`"
        ],
        answer: 2,
        explain: "Bước 2 đưa khóa chính thực thể chủ (`MaNV`) sang làm khóa ngoại của bảng thực thể yếu và ghép cùng khóa bộ phận (`TenTN`) tạo thành khóa chính tổ hợp."
      },
      {
        id: "ex5_q12",
        chapter: 3,
        q: "Chính sách khóa ngoại `ON UPDATE CASCADE` có ý nghĩa gì?",
        options: [
          "Cấm cập nhật giá trị khóa chính ở bảng cha",
          "Khi cập nhật khóa ngoại ở bảng con, khóa chính ở bảng cha tự động cập nhật theo",
          "Khi cập nhật khóa chính ở bảng cha, các dòng bảng con tự động bị xóa",
          "Khi giá trị khóa chính ở bảng cha bị thay đổi, DBMS tự động cập nhật giá trị khóa ngoại tương ứng ở tất cả các bản ghi bảng con đang tham chiếu"
        ],
        answer: 3,
        explain: "ON UPDATE CASCADE lan truyền thay đổi của khóa chính ở bảng cha xuống các khóa ngoại ở bảng con để duy trì toàn vẹn tham chiếu."
      },
      {
        id: "ex5_q13",
        chapter: 4,
        q: "Cho quan hệ `DangKy(MaSV, MaMH)` và `MonBatBuoc(MaMH)`. Biểu thức Đại số Quan hệ nào tìm ra mã các sinh viên đã đăng ký TẤT CẢ các môn bắt buộc?",
        options: [
          "`DangKy ÷ MonBatBuoc`",
          "`DangKy ⋈ MonBatBuoc`",
          "`DangKy − MonBatBuoc`",
          "`π_MaSV(DangKy) ∪ π_MaMH(MonBatBuoc)`"
        ],
        answer: 0,
        explain: "Phép chia `DangKy(MaSV, MaMH) ÷ MonBatBuoc(MaMH)` trả về tập các `MaSV` có mặt cùng với mọi `MaMH` thuộc `MonBatBuoc`."
      },
      {
        id: "ex5_q14",
        chapter: 4,
        q: "Trong Đại số Quan hệ, phép Đổi tên `ρ_S(A1, A2, ...)(E)` có vai trò quan trọng trong tình huống nào sau đây?",
        options: [
          "Xóa bỏ các bộ trùng lặp trong bảng",
          "Đặt tên mới cho kết quả biểu thức hoặc đổi tên thuộc tính khi cần thực hiện tự kết nối (Self-Join) hoặc đảm bảo tên cột khi kết tự nhiên",
          "Sắp xếp kết quả theo thứ tự tăng dần",
          "Tính tổng và trung bình cộng trên một cột"
        ],
        answer: 1,
        explain: "Phép đổi tên ρ đặc biệt cần thiết khi tự kết nối một quan hệ với chính nó (tránh xung đột tên thuộc tính) hoặc khi cần đặt tên trung gian cho biểu thức."
      },
      {
        id: "ex5_q15",
        chapter: 4,
        q: "Trong MySQL, Storage Engine mặc định hiện nay hỗ trợ đầy đủ giao dịch ACID, khóa mức dòng (row-level locking) và ràng buộc khóa ngoại (FOREIGN KEY) là gì?",
        options: [
          "MyISAM",
          "MEMORY",
          "InnoDB",
          "CSV"
        ],
        answer: 2,
        explain: "InnoDB là storage engine mặc định của MySQL (từ 5.5+), hỗ trợ đầy đủ ACID, MVCC, khóa mức dòng và FOREIGN KEY (khác với MyISAM cũ chỉ khóa mức bảng và không hỗ trợ transaction/FK)."
      },
      {
        id: "ex5_q16",
        chapter: 4,
        q: "Cho biểu thức Đại số Quan hệ `σ_{PB='IT' ∧ Luong>1000}(NhanVien ⋈ PhongBan)`. Khi áp dụng quy tắc tối ưu hóa tương đương, phép chọn `σ_{Luong>1000}` (với `Luong` chỉ thuộc `NhanVien`) nên được chuyển đi đâu?",
        options: [
          "Giữ nguyên bên ngoài phép kết để dễ đọc",
          "Đẩy vào trong bảng `PhongBan`",
          "Bỏ hẳn phép chọn đó đi",
          "Đẩy xuống áp dụng trực tiếp trên `NhanVien` trước khi thực hiện phép kết: `(σ_{Luong>1000}(NhanVien)) ⋈ (σ_{PB='IT'}(PhongBan))`"
        ],
        answer: 3,
        explain: "Phân tách điều kiện chọn hội (`∧`) và đẩy từng điều kiện xuống đúng quan hệ chứa thuộc tính đó giúp giảm tối đa số bộ tham gia phép kết."
      },
      {
        id: "ex5_q17",
        chapter: 5,
        q: "Cho lược đồ R(A, B, C, D) và tập FD: F = {A → B, B → C, C → A}. Tập các khóa ứng viên của R là gì?",
        options: [
          "{A, D}, {B, D}, {C, D}",
          "{A}, {B}, {C}",
          "{A, B, C}",
          "Chỉ có {A, D}"
        ],
        answer: 0,
        explain: "D không xuất hiện ở vế nào (thuộc N) nên D phải có mặt trong mọi khóa. M = {A, B, C} tạo thành chu trình A → B → C → A nên chỉ cần 1 trong 3 thuộc tính đó kết hợp với D là đủ suy ra cả U."
      },
      {
        id: "ex5_q18",
        chapter: 5,
        q: "Để kiểm tra xem một phụ thuộc hàm `X → Y` có thuộc bao đóng `F⁺` của tập phụ thuộc hàm F hay không, thuật toán nhanh nhất (thời gian tuyến tính) là gì?",
        options: [
          "Liệt kê toàn bộ tất cả các phụ thuộc hàm có trong F⁺ rồi tìm kiếm",
          "Tính bao đóng tập thuộc tính `X⁺` đối với F; nếu `Y ⊆ X⁺` thì `X → Y ∈ F⁺`, ngược lại thì không",
          "Kiểm tra xem `X → Y` có xuất hiện nguyên văn trong F hay không",
          "Tính bao đóng `Y⁺` và kiểm tra xem `X ⊆ Y⁺`"
        ],
        answer: 1,
        explain: "Tính `X⁺` tránh được bùng nổ hàm mũ của việc liệt kê `F⁺`. Theo định lý: `X → Y ∈ F⁺ ⇔ Y ⊆ X⁺`."
      },
      {
        id: "ex5_q19",
        chapter: 5,
        q: "Cho tập phụ thuộc hàm F = {A → BC, B → C, A → B, AB → C}. Phủ tối thiểu (Minimal Cover) của F là tập nào sau đây?",
        options: [
          "{A → B, A → C}",
          "{A → B, AB → C}",
          "{A → B, B → C}",
          "{A → BC, B → C}"
        ],
        answer: 2,
        explain: "Bước 1 tách vế phải: {A → B, A → C, B → C, AB → C}. Bước 2 xét AB → C: vì A → B hoặc bản thân B → C nên A dư (rút thành B → C, trùng). Bước 3 bỏ A → C vì suy ra từ A → B và B → C. Còn lại {A → B, B → C}."
      },
      {
        id: "ex5_q20",
        chapter: 5,
        q: "Trong quy trình tìm khóa bằng phương pháp L/M/R/N, các thuộc tính thuộc tập R (Right - chỉ xuất hiện ở vế phải của các FD không tầm thường, không bao giờ xuất hiện ở vế trái) có tính chất gì?",
        options: [
          "Chắc chắn phải xuất hiện trong mọi khóa ứng viên",
          "Có thể xuất hiện trong một số khóa ứng viên",
          "Luôn là khóa chính duy nhất của bảng",
          "KHÔNG BAO GIỜ xuất hiện trong bất kỳ khóa ứng viên nào"
        ],
        answer: 3,
        explain: "Thuộc tính chỉ ở vế phải (R) luôn được suy ra từ các thuộc tính khác và không giúp suy ra thêm thuộc tính nào mới, nên việc đưa nó vào khóa sẽ vi phạm tính tối tiểu của khóa."
      },
      {
        id: "ex5_q21",
        chapter: 6,
        q: "Xét lược đồ R(A, B, C, D) với tập FD: F = {A → B, C → D} và phân rã thành R1(A, B) và R2(C, D). Phân rã này có đảm bảo 'kết nối không mất thông tin' (Lossless Join) không?",
        options: [
          "Không, vì R1 ∩ R2 = ∅ nên khi kết tự nhiên R1 ⋈ R2 sẽ trở thành tích Đề-các sinh ra rất nhiều bộ giả",
          "Có, vì cả R1 và R2 đều đạt BCNF",
          "Có, vì toàn bộ FD của F đều được bảo toàn",
          "Có, vì số thuộc tính của R1 bằng số thuộc tính của R2"
        ],
        answer: 0,
        explain: "Phân rã này bảo toàn phụ thuộc nhưng MẤT THÔNG TIN (lossy) vì R1 ∩ R2 = ∅ không phải siêu khóa của R1 hay R2."
      },
      {
        id: "ex5_q22",
        chapter: 6,
        q: "Khẳng định nào sau đây là ĐÚNG về mối quan hệ bao hàm giữa các dạng chuẩn trong CSDL quan hệ?",
        options: [
          "Mọi lược đồ đạt 2NF đều đạt 3NF",
          "Mọi lược đồ đạt BCNF đều chắc chắn đạt 3NF, 2NF và 1NF",
          "Mọi lược đồ đạt 3NF đều chắc chắn đạt BCNF",
          "BCNF và 3NF hoàn toàn không có mối liên hệ nào"
        ],
        answer: 1,
        explain: "Hệ thống phân cấp dạng chuẩn thỏa mãn: BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF. Do đó đạt BCNF luôn kéo theo đạt 3NF, 2NF và 1NF."
      },
      {
        id: "ex5_q23",
        chapter: 6,
        q: "Dị thường cập nhật (Update Anomaly) trong một bảng chưa được chuẩn hóa tốt xuất phát trực tiếp từ nguyên nhân nào?",
        options: [
          "Bảng có quá ít bản ghi",
          "Bảng sử dụng khóa ngoại có chỉ mục",
          "Cùng một thông tin thực tế bị lưu trữ lặp lại ở nhiều dòng khác nhau, khiến khi cần sửa phải sửa đồng loạt mọi chỗ nếu không sẽ gây dữ liệu mâu thuẫn",
          "Bảng không có cột kiểu ngày tháng"
        ],
        answer: 2,
        explain: "Dư thừa dữ liệu (redundancy) là gốc rễ của 3 loại dị thường: chèn, xóa và cập nhật."
      },
      {
        id: "ex5_q24",
        chapter: 6,
        q: "Cho lược đồ R(A, B, C, D) với khóa ứng viên duy nhất là `{A, B}` và tập FD: F = {AB → C, C → D}. Lược đồ R đạt dạng chuẩn cao nhất là gì?",
        options: [
          "Chỉ đạt 1NF",
          "Đạt BCNF",
          "Đạt 3NF nhưng không đạt BCNF",
          "Đạt 2NF nhưng KHÔNG đạt 3NF"
        ],
        answer: 3,
        explain: "Không có FD nào xuất phát từ A riêng lẻ hay B riêng lẻ nên đạt 2NF. Tuy nhiên có `C → D` (C không là siêu khóa, D không phải thuộc tính khóa) là phụ thuộc bắc cầu AB → C → D → vi phạm 3NF."
      },
      {
        id: "ex5_q25",
        chapter: 7,
        q: "Trong mệnh đề `WHERE` của câu truy vấn SQL, những dòng nào sẽ được giữ lại trong tập kết quả?",
        options: [
          "Chỉ những dòng làm cho điều kiện `WHERE` đánh giá thành `TRUE` (các dòng cho `FALSE` hoặc `UNKNOWN` đều bị loại bỏ)",
          "Những dòng cho `TRUE` và `UNKNOWN`",
          "Chỉ những dòng không chứa giá trị `NULL` ở bất kỳ cột nào",
          "Tất cả các dòng trừ những dòng cho `UNKNOWN`"
        ],
        answer: 0,
        explain: "Theo logic 3 giá trị của SQL, mệnh đề `WHERE` chỉ giữ lại các bộ có giá trị chân lý là `TRUE`; cả `FALSE` lẫn `UNKNOWN` đều bị loại."
      },
      {
        id: "ex5_q26",
        chapter: 7,
        q: "Để lấy danh sách các sinh viên CHƯA đăng ký môn học nào một cách an toàn tuyệt đối kể cả khi cột `DangKy.MaSV` có thể chứa `NULL`, cách viết nào sau đây là chuẩn xác nhất?",
        options: [
          "`SELECT * FROM SinhVien WHERE MaSV NOT IN (SELECT MaSV FROM DangKy)`",
          "`SELECT * FROM SinhVien sv WHERE NOT EXISTS (SELECT 1 FROM DangKy dk WHERE dk.MaSV = sv.MaSV)`",
          "`SELECT * FROM SinhVien INNER JOIN DangKy ON SinhVien.MaSV <> DangKy.MaSV`",
          "`SELECT * FROM SinhVien WHERE MaSV = NULL`"
        ],
        answer: 1,
        explain: "`NOT EXISTS` (hoặc `LEFT JOIN ... WHERE dk.MaSV IS NULL`) miễn nhiễm với bẫy NULL của `NOT IN`."
      },
      {
        id: "ex5_q27",
        chapter: 7,
        q: "Trong phép kết `SELECT * FROM A INNER JOIN B ON A.x = B.x`, nếu bảng A có 3 dòng đều mang `x = 1` và bảng B có 2 dòng đều mang `x = 1` (không còn giá trị nào khác), kết quả trả về có bao nhiêu dòng?",
        options: [
          "2 dòng",
          "3 dòng",
          "6 dòng",
          "5 dòng"
        ],
        answer: 2,
        explain: "INNER JOIN ghép mọi cặp dòng thỏa điều kiện bằng nhau: 3 dòng bên A × 2 dòng bên B = 6 dòng kết quả."
      },
      {
        id: "ex5_q28",
        chapter: 8,
        q: "Hiện tượng 'Mất cập nhật' (Lost Update) xảy ra trong tình huống nào?",
        options: [
          "Người dùng quên gõ lệnh COMMIT trước khi tắt máy",
          "Giao dịch T1 đọc dữ liệu chưa COMMIT của T2",
          "Bảng bị xóa bằng lệnh TRUNCATE",
          "Hai giao dịch T1 và T2 cùng đọc một giá trị ban đầu (ví dụ số dư = 100), cùng tính toán và ghi đè lại, khiến bản ghi cập nhật của giao dịch ghi trước bị giao dịch ghi sau ghi đè làm mất hiệu lực"
        ],
        answer: 3,
        explain: "Lost Update xảy ra khi hai giao dịch đồng thời đọc-sửa-ghi cùng một mục dữ liệu mà không có khóa ghi độc quyền hoặc kiểm soát xung đột phiên bản."
      },
      {
        id: "ex5_q29",
        chapter: 8,
        q: "Sự khác biệt giữa ràng buộc `CHECK` và `CREATE ASSERTION` theo chuẩn SQL là gì?",
        options: [
          "`CHECK` gắn với một bảng/cột cụ thể và chỉ kiểm tra điều kiện trên từng dòng của bảng đó; `ASSERTION` là ràng buộc toàn cục ở mức lược đồ CSDL có thể kiểm tra điều kiện liên bảng hoặc hàm tổng hợp",
          "`CHECK` kiểm tra liên bảng, còn `ASSERTION` chỉ kiểm tra một cột",
          "`ASSERTION` chỉ dùng để thay thế cho `PRIMARY KEY`",
          "Hai loại ràng buộc này hoàn toàn giống hệt nhau"
        ],
        answer: 0,
        explain: "`CHECK` chỉ có phạm vi mức cột/dòng trong một bảng, còn `ASSERTION` được thiết kế trong chuẩn SQL để biểu diễn ràng buộc toàn vẹn tổng quát trên toàn CSDL."
      },
      {
        id: "ex5_q30",
        chapter: 8,
        q: "Tính chất Bền vững (Durability) trong ACID có ý nghĩa gì sau khi DBMS đã thông báo `COMMIT` thành công cho ứng dụng?",
        options: [
          "Dữ liệu không bao giờ được phép UPDATE hay DELETE nữa",
          "Mọi thay đổi của giao dịch đã COMMIT phải được lưu giữ vĩnh viễn và không bị mất ngay cả khi hệ thống gặp sự cố sập nguồn hoặc lỗi phần mềm ngay sau đó",
          "Giao dịch phải chạy nhanh hơn 1 mili-giây",
          "Giao dịch không được phép đọc dữ liệu từ nhiều hơn 2 bảng"
        ],
        answer: 1,
        explain: "Durability đảm bảo kết quả của giao dịch đã COMMIT tồn tại bền vững qua các sự cố hệ thống (thường nhờ ghi nhật ký WAL xuống bộ nhớ ổn định trước khi xác nhận COMMIT)."
      }
    ]
  }
);
