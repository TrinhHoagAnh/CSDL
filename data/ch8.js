window.CSDL_DATA.chapters.push({
  "id": "ch8",
  "number": 8,
  "title": "SQL Cập nhật, Giao dịch (ACID) & Toàn vẹn",
  "shortTitle": "Giao dịch ACID & Toàn vẹn",
  "icon": "🛡️",
  "color": "#db2777",
  "summary": "Cập nhật dữ liệu DML (INSERT, UPDATE, DELETE vs TRUNCATE vs DROP), giao dịch Transaction, 4 thuộc tính ACID, các hiện tượng tranh chấp và mức cô lập ANSI SQL-92, cùng các ràng buộc toàn vẹn dữ liệu.",
  "theory": [
    {
      "heading": "1. Nhóm lệnh SQL, Chỉ mục vs Khóa & Cập nhật DML",
      "points": [
        "Ôn tập 4 nhóm lệnh chính: <code>DDL</code> (định nghĩa cấu trúc), <code>DML</code> (thao tác dữ liệu), <code>DCL</code> (phân quyền), <code>TCL</code> (điều khiển giao dịch).",
        "Phân biệt <strong>Chỉ mục (Index)</strong> — cấu trúc lưu trữ vật lý giúp tăng tốc tìm kiếm, không bắt buộc duy nhất — với <strong>Khóa (Key)</strong> — ràng buộc logic đảm bảo tính duy nhất.",
        "<code>INSERT INTO</code> có 2 dạng (nên luôn liệt kê tên cột để an toàn khi bảng đổi cấu trúc). Khi dùng <code>INSERT INTO ... SELECT</code>, nhớ cân nhắc <code>DISTINCT</code> và tránh bẫy <code>NOT IN</code> gặp <code>NULL</code>.",
        "<code>UPDATE</code>: quên mệnh đề <code>WHERE</code> sẽ sửa <strong>toàn bộ bảng</strong>; các biểu thức ở vế phải được tính trên <strong>giá trị cũ</strong> trước khi gán (ví dụ <code>SET a = b, b = a</code> hoán đổi được giá trị trong SQL chuẩn).",
        "<code>DELETE FROM</code>: không có cú pháp <code>DELETE * FROM</code> trong SQL chuẩn; khi cần xóa dựa theo bảng khác, dùng truy vấn con (<code>IN</code>/<code>EXISTS</code>) để đảm bảo khả chuyển giữa các HQT."
      ],
      "example": "Mục lục ở cuối sách giống như Chỉ mục (Index) giúp tra nhanh trang cần tìm, còn số CCCD của mỗi công dân là Khóa (Key) đảm bảo không ai bị trùng mã định danh."
    },
    {
      "heading": "2. So sánh DELETE, TRUNCATE và DROP",
      "points": [
        "<code>DELETE</code> (<strong>DML</strong>): xóa theo điều kiện <code>WHERE</code>, giữ nguyên cấu trúc bảng, <strong>có kích hoạt trigger</strong> <code>ON DELETE</code>, ghi log từng bộ nên chậm hơn, luôn <code>ROLLBACK</code> được trong giao dịch.",
        "<code>TRUNCATE</code> (<strong>DDL</strong>): xóa sạch mọi bộ nhưng giữ nguyên cấu trúc bảng, <strong>không kích hoạt trigger</strong> <code>ON DELETE</code>, chạy rất nhanh và giải phóng trang đĩa ngay.",
        "Khả năng hoàn tác của <code>TRUNCATE</code>: <code>ROLLBACK</code> được ở <strong>PostgreSQL và SQL Server</strong>, nhưng <strong>KHÔNG</strong> hoàn tác được ở <strong>Oracle và MySQL/InnoDB</strong> do phát sinh commit ngầm.",
        "<code>DROP TABLE</code> (<strong>DDL</strong>): xóa cả dữ liệu lẫn định nghĩa cấu trúc bảng, chỉ mục và ràng buộc khỏi CSDL."
      ],
      "example": "DELETE giống như xóa từng dòng ghi chú trong sổ bằng gôm tẩy (có thể nhớ lại để khôi phục), TRUNCATE giống như xé sạch các trang cũ để dùng lại bìa sổ trống, còn DROP là vứt luôn cả cuốn sổ."
    },
    {
      "heading": "3. Giao dịch (Transaction) & 4 Thuộc tính ACID",
      "points": [
        "<strong>Giao dịch</strong> là một đơn vị công việc logic hoạt động theo nguyên tắc <em>'tất cả hoặc không gì cả'</em>. SQL Server, MySQL, PostgreSQL mặc định chạy <strong>Autocommit</strong> (mỗi lệnh là 1 giao dịch), còn Oracle mở <strong>giao dịch ngầm</strong> cho tới khi gọi <code>COMMIT</code>/<code>ROLLBACK</code>.",
        "Điều khiển bằng <code>START TRANSACTION</code>/<code>BEGIN</code>, <code>COMMIT</code>, <code>ROLLBACK</code>, và <code>SAVEPOINT</code> (<code>SAVE TRANSACTION</code> trong T-SQL). Lưu ý: <code>SAVEPOINT</code> <strong>KHÔNG phải COMMIT</strong>; sau <code>ROLLBACK TO SAVEPOINT</code> giao dịch vẫn đang mở nên phải đi tiếp tới <code>COMMIT</code>, không được <code>RETURN</code> ngay (dùng <code>TRY...CATCH</code> và <code>@@TRANCOUNT</code> để xử lý lỗi an toàn).",
        "<strong>A — Atomicity (Nguyên tử)</strong>: nhờ nhật ký giao dịch (transaction log), toàn bộ thao tác hoặc thành công trọn vẹn hoặc hoàn tác sạch sẽ.",
        "<strong>C — Consistency (Nhất quán)</strong>: HQT lo các ràng buộc khai báo (PK, FK, CHECK), còn lập trình viên lo các bất biến nghiệp vụ liên bảng bằng cách gom chúng vào giao dịch.",
        "<strong>I — Isolation (Cô lập)</strong>: các giao dịch chạy đồng thời không làm nhiễu nhau (đỉnh cao là khả tuần tự — serializability). <strong>D — Durability (Bền vững)</strong>: đảm bảo bằng <strong>Write-Ahead Logging (WAL)</strong> — ghi log xuống đĩa trước khi <code>COMMIT</code> trả về, ghi trang dữ liệu sau; khi mất điện sẽ <code>REDO</code> giao dịch đã <code>COMMIT</code> và <code>UNDO</code> giao dịch dở dang."
      ],
      "example": "Chuyển 1 triệu đồng từ tài khoản A sang B gồm 2 bước: trừ A và cộng B. Nhờ ACID, nếu hệ thống sập giữa chừng, tiền không bao giờ bị trừ ở A mà B lại không nhận được."
    },
    {
      "heading": "4. Hiện tượng tranh chấp & 4 Mức cô lập (ANSI SQL-92)",
      "points": [
        "<strong>3 hiện tượng chuẩn ANSI SQL-92</strong>: (1) <strong>Đọc bẩn (Dirty read)</strong>: đọc dữ liệu chưa <code>COMMIT</code> rồi bên kia <code>ROLLBACK</code>; (2) <strong>Đọc không lặp lại (Non-repeatable read)</strong>: đọc 2 lần cùng 1 bộ ra 2 giá trị khác nhau do bên kia <code>UPDATE + COMMIT</code>; (3) <strong>Hàng ảo (Phantom read)</strong>: chạy lại cùng truy vấn điều kiện ra số bộ khác nhau do bên kia <code>INSERT/DELETE + COMMIT</code>.",
        "Hiện tượng <strong>Mất cập nhật (Lost update)</strong> bị chuẩn SQL-92 bỏ sót và <code>Read Committed</code> không ngăn được → 3 cách phòng tránh: cập nhật nguyên tử (<code>SET bal = bal + 50</code>), khóa bi quan (<code>SELECT ... FOR UPDATE</code>), hoặc nâng mức cô lập kết hợp ứng dụng <strong>retry</strong>.",
        "<strong>4 mức cô lập</strong> (mức đảm bảo tối thiểu): <code>Read Uncommitted</code> (không ngăn gì) → <code>Read Committed</code> (ngăn Dirty Read — mặc định của <strong>PostgreSQL, SQL Server, Oracle</strong>) → <code>Repeatable Read</code> (ngăn Dirty + Non-repeatable — mặc định của <strong>MySQL/InnoDB</strong>; PostgreSQL ngăn luôn Phantom nhờ snapshot; Oracle không có mức này) → <code>Serializable</code> (ngăn cả 3, khả tuần tự).",
        "<strong>2 họ cài đặt</strong>: <strong>Dựa trên khóa</strong> (mặc định SQL Server: đọc xin shared lock, dễ chặn nhau và có rủi ro <em>deadlock</em>) vs <strong>MVCC / Snapshot</strong> (PostgreSQL, Oracle, MySQL/InnoDB: đọc không chặn ghi, ghi không chặn đọc, nhưng ở mức cao có thể phát sinh lỗi tuần tự hóa buộc ứng dụng phải retry)."
      ],
      "example": "Hai nhân viên cùng mở trang sửa tồn kho còn 10 sản phẩm và đều trừ đi 1 rồi lưu số 9 — kết quả kho còn 9 thay vì 8 (Lost update). Dùng câu lệnh `SET ton = ton - 1` hoặc `SELECT ... FOR UPDATE` sẽ tránh mất cập nhật."
    },
    {
      "heading": "5. Ràng buộc toàn vẹn: NOT NULL, CHECK & ASSERTION",
      "points": [
        "<code>NOT NULL</code> cấm giá trị rỗng trên cột. Ràng buộc <code>CHECK</code> kiểm tra điều kiện logic ở mức thuộc tính hoặc mức bộ (liên cột trong cùng một dòng).",
        "<strong>Bẫy logic 3 giá trị của CHECK</strong>: <code>CHECK</code> chỉ từ chối khi biểu thức đánh giá là <code>FALSE</code>; nếu kết quả là <code>UNKNOWN</code> (do chứa <code>NULL</code>) thì dữ liệu <strong>VẪN ĐƯỢC CHẤP NHẬN</strong>!",
        "Khi thêm ràng buộc mới bằng <code>ALTER TABLE ... ADD CONSTRAINT</code>, HQT sẽ kiểm tra lại toàn bộ dữ liệu cũ đang có trong bảng.",
        "<code>CHECK</code> <strong>KHÔNG thay thế được khóa ngoại</strong> vì chuẩn SQL cấm dùng truy vấn con trong <code>CHECK</code> và <code>CHECK</code> không tự chạy lại khi một bảng khác thay đổi dữ liệu.",
        "<strong>Khẳng định (<code>CREATE ASSERTION</code>)</strong> là ràng buộc mức lược đồ kiểm tra được trên nhiều bảng, nhưng <strong>chưa có HQT phổ biến nào cài đặt</strong> → thực tế thay bằng <code>FOREIGN KEY</code>, <code>TRIGGER</code>, hoặc kiểm tra nghiệp vụ trong giao dịch ứng dụng."
      ],
      "example": "Cột `Diem` có ràng buộc `CHECK (Diem >= 0 AND Diem <= 10)` nhưng không có `NOT NULL`: nếu bạn chèn `Diem = NULL`, biểu thức trả về UNKNOWN nên HQT vẫn cho lưu bình thường."
    },
    {
      "heading": "6. Khóa chính, Khóa ngoại & 3 loại Toàn vẹn dữ liệu",
      "points": [
        "<code>PRIMARY KEY</code> bắt buộc duy nhất và <code>NOT NULL</code> (mỗi bảng chỉ có 1 PK); <code>UNIQUE</code> đảm bảo duy nhất nhưng có thể cho phép <code>NULL</code> và một bảng có thể có nhiều ràng buộc <code>UNIQUE</code>.",
        "<code>FOREIGN KEY</code>: cột đích được tham chiếu ở bảng cha bắt buộc phải là <code>PRIMARY KEY</code> hoặc <code>UNIQUE</code>.",
        "<strong>2 kiểu vi phạm khóa ngoại</strong>: (1) Chèn/sửa bảng con trỏ tới giá trị không tồn tại ở bảng cha → <strong>luôn bị từ chối</strong>; (2) Xóa/sửa khóa ở bảng cha → xử lý theo chính sách: <code>NO ACTION</code>/<code>RESTRICT</code> (mặc định, từ chối), <code>CASCADE</code> (lan truyền xóa/sửa), <code>SET NULL</code> (không dùng được nếu cột FK là <code>NOT NULL</code> hoặc thuộc PK), <code>SET DEFAULT</code>.",
        "<strong>3 loại toàn vẹn dữ liệu</strong>: <strong>Toàn vẹn thực thể</strong> (PK duy nhất &amp; NOT NULL), <strong>Toàn vẹn tham chiếu</strong> (FK khớp PK bảng cha hoặc NULL, không có bộ treo), và <strong>Toàn vẹn miền</strong> (kiểu dữ liệu + <code>NOT NULL</code> + <code>CHECK</code> + <code>DEFAULT</code>)."
      ],
      "example": "Nếu bảng `DonHang` tham chiếu `KhachHang(MaKH)`, toàn vẹn tham chiếu ngăn bạn tạo đơn hàng cho mã khách không tồn tại, và ngăn xóa khách hàng đang có đơn nếu đặt chính sách mặc định RESTRICT."
    }
  ],
  "questions": [
    {
      "id": "ch8_q1",
      "q": "Nhóm lệnh SQL nào chịu trách nhiệm điều khiển giao dịch như `COMMIT` và `ROLLBACK`?",
      "options": [
        "TCL",
        "DML",
        "DCL",
        "DDL"
      ],
      "answer": 0,
      "explain": "TCL (Transaction Control Language) gồm các lệnh điều khiển giao dịch như BEGIN/START TRANSACTION, COMMIT, ROLLBACK, SAVEPOINT."
    },
    {
      "id": "ch8_q2",
      "q": "Sự khác biệt cốt lõi giữa Chỉ mục (Index) và Khóa (Key) trong CSDL là gì?",
      "options": [
        "Chỉ mục là ràng buộc logic bắt buộc duy nhất, còn Khóa chỉ dùng tăng tốc",
        "Chỉ mục và Khóa hoàn toàn giống nhau",
        "Chỉ mục là cấu trúc lưu trữ vật lý giúp tăng tốc truy vấn (không bắt buộc duy nhất), còn Khóa là ràng buộc logic đảm bảo tính duy nhất",
        "Khóa không bao giờ tạo chỉ mục đi kèm"
      ],
      "answer": 2,
      "explain": "Index thuộc tầng lưu trữ vật lý để tối ưu tốc độ (có thể chứa giá trị trùng), trong khi Key là ràng buộc logic của mô hình quan hệ."
    },
    {
      "id": "ch8_q3",
      "q": "Vì sao khi viết câu lệnh `INSERT INTO`, ta nên liệt kê rõ danh sách tên cột thay vì bỏ qua?",
      "options": [
        "Vì SQL chuẩn cấm bỏ qua danh sách tên cột",
        "Để câu lệnh không bị hỏng khi bảng thay đổi thứ tự cột hoặc thêm cột mới có giá trị mặc định",
        "Để tăng tốc độ ghi đĩa lên gấp đôi",
        "Để tự động bỏ qua ràng buộc khóa ngoại"
      ],
      "answer": 1,
      "explain": "Liệt kê rõ tên cột giúp câu lệnh an toàn, dễ đọc và không bị lệch dữ liệu khi lược đồ bảng được bổ sung hoặc sắp xếp lại cột."
    },
    {
      "id": "ch8_q4",
      "q": "Khi dùng `INSERT INTO BangDich SELECT ... WHERE Ma NOT IN (SELECT Ma FROM BangNguon);`, cần đặc biệt chú ý hai rủi ro nào?",
      "options": [
        "Thiếu `ORDER BY` và thiếu `GROUP BY`",
        "Tự động xóa dữ liệu ở `BangNguon`",
        "Không thể chèn quá 100 dòng cùng lúc",
        "Trùng lặp dòng (nên cân nhắc `DISTINCT`) và bẫy `NOT IN` trả về 0 dòng nếu `BangNguon.Ma` chứa `NULL`"
      ],
      "answer": 3,
      "explain": "Truy vấn SELECT có thể sinh dòng trùng (vi phạm PK/UNIQUE nếu không dùng DISTINCT), và `NOT IN` gặp NULL sẽ không trả về dòng nào."
    },
    {
      "id": "ch8_q5",
      "q": "Điều gì xảy ra nếu bạn chạy câu lệnh `UPDATE NhanVien SET Luong = 1000;` mà quên mệnh đề `WHERE`?",
      "options": [
        "HQT báo lỗi cú pháp và không thực thi",
        "Chỉ cập nhật dòng đầu tiên của bảng",
        "Cập nhật cột `Luong = 1000` cho TOÀN BỘ các dòng trong bảng `NhanVien`",
        "Chỉ cập nhật các dòng có `Luong IS NULL`"
      ],
      "answer": 2,
      "explain": "Không có mệnh đề WHERE nghĩa là điều kiện đúng với mọi dòng, khiến toàn bộ bảng bị ghi đè."
    },
    {
      "id": "ch8_q6",
      "q": "Trong SQL chuẩn, nếu một dòng có `a = 10, b = 20` và bạn chạy `UPDATE T SET a = b, b = a;`, giá trị mới của `(a, b)` là gì?",
      "options": [
        "(20, 10)",
        "(10, 10)",
        "(20, 20)",
        "Báo lỗi vì không thể gán vòng"
      ],
      "answer": 0,
      "explain": "Trong SQL chuẩn, tất cả biểu thức ở vế phải của `SET` đều được đánh giá trên giá trị CŨ trước khi gán, nên `(a, b)` được hoán đổi thành `(20, 10)`."
    },
    {
      "id": "ch8_q7",
      "q": "Nhận định nào sau đây ĐÚNG về câu lệnh `DELETE` trong chuẩn SQL?",
      "options": [
        "Cú pháp chuẩn là `DELETE * FROM TenBang;`",
        "`DELETE` không thể dùng truy vấn con trong `WHERE`",
        "`DELETE` luôn xóa luôn cả cấu trúc bảng",
        "Không có cú pháp `DELETE * FROM` trong chuẩn SQL; cú pháp đúng là `DELETE FROM TenBang`"
      ],
      "answer": 3,
      "explain": "Chuẩn SQL dùng `DELETE FROM TenBang [WHERE ...]` (không có dấu `*`). Để xóa theo bảng khác mà vẫn khả chuyển giữa các HQT, nên dùng truy vấn con."
    },
    {
      "id": "ch8_q8",
      "q": "So sánh `DELETE` và `TRUNCATE`, phát biểu nào sau đây là SAI?",
      "options": [
        "`DELETE` là lệnh DML có thể lọc bằng `WHERE`, còn `TRUNCATE` là lệnh DDL xóa sạch toàn bộ bảng",
        "`TRUNCATE` luôn ghi log chi tiết từng dòng nên chạy chậm hơn `DELETE`",
        "`DELETE` kích hoạt trigger `ON DELETE`, còn `TRUNCATE` không kích hoạt trigger `ON DELETE`",
        "Cả `DELETE` và `TRUNCATE` đều giữ nguyên cấu trúc bảng"
      ],
      "answer": 1,
      "explain": "`TRUNCATE` giải phóng trực tiếp các trang dữ liệu mà không ghi log từng bộ nên chạy nhanh hơn `DELETE` rất nhiều."
    },
    {
      "id": "ch8_q9",
      "q": "Ở những Hệ quản trị CSDL nào lệnh `TRUNCATE TABLE` KHÔNG thể `ROLLBACK` vì phát sinh commit ngầm?",
      "options": [
        "PostgreSQL và SQL Server",
        "Oracle và MySQL (InnoDB)",
        "SQLite và PostgreSQL",
        "Mọi HQT đều không thể ROLLBACK lệnh TRUNCATE"
      ],
      "answer": 1,
      "explain": "PostgreSQL và SQL Server cho phép ROLLBACK `TRUNCATE` trong giao dịch, còn Oracle và MySQL/InnoDB thực hiện commit ngầm nên không thể hoàn tác."
    },
    {
      "id": "ch8_q10",
      "q": "Lệnh nào xóa hoàn toàn cả dữ liệu lẫn định nghĩa cấu trúc bảng khỏi CSDL?",
      "options": [
        "DELETE FROM",
        "TRUNCATE TABLE",
        "CLEAR TABLE",
        "DROP TABLE"
      ],
      "answer": 3,
      "explain": "`DROP TABLE` (DDL) gỡ bỏ cả dữ liệu, cấu trúc bảng, chỉ mục và các ràng buộc gắn với bảng đó."
    },
    {
      "id": "ch8_q11",
      "q": "Chế độ giao dịch mặc định của Oracle khác với SQL Server, MySQL và PostgreSQL ở điểm nào?",
      "options": [
        "SQL Server, MySQL, PostgreSQL mặc định chạy Autocommit, còn Oracle mở giao dịch ngầm cho đến khi gặp `COMMIT` hoặc `ROLLBACK`",
        "Oracle không hỗ trợ lệnh `ROLLBACK`",
        "Oracle chỉ cho phép chạy 1 giao dịch mỗi ngày",
        "PostgreSQL không hỗ trợ Autocommit"
      ],
      "answer": 0,
      "explain": "Ở SQL Server/MySQL/PostgreSQL, mỗi lệnh lẻ tự commit ngay (Autocommit); ở Oracle, lệnh DML đầu tiên tự mở giao dịch ngầm chờ COMMIT/ROLLBACK."
    },
    {
      "id": "ch8_q12",
      "q": "Phát biểu nào sau đây ĐÚNG về `SAVEPOINT` (hay `SAVE TRANSACTION` trong T-SQL)?",
      "options": [
        "Tạo `SAVEPOINT` đồng nghĩa với việc đã `COMMIT` phần công việc trước đó xuống đĩa",
        "Sau khi `ROLLBACK TO SAVEPOINT`, nên gọi `RETURN` ngay để thoát thủ tục",
        "`SAVEPOINT` không phải là `COMMIT`; sau khi `ROLLBACK TO SAVEPOINT`, giao dịch vẫn đang mở và cần đi tiếp tới `COMMIT` hoặc `ROLLBACK` toàn bộ",
        "Mỗi giao dịch chỉ được đặt tối đa 1 `SAVEPOINT`"
      ],
      "answer": 2,
      "explain": "`SAVEPOINT` chỉ là mốc hoàn tác cục bộ trong giao dịch. Sau `ROLLBACK TO SAVEPOINT`, giao dịch chưa kết thúc nên phải tiếp tục tới `COMMIT` (hoặc `ROLLBACK`), tránh `RETURN` sớm gây treo giao dịch."
    },
    {
      "id": "ch8_q13",
      "q": "Trong T-SQL (SQL Server), biến hệ thống nào dùng để kiểm tra số mức giao dịch đang mở khi xử lý lỗi trong khối `TRY...CATCH`?",
      "options": [
        "@@ROWCOUNT",
        "@@ISOLATION",
        "@@ERRORCOUNT",
        "@@TRANCOUNT"
      ],
      "answer": 3,
      "explain": "`@@TRANCOUNT` cho biết số lượng giao dịch đang mở hiện tại, thường dùng trong khối `CATCH` (`IF @@TRANCOUNT > 0 ROLLBACK`) để tránh rò rỉ giao dịch."
    },
    {
      "id": "ch8_q14",
      "q": "Trong 4 thuộc tính ACID, tính **Nguyên tử (Atomicity)** được HQT đảm bảo chủ yếu nhờ cơ chế nào?",
      "options": [
        "Đánh chỉ mục B-tree",
        "Nhật ký giao dịch (Transaction log) cho phép hoàn tác toàn bộ khi có lỗi",
        "Phân quyền người dùng DCL",
        "Sắp xếp bảng theo khóa chính"
      ],
      "answer": 1,
      "explain": "Transaction log ghi lại các thay đổi để nếu giao dịch thất bại giữa chừng, HQT có thể UNDO toàn bộ về trạng thái ban đầu."
    },
    {
      "id": "ch8_q15",
      "q": "Về tính **Nhất quán (Consistency)** trong ACID, trách nhiệm được phân chia như thế nào?",
      "options": [
        "HQT tự động hiểu và đảm bảo 100% mọi quy tắc nghiệp vụ mà không cần lập trình viên",
        "Chỉ lập trình viên chịu trách nhiệm, HQT không kiểm tra ràng buộc nào",
        "HQT đảm bảo các ràng buộc khai báo (PK, FK, CHECK...), còn lập trình viên đảm bảo các bất biến nghiệp vụ liên bảng thông qua thiết kế giao dịch",
        "Chỉ áp dụng khi tắt chế độ ghi log"
      ],
      "answer": 2,
      "explain": "HQT kiểm tra các ràng buộc đã khai báo trong lược đồ, nhưng bất biến nghiệp vụ (như tổng tiền chuyển đi = tổng tiền nhận về) do lập trình viên gom vào giao dịch đảm bảo."
    },
    {
      "id": "ch8_q16",
      "q": "Đích đến lý tưởng cao nhất của tính **Cô lập (Isolation)** trong ACID là khái niệm nào?",
      "options": [
        "Khả tuần tự (Serializability) — kết quả chạy đồng thời tương đương với một thứ tự chạy tuần tự nào đó",
        "Cho phép mọi giao dịch đọc dữ liệu chưa commit của nhau",
        "Cấm hoàn toàn hai người dùng kết nối cùng lúc vào CSDL",
        "Tự động xóa dữ liệu cũ sau mỗi 24 giờ"
      ],
      "answer": 0,
      "explain": "Khả tuần tự (serializability) đảm bảo kết quả thực thi đồng thời các giao dịch giống hệt như khi chúng chạy nối tiếp nhau từng cái một."
    },
    {
      "id": "ch8_q17",
      "q": "Kỹ thuật **Write-Ahead Logging (WAL)** đảm bảo tính **Bền vững (Durability)** theo nguyên tắc nào?",
      "options": [
        "Ghi bản ghi log xuống đĩa bền vững TRƯỚC khi `COMMIT` trả về thành công, còn trang dữ liệu có thể ghi xuống đĩa sau",
        "Ghi trang dữ liệu xuống đĩa trước rồi mới ghi log sau",
        "Chỉ lưu dữ liệu trên RAM để đạt tốc độ cao nhất",
        "Nén toàn bộ CSDL sau mỗi lệnh `INSERT`"
      ],
      "answer": 0,
      "explain": "WAL bắt buộc ghi log xuống ổ cứng trước khi báo `COMMIT` thành công. Nhờ đó, dù mất điện trước khi trang dữ liệu kịp xả xuống đĩa, HQT vẫn khôi phục được."
    },
    {
      "id": "ch8_q18",
      "q": "Khi hệ thống khởi động lại sau sự cố mất điện, cơ chế phục hồi dựa trên WAL thực hiện hai thao tác nào?",
      "options": [
        "`DROP` các bảng bị lỗi và tạo lại bảng trống",
        "`UNDO` các giao dịch đã `COMMIT` và `REDO` các giao dịch chưa `COMMIT`",
        "`REDO` các giao dịch đã `COMMIT` và `UNDO` các giao dịch còn dở dang (chưa `COMMIT`)",
        "Xóa toàn bộ file log để giải phóng dung lượng"
      ],
      "answer": 2,
      "explain": "HQT sẽ `REDO` (làm lại) những giao dịch đã `COMMIT` để bảo toàn tính Bền vững, và `UNDO` (hoàn tác) những giao dịch chưa `COMMIT` để bảo toàn tính Nguyên tử."
    },
    {
      "id": "ch8_q19",
      "q": "Hiện tượng **Đọc bẩn (Dirty read)** xảy ra trong tình huống nào?",
      "options": [
        "Giao dịch T1 đọc một bảng có nhiều giá trị `NULL`",
        "Giao dịch T1 đọc dữ liệu mà T2 vừa sửa nhưng CHƯA `COMMIT`, sau đó T2 thực hiện `ROLLBACK`",
        "Giao dịch T1 chạy câu lệnh `SELECT` bị sai cú pháp",
        "Giao dịch T1 đọc một bảng chưa có chỉ mục"
      ],
      "answer": 1,
      "explain": "Dirty read là việc đọc phải dữ liệu tạm thời chưa được xác nhận (uncommitted) của giao dịch khác — dữ liệu này có thể bị hoàn tác biến mất ngay sau đó."
    },
    {
      "id": "ch8_q20",
      "q": "Giao dịch T1 đọc số dư tài khoản là 500. Trong lúc T1 chưa kết thúc, T2 cập nhật số dư thành 300 rồi `COMMIT`. T1 đọc lại đúng dòng đó và thấy 300. Đây là hiện tượng gì?",
      "options": [
        "Đọc bẩn (Dirty read)",
        "Tắc nghẽn (Deadlock)",
        "Hàng ảo (Phantom read)",
        "Đọc không lặp lại (Non-repeatable read)"
      ],
      "answer": 3,
      "explain": "Non-repeatable read xảy ra khi cùng một giao dịch đọc lại đúng một bộ dữ liệu nhưng nhận được giá trị khác do giao dịch khác đã `UPDATE` và `COMMIT`."
    },
    {
      "id": "ch8_q21",
      "q": "Giao dịch T1 chạy `SELECT COUNT(*) FROM DonHang WHERE TrangThai = 'Moi'` ra 10 dòng. Sau đó T2 `INSERT` thêm 2 đơn hàng mới và `COMMIT`. T1 chạy lại đúng câu truy vấn đó thì ra 12 dòng. Đây là hiện tượng gì?",
      "options": [
        "Đọc bẩn (Dirty read)",
        "Mất cập nhật (Lost update)",
        "Hàng ảo (Phantom read)",
        "Vi phạm toàn vẹn miền"
      ],
      "answer": 2,
      "explain": "Phantom read xảy ra khi tập dòng thỏa mãn một điều kiện `WHERE` bị thay đổi số lượng (xuất hiện/biến mất dòng) do giao dịch khác `INSERT`/`DELETE` và `COMMIT`."
    },
    {
      "id": "ch8_q22",
      "q": "Hiện tượng **Mất cập nhật (Lost update)** có đặc điểm gì đối với chuẩn ANSI SQL-92?",
      "options": [
        "Bị chuẩn ANSI SQL-92 bỏ sót và mức `Read Committed` KHÔNG ngăn được",
        "Được chuẩn ANSI SQL-92 liệt kê là hiện tượng số 1 và được ngăn hoàn toàn ở mức `Read Committed`",
        "Chỉ xảy ra khi dùng lệnh `TRUNCATE`",
        "Không bao giờ xảy ra trên các HQT hiện đại"
      ],
      "answer": 0,
      "explain": "Chuẩn ANSI SQL-92 chỉ định nghĩa 3 hiện tượng (Dirty, Non-repeatable, Phantom) và bỏ sót Lost update; ở mức `Read Committed`, hai giao dịch đọc-sửa-ghi vẫn có thể ghi đè mất cập nhật của nhau."
    },
    {
      "id": "ch8_q23",
      "q": "Cách nào sau đây KHÔNG giúp phòng tránh hiện tượng Mất cập nhật (Lost update) khi cộng thêm 50 vào cột `bal`?",
      "options": [
        "Dùng cập nhật nguyên tử: `UPDATE TaiKhoan SET bal = bal + 50 WHERE id = 1;`",
        "Khóa dòng trước khi đọc để sửa: `SELECT bal FROM TaiKhoan WHERE id = 1 FOR UPDATE;`",
        "Nâng mức cô lập lên `Repeatable Read`/`Serializable` (trên hệ MVCC) kết hợp logic retry ở ứng dụng",
        "Giảm mức cô lập xuống `Read Uncommitted`"
      ],
      "answer": 3,
      "explain": "Giảm xuống `Read Uncommitted` chỉ làm giảm tính cô lập và tăng thêm rủi ro đọc bẩn, hoàn toàn không ngăn được Lost update."
    },
    {
      "id": "ch8_q24",
      "q": "Theo chuẩn ANSI SQL-92, 4 mức cô lập được sắp xếp từ thấp nhất (lỏng nhất) đến cao nhất (chặt nhất) là gì?",
      "options": [
        "Read Committed → Read Uncommitted → Repeatable Read → Serializable",
        "Read Uncommitted → Read Committed → Repeatable Read → Serializable",
        "Serializable → Repeatable Read → Read Committed → Read Uncommitted",
        "Read Uncommitted → Repeatable Read → Read Committed → Serializable"
      ],
      "answer": 1,
      "explain": "Thứ tự tăng dần mức độ cô lập: Read Uncommitted < Read Committed < Repeatable Read < Serializable."
    },
    {
      "id": "ch8_q25",
      "q": "Mức cô lập `Read Committed` theo chuẩn ANSI SQL-92 đảm bảo ngăn chặn được hiện tượng nào?",
      "options": [
        "Không ngăn được hiện tượng nào",
        "Chỉ đảm bảo ngăn Đọc bẩn (Dirty read)",
        "Ngăn cả Đọc bẩn và Đọc không lặp lại",
        "Ngăn cả 3 hiện tượng kể cả Hàng ảo"
      ],
      "answer": 1,
      "explain": "Ở mức tối thiểu theo chuẩn ANSI SQL-92, `Read Committed` chỉ ngăn Dirty read; Non-repeatable read và Phantom read vẫn có thể xảy ra."
    },
    {
      "id": "ch8_q26",
      "q": "Mức cô lập mặc định của **PostgreSQL, SQL Server và Oracle** là mức nào?",
      "options": [
        "Read Uncommitted",
        "Serializable",
        "Repeatable Read",
        "Read Committed"
      ],
      "answer": 3,
      "explain": "PostgreSQL, SQL Server và Oracle đều chọn `Read Committed` làm mức cô lập mặc định nhằm cân bằng giữa tính đúng đắn và hiệu năng đồng thời."
    },
    {
      "id": "ch8_q27",
      "q": "Mức cô lập mặc định của **MySQL (InnoDB)** là mức nào?",
      "options": [
        "Repeatable Read",
        "Read Committed",
        "Read Uncommitted",
        "Serializable"
      ],
      "answer": 0,
      "explain": "MySQL/InnoDB sử dụng `Repeatable Read` làm mức cô lập mặc định."
    },
    {
      "id": "ch8_q28",
      "q": "Điểm đặc biệt của **PostgreSQL** ở mức `Repeatable Read` và của **Oracle** về các mức cô lập là gì?",
      "options": [
        "Cả PostgreSQL và Oracle đều không hỗ trợ `Read Committed`",
        "PostgreSQL không hỗ trợ `Repeatable Read`; còn Oracle mặc định chạy `Serializable`",
        "PostgreSQL ngăn luôn cả Hàng ảo (Phantom read) nhờ snapshot; còn Oracle KHÔNG hỗ trợ mức `Repeatable Read`",
        "PostgreSQL cho phép Đọc bẩn ở mức `Repeatable Read`"
      ],
      "answer": 2,
      "explain": "Chuẩn SQL-92 chỉ quy định mức đảm bảo tối thiểu: cài đặt MVCC/Snapshot của PostgreSQL mạnh hơn chuẩn nên ngăn luôn Phantom ở `Repeatable Read`; Oracle chỉ có `Read Committed` và `Serializable` (không có `Repeatable Read`)."
    },
    {
      "id": "ch8_q29",
      "q": "Đặc điểm chính của cơ chế điều khiển đồng thời **dựa trên khóa (Lock-based)** (như mặc định của SQL Server) là gì?",
      "options": [
        "Đọc không bao giờ bị chặn bởi ghi",
        "Không hỗ trợ mức cô lập `Serializable`",
        "Không bao giờ xảy ra deadlock",
        "Thao tác đọc xin khóa chia sẻ (shared lock), có thể chặn hoặc bị chặn bởi thao tác ghi và tiềm ẩn rủi ro deadlock"
      ],
      "answer": 3,
      "explain": "Cơ chế dựa trên khóa dùng shared lock cho đọc và exclusive lock cho ghi, nên đọc và ghi có thể chặn nhau và phát sinh deadlock."
    },
    {
      "id": "ch8_q30",
      "q": "Ưu điểm nổi bật và lưu ý của cơ chế **MVCC / Snapshot** (dùng trong PostgreSQL, Oracle, MySQL/InnoDB) là gì?",
      "options": [
        "Cấm hoàn toàn thao tác `UPDATE` khi có người đang `SELECT`",
        "Đọc không chặn ghi, ghi không chặn đọc; nhưng ở mức cô lập cao có thể phát sinh lỗi tuần tự hóa buộc ứng dụng phải retry giao dịch",
        "Không cần dùng nhật ký giao dịch WAL",
        "Loại bỏ hoàn toàn nhu cầu dùng `COMMIT`"
      ],
      "answer": 1,
      "explain": "MVCC lưu nhiều phiên bản dữ liệu giúp đọc và ghi không chặn nhau; đổi lại, khi xảy ra xung đột tuần tự hóa, HQT hủy một giao dịch và ứng dụng cần thử lại (retry)."
    },
    {
      "id": "ch8_q31",
      "q": "Giả sử bảng `NhanVien` có ràng buộc `CHECK (Luong > 0)` nhưng cột `Luong` KHÔNG có `NOT NULL`. Điều gì xảy ra khi bạn `INSERT` một dòng với `Luong = NULL`?",
      "options": [
        "Bị từ chối vì `NULL` không lớn hơn 0",
        "Tự động đổi `NULL` thành 1",
        "Được chấp nhận vì `NULL > 0` đánh giá thành `UNKNOWN`, mà `CHECK` chỉ chặn khi kết quả là `FALSE`",
        "HQT tự động xóa ràng buộc `CHECK`"
      ],
      "answer": 2,
      "explain": "Đây là bẫy kinh điển của `CHECK` kết hợp logic 3 giá trị: `CHECK` chỉ bác bỏ khi điều kiện là `FALSE`; `UNKNOWN` vẫn được cho qua."
    },
    {
      "id": "ch8_q32",
      "q": "Sự khác biệt giữa ràng buộc `CHECK` mức thuộc tính và `CHECK` mức bộ (tuple-level) là gì?",
      "options": [
        "`CHECK` mức bộ có thể tham chiếu nhiều cột trong cùng một dòng (ví dụ `CHECK (NgayKT >= NgayBD)`), còn `CHECK` mức thuộc tính gắn trực tiếp vào một cột",
        "`CHECK` mức bộ có thể truy vấn sang bảng khác",
        "`CHECK` mức thuộc tính tự động cấm giá trị `NULL`",
        "Không có sự khác biệt nào về phạm vi cột"
      ],
      "answer": 0,
      "explain": "`CHECK` mức bộ khai báo ở cuối lệnh `CREATE TABLE` cho phép kiểm tra mối quan hệ giữa nhiều cột trên cùng một dòng."
    },
    {
      "id": "ch8_q33",
      "q": "Khi bạn dùng `ALTER TABLE ... ADD CONSTRAINT` để thêm một ràng buộc `CHECK` mới vào bảng đã có sẵn dữ liệu, HQT mặc định làm gì?",
      "options": [
        "Kiểm tra lại toàn bộ dữ liệu cũ trong bảng và từ chối thêm ràng buộc nếu có dòng vi phạm",
        "Chỉ áp dụng cho dữ liệu chèn mới, bỏ qua dữ liệu cũ",
        "Tự động xóa tất cả các dòng cũ vi phạm",
        "Chuyển bảng sang chế độ chỉ đọc"
      ],
      "answer": 0,
      "explain": "Mặc định `ALTER TABLE ADD CONSTRAINT` xác thực lại dữ liệu hiện có trong bảng để đảm bảo bảng không ở trạng thái vi phạm ràng buộc mới."
    },
    {
      "id": "ch8_q34",
      "q": "Vì sao ràng buộc `CHECK` KHÔNG thể dùng để thay thế `FOREIGN KEY`?",
      "options": [
        "Vì `CHECK` không kiểm tra được kiểu số nguyên",
        "Vì mỗi bảng chỉ được có tối đa một ràng buộc `CHECK`",
        "Vì chuẩn SQL không cho phép truy vấn con trong `CHECK`, và `CHECK` không tự kiểm tra lại khi bảng được tham chiếu thay đổi",
        "Vì `CHECK` chỉ hoạt động với lệnh `DELETE`"
      ],
      "answer": 2,
      "explain": "`CHECK` chỉ đánh giá trên dòng đang thay đổi của chính bảng đó, không được chứa subquery và không phản ứng khi bảng khác bị sửa hoặc xóa."
    },
    {
      "id": "ch8_q35",
      "q": "Thực trạng triển khai của câu lệnh `CREATE ASSERTION` (khẳng định mức lược đồ) trong các Hệ quản trị CSDL phổ biến hiện nay là gì?",
      "options": [
        "Đã được cài đặt đầy đủ trên mọi HQT từ MySQL đến PostgreSQL",
        "Chưa có HQT phổ biến nào cài đặt; thực tế phải thay bằng `FOREIGN KEY`, `TRIGGER`, hoặc logic ứng dụng trong giao dịch",
        "Chỉ dùng để thay thế lệnh `SELECT`",
        "Đã thay thế hoàn toàn `PRIMARY KEY`"
      ],
      "answer": 1,
      "explain": "Do chi phí kiểm tra toàn lược đồ rất lớn, chưa HQT phổ biến nào hỗ trợ `CREATE ASSERTION`; lập trình viên dùng FK, trigger hoặc kiểm tra trong giao dịch để thay thế."
    },
    {
      "id": "ch8_q36",
      "q": "So sánh `PRIMARY KEY` và `UNIQUE`, phát biểu nào sau đây ĐÚNG?",
      "options": [
        "Một bảng có thể có nhiều `PRIMARY KEY` nhưng chỉ có 1 `UNIQUE`",
        "`PRIMARY KEY` cho phép chứa 1 giá trị `NULL`",
        "`UNIQUE` không thể được tham chiếu bởi `FOREIGN KEY`",
        "`PRIMARY KEY` vừa duy nhất vừa `NOT NULL` (chỉ có 1 mỗi bảng), còn `UNIQUE` cho phép `NULL` và một bảng có thể có nhiều ràng buộc `UNIQUE`"
      ],
      "answer": 3,
      "explain": "Mỗi bảng chỉ có một `PRIMARY KEY` (không cho NULL), trong khi có thể có nhiều ràng buộc `UNIQUE` (cho phép NULL)."
    },
    {
      "id": "ch8_q37",
      "q": "Cột (hoặc tập cột) đích ở bảng cha mà một `FOREIGN KEY` tham chiếu tới bắt buộc phải thỏa mãn điều kiện gì?",
      "options": [
        "Phải có kiểu dữ liệu là chuỗi `VARCHAR`",
        "Phải cho phép giá trị trùng lặp",
        "Phải là `PRIMARY KEY` hoặc có ràng buộc `UNIQUE`",
        "Phải có tên cột giống hệt tên cột ở bảng con"
      ],
      "answer": 2,
      "explain": "Cột đích của `FOREIGN KEY` phải là khóa chính (`PRIMARY KEY`) hoặc khóa duy nhất (`UNIQUE`) để đảm bảo mỗi giá trị tham chiếu trỏ tới đúng một thực thể."
    },
    {
      "id": "ch8_q38",
      "q": "Điều gì xảy ra khi bạn `INSERT` hoặc `UPDATE` một dòng ở bảng CON sao cho giá trị khóa ngoại không khớp với bất kỳ giá trị nào ở bảng CHA (và khác `NULL`)?",
      "options": [
        "HQT luôn từ chối thao tác và báo lỗi vi phạm khóa ngoại",
        "HQT tự động chèn thêm một dòng trống vào bảng CHA",
        "HQT tự động đổi giá trị đó thành `NULL`",
        "Tùy thuộc vào chính sách `ON DELETE CASCADE`"
      ],
      "answer": 0,
      "explain": "Thao tác chèn/sửa bảng con gây vi phạm tham chiếu luôn bị từ chối; các chính sách `CASCADE`/`SET NULL` chỉ áp dụng khi xóa hoặc sửa ở bảng CHA."
    },
    {
      "id": "ch8_q39",
      "q": "Chính sách mặc định của `FOREIGN KEY` khi xóa hoặc sửa khóa ở bảng CHA mà bảng CON đang tham chiếu tới là gì?",
      "options": [
        "`CASCADE`",
        "`SET NULL`",
        "`SET DEFAULT`",
        "`NO ACTION` / `RESTRICT` (từ chối thao tác)"
      ],
      "answer": 3,
      "explain": "Mặc định là `NO ACTION` (hoặc `RESTRICT`), tức là từ chối xóa/sửa ở bảng cha nếu vẫn còn dòng ở bảng con đang tham chiếu tới."
    },
    {
      "id": "ch8_q40",
      "q": "Khi nào KHÔNG thể sử dụng chính sách `ON DELETE SET NULL` cho một cột khóa ngoại ở bảng con?",
      "options": [
        "Khi bảng con có hơn 1000 dòng",
        "Khi cột khóa ngoại đó có ràng buộc `NOT NULL` hoặc là một phần của `PRIMARY KEY` của bảng con",
        "Khi bảng cha có nhiều hơn 1 cột",
        "Khi dùng HQT PostgreSQL"
      ],
      "answer": 1,
      "explain": "Nếu cột khóa ngoại cấm `NULL` (do `NOT NULL` hoặc thuộc `PRIMARY KEY`), việc gán `SET NULL` sẽ vi phạm chính ràng buộc của bảng con."
    },
    {
      "id": "ch8_q41",
      "q": "Nếu khai báo `FOREIGN KEY (MaKH) REFERENCES KhachHang(MaKH) ON DELETE CASCADE`, điều gì xảy ra khi xóa một khách hàng ở bảng `KhachHang`?",
      "options": [
        "Lệnh xóa bị từ chối nếu khách hàng có đơn hàng",
        "Tất cả các dòng ở bảng con có `MaKH` tương ứng cũng tự động bị xóa theo",
        "Cột `MaKH` ở bảng con được gán thành `NULL`",
        "Bảng `KhachHang` bị xóa luôn cấu trúc"
      ],
      "answer": 1,
      "explain": "`ON DELETE CASCADE` lan truyền thao tác xóa từ bảng cha xuống mọi dòng đang tham chiếu ở bảng con."
    },
    {
      "id": "ch8_q42",
      "q": "Loại toàn vẹn nào quy định mọi giá trị khóa chính (`PRIMARY KEY`) phải duy nhất và không được nhận giá trị `NULL`?",
      "options": [
        "Toàn vẹn miền (Domain integrity)",
        "Toàn vẹn giao dịch (Transaction integrity)",
        "Toàn vẹn tham chiếu (Referential integrity)",
        "Toàn vẹn thực thể (Entity integrity)"
      ],
      "answer": 3,
      "explain": "Toàn vẹn thực thể (Entity integrity) đảm bảo mỗi bộ trong quan hệ được định danh duy nhất nhờ khóa chính không NULL và không trùng."
    },
    {
      "id": "ch8_q43",
      "q": "Loại toàn vẹn nào đảm bảo giá trị khóa ngoại phải khớp với một giá trị khóa ở bảng cha hoặc bằng `NULL` (không có bộ treo)?",
      "options": [
        "Toàn vẹn tham chiếu (Referential integrity)",
        "Toàn vẹn miền (Domain integrity)",
        "Toàn vẹn thực thể (Entity integrity)",
        "Toàn vẹn vật lý"
      ],
      "answer": 0,
      "explain": "Toàn vẹn tham chiếu (Referential integrity) duy trì mối liên kết hợp lệ giữa khóa ngoại và khóa chính/duy nhất, tránh sinh ra các dòng mồ côi (bộ treo)."
    },
    {
      "id": "ch8_q44",
      "q": "Tập hợp các cơ chế nào sau đây thuộc về **Toàn vẹn miền (Domain integrity)**?",
      "options": [
        "`PRIMARY KEY` và `FOREIGN KEY`",
        "`COMMIT` và `ROLLBACK`",
        "Kiểu dữ liệu, `NOT NULL`, `CHECK` và `DEFAULT`",
        "`GRANT` và `REVOKE`"
      ],
      "answer": 2,
      "explain": "Toàn vẹn miền kiểm soát tập giá trị hợp lệ của từng cột thông qua kiểu dữ liệu, `NOT NULL`, `CHECK` và `DEFAULT`."
    },
    {
      "id": "ch8_q45",
      "q": "Giả sử bảng `TaiKhoan` có `id = 1, bal = 100`. Giao dịch T1 chạy `UPDATE TaiKhoan SET bal = 200 WHERE id = 1;` (chưa COMMIT), sau đó gọi `ROLLBACK`. Thuộc tính ACID nào đảm bảo số dư quay về đúng 100?",
      "options": [
        "Serializability",
        "Isolation (Cô lập)",
        "Durability (Bền vững)",
        "Atomicity (Nguyên tử)"
      ],
      "answer": 3,
      "explain": "Atomicity đảm bảo giao dịch hoặc thực hiện trọn vẹn hoặc hoàn tác hoàn toàn (không để lại thay đổi dở dang)."
    },
    {
      "id": "ch8_q46",
      "q": "Trong kịch bản chuyển tiền giữa 2 tài khoản, nếu bảng `TaiKhoan` đã có `CHECK (SoDu >= 0)` nhưng lập trình viên quên bọc lệnh trừ tiền và lệnh cộng tiền trong cùng một giao dịch, thuộc tính nào có nguy cơ bị vi phạm khi sập nguồn giữa chừng?",
      "options": [
        "Toàn vẹn miền của cột `SoDu`",
        "Tính Nguyên tử (Atomicity) và tính Nhất quán (Consistency) nghiệp vụ (tổng tiền hệ thống bị hụt)",
        "Tính duy nhất của khóa chính",
        "Tốc độ của chỉ mục B-tree"
      ],
      "answer": 1,
      "explain": "Nếu chạy ở chế độ Autocommit, lệnh trừ tiền đã commit còn lệnh cộng tiền chưa chạy khi sập nguồn, phá vỡ tính nguyên tử và làm tổng tiền hệ thống không còn nhất quán."
    },
    {
      "id": "ch8_q47",
      "q": "Vì sao hai giao dịch đọc-sửa-ghi ở mức `Read Committed` có thể gây ra Mất cập nhật (Lost update)?",
      "options": [
        "Vì `Read Committed` cho phép đọc dữ liệu chưa commit",
        "Vì `Read Committed` cấm dùng mệnh đề `WHERE` trong `UPDATE`",
        "Vì cả hai giao dịch đều đọc cùng một giá trị đã commit ban đầu (ví dụ 100), cùng tính toán riêng rồi lần lượt ghi đè kết quả lên nhau",
        "Vì `Read Committed` không hỗ trợ lệnh `COMMIT`"
      ],
      "answer": 2,
      "explain": "Cả T1 và T2 đều đọc giá trị 100 hợp lệ; T1 ghi 150 và commit, rồi T2 dựa trên giá trị cũ 100 ghi 120 đè mất phần cộng 50 của T1."
    },
    {
      "id": "ch8_q48",
      "q": "Mức cô lập nào sau đây cho phép xảy ra cả Đọc bẩn (Dirty read), Đọc không lặp lại và Hàng ảo?",
      "options": [
        "Read Uncommitted",
        "Read Committed",
        "Repeatable Read",
        "Serializable"
      ],
      "answer": 0,
      "explain": "`Read Uncommitted` là mức cô lập thấp nhất, không ngăn chặn bất kỳ hiện tượng tranh chấp nào trong 3 hiện tượng ANSI SQL-92."
    },
    {
      "id": "ch8_q49",
      "q": "Một bảng `ChiTietHD` có khóa chính ghép `(MaHD, MaSP)` trong đó `MaHD` là khóa ngoại tham chiếu `HoaDon(MaHD)`. Chính sách nào sau đây là HỢP LỆ khi xóa một hóa đơn ở bảng `HoaDon`?",
      "options": [
        "`ON DELETE CASCADE` hoặc `ON DELETE RESTRICT`",
        "`ON DELETE SET NULL`",
        "Chỉ dùng được `ON DELETE SET NULL`",
        "Không thể tạo khóa ngoại trên cột thuộc khóa chính"
      ],
      "answer": 0,
      "explain": "Vì `MaHD` nằm trong `PRIMARY KEY` của `ChiTietHD` nên không thể nhận giá trị `NULL` (loại `SET NULL`); `CASCADE` hoặc `RESTRICT`/`NO ACTION` đều hợp lệ."
    },
    {
      "id": "ch8_q50",
      "q": "Trong một hệ thống thương mại điện tử, để đảm bảo quy tắc 'một khách hàng không được có quá 3 đơn hàng đang chờ thanh toán' (ràng buộc liên dòng/liên bảng), giải pháp thực tế nào thường được dùng thay cho `CREATE ASSERTION`?",
      "options": [
        "Dùng ràng buộc `CHECK` với truy vấn con `SELECT COUNT(*)`",
        "Dùng ràng buộc `UNIQUE` trên cột `MaKH`",
        "Dùng `TRIGGER` hoặc kiểm tra trong logic ứng dụng được bọc bằng giao dịch với mức cô lập/khóa phù hợp",
        "Dùng lệnh `TRUNCATE` sau mỗi đơn hàng"
      ],
      "answer": 2,
      "explain": "Vì `CHECK` không hỗ trợ subquery và `CREATE ASSERTION` chưa được các HQT phổ biến cài đặt, thực tế ta triển khai qua `TRIGGER` hoặc kiểm tra trong giao dịch ứng dụng (có khóa/cô lập phù hợp)."
    }
  ]
});
