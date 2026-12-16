window.CSDL_DATA.chapters.push({
  "id": "ch7",
  "number": 7,
  "title": "Ngôn ngữ SQL — Truy vấn Cơ bản",
  "shortTitle": "SQL Truy vấn Cơ bản",
  "icon": "🔍",
  "color": "#0284c7",
  "summary": "Tổng quan ngôn ngữ SQL, chuẩn ANSI/ISO, thứ tự xử lý mệnh đề, phép chiếu SELECT, lọc WHERE, xử lý NULL theo logic 3 giá trị, sắp xếp ORDER BY, các phép nối bảng (JOIN) và phép toán tập hợp.",
  "theory": [
    {
      "heading": "1. Tổng quan SQL, Chuẩn ANSI/ISO & Phương ngữ",
      "points": [
        "<strong>SQL</strong> bắt nguồn từ <strong>SEQUEL</strong> tại IBM (thập niên 1970), là ngôn ngữ <strong>khai báo (declarative)</strong>: bạn chỉ mô tả <em>muốn lấy gì</em>, còn hệ quản trị (HQT) tự tối ưu cách thực hiện.",
        "Các mốc chuẩn <strong>ANSI/ISO</strong> quan trọng: <code>SQL-86</code> (chuẩn đầu tiên), <code>SQL-92</code> (mốc lớn về JOIN, mức cô lập), <code>SQL:1999</code> (đệ quy CTE, trigger), <code>SQL:2003</code> (window functions), <code>SQL:2016</code> (JSON), <code>SQL:2023</code> (SQL/PGQ đồ thị).",
        "Gồm <strong>5 ngôn ngữ con</strong>: <code>DQL</code> (truy vấn — SELECT), <code>DML</code> (thao tác dữ liệu — INSERT/UPDATE/DELETE), <code>DDL</code> (định nghĩa lược đồ — CREATE/ALTER/DROP), <code>TCL</code> (giao dịch — COMMIT/ROLLBACK), <code>DCL</code> (phân quyền — GRANT/REVOKE).",
        "Các <strong>phương ngữ</strong> phổ biến: <code>T-SQL</code> (SQL Server), <code>PL/SQL</code> (Oracle), <code>PL/pgSQL</code> (PostgreSQL), <code>SQL/PSM</code> (MySQL). Không có phương ngữ nào là siêu tập hoàn toàn của chuẩn mà chỉ <strong>giao nhau</strong> với chuẩn.",
        "Giới hạn số dòng khác nhau theo hệ: <code>FETCH FIRST n ROWS ONLY</code> (chuẩn SQL/Oracle/PostgreSQL), <code>LIMIT n</code> (MySQL/PostgreSQL), <code>TOP n</code> (T-SQL)."
      ],
      "example": "Giống như khi đi nhà hàng: bạn gọi món 'Cho tôi phở bò ít béo' (khai báo kết quả mong muốn) thay vì vào bếp chỉ đầu bếp từng bước nấu nước dùng. Mỗi vùng miền có cách gọi hơi khác (phương ngữ) nhưng đều dựa trên thực đơn chuẩn."
    },
    {
      "heading": "2. Cấu trúc câu lệnh, Thứ tự xử lý & Phép chiếu SELECT",
      "points": [
        "Phân biệt thuật ngữ: <strong>từ khóa</strong> (keyword như <code>SELECT</code>, <code>FROM</code>), <strong>mệnh đề</strong> (clause như <code>WHERE tuoi &gt;= 18</code>), và <strong>câu lệnh</strong> (statement hoàn chỉnh kết thúc bằng <code>;</code>).",
        "<strong>Thứ tự xử lý logic</strong> của HQT: <code>1. FROM → 2. WHERE → 3. SELECT → 4. DISTINCT → 5. ORDER BY</code>.",
        "<strong>Hệ quả quan trọng</strong>: vì <code>WHERE</code> chạy trước <code>SELECT</code> nên <strong>KHÔNG</strong> dùng được bí danh cột trong <code>WHERE</code>, nhưng <strong>DÙNG ĐƯỢC</strong> trong <code>ORDER BY</code>.",
        "Phép chiếu <code>SELECT</code>: tránh dùng <code>SELECT *</code> trong sản phẩm thực tế; cột tính toán chỉ xuất hiện trong kết quả, không lưu vào bảng; <code>DISTINCT</code> khử trùng và coi các giá trị <code>NULL</code> là trùng nhau (chỉ giữ 1 dòng).",
        "Đặt <strong>bí danh (alias)</strong> có dấu cách hoặc ký tự đặc biệt: dùng nháy kép <code>\"\"</code> (chuẩn SQL/PG/Oracle), dấu huyền <code>``</code> (MySQL), hoặc ngoặc vuông <code>[]</code> (T-SQL). Phân biệt rõ với nháy đơn <code>''</code> dành cho hằng chuỗi."
      ],
      "example": "Khi xem bảng điểm sinh viên, nếu bạn đặt bí danh 'Điểm trung bình' ở bước SELECT, bạn có thể sắp xếp theo bí danh đó ở ORDER BY, nhưng nếu lọc WHERE 'Điểm trung bình' >= 8 thì SQL sẽ báo lỗi vì lúc lọc bí danh chưa tồn tại."
    },
    {
      "heading": "3. Phép chọn WHERE, Tìm kiếm chuỗi & Kiểu Ngày giờ",
      "points": [
        "Mệnh đề <code>WHERE</code> chỉ giữ lại các dòng có biểu thức đánh giá là <code>TRUE</code> (loại bỏ cả <code>FALSE</code> lẫn <code>UNKNOWN</code>).",
        "Toán tử phổ biến: khác chuẩn <code>&lt;&gt;</code> (<code>!=</code> là bí danh phổ biến), <code>BETWEEN a AND b</code> (lấy cả 2 đầu mút <code>a</code> và <code>b</code>), <code>IN (...)</code>, và <code>LIKE</code>.",
        "Với <code>LIKE</code>: <code>%</code> khớp 0 hoặc nhiều ký tự, <code>_</code> khớp đúng 1 ký tự; dùng <code>ESCAPE</code> khi cần tìm ký tự <code>%</code> hay <code>_</code> thật. Việc phân biệt hoa/thường phụ thuộc <strong>collation</strong>; ký pháp <code>[SG]%</code> chỉ có ở T-SQL; mẫu bắt đầu bằng <code>%</code> (như <code>'%an'</code>) <strong>không tận dụng được chỉ mục B-tree</strong>.",
        "Ngày giờ nên viết theo chuẩn <strong>ISO 8601</strong> (<code>YYYY-MM-DD</code>) để tránh nhầm lẫn như <code>03/04/2024</code> (ngày 3 tháng 4 hay ngày 4 tháng 3).",
        "Khi lọc cột <code>TIMESTAMP</code> theo ngày, hãy dùng <strong>khoảng nửa mở</strong> <code>&gt;= '2026-10-05 00:00' AND &lt; '2026-10-06 00:00'</code> thay vì <code>BETWEEN ... 23:59</code> để không bỏ sót các giây lẻ như <code>23:59:30</code>."
      ],
      "example": "Tìm đơn hàng trong ngày 05/10/2026: nếu lọc bằng BETWEEN '2026-10-05 00:00' AND '2026-10-05 23:59', đơn hàng đặt lúc 23:59:45 sẽ bị bỏ sót; dùng khoảng nửa mở < '2026-10-06 00:00' sẽ lấy trọn vẹn không thiếu một mili-giây."
    },
    {
      "heading": "4. Giá trị NULL, Logic 3 giá trị & Sắp xếp ORDER BY",
      "points": [
        "SQL dùng <strong>logic 3 giá trị</strong>: <code>TRUE (T)</code>, <code>FALSE (F)</code>, <code>UNKNOWN (U)</code>. Mọi phép toán số học hay so sánh với <code>NULL</code> đều cho <code>NULL</code>/<code>UNKNOWN</code> (kể cả <code>NULL + 10 = NULL</code> và <code>NULL = NULL</code> → <code>UNKNOWN</code>).",
        "Quy tắc logic 3 giá trị: <code>TRUE OR U = TRUE</code>, <code>FALSE AND U = FALSE</code>, <code>NOT U = U</code>.",
        "<strong>2 bẫy kinh điển</strong>: (1) <code>WHERE length &lt;= 120 OR length &gt; 120</code> vẫn <strong>bỏ sót hàng NULL</strong> (luật loại trừ bên thứ ba không đúng trong SQL); (2) <code>x NOT IN (1, 2, NULL)</code> luôn trả về <strong>0 dòng</strong> → phòng tránh bằng <code>NOT EXISTS</code> hoặc lọc <code>IS NOT NULL</code>.",
        "Kiểm tra và thay thế NULL: dùng <code>IS NULL</code> / <code>IS NOT NULL</code>, <code>COALESCE(a, b, ...)</code>, hoặc so sánh an toàn NULL bằng <code>IS NOT DISTINCT FROM</code> (MySQL dùng <code>&lt;=&gt;</code>).",
        "Không có <code>ORDER BY</code> thì HQT <strong>không đảm bảo thứ tự</strong> dòng. Khi sắp xếp <code>ASC</code>: PostgreSQL/Oracle xếp <code>NULL</code> ở <strong>CUỐI</strong>, còn SQL Server/MySQL/SQLite xếp <code>NULL</code> ở <strong>ĐẦU</strong>. Chuẩn SQL:2003 dùng <code>NULLS FIRST / NULLS LAST</code> (MySQL/T-SQL mô phỏng bằng <code>CASE WHEN x IS NULL THEN 1 ELSE 0 END</code>)."
      ],
      "example": "Trong danh bạ khách hàng, những người chưa cung cấp số điện thoại được lưu là NULL. Nếu bạn tìm khách không thuộc danh sách chặn bằng NOT IN mà danh sách chặn lỡ chứa 1 giá trị NULL, kết quả sẽ trống rỗng!"
    },
    {
      "heading": "5. Truy vấn nhiều bảng & Các phép nối (JOIN)",
      "points": [
        "<strong>Tích Đề-các (Cartesian product)</strong> xảy ra khi quên điều kiện nối hoặc nối <code>n</code> bảng nhưng có ít hơn <code>n - 1</code> điều kiện nối, làm số dòng bùng nổ thành tích số dòng các bảng.",
        "<code>INNER JOIN ... ON</code> tách rõ điều kiện nối khỏi điều kiện lọc (<code>WHERE</code>). <strong>Theta Join</strong> nối theo điều kiện bất đẳng thức hoặc khoảng giá trị (cần đảm bảo các khoảng không chồng lấn và không bị hở).",
        "<strong>OUTER JOIN</strong> (<code>LEFT</code>, <code>RIGHT</code>, <code>FULL</code>) giữ lại các hàng treo (không khớp) và điền <code>NULL</code> cho phía thiếu. Ta có <code>A LEFT JOIN B ≡ B RIGHT JOIN A</code>; MySQL không hỗ trợ <code>FULL OUTER JOIN</code> nên mô phỏng bằng <code>LEFT JOIN UNION RIGHT JOIN</code>.",
        "<strong>Lỗi kinh điển</strong>: đặt điều kiện lọc của bảng bên phải trong <code>WHERE</code> sẽ loại mất các dòng <code>NULL</code> vừa giữ lại, biến <code>LEFT JOIN</code> thành <code>INNER JOIN</code> → phải đặt điều kiện lọc đó trong mệnh đề <code>ON</code>.",
        "Phân biệt cột trùng tên bằng <code>TenBang.TenCot</code>. Khi tự nối (<strong>self-join</strong>) dùng bí danh bảng (biến bộ; lưu ý <strong>Oracle không nhận <code>AS</code></strong> cho bí danh bảng) và điều kiện <code>M1.MaNV &lt; M2.MaNV</code> trên khóa chính để loại ghép chính nó &amp; hoán vị mà không bỏ sót người trùng tên."
      ],
      "example": "Liệt kê tất cả sinh viên kèm số môn đăng ký kỳ này: dùng LEFT JOIN giữa SinhVien và DangKy. Nếu lọc kỳ học ở WHERE thì sinh viên chưa đăng ký môn nào sẽ biến mất; phải đặt điều kiện kỳ học ngay trong ON."
    },
    {
      "heading": "6. Phép toán tập hợp (UNION, INTERSECT, EXCEPT)",
      "points": [
        "Các truy vấn thành phần phải <strong>tương thích hợp</strong>: cùng số lượng cột và kiểu dữ liệu tương thích theo từng vị trí; <strong>tên cột kết quả</strong> luôn lấy từ truy vấn đầu tiên.",
        "<code>UNION</code> tự động khử các dòng trùng lặp (tốn chi phí sắp xếp/băm), trong khi <code>UNION ALL</code> giữ nguyên mọi dòng trùng và <strong>nhanh hơn</strong> đáng kể.",
        "<code>INTERSECT</code> lấy các dòng xuất hiện ở cả hai tập kết quả; <code>EXCEPT</code> (Oracle gọi là <code>MINUS</code>) lấy các dòng thuộc tập thứ nhất nhưng không thuộc tập thứ hai — phép <code>EXCEPT</code> <strong>không có tính giao hoán</strong>.",
        "Phân biệt <code>OR</code> và <code>UNION</code>: hai truy vấn nối bằng <code>UNION</code> ngầm thực hiện <code>DISTINCT</code> (khử trùng), nên kết quả có thể ít dòng hơn so với dùng điều kiện <code>OR</code> trên cùng một bảng nếu bảng có dòng trùng."
      ],
      "example": "Gộp danh sách email khách mua hàng tại cửa hàng và khách mua online: dùng UNION để mỗi email chỉ nhận 1 thư quảng cáo (không bị gửi trùng), hoặc dùng UNION ALL nếu muốn thống kê tổng số lượt giao dịch."
    }
  ],
  "questions": [
    {
      "id": "ch7_q1",
      "q": "Ngôn ngữ SQL có nguồn gốc từ hệ thống tiền thân nào được phát triển tại IBM vào thập niên 1970?",
      "options": [
        "SEQUEL",
        "QUEL",
        "Datalog",
        "QBE"
      ],
      "answer": 0,
      "explain": "SQL bắt nguồn từ SEQUEL (Structured English Query Language) do IBM phát triển trong thập niên 1970 cho dự án System R."
    },
    {
      "id": "ch7_q2",
      "q": "Vì sao SQL được xếp vào nhóm ngôn ngữ khai báo (declarative)?",
      "options": [
        "Vì người dùng phải viết rõ từng vòng lặp duyệt đĩa cứng",
        "Vì SQL bắt buộc khai báo kiểu biến trước khi biên dịch sang mã máy",
        "Vì người dùng chỉ mô tả kết quả cần lấy, còn HQT tự chọn chiến lược thực thi",
        "Vì SQL không hỗ trợ các điều kiện lọc dữ liệu"
      ],
      "answer": 2,
      "explain": "Trong ngôn ngữ khai báo như SQL, lập trình viên chỉ nêu 'lấy cái gì', còn bộ tối ưu truy vấn của HQT tự quyết định 'lấy như thế nào'."
    },
    {
      "id": "ch7_q3",
      "q": "Phiên bản chuẩn SQL nào đánh dấu bước bổ sung hàm cửa sổ (window functions)?",
      "options": [
        "SQL-86",
        "SQL:2003",
        "SQL-92",
        "SQL:2016"
      ],
      "answer": 1,
      "explain": "SQL:2003 giới thiệu window functions (OVER, PARTITION BY...). SQL:1999 thêm đệ quy/trigger, SQL:2016 thêm JSON, SQL:2023 thêm SQL/PGQ."
    },
    {
      "id": "ch7_q4",
      "q": "Chuẩn SQL:2023 nổi bật với tính năng mới nào sau đây?",
      "options": [
        "Lần đầu chuẩn hóa câu lệnh SELECT cơ bản",
        "Thay thế hoàn toàn ngôn ngữ DCL bằng XML",
        "Lần đầu giới thiệu mệnh đề INNER JOIN",
        "Bổ sung truy vấn đồ thị thuộc tính SQL/PGQ"
      ],
      "answer": 3,
      "explain": "SQL:2023 bổ sung SQL/PGQ (Property Graph Queries) cho phép truy vấn dữ liệu dạng đồ thị ngay trên CSDL quan hệ."
    },
    {
      "id": "ch7_q5",
      "q": "Nhóm lệnh con nào của SQL chuyên dùng để truy vấn dữ liệu (như SELECT)?",
      "options": [
        "TCL (Transaction Control Language)",
        "DDL (Data Definition Language)",
        "DQL (Data Query Language)",
        "DCL (Data Control Language)"
      ],
      "answer": 2,
      "explain": "5 ngôn ngữ con gồm DQL (SELECT), DML (INSERT/UPDATE/DELETE), DDL (CREATE/ALTER/DROP), TCL (COMMIT/ROLLBACK) và DCL (GRANT/REVOKE)."
    },
    {
      "id": "ch7_q6",
      "q": "Cặp ghép nào sau đây đúng giữa Hệ quản trị CSDL và phương ngữ SQL tương ứng?",
      "options": [
        "PostgreSQL — PL/pgSQL",
        "SQL Server — PL/SQL",
        "Oracle — T-SQL",
        "MySQL — T-SQL"
      ],
      "answer": 0,
      "explain": "T-SQL thuộc SQL Server, PL/SQL thuộc Oracle, PL/pgSQL thuộc PostgreSQL và SQL/PSM được dùng trong MySQL."
    },
    {
      "id": "ch7_q7",
      "q": "Nhận định nào sau đây ĐÚNG về mối quan hệ giữa các phương ngữ SQL và chuẩn ANSI/ISO?",
      "options": [
        "Mọi phương ngữ đều là tập con hoàn toàn của chuẩn SQL",
        "Mỗi phương ngữ đều là siêu tập hoàn toàn chứa 100% chuẩn SQL",
        "Các phương ngữ hoàn toàn tương thích 100% nên không cần sửa code khi chuyển HQT",
        "Chuẩn SQL và các phương ngữ chỉ giao nhau: mỗi hệ thiếu một số tính năng chuẩn và tự thêm phần mở rộng riêng"
      ],
      "answer": 3,
      "explain": "Không có phương ngữ nào là siêu tập hoàn toàn của chuẩn ANSI/ISO; chúng giao nhau với chuẩn ở phần cốt lõi nhưng khác biệt ở nhiều chi tiết."
    },
    {
      "id": "ch7_q8",
      "q": "Cú pháp nào sau đây là cú pháp CHUẨN SQL để giới hạn chỉ lấy 10 dòng đầu tiên?",
      "options": [
        "SELECT TOP 10 * FROM SanPham;",
        "SELECT * FROM SanPham FETCH FIRST 10 ROWS ONLY;",
        "SELECT * FROM SanPham LIMIT 10;",
        "SELECT * FROM SanPham TAKE 10;"
      ],
      "answer": 1,
      "explain": "FETCH FIRST n ROWS ONLY là cú pháp chuẩn SQL (được Oracle, PostgreSQL hỗ trợ); LIMIT dùng ở MySQL/PG, còn TOP dùng ở T-SQL (SQL Server)."
    },
    {
      "id": "ch7_q9",
      "q": "Trong câu lệnh `SELECT Ten FROM SinhVien WHERE Diem >= 8;`, thành phần `WHERE Diem >= 8` được gọi là gì?",
      "options": [
        "Một từ khóa (keyword)",
        "Một mệnh đề (clause)",
        "Một phép toán tập hợp",
        "Một chỉ mục (index)"
      ],
      "answer": 1,
      "explain": "WHERE là từ khóa (keyword), `WHERE Diem >= 8` là một mệnh đề (clause), và toàn bộ câu hoàn chỉnh là câu lệnh (statement)."
    },
    {
      "id": "ch7_q10",
      "q": "Thứ tự xử lý logic đúng của các mệnh đề trong một câu truy vấn SQL cơ bản là gì?",
      "options": [
        "SELECT → FROM → WHERE → DISTINCT → ORDER BY",
        "FROM → SELECT → WHERE → ORDER BY → DISTINCT",
        "WHERE → FROM → DISTINCT → SELECT → ORDER BY",
        "FROM → WHERE → SELECT → DISTINCT → ORDER BY"
      ],
      "answer": 3,
      "explain": "HQT xử lý logic theo thứ tự: 1. FROM → 2. WHERE → 3. SELECT → 4. DISTINCT → 5. ORDER BY."
    },
    {
      "id": "ch7_q11",
      "q": "Câu lệnh `SELECT Luong * 12 AS ThuNhapNam FROM NhanVien WHERE ThuNhapNam > 200;` thường bị báo lỗi vì lý do gì?",
      "options": [
        "Mệnh đề WHERE được xử lý trước SELECT nên bí danh ThuNhapNam chưa tồn tại",
        "Không được nhân cột số với hằng số trong SELECT",
        "Thiếu dấu ngoặc kép quanh ThuNhapNam",
        "Từ khóa AS không được dùng cho cột tính toán"
      ],
      "answer": 0,
      "explain": "Do WHERE chạy trước SELECT trong thứ tự xử lý logic, bí danh cột đặt ở SELECT chưa được định nghĩa tại bước WHERE."
    },
    {
      "id": "ch7_q12",
      "q": "Có thể sử dụng bí danh cột đặt trong SELECT ở mệnh đề ORDER BY không?",
      "options": [
        "Chỉ dùng được khi có từ khóa DISTINCT",
        "Không, vì ORDER BY chạy trước SELECT",
        "Có, vì ORDER BY được xử lý sau SELECT",
        "Chỉ dùng được trong SQLite"
      ],
      "answer": 2,
      "explain": "ORDER BY nằm ở bước cuối (sau SELECT và DISTINCT), nên có thể tham chiếu trực tiếp đến bí danh cột đã định nghĩa trong SELECT."
    },
    {
      "id": "ch7_q13",
      "q": "Vì sao nên tránh dùng `SELECT *` trong mã nguồn sản phẩm thực tế?",
      "options": [
        "Vì `SELECT *` không thể kết hợp với mệnh đề WHERE",
        "Vì chuẩn SQL đã loại bỏ ký tự `*` từ năm 1992",
        "Vì `SELECT *` tự động loại bỏ các dòng có giá trị NULL",
        "Vì dễ gây truyền thừa dữ liệu không cần thiết và làm hỏng ứng dụng khi cấu trúc bảng thay đổi"
      ],
      "answer": 3,
      "explain": "SELECT * lấy thừa cột (tốn băng thông, khó dùng covering index) và dễ làm lỗi code phụ thuộc thứ tự/danh sách cột khi bảng thêm hoặc sửa cột."
    },
    {
      "id": "ch7_q14",
      "q": "Trong chuẩn SQL, cặp dấu nào dùng để bao quanh bí danh cột có chứa khoảng trắng (ví dụ: Ho Ten)?",
      "options": [
        "Nháy đơn `'Ho Ten'`",
        "Nháy kép `\"Ho Ten\"`",
        "Dấu ngoặc nhọn `{Ho Ten}`",
        "Dấu phần trăm `%Ho Ten%`"
      ],
      "answer": 1,
      "explain": "Chuẩn SQL dùng nháy kép `\"\"` cho định danh (MySQL có thể dùng `` `` ``, T-SQL dùng `[]`). Nháy đơn `''` chỉ dùng cho hằng chuỗi ký tự."
    },
    {
      "id": "ch7_q15",
      "q": "Khi bạn viết `SELECT Gia, Gia * 0.9 AS GiaSauGiam FROM SanPham;`, cột `GiaSauGiam` có được lưu vĩnh viễn vào bảng `SanPham` không?",
      "options": [
        "Có, bảng SanPham tự động thêm một cột mới",
        "Có, nhưng chỉ khi chạy lệnh COMMIT sau đó",
        "Không, cột tính toán chỉ tồn tại trong tập kết quả trả về",
        "Không, trừ khi dùng thêm từ khóa DISTINCT"
      ],
      "answer": 2,
      "explain": "Cột tính toán trong SELECT chỉ được sinh ra tạm thời cho bảng kết quả truy vấn, không làm thay đổi cấu trúc hay dữ liệu lưu trữ của bảng gốc."
    },
    {
      "id": "ch7_q16",
      "q": "Giả sử cột `PhongBan` có 5 dòng với giá trị: `'IT'`, `'IT'`, `NULL`, `NULL`, `'HR'`. Câu lệnh `SELECT DISTINCT PhongBan FROM NhanVien;` trả về bao nhiêu dòng?",
      "options": [
        "3 dòng",
        "2 dòng",
        "4 dòng",
        "5 dòng"
      ],
      "answer": 0,
      "explain": "DISTINCT coi các giá trị NULL là trùng nhau nên chỉ giữ lại đúng 1 NULL, cùng với 'IT' và 'HR' thành 3 dòng."
    },
    {
      "id": "ch7_q17",
      "q": "Mệnh đề `WHERE` giữ lại các dòng mà biểu thức điều kiện đánh giá thành giá trị nào?",
      "options": [
        "Chỉ TRUE",
        "TRUE và UNKNOWN",
        "Mọi giá trị khác FALSE",
        "Chỉ TRUE và NULL"
      ],
      "answer": 0,
      "explain": "WHERE chỉ giữ lại các dòng cho kết quả TRUE; cả FALSE lẫn UNKNOWN đều bị loại bỏ."
    },
    {
      "id": "ch7_q18",
      "q": "Toán tử so sánh 'khác nhau' theo chuẩn ANSI SQL là ký hiệu nào?",
      "options": [
        "!=",
        "~=",
        "<>",
        "!=="
      ],
      "answer": 2,
      "explain": "Toán tử `<>` là ký hiệu chuẩn ANSI SQL; `!=` là bí danh phổ biến được hầu hết các HQT hỗ trợ thêm."
    },
    {
      "id": "ch7_q19",
      "q": "Biểu thức `WHERE Tuoi BETWEEN 18 AND 25` tương đương với điều kiện nào sau đây?",
      "options": [
        "Tuoi > 18 AND Tuoi < 25",
        "Tuoi >= 18 AND Tuoi <= 25",
        "Tuoi >= 18 AND Tuoi < 25",
        "Tuoi > 18 AND Tuoi <= 25"
      ],
      "answer": 1,
      "explain": "BETWEEN a AND b trong SQL là khoảng đóng, bao gồm cả hai đầu mút a và b."
    },
    {
      "id": "ch7_q20",
      "q": "Trong toán tử `LIKE`, ký tự đại diện `_` (gạch dưới) có ý nghĩa gì?",
      "options": [
        "Khớp 0 hoặc nhiều ký tự bất kỳ",
        "Khớp dấu khoảng trắng",
        "Khớp đúng 1 chữ số từ 0 đến 9",
        "Khớp đúng 1 ký tự bất kỳ"
      ],
      "answer": 3,
      "explain": "Trong LIKE, `%` đại diện cho 0 hoặc nhiều ký tự bất kỳ, còn `_` đại diện cho đúng 1 ký tự bất kỳ."
    },
    {
      "id": "ch7_q21",
      "q": "Để tìm các dòng mà cột `GhiChu` chứa đúng ký tự phần trăm `%` (ví dụ `'Giam 20%'`), ta nên viết thế nào theo chuẩn SQL?",
      "options": [
        "WHERE GhiChu LIKE '%%%'",
        "WHERE GhiChu LIKE '%[%]%'",
        "WHERE GhiChu LIKE '%\\%' ESCAPE '\\'",
        "WHERE GhiChu LIKE '%_%'"
      ],
      "answer": 2,
      "explain": "Dùng mệnh đề ESCAPE để chỉ định ký tự thoát (ví dụ `\\`), giúp SQL hiểu `\\%` là ký tự `%` thật chứ không phải ký tự đại diện."
    },
    {
      "id": "ch7_q22",
      "q": "Vì sao mẫu tìm kiếm `WHERE Ten LIKE '%An'` thường chậm trên bảng lớn có chỉ mục B-tree trên cột `Ten`?",
      "options": [
        "Vì ký tự `%` đứng ở đầu mẫu khiến HQT không thể tìm kiếm theo thứ tự tiền tố trên B-tree index",
        "Vì LIKE không hỗ trợ chữ in hoa",
        "Vì B-tree chỉ đánh chỉ mục cho cột số nguyên",
        "Vì `%` luôn bắt buộc quét toàn bộ CSDL kể cả bảng khác"
      ],
      "answer": 0,
      "explain": "Chỉ mục B-tree sắp xếp chuỗi theo thứ tự từ trái sang phải; mẫu bắt đầu bằng `%` không xác định được tiền tố nên không tận dụng được B-tree index."
    },
    {
      "id": "ch7_q23",
      "q": "Ký pháp `WHERE Ten LIKE '[SG]%'` (bắt đầu bằng chữ S hoặc G) có đặc điểm gì?",
      "options": [
        "Là cú pháp chuẩn ANSI SQL hoạt động giống nhau trên mọi HQT",
        "Chỉ dùng được khi có mệnh đề ESCAPE",
        "Chỉ hoạt động trong Oracle",
        "Là phần mở rộng đặc thù của T-SQL (SQL Server), không phải chuẩn chung"
      ],
      "answer": 3,
      "explain": "Dấu ngoặc vuông chọn tập ký tự `[SG]` trong LIKE là tính năng mở rộng của T-SQL (SQL Server), không có trong chuẩn SQL."
    },
    {
      "id": "ch7_q24",
      "q": "Trong SQL, việc toán tử `LIKE` có phân biệt chữ hoa/chữ thường hay không phụ thuộc chủ yếu vào yếu tố nào?",
      "options": [
        "Số lượng dòng trong bảng",
        "Thiết lập collation (quy tắc so sánh ký tự) của cột hoặc CSDL",
        "Độ dài chuỗi tìm kiếm",
        "Có dùng SELECT DISTINCT hay không"
      ],
      "answer": 1,
      "explain": "Collation quy định cách so sánh và sắp xếp chuỗi (ví dụ case-sensitive vs case-insensitive)."
    },
    {
      "id": "ch7_q25",
      "q": "Định dạng ngày tháng nào được khuyến nghị sử dụng trong SQL để tránh mơ hồ giữa ngày và tháng?",
      "options": [
        "DD/MM/YYYY như '03/04/2026'",
        "Chuẩn ISO 8601 `YYYY-MM-DD` như `'2026-04-03'`",
        "MM/DD/YYYY như '04/03/2026'",
        "DD-MM-YY như '03-04-26'"
      ],
      "answer": 1,
      "explain": "Định dạng ISO 8601 (`YYYY-MM-DD`) không phụ thuộc thiết lập vùng miền và giúp tránh hiểu nhầm kiểu 03/04 là ngày 3/4 hay 4/3."
    },
    {
      "id": "ch7_q26",
      "q": "Cách lọc an toàn nhất để lấy mọi giao dịch có cột `ThoiGian` (kiểu `TIMESTAMP`) diễn ra trong ngày 05/10/2026 là gì?",
      "options": [
        "WHERE ThoiGian BETWEEN '2026-10-05 00:00' AND '2026-10-05 23:59'",
        "WHERE ThoiGian > '2026-10-05 00:00' AND ThoiGian <= '2026-10-05 23:59:59'",
        "WHERE ThoiGian = '2026-10-05'",
        "WHERE ThoiGian >= '2026-10-05 00:00' AND ThoiGian < '2026-10-06 00:00'"
      ],
      "answer": 3,
      "explain": "Khoảng nửa mở `>= '2026-10-05 00:00' AND < '2026-10-06 00:00'` bao trọn mọi giây lẻ và phân số giây (như 23:59:59.999) mà không bị sót."
    },
    {
      "id": "ch7_q27",
      "q": "Trong SQL, biểu thức `NULL + 10` và biểu thức `NULL = NULL` lần lượt trả về kết quả gì?",
      "options": [
        "NULL và UNKNOWN",
        "0 và FALSE",
        "10 và TRUE",
        "NULL và TRUE"
      ],
      "answer": 0,
      "explain": "Mọi phép toán số học với NULL đều cho NULL, và mọi phép so sánh thông thường (`=`, `<>`, `<`, `>`) với NULL đều cho UNKNOWN."
    },
    {
      "id": "ch7_q28",
      "q": "Theo bảng chân trị logic 3 giá trị của SQL, kết quả của `TRUE OR UNKNOWN` và `FALSE AND UNKNOWN` lần lượt là gì?",
      "options": [
        "UNKNOWN và UNKNOWN",
        "TRUE và UNKNOWN",
        "TRUE và FALSE",
        "UNKNOWN và FALSE"
      ],
      "answer": 2,
      "explain": "Vì TRUE OR bất kỳ cái gì cũng là TRUE, và FALSE AND bất kỳ cái gì cũng là FALSE, nên kết quả lần lượt là TRUE và FALSE."
    },
    {
      "id": "ch7_q29",
      "q": "Trong logic 3 giá trị của SQL, giá trị của biểu thức `NOT UNKNOWN` là gì?",
      "options": [
        "TRUE",
        "FALSE",
        "Báo lỗi cú pháp",
        "UNKNOWN"
      ],
      "answer": 3,
      "explain": "Phủ định của 'không biết' vẫn là 'không biết', nên `NOT UNKNOWN` cho kết quả `UNKNOWN`."
    },
    {
      "id": "ch7_q30",
      "q": "Câu lệnh `SELECT * FROM Phim WHERE ThoiLuong <= 120 OR ThoiLuong > 120;` có trả về toàn bộ các dòng của bảng `Phim` không?",
      "options": [
        "Có, luôn trả về 100% các dòng",
        "Không, nó sẽ bỏ sót các dòng có `ThoiLuong IS NULL`",
        "Không, nó sẽ bỏ sót các dòng có `ThoiLuong = 120`",
        "Chỉ trả về các dòng có `ThoiLuong IS NULL`"
      ],
      "answer": 1,
      "explain": "Khi ThoiLuong là NULL, cả hai vế đều thành UNKNOWN, và `UNKNOWN OR UNKNOWN = UNKNOWN` nên bị WHERE loại bỏ (luật loại trừ bên thứ ba không đúng trong SQL)."
    },
    {
      "id": "ch7_q31",
      "q": "Điều gì xảy ra khi chạy `SELECT Ten FROM NV WHERE MaPB NOT IN (SELECT MaPB FROM PB_DongCua);` nếu truy vấn con có chứa ít nhất một giá trị `NULL`?",
      "options": [
        "Bỏ qua giá trị NULL và lọc bình thường các mã còn lại",
        "Trả về toàn bộ bảng NV",
        "Luôn trả về 0 dòng",
        "Tự động thay NULL bằng 0"
      ],
      "answer": 2,
      "explain": "`x NOT IN (a, NULL)` tương đương `x <> a AND x <> NULL`, mà `x <> NULL` là UNKNOWN → kết quả chỉ có thể là FALSE hoặc UNKNOWN nên không có dòng nào qua được WHERE."
    },
    {
      "id": "ch7_q32",
      "q": "Cách nào sau đây giúp phòng tránh bẫy `NOT IN` gặp `NULL`?",
      "options": [
        "Thay `NOT IN` bằng `NOT EXISTS` hoặc lọc `IS NOT NULL` trong truy vấn con",
        "Thêm `DISTINCT` vào truy vấn ngoài",
        "Đổi `NOT IN` thành `<> ALL` mà không lọc NULL",
        "Thêm `ORDER BY` ở cuối câu lệnh"
      ],
      "answer": 0,
      "explain": "`NOT EXISTS` không bị ảnh hưởng bởi NULL, hoặc lọc bỏ NULL bằng `WHERE MaPB IS NOT NULL` trong truy vấn con trước khi dùng `NOT IN`."
    },
    {
      "id": "ch7_q33",
      "q": "Hàm chuẩn SQL nào trả về giá trị đầu tiên khác `NULL` trong danh sách các đối số?",
      "options": [
        "COALESCE()",
        "IFNULL_ALL()",
        "ISNULL_FIRST()",
        "NOTNULL()"
      ],
      "answer": 0,
      "explain": "`COALESCE(a, b, c, ...)` là hàm chuẩn SQL trả về đối số đầu tiên khác NULL."
    },
    {
      "id": "ch7_q34",
      "q": "Toán tử so sánh an toàn với NULL (coi `NULL` bằng `NULL` là `TRUE`) trong chuẩn SQL và trong MySQL lần lượt là gì?",
      "options": [
        "`EQUALS NULL` và `~=`",
        "`==` và `===`",
        "`IS NOT DISTINCT FROM` và `<=>`",
        "`IS SAME` và `<>`"
      ],
      "answer": 2,
      "explain": "Chuẩn SQL dùng `IS NOT DISTINCT FROM` (ví dụ `a IS NOT DISTINCT FROM b`), còn MySQL cung cấp toán tử ngắn gọn `<=>`."
    },
    {
      "id": "ch7_q35",
      "q": "Nếu một câu truy vấn `SELECT` KHÔNG có mệnh đề `ORDER BY`, thứ tự các dòng trả về được đảm bảo như thế nào?",
      "options": [
        "Luôn tăng dần theo khóa chính",
        "Không có sự đảm bảo nào về thứ tự dòng",
        "Luôn đúng theo thứ tự lúc INSERT",
        "Luôn giảm dần theo cột đầu tiên"
      ],
      "answer": 1,
      "explain": "Quan hệ là tập hợp không có thứ tự; nếu không có ORDER BY, HQT có thể trả về dòng theo bất kỳ thứ tự nào phụ thuộc kế hoạch thực thi."
    },
    {
      "id": "ch7_q36",
      "q": "Khi sắp xếp tăng dần (`ORDER BY Diem ASC`) mà không chỉ rõ vị trí NULL, các HQT xếp `NULL` ở đâu?",
      "options": [
        "Tất cả các HQT đều xếp NULL ở cuối",
        "Tất cả các HQT đều xếp NULL ở đầu",
        "PostgreSQL và MySQL xếp NULL ở ĐẦU; Oracle và SQL Server xếp NULL ở CUỐI",
        "PostgreSQL và Oracle xếp NULL ở CUỐI; SQL Server, MySQL và SQLite xếp NULL ở ĐẦU"
      ],
      "answer": 3,
      "explain": "PostgreSQL/Oracle coi NULL lớn hơn mọi giá trị (đứng cuối khi ASC), trong khi SQL Server/MySQL/SQLite xếp NULL ở đầu khi ASC."
    },
    {
      "id": "ch7_q37",
      "q": "Trong T-SQL (SQL Server) hoặc MySQL vốn không hỗ trợ `NULLS LAST`, làm sao để sắp xếp cột `Diem` tăng dần nhưng đẩy các dòng `NULL` xuống cuối?",
      "options": [
        "ORDER BY Diem ASC, NULL LAST",
        "ORDER BY COALESCE(Diem, 0) ASC",
        "ORDER BY CASE WHEN Diem IS NULL THEN 1 ELSE 0 END, Diem ASC",
        "ORDER BY Diem ASC WHERE Diem IS NOT NULL"
      ],
      "answer": 2,
      "explain": "Biểu thức `CASE WHEN Diem IS NULL THEN 1 ELSE 0 END` gán 0 cho giá trị hợp lệ và 1 cho NULL, đẩy toàn bộ NULL xuống cuối trước khi xếp `Diem ASC`."
    },
    {
      "id": "ch7_q38",
      "q": "Khi nối 4 bảng trong cùng một câu truy vấn mà bạn chỉ viết 2 điều kiện nối, hiện tượng gì dễ xảy ra?",
      "options": [
        "Xảy ra tích Đề-các (Cartesian product) làm bùng nổ số dòng sai lệch",
        "Kết quả luôn rỗng",
        "HQT tự động xóa bớt 1 bảng",
        "Kết quả tự động được khử trùng bằng DISTINCT"
      ],
      "answer": 0,
      "explain": "Để nối `n` bảng liên thông không tạo tích Đề-các, cần tối thiểu `n - 1` điều kiện nối (với 4 bảng cần ít nhất 3 điều kiện nối)."
    },
    {
      "id": "ch7_q39",
      "q": "Ưu điểm chính của việc dùng `A INNER JOIN B ON A.id = B.id` thay vì viết nối trong `WHERE` là gì?",
      "options": [
        "Luôn chạy nhanh gấp đôi",
        "Tự động giữ lại các dòng không khớp",
        "Không cần chỉ định tên bảng khi trùng tên cột",
        "Tách biệt rõ ràng điều kiện nối bảng (ON) khỏi điều kiện lọc dữ liệu (WHERE), dễ đọc và tránh quên điều kiện nối"
      ],
      "answer": 3,
      "explain": "Cú pháp JOIN ... ON tách bạch điều kiện kết nối và điều kiện lọc, giảm nguy cơ vô tình tạo tích Đề-các và dễ chuyển sang OUTER JOIN."
    },
    {
      "id": "ch7_q40",
      "q": "Khi thực hiện Theta Join theo khoảng (ví dụ nối cột `Diem` với bảng `XepLoai(TuDiem, DenDiem)`), cần lưu ý điều gì về các khoảng trong bảng `XepLoai`?",
      "options": [
        "Mọi khoảng phải có độ rộng bằng nhau",
        "Các khoảng phải không chồng lấn nhau và không bị hở khoảng trống",
        "Không được dùng toán tử `>=` hoặc `<` trong ON",
        "Bảng XepLoai chỉ được có tối đa 3 dòng"
      ],
      "answer": 1,
      "explain": "Nếu các khoảng chồng lấn, 1 dòng có thể khớp nhiều lần (nhân bản dòng); nếu bị hở, một số giá trị sẽ không khớp khoảng nào."
    },
    {
      "id": "ch7_q41",
      "q": "Phép nối nào sau đây tương đương về mặt kết quả với `A LEFT JOIN B ON A.id = B.id`?",
      "options": [
        "A RIGHT JOIN B ON A.id = B.id",
        "B RIGHT JOIN A ON A.id = B.id",
        "A FULL OUTER JOIN B ON A.id = B.id",
        "B LEFT JOIN A ON A.id = B.id"
      ],
      "answer": 1,
      "explain": "Giữ toàn bộ bảng A ở bên trái (`A LEFT JOIN B`) tương đương với giữ toàn bộ bảng A khi đặt ở bên phải (`B RIGHT JOIN A`)."
    },
    {
      "id": "ch7_q42",
      "q": "Trong MySQL (không hỗ trợ cú pháp `FULL OUTER JOIN`), ta mô phỏng `A FULL OUTER JOIN B` bằng cách nào?",
      "options": [
        "A INNER JOIN B UNION A CROSS JOIN B",
        "A NATURAL JOIN B",
        "A LEFT JOIN B INTERSECT A RIGHT JOIN B",
        "(A LEFT JOIN B ON ...) UNION (A RIGHT JOIN B ON ...)"
      ],
      "answer": 3,
      "explain": "Kết hợp `LEFT JOIN` và `RIGHT JOIN` bằng toán tử `UNION` (khử trùng các dòng khớp chung) sẽ cho đúng kết quả `FULL OUTER JOIN`."
    },
    {
      "id": "ch7_q43",
      "q": "Xét câu lệnh: `SELECT SV.Ten, DK.MaMH FROM SinhVien SV LEFT JOIN DangKy DK ON SV.MaSV = DK.MaSV WHERE DK.HocKy = '2026A';`. Lỗi kinh điển ở đây là gì?",
      "options": [
        "Đặt điều kiện lọc bảng bên phải (`DK.HocKy = '2026A'`) trong WHERE sẽ loại bỏ các dòng NULL, biến LEFT JOIN thành INNER JOIN",
        "Không được dùng bí danh bảng SV và DK",
        "Thiếu dấu ngoặc đơn quanh điều kiện ON",
        "LEFT JOIN không thể chọn cột từ bảng bên phải"
      ],
      "answer": 0,
      "explain": "Với sinh viên chưa đăng ký, `DK.HocKy` là NULL nên `WHERE DK.HocKy = '2026A'` loại mất họ. Cần chuyển `AND DK.HocKy = '2026A'` vào trong mệnh đề `ON`."
    },
    {
      "id": "ch7_q44",
      "q": "Khi truy vấn trên hai bảng `SinhVien` và `Lop` đều có cột tên là `Ten`, bạn phải viết thế nào trong `SELECT` để tránh lỗi mơ hồ (ambiguous column)?",
      "options": [
        "Viết `SELECT Ten, Ten`",
        "Dùng `SELECT DISTINCT Ten`",
        "Ghi rõ tiền tố tên bảng hoặc bí danh bảng như `SinhVien.Ten, Lop.Ten`",
        "Đặt `Ten` trong dấu ngoặc kép"
      ],
      "answer": 2,
      "explain": "Khi nhiều bảng có thuộc tính trùng tên, phải định danh rõ bằng cú pháp `TenBang.TenCot` (hoặc `BiDanh.TenCot`)."
    },
    {
      "id": "ch7_q45",
      "q": "Khi đặt bí danh cho bảng (biến bộ / tuple variable) trong mệnh đề `FROM`, lưu ý đặc biệt nào áp dụng cho Oracle?",
      "options": [
        "Oracle bắt buộc phải có từ khóa `AS` trước bí danh bảng",
        "Oracle chỉ cho phép bí danh bảng dài 1 ký tự",
        "Oracle không cho phép tự nối bảng (self-join)",
        "Oracle KHÔNG chấp nhận từ khóa `AS` cho bí danh bảng (chỉ viết `FROM NhanVien NV`)"
      ],
      "answer": 3,
      "explain": "Trong Oracle, từ khóa `AS` dùng được cho bí danh cột nhưng bị báo lỗi nếu dùng cho bí danh bảng; viết `FROM NhanVien NV` hoạt động trên mọi HQT."
    },
    {
      "id": "ch7_q46",
      "q": "Khi tự nối bảng `NhanVien` (bí danh `M1`, `M2`) để tìm các cặp nhân viên làm cùng phòng ban, vì sao nên dùng điều kiện `M1.MaNV < M2.MaNV` trên khóa chính thay vì `M1.Ten < M2.Ten`?",
      "options": [
        "Vì SQL không so sánh được chuỗi ký tự bằng dấu `<`",
        "Vì `M1.MaNV < M2.MaNV` vừa loại được ghép với chính mình và cặp hoán vị (A,B)-(B,A), vừa không bỏ sót hai nhân viên khác nhau bị trùng tên",
        "Vì khóa chính luôn là kiểu chuỗi",
        "Vì `M1.Ten < M2.Ten` sẽ tạo ra tích Đề-các"
      ],
      "answer": 1,
      "explain": "Nếu hai nhân viên khác nhau có cùng tên (`M1.Ten = M2.Ten`), điều kiện `M1.Ten < M2.Ten` sẽ bỏ sót họ; dùng khóa chính duy nhất `M1.MaNV < M2.MaNV` đảm bảo chính xác tuyệt đối."
    },
    {
      "id": "ch7_q47",
      "q": "Sự khác biệt chính giữa `UNION` và `UNION ALL` là gì?",
      "options": [
        "`UNION` giữ lại dòng trùng, còn `UNION ALL` khử trùng",
        "`UNION ALL` không yêu cầu cùng số lượng cột",
        "`UNION` tự động khử dòng trùng, còn `UNION ALL` giữ nguyên mọi dòng trùng và thường chạy nhanh hơn",
        "`UNION` chỉ dùng được cho 2 bảng khác nhau"
      ],
      "answer": 2,
      "explain": "`UNION` thực hiện khử trùng (tương tự DISTINCT) nên tốn thêm bước sắp xếp/băm; `UNION ALL` nối thẳng hai tập kết quả nên nhanh hơn."
    },
    {
      "id": "ch7_q48",
      "q": "Trong một truy vấn dùng phép toán tập hợp `UNION` (hoặc `INTERSECT`, `EXCEPT`), tên các cột của bảng kết quả cuối cùng được lấy từ đâu?",
      "options": [
        "Từ câu truy vấn đầu tiên",
        "Từ câu truy vấn con cuối cùng",
        "Tự động ghép tên cột của cả hai câu truy vấn",
        "HQT tự đặt là Col1, Col2, ..."
      ],
      "answer": 0,
      "explain": "Theo chuẩn SQL, tên cột của kết quả phép toán tập hợp luôn được lấy từ danh sách SELECT của truy vấn đầu tiên."
    },
    {
      "id": "ch7_q49",
      "q": "Phép hiệu tập hợp `EXCEPT` trong chuẩn SQL có tên gọi khác là gì trong Oracle, và nó có tính giao hoán không?",
      "options": [
        "Gọi là `MINUS` và KHÔNG có tính giao hoán (`A EXCEPT B ≠ B EXCEPT A`)",
        "Gọi là `DIFF` và có tính giao hoán",
        "Gọi là `MINUS` và có tính giao hoán",
        "Gọi là `SUBTRACT` và chỉ dùng cho cột số"
      ],
      "answer": 0,
      "explain": "Oracle dùng từ khóa `MINUS` thay cho `EXCEPT`. Giống phép trừ tập hợp, `A EXCEPT B` nói chung khác `B EXCEPT A`."
    },
    {
      "id": "ch7_q50",
      "q": "Vì sao truy vấn dùng `WHERE A = 1 OR B = 2` và truy vấn dùng `(SELECT ... WHERE A = 1) UNION (SELECT ... WHERE B = 2)` có thể cho số dòng khác nhau?",
      "options": [
        "Vì `OR` không hỗ trợ điều kiện trên 2 cột khác nhau",
        "Vì `UNION` bỏ qua mọi dòng chứa NULL",
        "Vì `UNION` ngầm thực hiện khử trùng (`DISTINCT`) trên kết quả, còn `OR` giữ nguyên các dòng trùng lặp nếu có trong bảng gốc",
        "Vì `OR` luôn trả về ít dòng hơn `UNION`"
      ],
      "answer": 2,
      "explain": "Nếu bảng gốc (hoặc phép chiếu) có các dòng trùng lặp, `UNION` sẽ gộp chúng lại do tính chất khử trùng ngầm, trong khi `OR` giữ nguyên tất cả các dòng thỏa điều kiện."
    }
  ]
});
