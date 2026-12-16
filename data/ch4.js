window.CSDL_DATA.chapters.push({
  "id": "ch4",
  "number": 4,
  "title": "Đại số Quan hệ, DDL & Biểu diễn Ràng buộc",
  "shortTitle": "Đại số Quan hệ & Ràng buộc",
  "icon": "🧮",
  "color": "#059669",
  "summary": "Đối tượng quan hệ và kiểu dữ liệu SQL/MySQL, lưu trữ vật lý InnoDB, các phép toán Đại số Quan hệ, tối ưu hóa cây biểu thức, biểu diễn ràng buộc toàn vẹn và lý thuyết truy vấn – an ninh CSDL.",
  "theory": [
    {
      "heading": "1. Khóa trên Lược đồ & 3 Đối tượng Quan hệ trong SQL",
      "points": [
        "<strong>Khóa là ràng buộc trên lược đồ</strong> (phải đúng trên <em>mọi</em> thể hiện hợp lệ trong quá khứ, hiện tại và tương lai), tuyệt đối <strong>không kết luận khóa chỉ từ dữ liệu mẫu</strong>.",
        "<strong>Phát hiện lỗi thiết kế</strong>: ví dụ nếu bảng <code>Customers</code> và <code>Accounts</code> có quan hệ M:N (một khách mở nhiều tài khoản, một tài khoản đồng sở hữu bởi nhiều khách) mà gộp chung cột sẽ gây lặp dữ liệu và dị thường cập nhật → phải tách bảng nối <code>Owns(CustID, AccNo)</code>.",
        "<strong>Bảng cơ sở (Base Table)</strong>: lưu dữ liệu thực tế trên đĩa, thuộc <strong>mức khái niệm / mức trong</strong>.",
        "<strong>Khung nhìn (View)</strong>: quan hệ ảo định nghĩa bởi câu truy vấn <code>SELECT</code>, thuộc <strong>mức ngoài</strong> — giúp đảm bảo <strong>độc lập dữ liệu logic</strong> và <strong>phân quyền theo hàng/cột</strong>.",
        "<strong>Bảng tạm (Temporary Table)</strong>: lưu kết quả trung gian trong phiên làm việc, <strong>tự động biến mất khi đóng phiên</strong>."
      ],
      "example": "Phòng kế toán chỉ cần xem <code>HoTen, PhongBan, Luong</code> mà không được xem <code>CCCD</code> hay <code>SoTaiKhoan</code> → tạo một <code>VIEW</code> che các cột nhạy cảm thay vì cấp quyền trực tiếp trên bảng gốc."
    },
    {
      "heading": "2. Kiểu dữ liệu MySQL, InnoDB & So sánh SQL Server",
      "points": [
        "<strong>Chuỗi</strong>: <code>CHAR(n)</code> độ dài cố định (đệm khoảng trắng, hợp mã cố định), <code>VARCHAR(n)</code> độ dài biến đổi, <code>TEXT</code> cho văn bản dài; dùng bảng mã <code>utf8mb4</code> để hỗ trợ đầy đủ tiếng Việt và emoji.",
        "<strong>Thời gian & Số</strong>: <code>DATETIME</code> lưu nguyên giá trị (không đổi theo múi giờ) còn <code>TIMESTAMP</code> lưu theo <strong>UTC</strong> và có giới hạn <strong>tràn năm 2038</strong>. Số nguyên gồm <code>TINYINT, INT, BIGINT</code> (<code>BOOLEAN</code> là bí danh của <code>TINYINT(1)</code>); <strong>tiền tệ bắt buộc dùng <code>DECIMAL</code></strong>, tuyệt đối không dùng <code>FLOAT/DOUBLE</code> (sai số dấu phẩy động).",
        "<strong>Lưu trữ vật lý InnoDB</strong>: tệp <code>.ibd</code> chứa dữ liệu & chỉ mục cây B+, <strong>Redo log</strong> đảm bảo bền vững và phục hồi sau sự cố, <strong>Binary log</strong> phục vụ sao lưu theo thời điểm và nhân bản (replication).",
        "<strong>MySQL vs SQL Server</strong>: <code>AUTO_INCREMENT</code> vs <code>IDENTITY(1,1)</code>; <code>MODIFY COLUMN</code> vs <code>ALTER COLUMN</code>; <code>VARCHAR + utf8mb4</code> vs <code>NVARCHAR</code>.",
        "<strong>PK vs UNIQUE</strong>: mỗi bảng chỉ có <strong>1 <code>PRIMARY KEY</code></strong> (không cho phép <code>NULL</code>), nhưng có thể có <strong>nhiều <code>UNIQUE</code></strong>; trong MySQL/PostgreSQL/Oracle, <code>UNIQUE</code> cho phép <strong>nhiều <code>NULL</code></strong>, còn trong <strong>SQL Server chỉ cho phép tối đa 1 <code>NULL</code></strong>."
      ],
      "example": "Khi lưu số dư tài khoản ngân hàng, nếu dùng <code>FLOAT</code> thì phép cộng <code>0.1 + 0.2</code> có thể ra <code>0.30000000000000004</code>; dùng <code>DECIMAL(15,2)</code> giữ chính xác tuyệt đối từng đồng."
    },
    {
      "heading": "3. Đại số Quan hệ (RA): Phép Cơ sở, Dẫn xuất & Mở rộng",
      "points": [
        "<strong>Tính đóng (Closure)</strong>: đầu vào là quan hệ và đầu ra cũng là quan hệ → cho phép lồng ghép các biểu thức tùy ý.",
        "<strong>5 phép toán cơ sở (đủ biểu diễn toàn bộ RA cổ điển)</strong>: Chọn (<code>σ</code>), Chiếu (<code>π</code>), Tích Descartes (<code>×</code>), Hợp (<code>∪</code>), Hiệu (<code>−</code>).",
        "<strong>Phép dẫn xuất</strong>: Giao (<code>R ∩ S = R − (R − S)</code>), Kết theta (<code>R ⋈_θ S = σ_θ(R × S)</code>), Kết tự nhiên (<code>R ⋈ S</code>), Đổi tên (<code>ρ</code>), và <strong>Phép chia (<code>÷</code>)</strong> diễn đạt lượng từ \"với mọi\": <code>R ÷ S = π_A(R) − π_A((π_A(R) × S) − R)</code>.",
        "<strong>Phép mở rộng (Extended RA)</strong> phục vụ SQL thực tế: Khử trùng (<code>δ</code>), Gom nhóm & hàm gộp (<code>γ</code>), Sắp xếp (<code>τ</code>), và Kết ngoài (Outer Join <code>⟕, ⟖, ⟗</code>)."
      ],
      "example": "Tìm sinh viên đã học <em>tất cả</em> các môn bắt buộc chính là phép chia: <code>HOC(MaSV, MaMH) ÷ MON_BATBUOC(MaMH)</code>."
    },
    {
      "heading": "4. Chi tiết Phép toán, Cạm bẫy & Tối ưu Cây Biểu thức",
      "points": [
        "<code>σ_p(R)</code> cắt theo <strong>hàng</strong> (không đổi số cột); <code>π_L(R)</code> cắt theo <strong>cột</strong> và <strong>tự động khử trùng</strong> (khác SQL <code>SELECT</code> cần thêm <code>DISTINCT</code>).",
        "Phép tập hợp (<code>∪, ∩, −</code>) yêu cầu <strong>điều kiện khả hợp</strong> (cùng bậc và miền giá trị tương ứng tương thích). <strong>Phép hiệu không giao hoán</strong> (<code>R − S ≠ S − R</code>). Tích Descartes có lực lượng <code>|R × S| = |R| · |S|</code>.",
        "<strong>Cạm bẫy Kết tự nhiên (<code>⋈</code>)</strong>: nếu hai bảng không có cột chung sẽ biến thành <strong>tích Descartes</strong>; các bộ không tìm thấy cặp khớp (<em>bộ treo — dangling tuples</em>) bị loại bỏ.",
        "<strong>Đổi tên (<code>ρ</code>)</strong> bắt buộc khi <strong>tự kết (self-join)</strong> để phân biệt hai bản sao của cùng một bảng và nhớ thêm điều kiện loại cặp ghép với chính nó (<code>e1.MaNV ≠ e2.MaNV</code> hoặc <code><</code>).",
        "<strong>Tối ưu hóa cây biểu thức</strong>: đẩy <code>σ</code> (lọc hàng sớm) và <code>π</code> (bỏ cột thừa sớm) xuống sâu gần các nút lá, chọn thứ tự kết hợp lý để giảm kích thước quan hệ trung gian trước khi thực hiện <code>⋈</code> hoặc <code>×</code>."
      ],
      "example": "Thay vì kết 1 triệu đơn hàng với 100 nghìn khách hàng rồi mới lọc năm 2025, bộ tối ưu đẩy <code>σ_{Nam=2025}</code> xuống bảng <code>DONHANG</code> trước khi kết, giảm hàng trăm lần chi phí."
    },
    {
      "heading": "5. Biểu diễn Ràng buộc Toàn vẹn bằng Đại số Quan hệ",
      "points": [
        "Hai dạng biểu diễn tương đương nhau: <strong>dạng rỗng</strong> <code>R = ∅</code> và <strong>dạng tập con</strong> <code>R ⊆ S</code> (vì <code>R ⊆ S ⇔ R − S = ∅</code>).",
        "<strong>Khóa ngoại</strong> (<code>R.A</code> tham chiếu <code>S.B</code>): viết gọn là <code>π_A(R) ⊆ π_B(S)</code> (tương đương <code>π_A(R) − π_B(S) = ∅</code>).",
        "<strong>Khóa (tính duy nhất)</strong> dùng tự kết với đổi tên <code>ρ</code>: không tồn tại hai bộ khác nhau có cùng giá trị khóa nhưng khác thuộc tính còn lại: <code>σ_{r1.K = r2.K ∧ r1.A ≠ r2.A}(ρ_{r1}(R) × ρ_{r2}(R)) = ∅</code>.",
        "<strong>Mệnh đề \"nếu P thì Q\"</strong> (<code>P ⇒ Q</code>): tập các bộ vi phạm là <code>σ_{P ∧ ¬Q}(R) = ∅</code>. Lỗi kinh điển khi viết <code>CHECK</code> là nhầm phép <code>∧</code> với <code>∨</code> (trong SQL, <code>CHECK (NOT P OR Q)</code> tương đương cấm <code>P AND NOT Q</code>)."
      ],
      "example": "Quy tắc \"Nếu nhân viên là Thực tập sinh thì lương tối đa 5 triệu\" có tập vi phạm là <code>σ_{ChucVu='TTS' ∧ Luong > 5000000}(NHANVIEN) = ∅</code>."
    },
    {
      "heading": "6. Lý thuyết Truy vấn & An ninh CSDL (SOC/RBAC)",
      "points": [
        "<strong>Tính đơn điệu (Monotonicity)</strong>: <code>σ, π, ×, ⋈, ∪</code> là các phép đơn điệu (thêm dữ liệu không làm mất kết quả cũ). <strong>Phép hiệu (<code>−</code>) không đơn điệu</strong> theo toán hạng thứ hai → mọi truy vấn phủ định dạng \"chưa từng\", \"không có\" bắt buộc dùng phép hiệu.",
        "<strong>Định lý Aho–Ullman (1979)</strong>: Đại số quan hệ chuẩn <strong>không thể biểu diễn bao đóng bắc cầu</strong> (ví dụ tìm chuỗi leo thang đặc quyền hoặc cây quản lý có độ dài tùy ý) → SQL:1999 bổ sung <code>WITH RECURSIVE</code>.",
        "<strong>Định lý Codd</strong>: Đại số quan hệ tương đương sức mạnh biểu đạt với Phép tính quan hệ bộ/miền bị giới hạn ở các <strong>biểu thức an toàn</strong> (trả về tập hữu hạn, không phụ thuộc miền ngoài).",
        "<strong>SQL Injection với <code>UNION</code></strong>: kẻ tấn công lợi dụng chính <strong>điều kiện khả hợp</strong> của phép hợp (dò đúng số cột và kiểu tương thích) để ghép dữ liệu nhạy cảm vào kết quả trả về.",
        "<strong>Tấn công suy diễn qua View & k-ẩn danh</strong>: kẻ tấn công kết hợp nhiều truy vấn tổng hợp (<code>COUNT, SUM</code>) trên khung nhìn để suy ra bản ghi cá nhân; phòng chống bằng kiểm soát kích thước nhóm và <strong>k-ẩn danh (k-anonymity)</strong>."
      ],
      "example": "Trong bài toán phân quyền RBAC, để tìm mọi vai trò mà user kế thừa qua nhiều tầng bất kỳ, truy vấn RA thuần không viết được mà phải dùng CTE đệ quy <code>WITH RECURSIVE</code>."
    }
  ],
  "questions": [
    {
      "id": "ch4_q1",
      "q": "Phát biểu nào sau đây là ĐÚNG khi xác định khóa của một quan hệ?",
      "options": [
        "Khóa là ràng buộc trên lược đồ, phải đúng với mọi thể hiện hợp lệ, không được kết luận chỉ từ dữ liệu mẫu",
        "Chỉ cần nhìn bảng dữ liệu mẫu thấy cột nào không trùng là kết luận ngay đó là khóa chính",
        "Khóa có thể thay đổi mỗi khi thêm một dòng dữ liệu mới",
        "Chỉ những cột kiểu số nguyên mới có thể làm khóa"
      ],
      "answer": 0,
      "explain": "Một thể hiện mẫu có thể tình cờ không trùng (ví dụ cột HoTen), nhưng trên lược đồ hai người vẫn có thể trùng tên. Khóa phải xuất phát từ ngữ nghĩa nghiệp vụ."
    },
    {
      "id": "ch4_q2",
      "q": "Trong hệ thống ngân hàng, một khách hàng có nhiều tài khoản và một tài khoản có thể có nhiều đồng chủ sở hữu (quan hệ M:N). Nếu nhét cột AccNo trực tiếp vào bảng Customers thì gây lỗi gì và sửa thế nào?",
      "options": [
        "Không có lỗi gì, thiết kế hoàn toàn chuẩn",
        "Gây lặp thông tin khách hàng và dị thường cập nhật; cần tách bảng nối Owns(CustID, AccNo)",
        "Chỉ cần đổi kiểu dữ liệu AccNo sang TEXT là hết lỗi",
        "Chỉ cần xóa bảng Accounts và giữ lại bảng Customers"
      ],
      "answer": 1,
      "explain": "Quan hệ M:N giữa Customers và Accounts không thể gộp trực tiếp mà phải tách thành quan hệ nối Owns(CustID, AccNo)."
    },
    {
      "id": "ch4_q3",
      "q": "Trong SQL, ba loại đối tượng quan hệ chính là gì?",
      "options": [
        "Bảng cơ sở, Chỉ mục và Trigger",
        "Lược đồ, Miền giá trị và Bộ",
        "Bảng cơ sở (Base Table), Khung nhìn (View) và Bảng tạm (Temporary Table)",
        "Bảng cha, Bảng con và Bảng log"
      ],
      "answer": 2,
      "explain": "SQL phân biệt 3 loại đối tượng quan hệ: bảng cơ sở (lưu thực tế), khung nhìn (quan hệ ảo) và bảng tạm (tồn tại trong phiên)."
    },
    {
      "id": "ch4_q4",
      "q": "Khung nhìn (View) trong SQL thuộc mức kiến trúc nào và mang lại lợi ích nổi bật gì?",
      "options": [
        "Mức vật lý — giúp nén tệp trên ổ đĩa",
        "Mức khái niệm — thay thế hoàn toàn bảng cơ sở",
        "Mức phần cứng — tăng tốc độ CPU",
        "Mức ngoài — hỗ trợ độc lập dữ liệu logic và phân quyền theo hàng/cột"
      ],
      "answer": 3,
      "explain": "View là quan hệ ảo ở mức ngoài, cho phép che giấu cột/hàng nhạy cảm và giữ ổn định giao diện ứng dụng khi bảng gốc thay đổi."
    },
    {
      "id": "ch4_q5",
      "q": "Đặc điểm vòng đời của Bảng tạm (Temporary Table) trong SQL là gì?",
      "options": [
        "Tồn tại trong phạm vi phiên làm việc (session) hiện tại và tự động bị xóa khi đóng phiên",
        "Được lưu vĩnh viễn trên đĩa như bảng cơ sở",
        "Tự động chia sẻ công khai cho mọi người dùng khác đang đăng nhập",
        "Không thể thực hiện lệnh INSERT hay SELECT trên bảng tạm"
      ],
      "answer": 0,
      "explain": "Bảng tạm chỉ sống trong phiên tạo ra nó và tự giải phóng khi kết thúc phiên làm việc."
    },
    {
      "id": "ch4_q6",
      "q": "Trong MySQL, sự khác nhau giữa CHAR(10) và VARCHAR(10) là gì?",
      "options": [
        "CHAR lưu số còn VARCHAR lưu chữ",
        "CHAR(10) cấp phát độ dài cố định 10 ký tự; VARCHAR(10) cấp phát độ dài biến đổi tùy chuỗi thực tế (tối đa 10)",
        "VARCHAR(10) không hỗ trợ tiếng Việt còn CHAR(10) có hỗ trợ",
        "CHAR(10) có thể lưu tối đa 10GB dữ liệu"
      ],
      "answer": 1,
      "explain": "CHAR phù hợp dữ liệu độ dài cố định (mã quốc gia, CCCD), còn VARCHAR tiết kiệm bộ nhớ cho chuỗi dài ngắn khác nhau."
    },
    {
      "id": "ch4_q7",
      "q": "Trong MySQL, bảng mã ký tự nào nên được dùng để lưu đầy đủ tiếng Việt có dấu và biểu tượng cảm xúc (emoji)?",
      "options": [
        "latin1",
        "ascii",
        "utf8mb4",
        "utf8mb3"
      ],
      "answer": 2,
      "explain": "utf8mb4 hỗ trợ đầy đủ 4 byte theo chuẩn Unicode (bao gồm tiếng Việt và emoji), trong khi utf8mb3 cũ chỉ hỗ trợ tối đa 3 byte."
    },
    {
      "id": "ch4_q8",
      "q": "Sự khác biệt quan trọng giữa DATETIME và TIMESTAMP trong MySQL là gì?",
      "options": [
        "DATETIME chỉ lưu ngày, TIMESTAMP chỉ lưu giờ",
        "TIMESTAMP lưu được từ năm 1000 đến 9999 còn DATETIME bị tràn năm 2038",
        "Hai kiểu dữ liệu này hoàn toàn giống hệt nhau",
        "TIMESTAMP lưu theo UTC (tự quy đổi múi giờ) và bị giới hạn năm 2038; DATETIME lưu nguyên giá trị không phụ thuộc múi giờ"
      ],
      "answer": 3,
      "explain": "TIMESTAMP lưu số giây kể từ 1970-01-01 UTC (4 byte → giới hạn đến năm 2038), còn DATETIME lưu nguyên ngày giờ từ 1000 đến 9999."
    },
    {
      "id": "ch4_q9",
      "q": "Khi lưu trữ số tiền, giá bán hoặc số dư tài khoản trong MySQL, tại sao BẮT BUỘC dùng DECIMAL thay vì FLOAT/DOUBLE?",
      "options": [
        "Vì FLOAT/DOUBLE lưu theo dấu phẩy động nhị phân gây sai số làm tròn, còn DECIMAL lưu thập phân chính xác tuyệt đối",
        "Vì FLOAT không lưu được số dương",
        "Vì DECIMAL tính toán nhanh hơn số nguyên",
        "Vì MySQL không cho phép dùng SUM() trên cột FLOAT"
      ],
      "answer": 0,
      "explain": "FLOAT/DOUBLE biểu diễn xấp xỉ theo chuẩn IEEE 754 nên dễ sai lệch vài xu; dữ liệu tài chính bắt buộc dùng kiểu chính xác DECIMAL(p, s)."
    },
    {
      "id": "ch4_q10",
      "q": "Trong MySQL, kiểu BOOLEAN thực chất là bí danh (alias) của kiểu dữ liệu nào?",
      "options": [
        "BIT(8)",
        "TINYINT(1)",
        "CHAR(1)",
        "SMALLINT"
      ],
      "answer": 1,
      "explain": "MySQL ánh xạ BOOLEAN thành TINYINT(1), trong đó 0 là FALSE và khác 0 (thường 1) là TRUE."
    },
    {
      "id": "ch4_q11",
      "q": "Trong kiến trúc lưu trữ vật lý của engine InnoDB (MySQL), tệp .ibd, Redo log và Binary log lần lượt đảm nhiệm vai trò gì?",
      "options": [
        ".ibd lưu mật khẩu; Redo log lưu bảng tạm; Binary log lưu ảnh",
        ".ibd lưu nhật ký lỗi; Redo log lưu cây B+; Binary log lưu cấu trúc bảng",
        ".ibd lưu dữ liệu và chỉ mục cây B+; Redo log phục hồi sau sự cố; Binary log phục vụ sao lưu và nhân bản",
        "Cả ba tệp đều chỉ dùng để xóa dữ liệu cũ"
      ],
      "answer": 2,
      "explain": "InnoDB tách rõ: tệp .ibd (data + B+ tree index), Redo log (crash recovery / tính bền vững D trong ACID) và Binary log (PITR backup & replication)."
    },
    {
      "id": "ch4_q12",
      "q": "Cặp cú pháp tương đương nào sau đây giữa MySQL và SQL Server là ĐÚNG?",
      "options": [
        "MySQL: IDENTITY(1,1) ↔ SQL Server: AUTO_INCREMENT",
        "MySQL: NVARCHAR ↔ SQL Server: VARCHAR(utf8mb4)",
        "MySQL: ALTER COLUMN ↔ SQL Server: MODIFY COLUMN",
        "MySQL: AUTO_INCREMENT, MODIFY COLUMN ↔ SQL Server: IDENTITY(1,1), ALTER COLUMN"
      ],
      "answer": 3,
      "explain": "MySQL dùng AUTO_INCREMENT, MODIFY COLUMN và VARCHAR+utf8mb4; còn SQL Server dùng IDENTITY(1,1), ALTER COLUMN và NVARCHAR."
    },
    {
      "id": "ch4_q13",
      "q": "Sự khác nhau về xử lý giá trị NULL trong cột có ràng buộc UNIQUE giữa MySQL (hoặc PostgreSQL/Oracle) và SQL Server là gì?",
      "options": [
        "MySQL/PostgreSQL/Oracle cho phép nhiều giá trị NULL trong cột UNIQUE; SQL Server chỉ cho phép tối đa 1 giá trị NULL",
        "MySQL không cho phép bất kỳ NULL nào trong cột UNIQUE; SQL Server cho phép nhiều NULL",
        "Cả hai hệ quản trị đều cấm hoàn toàn NULL trong cột UNIQUE",
        "Cả hai đều chỉ cho phép tối đa 2 giá trị NULL"
      ],
      "answer": 0,
      "explain": "Do NULL ≠ NULL trong chuẩn SQL, MySQL/PostgreSQL/Oracle cho phép nhiều dòng NULL ở cột UNIQUE, riêng SQL Server coi các NULL là trùng nhau nên chỉ cho 1 NULL."
    },
    {
      "id": "ch4_q14",
      "q": "Tính đóng (Closure) của Đại số Quan hệ có ý nghĩa gì?",
      "options": [
        "Mọi bảng sau khi truy vấn sẽ bị khóa không cho sửa",
        "Kết quả của mọi phép toán đại số quan hệ lại là một quan hệ, nên có thể lồng ghép nhiều phép toán thành biểu thức phức tạp",
        "Mỗi biểu thức chỉ được chứa tối đa 2 phép toán",
        "Đại số quan hệ chỉ hoạt động trên các bảng đã đóng kết nối"
      ],
      "answer": 1,
      "explain": "Nhờ tính đóng (đầu vào là quan hệ, đầu ra cũng là quan hệ), ta có thể xây dựng cây biểu thức lồng nhau nhiều tầng."
    },
    {
      "id": "ch4_q15",
      "q": "Tập 5 phép toán cơ sở (nguyên thủy) đầy đủ của Đại số Quan hệ cổ điển là tập nào?",
      "options": [
        "{σ, π, ⋈, ∪, ∩}",
        "{σ, π, ÷, ∪, −}",
        "{σ, π, ×, ∪, −}",
        "{σ, ρ, ×, ∩, ÷}"
      ],
      "answer": 2,
      "explain": "5 phép toán cơ sở là Chọn (σ), Chiếu (π), Tích Descartes (×), Hợp (∪) và Hiệu (−); các phép ∩, ⋈, ÷ đều dẫn xuất từ 5 phép này."
    },
    {
      "id": "ch4_q16",
      "q": "Phép giao (R ∩ S) có thể được biểu diễn bằng các phép toán cơ sở như thế nào?",
      "options": [
        "R ∪ S",
        "(R ∪ S) − R",
        "R × S",
        "R − (R − S)"
      ],
      "answer": 3,
      "explain": "Lấy R trừ đi phần chỉ có ở R (tức R − S) sẽ còn lại đúng phần chung của R và S: R ∩ S = R − (R − S)."
    },
    {
      "id": "ch4_q17",
      "q": "Phép chọn σ_p(R) tác động lên quan hệ R như thế nào?",
      "options": [
        "Lọc theo hàng (giữ các bộ thỏa vị từ p), giữ nguyên số cột (bậc) của R",
        "Lọc theo cột (giảm bậc của R), giữ nguyên số hàng",
        "Thay đổi tên các cột của R",
        "Nhân đôi số hàng của R"
      ],
      "answer": 0,
      "explain": "Phép chọn σ cắt ngang theo hàng, không làm thay đổi lược đồ (bậc giữ nguyên), lực lượng kết quả ≤ |R|."
    },
    {
      "id": "ch4_q18",
      "q": "Điểm khác biệt quan trọng giữa phép chiếu π_L(R) trong Đại số Quan hệ và lệnh SELECT L FROM R trong SQL là gì?",
      "options": [
        "π_L(R) giữ lại các dòng trùng lặp còn SQL SELECT tự khử trùng",
        "π_L(R) tự động loại bỏ các bộ trùng lặp, còn SQL SELECT giữ trùng lặp trừ khi viết thêm DISTINCT",
        "SQL SELECT không thể chọn một tập con cột",
        "Hai phép này hoàn toàn giống nhau trong mọi trường hợp"
      ],
      "answer": 1,
      "explain": "RA vận hành trên tập hợp nên phép chiếu π tự khử trùng; SQL vận hành trên đa tập (bag) nên cần từ khóa DISTINCT."
    },
    {
      "id": "ch4_q19",
      "q": "Điều kiện khả hợp (union-compatible) để thực hiện các phép R ∪ S, R ∩ S, R − S là gì?",
      "options": [
        "R và S phải có cùng số hàng (lực lượng)",
        "R và S phải có cùng khóa chính",
        "R và S phải có cùng bậc (số cột) và các cột tương ứng có miền giá trị tương thích",
        "R và S phải có tên cột giống hệt nhau và cùng số hàng"
      ],
      "answer": 2,
      "explain": "Hai quan hệ khả hợp khi có cùng bậc n và miền giá trị của từng cặp cột thứ i tương thích với nhau."
    },
    {
      "id": "ch4_q20",
      "q": "Trong các phép toán tập hợp {∪, ∩, −}, phép toán nào KHÔNG có tính giao hoán?",
      "options": [
        "Phép hợp (∪)",
        "Phép giao (∩)",
        "Cả ba phép đều giao hoán",
        "Phép hiệu (−), vì R − S ≠ S − R"
      ],
      "answer": 3,
      "explain": "R ∪ S = S ∪ R và R ∩ S = S ∩ R, nhưng R − S (có trong R không có trong S) nhìn chung khác hoàn toàn S − R."
    },
    {
      "id": "ch4_q21",
      "q": "Quan hệ R có bậc 3, lực lượng 10; quan hệ S có bậc 4, lực lượng 25. Tích Descartes R × S có bậc và lực lượng lần lượt là bao nhiêu?",
      "options": [
        "Bậc = 7, Lực lượng = 250",
        "Bậc = 12, Lực lượng = 35",
        "Bậc = 7, Lực lượng = 35",
        "Bậc = 4, Lực lượng = 250"
      ],
      "answer": 0,
      "explain": "Bậc của R × S bằng tổng bậc (3 + 4 = 7); lực lượng bằng tích lực lượng (10 × 25 = 250)."
    },
    {
      "id": "ch4_q22",
      "q": "Điều gì xảy ra nếu ta thực hiện phép Kết tự nhiên (R ⋈ S) giữa hai quan hệ R và S KHÔNG có thuộc tính nào trùng tên nhau?",
      "options": [
        "Kết quả là quan hệ rỗng ∅",
        "Kết quả trở thành tích Descartes R × S",
        "Hệ thống báo lỗi cú pháp",
        "Kết quả bằng chính quan hệ R"
      ],
      "answer": 1,
      "explain": "Khi không có cột chung, điều kiện bằng trên tập cột chung luôn đúng, khiến kết tự nhiên thoái hóa thành tích Descartes R × S."
    },
    {
      "id": "ch4_q23",
      "q": "Trong phép Kết tự nhiên R ⋈ S, các bộ thuộc R (hoặc S) không tìm thấy bất kỳ bộ nào khớp giá trị ở bảng kia được gọi là gì và bị xử lý ra sao?",
      "options": [
        "Bộ khóa — được đưa lên đầu bảng kết quả",
        "Bộ trùng — được nhân đôi trong kết quả",
        "Bộ treo (dangling tuples) — bị loại bỏ khỏi kết quả kết tự nhiên",
        "Bộ ảo — tự động điền giá trị 0"
      ],
      "answer": 2,
      "explain": "Kết nội/kết tự nhiên bỏ qua các bộ treo (dangling tuples); muốn giữ lại chúng với giá trị NULL phải dùng Kết ngoài (Outer Join)."
    },
    {
      "id": "ch4_q24",
      "q": "Phép Kết theta R ⋈_θ S được định nghĩa tương đương với biểu thức cơ sở nào?",
      "options": [
        "π_θ(R × S)",
        "R ∪ σ_θ(S)",
        "σ_θ(R ∪ S)",
        "σ_θ(R × S)"
      ],
      "answer": 3,
      "explain": "Kết theta thực chất là thực hiện tích Descartes R × S rồi áp dụng phép chọn theo điều kiện θ: σ_θ(R × S)."
    },
    {
      "id": "ch4_q25",
      "q": "Khi nào phép Đổi tên (ρ) là BẮT BUỘC phải sử dụng trong Đại số Quan hệ?",
      "options": [
        "Khi thực hiện tự kết (self-join) một quan hệ với chính nó để phân biệt hai bản sao thuộc tính",
        "Khi thực hiện phép chọn σ trên một bảng đơn",
        "Khi đếm số dòng của bảng",
        "Khi bảng có nhiều hơn 5 cột"
      ],
      "answer": 0,
      "explain": "Khi kết R với chính R, hai bản sao có tên cột y hệt nhau nên phải dùng ρ đổi tên ít nhất một bản sao để tham chiếu không nhập nhằng."
    },
    {
      "id": "ch4_q26",
      "q": "Khi tự kết bảng NHANVIEN (NV1 và NV2) để tìm các cặp nhân viên khác nhau làm cùng phòng ban, điều kiện nào giúp tránh ghép một nhân viên với chính mình và tránh lặp cặp đối xứng (A, B) – (B, A)?",
      "options": [
        "NV1.MaPB = NV2.MaPB",
        "NV1.MaPB = NV2.MaPB ∧ NV1.MaNV < NV2.MaNV",
        "NV1.MaPB ≠ NV2.MaPB ∧ NV1.MaNV = NV2.MaNV",
        "NV1.HoTen = NV2.HoTen"
      ],
      "answer": 1,
      "explain": "Điều kiện NV1.MaNV < NV2.MaNV vừa loại bỏ cặp tự ghép (NV1 = NV2) vừa loại bỏ cặp đối xứng (chỉ giữ một chiều)."
    },
    {
      "id": "ch4_q27",
      "q": "Phép chia R(A, B) ÷ S(B) thường dùng để trả lời câu hỏi ngữ nghĩa nào?",
      "options": [
        "Tìm các giá trị A xuất hiện ít nhất một lần trong R",
        "Tìm các giá trị A không xuất hiện trong R",
        "Tìm các giá trị A trong R liên kết với TẤT CẢ các giá trị B có trong S (lượng từ 'với mọi')",
        "Chia đều số hàng của R cho số hàng của S"
      ],
      "answer": 2,
      "explain": "Phép chia ÷ diễn đạt lượng từ phổ dụng 'với mọi' (universal quantification) trong Đại số Quan hệ."
    },
    {
      "id": "ch4_q28",
      "q": "Biểu thức nào sau đây biểu diễn ĐÚNG phép chia R(A, B) ÷ S(B) bằng các phép toán cơ sở?",
      "options": [
        "π_A(R) − π_A(R × S)",
        "π_A(R) ∪ π_A((π_A(R) × S) − R)",
        "π_A(R × S) − π_A(R)",
        "π_A(R) − π_A((π_A(R) × S) − R)"
      ],
      "answer": 3,
      "explain": "(π_A(R) × S) − R tìm ra các cặp (a, b) bị thiếu; chiếu lên A được các ứng viên 'không đạt'; lấy π_A(R) trừ đi các ứng viên không đạt sẽ ra kết quả phép chia."
    },
    {
      "id": "ch4_q29",
      "q": "Trong Đại số Quan hệ mở rộng (Extended RA), các ký hiệu δ, γ, τ lần lượt đại diện cho các phép toán nào?",
      "options": [
        "Khử trùng lặp (δ), Gom nhóm & hàm gộp (γ), Sắp xếp (τ)",
        "Chọn (δ), Chiếu (γ), Đổi tên (τ)",
        "Hợp (δ), Giao (γ), Hiệu (τ)",
        "Kết trái (δ), Kết phải (γ), Kết đầy đủ (τ)"
      ],
      "answer": 0,
      "explain": "Các toán tử mở rộng chuẩn hóa tương ứng với SQL: δ (DISTINCT), γ (GROUP BY + aggregate), τ (ORDER BY)."
    },
    {
      "id": "ch4_q30",
      "q": "Nguyên tắc quan trọng nhất khi tối ưu hóa cây biểu thức Đại số Quan hệ là gì?",
      "options": [
        "Thực hiện tích Descartes × trước rồi mới lọc σ ở bước cuối cùng",
        "Đẩy phép chọn (σ) và phép chiếu (π) xuống sâu nhất có thể gần các nút lá trước khi thực hiện kết (⋈) hoặc tích Descartes",
        "Luôn chuyển mọi phép kết thành tích Descartes",
        "Loại bỏ tất cả các phép chiếu π khỏi cây biểu thức"
      ],
      "answer": 1,
      "explain": "Đẩy σ (giảm số hàng) và π (giảm số cột) xuống sớm làm giảm mạnh kích thước bảng trung gian trước các phép kết tốn kém."
    },
    {
      "id": "ch4_q31",
      "q": "Biểu thức Đại số Quan hệ π_{HoTen}(σ_{Diem >= 8}(SINHVIEN ⋈ KETQUA)) tương ứng trực tiếp với câu truy vấn SQL nào?",
      "options": [
        "SELECT HoTen FROM SINHVIEN WHERE Diem >= 8",
        "SELECT * FROM SINHVIEN NATURAL JOIN KETQUA WHERE Diem >= 8",
        "SELECT DISTINCT HoTen FROM SINHVIEN NATURAL JOIN KETQUA WHERE Diem >= 8",
        "SELECT HoTen FROM SINHVIEN UNION SELECT Diem FROM KETQUA"
      ],
      "answer": 2,
      "explain": "π tương ứng SELECT DISTINCT, σ tương ứng WHERE, và ⋈ tương ứng NATURAL JOIN."
    },
    {
      "id": "ch4_q32",
      "q": "Trong biểu diễn ràng buộc toàn vẹn bằng Đại số Quan hệ, điều kiện tập con R ⊆ S tương đương với biểu thức dạng rỗng nào?",
      "options": [
        "R ∪ S = ∅",
        "R ∩ S = ∅",
        "S − R = ∅",
        "R − S = ∅"
      ],
      "answer": 3,
      "explain": "Mọi phần tử của R đều thuộc S (R ⊆ S) khi và chỉ khi không có phần tử nào thuộc R mà không thuộc S, tức R − S = ∅."
    },
    {
      "id": "ch4_q33",
      "q": "Ràng buộc khóa ngoại: mọi giá trị cột MaPB trong bảng NHANVIEN (không tính NULL) phải tồn tại ở cột MaPB của bảng PHONGBAN được viết bằng Đại số Quan hệ như thế nào?",
      "options": [
        "π_{MaPB}(NHANVIEN) ⊆ π_{MaPB}(PHONGBAN)",
        "π_{MaPB}(PHONGBAN) ⊆ π_{MaPB}(NHANVIEN)",
        "π_{MaPB}(NHANVIEN) ∩ π_{MaPB}(PHONGBAN) = ∅",
        "NHANVIEN × PHONGBAN = ∅"
      ],
      "answer": 0,
      "explain": "Tập giá trị FK ở bảng con phải là tập con của tập giá trị PK ở bảng cha: π_A(R) ⊆ π_B(S)."
    },
    {
      "id": "ch4_q34",
      "q": "Để biểu diễn ràng buộc 'MaSV là khóa (duy nhất) xác định HoTen trong bảng SINHVIEN' bằng Đại số Quan hệ, ta dùng biểu thức nào?",
      "options": [
        "σ_{s1.MaSV = s2.MaSV}(ρ_{s1}(SINHVIEN) × ρ_{s2}(SINHVIEN)) = ∅",
        "σ_{s1.MaSV = s2.MaSV ∧ s1.HoTen ≠ s2.HoTen}(ρ_{s1}(SINHVIEN) × ρ_{s2}(SINHVIEN)) = ∅",
        "π_{MaSV}(SINHVIEN) − π_{HoTen}(SINHVIEN) = ∅",
        "σ_{MaSV = HoTen}(SINHVIEN) = ∅"
      ],
      "answer": 1,
      "explain": "Không được tồn tại hai bộ có cùng MaSV nhưng khác HoTen (nếu bỏ điều kiện s1.HoTen ≠ s2.HoTen thì mỗi bộ tự ghép với chính nó sẽ luôn khác rỗng)."
    },
    {
      "id": "ch4_q35",
      "q": "Mệnh đề nghiệp vụ dạng 'Nếu P thì Q' (P ⇒ Q) trên quan hệ R có tập các bộ VI PHẠM là biểu thức nào?",
      "options": [
        "σ_{P ∧ Q}(R) = ∅",
        "σ_{¬P ∧ Q}(R) = ∅",
        "σ_{P ∧ ¬Q}(R) = ∅",
        "σ_{P ∨ ¬Q}(R) = ∅"
      ],
      "answer": 2,
      "explain": "Phép kéo theo P ⇒ Q chỉ sai (vi phạm) khi P đúng và Q sai, tức P ∧ ¬Q. Do đó ràng buộc là σ_{P ∧ ¬Q}(R) = ∅."
    },
    {
      "id": "ch4_q36",
      "q": "Quy định: 'Nếu nhân viên có ChucVu = \"QuanLy\" thì Luong phải >= 20000000'. Câu lệnh CHECK nào trong SQL viết ĐÚNG mệnh đề này?",
      "options": [
        "CHECK (ChucVu = 'QuanLy' AND Luong >= 20000000)",
        "CHECK (ChucVu = 'QuanLy' OR Luong >= 20000000)",
        "CHECK (ChucVu <> 'QuanLy' AND Luong < 20000000)",
        "CHECK (ChucVu <> 'QuanLy' OR Luong >= 20000000)"
      ],
      "answer": 3,
      "explain": "P ⇒ Q tương đương logic với (¬P ∨ Q), tức (ChucVu <> 'QuanLy' OR Luong >= 20000000). Lỗi phổ biến là dùng AND sẽ cấm luôn nhân viên không phải Quản lý."
    },
    {
      "id": "ch4_q37",
      "q": "Phép toán nào sau đây KHÔNG có tính đơn điệu (monotonic) trong Đại số Quan hệ?",
      "options": [
        "Phép hiệu (−) theo toán hạng thứ hai",
        "Phép chọn (σ)",
        "Phép chiếu (π)",
        "Phép kết tự nhiên (⋈)"
      ],
      "answer": 0,
      "explain": "Các phép {σ, π, ×, ⋈, ∪} đều đơn điệu: thêm bộ vào bảng đầu vào không làm mất kết quả cũ. Riêng R − S sẽ bị mất kết quả khi thêm bộ vào S."
    },
    {
      "id": "ch4_q38",
      "q": "Vì sao các truy vấn mang ý nghĩa phủ định như 'Tìm khách hàng CHƯA TỪNG đặt đơn hàng nào' bắt buộc phải dùng phép hiệu (−) (hoặc NOT IN / NOT EXISTS)?",
      "options": [
        "Vì phép hợp không dùng được trên bảng khách hàng",
        "Vì truy vấn phủ định không có tính đơn điệu, mà tập {σ, π, ×, ⋈, ∪} chỉ biểu diễn được các truy vấn đơn điệu",
        "Vì phép chọn σ không hỗ trợ dấu bằng",
        "Vì SQL không cho phép dùng JOIN với bảng khách hàng"
      ],
      "answer": 1,
      "explain": "Khi thêm một đơn hàng mới cho khách hàng X, X biến mất khỏi kết quả 'chưa từng đặt hàng' → truy vấn không đơn điệu → bắt buộc cần phép hiệu (−)."
    },
    {
      "id": "ch4_q39",
      "q": "Định lý Aho–Ullman (1979) chứng minh giới hạn quan trọng nào của Đại số Quan hệ cổ điển?",
      "options": [
        "Đại số quan hệ không thể thực hiện phép kết giữa 3 bảng",
        "Đại số quan hệ không thể biểu diễn phép chia",
        "Đại số quan hệ không thể biểu diễn phép bao đóng bắc cầu (transitive closure) với độ dài đường đi tùy ý",
        "Đại số quan hệ không thể lọc dữ liệu theo ngày tháng"
      ],
      "answer": 2,
      "explain": "Aho & Ullman (1979) chứng minh RA cổ điển không thể viết truy vấn đệ quy có độ sâu không biết trước (như tìm mọi cấp dưới hoặc chuỗi leo thang đặc quyền)."
    },
    {
      "id": "ch4_q40",
      "q": "Để khắc phục giới hạn của Định lý Aho–Ullman (truy vấn đệ quy, bao đóng bắc cầu trong phân cấp tổ chức hoặc RBAC), chuẩn SQL:1999 đã bổ sung tính năng nào?",
      "options": [
        "SELECT DISTINCT",
        "NATURAL JOIN",
        "CHECK CONSTRAINT",
        "CTE đệ quy (WITH RECURSIVE)"
      ],
      "answer": 3,
      "explain": "SQL:1999 bổ sung Common Table Expression đệ quy (WITH RECURSIVE) cho phép tính bao đóng bắc cầu trên đồ thị/cây."
    },
    {
      "id": "ch4_q41",
      "q": "Nội dung cốt lõi của Định lý Codd về sức mạnh biểu đạt (expressive power) là gì?",
      "options": [
        "Đại số quan hệ có sức mạnh biểu đạt tương đương với Phép tính quan hệ bộ (TRC) và Phép tính quan hệ miền (DRC) trên các biểu thức an toàn",
        "Đại số quan hệ mạnh hơn mọi ngôn ngữ lập trình Turing-complete",
        "SQL không thể biểu diễn được phép chọn của Đại số quan hệ",
        "Phép tính quan hệ chỉ biểu diễn được phép hợp"
      ],
      "answer": 0,
      "explain": "Định lý Codd chứng minh RA ≡ TRC (an toàn) ≡ DRC (an toàn), tạo chuẩn mực cho tính đầy đủ quan hệ (relational completeness)."
    },
    {
      "id": "ch4_q42",
      "q": "Trong phép tính quan hệ, một 'biểu thức an toàn (safe expression)' có nghĩa là gì?",
      "options": [
        "Biểu thức đã được mã hóa bằng mật khẩu",
        "Biểu thức luôn trả về tập kết quả hữu hạn chỉ gồm các giá trị xuất hiện trong CSDL hoặc trong chính biểu thức (không phụ thuộc miền vô hạn bên ngoài)",
        "Biểu thức không chứa phép chiếu",
        "Biểu thức chỉ đọc trên bảng tạm"
      ],
      "answer": 1,
      "explain": "Ví dụ {t | ¬(t ∈ R)} không an toàn vì trả về vô hạn bộ không thuộc R; biểu thức an toàn luôn cho kết quả hữu hạn xác định."
    },
    {
      "id": "ch4_q43",
      "q": "Trong kỹ thuật tấn công SQL Injection sử dụng UNION (UNION-based SQLi), kẻ tấn công đã lợi dụng trực tiếp tính chất nào của phép hợp trong Đại số Quan hệ?",
      "options": [
        "Tính không giao hoán của phép hiệu",
        "Tính kết hợp của tích Descartes",
        "Điều kiện khả hợp (phải dò đúng số cột và kiểu dữ liệu tương thích với câu truy vấn gốc để ghép thêm dữ liệu nhạy cảm)",
        "Ràng buộc toàn vẹn thực thể của khóa chính"
      ],
      "answer": 2,
      "explain": "Để chèn 'UNION SELECT user, pass FROM users' thành công, kẻ tấn công phải khớp đúng bậc (số cột) và miền tương thích theo điều kiện khả hợp của phép hợp."
    },
    {
      "id": "ch4_q44",
      "q": "Tấn công suy diễn (Inference Attack) qua Khung nhìn (View) xảy ra như thế nào?",
      "options": [
        "Kẻ tấn công xóa trực tiếp tệp .ibd trên máy chủ",
        "Kẻ tấn công đoán mật khẩu quản trị viên bằng từ điển",
        "Kẻ tấn công làm tràn bộ nhớ RAM của máy chủ",
        "Kẻ tấn công không có quyền xem dữ liệu chi tiết nhưng kết hợp nhiều truy vấn tổng hợp (COUNT, SUM) trên View để suy ra giá trị nhạy cảm của một cá nhân cụ thể"
      ],
      "answer": 3,
      "explain": "Dù View chỉ cho phép thống kê, nếu nhóm lọc quá nhỏ (ví dụ chỉ có 1 nhân viên thỏa điều kiện), kết quả SUM chính là lương của cá nhân đó."
    },
    {
      "id": "ch4_q45",
      "q": "Nguyên lý k-ẩn danh (k-anonymity) giúp chống tấn công suy diễn và tái định danh bằng cách nào?",
      "options": [
        "Đảm bảo mỗi tổ hợp thuộc tính định danh gián tiếp (quasi-identifier) phải khớp với ít nhất k bản ghi không phân biệt được nhau",
        "Mã hóa khóa chính bằng thuật toán k vòng",
        "Chỉ cho phép tối đa k người đăng nhập cùng lúc",
        "Xóa bỏ k cột đầu tiên của mọi bảng"
      ],
      "answer": 0,
      "explain": "Với k-ẩn danh (thông qua tổng quát hóa hoặc che giấu), bất kỳ cá nhân nào cũng lẫn vào nhóm tối thiểu k người giống nhau về thuộc tính gián tiếp."
    },
    {
      "id": "ch4_q46",
      "q": "Cho STUDENT(SID, Name, Major, GPA), COURSE(CID, Title, Dept, Credits), ENROLL(SID, CID, Semester, Grade). Giả sử Title duy nhất. Lấy SID của sinh viên đăng ký CHỈ MỘT TRONG HAI môn 'Database' hoặc 'AI' (đúng 1 trong 2).\nVới S_DB = π_SID(ENROLL ⋈ σ_{Title='Database'}(COURSE)) và S_AI = π_SID(ENROLL ⋈ σ_{Title='AI'}(COURSE)). Biểu thức đúng là:",
      "options": [
        "(S_DB ∪ S_AI) ∩ (S_DB ∩ S_AI)",
        "(S_DB ∪ S_AI) − (S_DB ∩ S_AI)",
        "(S_DB ∩ S_AI) − (S_DB ∪ S_AI)",
        "S_DB ∩ S_AI"
      ],
      "answer": 1,
      "explain": "Đăng ký ĐÚNG 1 trong 2 môn (hiệu đối xứng / XOR) là lấy tập hợp những người học ít nhất 1 trong 2 môn (S_DB ∪ S_AI) trừ đi những người học cả 2 môn (S_DB ∩ S_AI)."
    },
    {
      "id": "ch4_q47",
      "q": "[Tương tự đề thi] Với S_DB = π_SID(ENROLL ⋈ σ_{Title='Database'}(COURSE)) và S_AI = π_SID(ENROLL ⋈ σ_{Title='AI'}(COURSE)). Biểu thức đại số quan hệ lấy SID sinh viên đã đăng ký 'Database' nhưng KHÔNG đăng ký 'AI' là:",
      "options": [
        "S_DB ∪ S_AI",
        "S_DB ∩ S_AI",
        "S_DB − S_AI",
        "S_AI − S_DB"
      ],
      "answer": 2,
      "explain": "Phép hiệu tập hợp S_DB − S_AI giữ lại các SID thuộc S_DB (có học Database) và loại bỏ mọi SID nằm trong S_AI (có học AI)."
    },
    {
      "id": "ch4_q48",
      "q": "[Tương tự đề thi] Với S_DB và S_AI là tập SID sinh viên đăng ký môn 'Database' và 'AI'. Biểu thức lấy SID sinh viên đăng ký CẢ HAI môn là:",
      "options": [
        "S_DB ∪ S_AI",
        "S_DB ∩ S_AI",
        "(S_DB ∪ S_AI) − (S_DB ∩ S_AI)",
        "S_DB × S_AI"
      ],
      "answer": 1,
      "explain": "Phép giao S_DB ∩ S_AI trả về tập các SID xuất hiện đồng thời trong cả S_DB và S_AI."
    },
    {
      "id": "ch4_q49",
      "q": "[Tương tự đề thi] Cho S_ALL = π_SID(STUDENT), S_DB và S_AI lần lượt là tập SID học 'Database' và 'AI'. Biểu thức lấy SID sinh viên KHÔNG đăng ký môn nào trong 2 môn đó là:",
      "options": [
        "S_ALL − (S_DB ∩ S_AI)",
        "S_ALL − (S_DB ∪ S_AI)",
        "(S_ALL − S_DB) ∪ (S_ALL − S_AI)",
        "S_ALL ∩ (S_DB ∪ S_AI)"
      ],
      "answer": 1,
      "explain": "Loại khỏi toàn bộ sinh viên S_ALL tất cả những người có học ít nhất 1 trong 2 môn (S_DB ∪ S_AI) sẽ thu được nhóm không học cả Database lẫn AI."
    },
    {
      "id": "ch4_q50",
      "q": "[Tương tự đề thi] Cho ENROLL(SID, CID, Semester, Grade) và COURSE(CID, Title, Dept, Credits). Biểu thức đại số quan hệ lấy SID sinh viên đã đăng ký TẤT CẢ các môn thuộc khoa 'CS' là:",
      "options": [
        "π_{SID, CID}(ENROLL) ÷ π_{CID}(σ_{Dept='CS'}(COURSE))",
        "π_{SID}(ENROLL) ∩ π_{CID}(σ_{Dept='CS'}(COURSE))",
        "π_{SID}(ENROLL ⋈ σ_{Dept='CS'}(COURSE))",
        "π_{SID, CID}(ENROLL) − π_{CID}(σ_{Dept='CS'}(COURSE))"
      ],
      "answer": 0,
      "explain": "Bài toán 'tất cả' (với mọi) trong đại số quan hệ sử dụng phép chia (÷): chia quan hệ 2 cột π_{SID,CID}(ENROLL) cho tập các mã môn khoa CS π_{CID}(σ_{Dept='CS'}(COURSE))."
    }
  ]
});
