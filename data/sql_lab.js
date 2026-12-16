window.CSDL_DATA.sqlLab = {
  schema: {
    name: "QL_SINHVIEN",
    description: "Cơ sở dữ liệu Quản lý Đào tạo chuẩn dùng xuyên suốt các ví dụ và bài tập SQL bên dưới.",
    tables: [
      {
        name: "KHOA",
        columns: [
          { name: "MaKhoa", type: "VARCHAR(10)", key: "PK" },
          { name: "TenKhoa", type: "NVARCHAR(100)", key: "" }
        ],
        sampleRows: [
          ["CNTT", "Công nghệ thông tin"],
          ["KTPM", "Kỹ thuật phần mềm"],
          ["HTTT", "Hệ thống thông tin"]
        ]
      },
      {
        name: "SINHVIEN",
        columns: [
          { name: "MaSV", type: "VARCHAR(10)", key: "PK" },
          { name: "HoTen", type: "NVARCHAR(100)", key: "" },
          { name: "NamSinh", type: "INT", key: "" },
          { name: "GioiTinh", type: "NVARCHAR(10)", key: "" },
          { name: "MaKhoa", type: "VARCHAR(10)", key: "FK" }
        ],
        sampleRows: [
          ["SV01", "Nguyễn Minh Anh", "2004", "Nữ", "CNTT"],
          ["SV02", "Trần Quốc Bảo", "2004", "Nam", "CNTT"],
          ["SV03", "Lê Thu Hà", "2005", "Nữ", "KTPM"],
          ["SV04", "Phạm Gia Huy", "2004", "Nam", "HTTT"]
        ]
      },
      {
        name: "MONHOC",
        columns: [
          { name: "MaMH", type: "VARCHAR(10)", key: "PK" },
          { name: "TenMH", type: "NVARCHAR(100)", key: "" },
          { name: "SoTinChi", type: "INT", key: "" }
        ],
        sampleRows: [
          ["CSDL", "Cơ sở dữ liệu", "3"],
          ["CTDL", "Cấu trúc dữ liệu", "4"],
          ["MMT", "Mạng máy tính", "3"]
        ]
      },
      {
        name: "KETQUA",
        columns: [
          { name: "MaSV", type: "VARCHAR(10)", key: "PK, FK" },
          { name: "MaMH", type: "VARCHAR(10)", key: "PK, FK" },
          { name: "Diem", type: "DECIMAL(4,2)", key: "" }
        ],
        sampleRows: [
          ["SV01", "CSDL", "9.0"],
          ["SV01", "CTDL", "8.5"],
          ["SV02", "CSDL", "7.5"],
          ["SV02", "MMT", "6.0"],
          ["SV03", "CSDL", "8.0"]
        ]
      }
    ]
  },

  theory: [
    {
      id: "sql-ddl",
      tag: "DDL",
      title: "1. Định nghĩa bảng & Ràng buộc toàn vẹn (CREATE, ALTER, DROP)",
      summary: "Nhóm lệnh DDL dùng để tạo, sửa, xóa cấu trúc bảng và khai báo các ràng buộc đảm bảo dữ liệu luôn hợp lệ ngay từ lúc nhập.",
      points: [
        "<code>PRIMARY KEY</code>: Xác định khóa chính (tự động bao hàm <code>NOT NULL</code> và <code>UNIQUE</code>). Khóa chính nhiều cột khai báo ở mức bảng.",
        "<code>FOREIGN KEY ... REFERENCES</code>: Tạo liên kết tham chiếu sang khóa chính của bảng cha; có thể kèm <code>ON DELETE CASCADE</code> hoặc <code>SET NULL</code>.",
        "<code>CHECK</code> &amp; <code>DEFAULT</code>: Giới hạn miền giá trị hợp lệ (vd: điểm từ 0 đến 10) và gán giá trị mặc định khi không nhập.",
        "<code>ALTER TABLE</code>: Thêm cột (<code>ADD</code>), sửa kiểu dữ liệu (<code>MODIFY/ALTER COLUMN</code>) hoặc thêm/xóa ràng buộc mà không mất dữ liệu hiện có."
      ],
      syntax: `-- Tạo bảng kèm khóa chính, khóa ngoại và ràng buộc CHECK
CREATE TABLE SINHVIEN (
    MaSV     VARCHAR(10)   PRIMARY KEY,
    HoTen    NVARCHAR(100) NOT NULL,
    NamSinh  INT           CHECK (NamSinh >= 1990),
    GioiTinh NVARCHAR(10)  DEFAULT N'Nam',
    MaKhoa   VARCHAR(10)   REFERENCES KHOA(MaKhoa)
);

-- Bảng có khóa chính kết hợp (2 cột)
CREATE TABLE KETQUA (
    MaSV  VARCHAR(10),
    MaMH  VARCHAR(10),
    Diem  DECIMAL(4,2) CHECK (Diem BETWEEN 0 AND 10),
    PRIMARY KEY (MaSV, MaMH),
    FOREIGN KEY (MaSV) REFERENCES SINHVIEN(MaSV) ON DELETE CASCADE,
    FOREIGN KEY (MaMH) REFERENCES MONHOC(MaMH)
);

-- Thêm cột mới vào bảng đã có
ALTER TABLE SINHVIEN ADD Email VARCHAR(120) UNIQUE;`,
      tip: "Khi tạo nhiều bảng có khóa ngoại, luôn tạo bảng CHA (vd: KHOA, MONHOC) trước rồi mới tạo bảng CON (SINHVIEN, KETQUA). Khi DROP thì làm ngược lại."
    },
    {
      id: "sql-dml",
      tag: "DML",
      title: "2. Thêm, Sửa, Xóa dữ liệu (INSERT, UPDATE, DELETE)",
      summary: "Nhóm lệnh DML thao tác trực tiếp trên các dòng (bộ) dữ liệu trong bảng.",
      points: [
        "<code>INSERT INTO</code>: Nên luôn ghi rõ danh sách tên cột để tránh lỗi nếu sau này bảng được thêm cột mới.",
        "<code>UPDATE ... SET ... WHERE</code>: Luôn kiểm tra kỹ điều kiện <code>WHERE</code> — quên <code>WHERE</code> sẽ cập nhật <strong>toàn bộ bảng</strong>!",
        "<code>DELETE FROM ... WHERE</code>: Xóa các dòng thỏa điều kiện, ghi log từng dòng nên có thể <code>ROLLBACK</code> và kích hoạt Trigger.",
        "Phân biệt <code>TRUNCATE TABLE</code> (DDL): Xóa sạch toàn bộ dữ liệu cực nhanh, đặt lại bộ đếm tự tăng (IDENTITY/AUTO_INCREMENT) nhưng giữ lại cấu trúc bảng."
      ],
      syntax: `-- Thêm nhiều dòng cùng lúc
INSERT INTO KHOA (MaKhoa, TenKhoa)
VALUES
    ('CNTT', N'Công nghệ thông tin'),
    ('KTPM', N'Kỹ thuật phần mềm');

-- Cập nhật có điều kiện (cộng 0.5 điểm môn CSDL cho SV02)
UPDATE KETQUA
SET Diem = Diem + 0.5
WHERE MaSV = 'SV02' AND MaMH = 'CSDL';

-- Xóa các kết quả thi dưới 4.0
DELETE FROM KETQUA
WHERE Diem < 4.0;`,
      tip: "Mẹo thực chiến: Trước khi chạy UPDATE hoặc DELETE, hãy chạy thử lệnh SELECT với đúng mệnh đề WHERE đó để kiểm tra chính xác những dòng nào sẽ bị tác động."
    },
    {
      id: "sql-dql",
      tag: "DQL",
      title: "3. Truy vấn cơ bản: SELECT, WHERE, NULL & ORDER BY",
      summary: "Nắm vững thứ tự thực thi logic của câu lệnh SELECT giúp bạn viết truy vấn chính xác và tránh các lỗi bí danh (alias) phổ biến.",
      points: [
        "<strong>Thứ tự thực thi chuẩn:</strong> <code>FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT/TOP</code>.",
        "Vì <code>WHERE</code> chạy trước <code>SELECT</code> nên không dùng được bí danh cột trong <code>WHERE</code>, nhưng dùng được trong <code>ORDER BY</code>.",
        "<strong>Xử lý NULL:</strong> Mọi phép so sánh <code>= NULL</code> hay <code>!= NULL</code> đều trả về <code>UNKNOWN</code> (không phải TRUE). Bắt buộc dùng <code>IS NULL</code> hoặc <code>IS NOT NULL</code>.",
        "<strong>Tìm kiếm mẫu chuỗi:</strong> Dùng <code>LIKE</code> với <code>%</code> (0 hoặc nhiều ký tự bất kỳ) và <code>_</code> (đúng 1 ký tự bất kỳ)."
      ],
      syntax: `-- Lọc sinh viên nữ khoa CNTT, họ 'Nguyễn', sắp xếp theo năm sinh tăng dần
SELECT DISTINCT
    MaSV,
    HoTen AS TenSinhVien,
    (2026 - NamSinh) AS Tuoi
FROM SINHVIEN
WHERE MaKhoa = 'CNTT'
  AND GioiTinh = N'Nữ'
  AND HoTen LIKE N'Nguyễn%'
  AND NamSinh IS NOT NULL
ORDER BY Tuoi DESC, HoTen ASC;`,
      tip: "Trong SQL, hằng chuỗi dùng dấu nháy đơn '...', còn tiền tố N'...' (trong SQL Server) dùng để lưu/so sánh chuỗi Unicode tiếng Việt có dấu."
    },
    {
      id: "sql-join",
      tag: "JOIN",
      title: "4. Phép nối bảng (INNER, LEFT, RIGHT & SELF JOIN)",
      summary: "Kết hợp dữ liệu từ nhiều bảng chuẩn hóa thông qua khóa ngoại và khóa chính.",
      points: [
        "<code>INNER JOIN</code>: Chỉ giữ lại các dòng <strong>khớp nhau ở cả hai bảng</strong>.",
        "<code>LEFT JOIN</code>: Giữ lại <strong>toàn bộ dòng bảng bên trái</strong>; dòng nào không khớp ở bảng phải sẽ điền <code>NULL</code>. Rất hữu ích để tìm đối tượng 'chưa có...' (kèm <code>WHERE right.id IS NULL</code>).",
        "<code>RIGHT JOIN</code> &amp; <code>FULL OUTER JOIN</code>: Giữ toàn bộ bảng phải hoặc cả hai bảng.",
        "<code>SELF JOIN</code>: Nối một bảng với chính nó (dùng 2 bí danh khác nhau) để so sánh các dòng cùng bảng, vd: tìm nhân viên cùng phòng hoặc sinh viên cùng năm sinh."
      ],
      syntax: `-- INNER JOIN: Lấy tên sinh viên, tên môn học và điểm số
SELECT sv.MaSV, sv.HoTen, mh.TenMH, kq.Diem
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
INNER JOIN MONHOC mh ON kq.MaMH = mh.MaMH;

-- LEFT JOIN tìm sinh viên CHƯA thi môn nào (Anti-Join)
SELECT sv.MaSV, sv.HoTen
FROM SINHVIEN sv
LEFT JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.MaSV IS NULL;`,
      tip: "Luôn đặt điều kiện nối trong mệnh đề ON, tránh viết kiểu cũ FROM A, B mà quên WHERE gây ra Tích Descartes (số dòng = |A| × |B|)."
    },
    {
      id: "sql-group",
      tag: "AGGREGATE",
      title: "5. Hàm gom nhóm, GROUP BY & HAVING",
      summary: "Thống kê, đếm, tính trung bình theo từng nhóm dữ liệu và lọc kết quả sau khi gom nhóm.",
      points: [
        "5 hàm kết tập kinh điển: <code>COUNT(*)</code> (đếm cả NULL), <code>COUNT(col)</code> (bỏ qua NULL), <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>.",
        "<strong>Quy tắc vàng GROUP BY:</strong> Mọi cột xuất hiện trong <code>SELECT</code> mà <em>không nằm trong hàm gom nhóm</em> đều bắt buộc phải có mặt trong <code>GROUP BY</code>.",
        "<strong>WHERE vs HAVING:</strong> <code>WHERE</code> lọc từng dòng <em>trước khi</em> gom nhóm (không chứa hàm COUNT/AVG); <code>HAVING</code> lọc từng nhóm <em>sau khi</em> gom nhóm."
      ],
      syntax: `-- Tính điểm trung bình của từng sinh viên, chỉ lấy người có ĐTB >= 8.0
SELECT
    sv.MaSV,
    sv.HoTen,
    COUNT(kq.MaMH) AS SoMonDaThi,
    ROUND(AVG(kq.Diem), 2) AS DiemTB
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.Diem >= 5.0           -- Lọc dòng trước khi gom nhóm
GROUP BY sv.MaSV, sv.HoTen
HAVING AVG(kq.Diem) >= 8.0     -- Lọc nhóm sau khi tính AVG
ORDER BY DiemTB DESC;`,
      tip: "Khi cần đếm số môn đã thi của MỌI sinh viên (kể cả người chưa thi môn nào = 0), hãy dùng LEFT JOIN và COUNT(kq.MaMH) thay vì COUNT(*)."
    },
    {
      id: "sql-subquery",
      tag: "SUBQUERY",
      title: "6. Truy vấn lồng (Subquery), IN, EXISTS & Phép chia",
      summary: "Đặt một câu lệnh SELECT bên trong câu lệnh khác để giải các bài toán so sánh với giá trị trung bình, tìm Max/Min hoặc kiểm tra tồn tại.",
      points: [
        "<strong>Subquery vô hướng (Scalar):</strong> Trả về đúng 1 dòng 1 cột — dùng với <code>=</code>, <code>&gt;</code>, <code>&lt;</code> (vd: <code>WHERE Diem &gt; (SELECT AVG(Diem) ...)</code>).",
        "<strong>Subquery danh sách:</strong> Trả về 1 cột nhiều dòng — dùng với <code>IN</code>, <code>NOT IN</code>, <code>ANY</code>, <code>ALL</code>.",
        "<strong>Bẫy NOT IN gặp NULL:</strong> Nếu subquery của <code>NOT IN</code> trả về dù chỉ 1 giá trị <code>NULL</code>, toàn bộ điều kiện trả về rỗng! Hãy ưu tiên dùng <code>NOT EXISTS</code> để an toàn tuyệt đối.",
        "<strong>Phép chia quan hệ (tất cả):</strong> Tìm sinh viên đã thi <em>tất cả</em> các môn học bằng <code>NOT EXISTS</code> lồng 2 cấp hoặc <code>GROUP BY ... HAVING COUNT(DISTINCT MaMH) = (SELECT COUNT(*) FROM MONHOC)</code>."
      ],
      syntax: `-- Tìm sinh viên có điểm môn CSDL cao hơn điểm trung bình môn CSDL
SELECT sv.MaSV, sv.HoTen, kq.Diem
FROM SINHVIEN sv
JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.MaMH = 'CSDL'
  AND kq.Diem > (
      SELECT AVG(Diem)
      FROM KETQUA
      WHERE MaMH = 'CSDL'
  );

-- Dùng NOT EXISTS an toàn (không dính bẫy NULL)
SELECT sv.MaSV, sv.HoTen
FROM SINHVIEN sv
WHERE NOT EXISTS (
    SELECT 1 FROM KETQUA kq WHERE kq.MaSV = sv.MaSV
);`,
      tip: "Với bài toán 'tìm người học TẤT CẢ các môn', cách dùng GROUP BY + HAVING COUNT(DISTINCT MaMH) = (SELECT COUNT(*) FROM MONHOC) thường ngắn gọn và dễ viết đúng nhất khi đi thi."
    },
    {
      id: "sql-set-case",
      tag: "SET & CASE",
      title: "7. Phép toán tập hợp (UNION, INTERSECT, EXCEPT) & CASE WHEN",
      summary: "Gộp kết quả từ nhiều truy vấn tương thích cột và phân loại dữ liệu linh hoạt bằng biểu thức điều kiện.",
      points: [
        "<strong>Điều kiện tương thích:</strong> Các truy vấn tham gia phép tập hợp phải có <em>cùng số cột</em> và <em>kiểu dữ liệu tương thích</em> theo từng vị trí.",
        "<code>UNION</code> gộp và loại bỏ dòng trùng; <code>UNION ALL</code> giữ nguyên tất cả (nhanh hơn vì không cần sắp xếp khử trùng).",
        "<code>INTERSECT</code> lấy phần giao (có ở cả 2); <code>EXCEPT</code> (hoặc <code>MINUS</code> trên Oracle) lấy phần hiệu (có ở trên nhưng không có ở dưới).",
        "<code>CASE WHEN ... THEN ... ELSE ... END</code> hoạt động như lệnh <code>if / else</code> ngay trong <code>SELECT</code> hoặc <code>ORDER BY</code>."
      ],
      syntax: `-- Phân loại học lực bằng CASE WHEN
SELECT
    sv.MaSV,
    sv.HoTen,
    kq.Diem,
    CASE
        WHEN kq.Diem >= 8.5 THEN N'Giỏi'
        WHEN kq.Diem >= 7.0 THEN N'Khá'
        WHEN kq.Diem >= 5.0 THEN N'Trung bình'
        ELSE N'Chưa đạt'
    END AS XepLoai
FROM SINHVIEN sv
JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.MaMH = 'CSDL';

-- Tìm MaSV vừa thi CSDL vừa thi CTDL bằng INTERSECT
SELECT MaSV FROM KETQUA WHERE MaMH = 'CSDL'
INTERSECT
SELECT MaSV FROM KETQUA WHERE MaMH = 'CTDL';`,
      tip: "Trong MySQL cũ (< 8.0.31) không có INTERSECT/EXCEPT, bạn có thể thay bằng INNER JOIN hoặc NOT EXISTS."
    },
    {
      id: "sql-view-tx",
      tag: "VIEW & TCL",
      title: "8. View, Index & Giao dịch Transaction (COMMIT / ROLLBACK)",
      summary: "Đóng gói truy vấn phức tạp thành bảng ảo (View), tăng tốc tìm kiếm với Index và bảo toàn tính ACID bằng Transaction.",
      points: [
        "<code>CREATE VIEW</code>: Tạo khung nhìn (mức ngoài trong kiến trúc 3 mức), không lưu dữ liệu vật lý mà chạy lại truy vấn mỗi khi gọi — giúp ẩn cột nhạy cảm và tái sử dụng truy vấn.",
        "<code>CREATE INDEX</code>: Tạo chỉ mục B-Tree trên cột hay lọc <code>WHERE</code> hoặc nối <code>JOIN</code> để tăng tốc đọc (đánh đổi tốn thêm dung lượng và chậm ghi một chút).",
        "<code>BEGIN TRANSACTION ... COMMIT / ROLLBACK</code>: Gom nhiều lệnh cập nhật thành một đơn vị nguyên tử (Atomicity); nếu có bước lỗi thì <code>ROLLBACK</code> khôi phục toàn bộ."
      ],
      syntax: `-- Tạo View bảng điểm tổng hợp
CREATE VIEW vw_BangDiem AS
SELECT sv.MaSV, sv.HoTen, mh.TenMH, kq.Diem
FROM SINHVIEN sv
JOIN KETQUA kq ON sv.MaSV = kq.MaSV
JOIN MONHOC mh ON kq.MaMH = mh.MaMH;

-- Tạo chỉ mục tăng tốc tra cứu theo MaKhoa
CREATE INDEX idx_sv_makhoa ON SINHVIEN(MaKhoa);

-- Giao dịch chuyển điểm an toàn (ACID)
BEGIN TRANSACTION;
    UPDATE KETQUA SET Diem = 9.5 WHERE MaSV = 'SV01' AND MaMH = 'CSDL';
    INSERT INTO KETQUA (MaSV, MaMH, Diem) VALUES ('SV04', 'CSDL', 8.0);
COMMIT; -- Nếu phát hiện lỗi thì gọi ROLLBACK;`,
      tip: "Nhớ phân biệt: VIEW thông thường không lưu dữ liệu; còn MATERIALIZED VIEW (PostgreSQL/Oracle) có lưu sẵn kết quả trên đĩa để tăng tốc đọc."
    }
  ],

  examples: [
    {
      id: "ex-01",
      number: 1,
      level: "Cơ bản",
      topic: "SELECT & WHERE",
      title: "Lọc danh sách sinh viên thuộc khoa CNTT",
      problem: "Liệt kê mã sinh viên, họ tên và năm sinh của các sinh viên thuộc khoa 'CNTT', sắp xếp theo họ tên tăng dần.",
      sql: `SELECT MaSV, HoTen, NamSinh
FROM SINHVIEN
WHERE MaKhoa = 'CNTT'
ORDER BY HoTen ASC;`,
      output: {
        columns: ["MaSV", "HoTen", "NamSinh"],
        rows: [
          ["SV01", "Nguyễn Minh Anh", "2004"],
          ["SV02", "Trần Quốc Bảo", "2004"]
        ]
      },
      explanation: "Mệnh đề WHERE MaKhoa = 'CNTT' lọc ra đúng các sinh viên khoa CNTT (SV01 và SV02), sau đó ORDER BY HoTen ASC sắp xếp theo thứ tự bảng chữ cái tăng dần."
    },
    {
      id: "ex-02",
      number: 2,
      level: "Cơ bản",
      topic: "INNER JOIN",
      title: "Xem bảng điểm môn Cơ sở dữ liệu (CSDL)",
      problem: "Hiển thị mã sinh viên, họ tên, tên môn học và điểm của tất cả sinh viên đã thi môn 'CSDL', sắp xếp điểm từ cao xuống thấp.",
      sql: `SELECT sv.MaSV, sv.HoTen, mh.TenMH, kq.Diem
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
INNER JOIN MONHOC mh ON kq.MaMH = mh.MaMH
WHERE kq.MaMH = 'CSDL'
ORDER BY kq.Diem DESC;`,
      output: {
        columns: ["MaSV", "HoTen", "TenMH", "Diem"],
        rows: [
          ["SV01", "Nguyễn Minh Anh", "Cơ sở dữ liệu", "9.0"],
          ["SV03", "Lê Thu Hà", "Cơ sở dữ liệu", "8.0"],
          ["SV02", "Trần Quốc Bảo", "Cơ sở dữ liệu", "7.5"]
        ]
      },
      explanation: "Cần nối 3 bảng SINHVIEN → KETQUA → MONHOC thông qua MaSV và MaMH. Sau khi lọc kq.MaMH = 'CSDL', kết quả được sắp xếp giảm dần theo điểm (DESC)."
    },
    {
      id: "ex-03",
      number: 3,
      level: "Cơ bản",
      topic: "LEFT JOIN",
      title: "Tìm sinh viên chưa có điểm thi môn nào",
      problem: "Liệt kê mã sinh viên và họ tên của những sinh viên chưa từng có bản ghi nào trong bảng KETQUA.",
      sql: `SELECT sv.MaSV, sv.HoTen
FROM SINHVIEN sv
LEFT JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.MaSV IS NULL;`,
      output: {
        columns: ["MaSV", "HoTen"],
        rows: [
          ["SV04", "Phạm Gia Huy"]
        ]
      },
      explanation: "LEFT JOIN giữ lại toàn bộ sinh viên kể cả SV04 (không có bản ghi khớp ở KETQUA nên kq.MaSV mang giá trị NULL). Lọc WHERE kq.MaSV IS NULL sẽ lấy chính xác các sinh viên chưa thi môn nào."
    },
    {
      id: "ex-04",
      number: 4,
      level: "Cơ bản",
      topic: "GROUP BY",
      title: "Đếm số sinh viên theo từng khoa",
      problem: "Thống kê mã khoa, tên khoa và tổng số sinh viên hiện có của từng khoa (kể cả khoa có 0 sinh viên).",
      sql: `SELECT
    k.MaKhoa,
    k.TenKhoa,
    COUNT(sv.MaSV) AS SoSinhVien
FROM KHOA k
LEFT JOIN SINHVIEN sv ON k.MaKhoa = sv.MaKhoa
GROUP BY k.MaKhoa, k.TenKhoa
ORDER BY SoSinhVien DESC;`,
      output: {
        columns: ["MaKhoa", "TenKhoa", "SoSinhVien"],
        rows: [
          ["CNTT", "Công nghệ thông tin", "2"],
          ["KTPM", "Kỹ thuật phần mềm", "1"],
          ["HTTT", "Hệ thống thông tin", "1"]
        ]
      },
      explanation: "Dùng LEFT JOIN từ KHOA sang SINHVIEN kết hợp COUNT(sv.MaSV) (chú ý không dùng COUNT(*)) để đảm bảo nếu có khoa chưa có sinh viên nào thì kết quả vẫn trả về 0 thay vì 1."
    },
    {
      id: "ex-05",
      number: 5,
      level: "Trung bình",
      topic: "GROUP BY & HAVING",
      title: "Tính điểm trung bình và lọc sinh viên đạt loại Giỏi",
      problem: "Tính số môn đã thi và điểm trung bình của từng sinh viên; chỉ hiển thị những sinh viên có điểm trung bình từ 8.0 trở lên.",
      sql: `SELECT
    sv.MaSV,
    sv.HoTen,
    COUNT(kq.MaMH) AS SoMon,
    ROUND(AVG(kq.Diem), 2) AS DiemTB
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
GROUP BY sv.MaSV, sv.HoTen
HAVING AVG(kq.Diem) >= 8.0
ORDER BY DiemTB DESC;`,
      output: {
        columns: ["MaSV", "HoTen", "SoMon", "DiemTB"],
        rows: [
          ["SV01", "Nguyễn Minh Anh", "2", "8.75"],
          ["SV03", "Lê Thu Hà", "1", "8.00"]
        ]
      },
      explanation: "SV01 có (9.0 + 8.5)/2 = 8.75, SV03 có 8.00, còn SV02 có (7.5 + 6.0)/2 = 6.75 nên bị loại ở bước HAVING AVG(kq.Diem) >= 8.0. Lưu ý không được đặt hàm AVG trong WHERE."
    },
    {
      id: "ex-06",
      number: 6,
      level: "Trung bình",
      topic: "SUBQUERY",
      title: "Tìm sinh viên có điểm CSDL cao hơn trung bình môn",
      problem: "Liệt kê mã sinh viên, họ tên và điểm môn 'CSDL' của các sinh viên có điểm cao hơn điểm trung bình của chính môn 'CSDL'.",
      sql: `SELECT sv.MaSV, sv.HoTen, kq.Diem
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.MaMH = 'CSDL'
  AND kq.Diem > (
      SELECT AVG(Diem)
      FROM KETQUA
      WHERE MaMH = 'CSDL'
  );`,
      output: {
        columns: ["MaSV", "HoTen", "Diem"],
        rows: [
          ["SV01", "Nguyễn Minh Anh", "9.0"]
        ]
      },
      explanation: "Truy vấn con tính điểm trung bình môn CSDL là (9.0 + 7.5 + 8.0) / 3 ≈ 8.17. Truy vấn ngoài so sánh kq.Diem > 8.17 và chỉ có SV01 (9.0) thỏa mãn."
    },
    {
      id: "ex-07",
      number: 7,
      level: "Trung bình",
      topic: "CASE WHEN",
      title: "Xếp loại kết quả thi theo thang điểm",
      problem: "Hiển thị danh sách điểm môn 'CSDL' kèm cột XepLoai: >= 8.5 là 'Giỏi', >= 7.0 là 'Khá', >= 5.0 là 'Trung bình', còn lại là 'Không đạt'.",
      sql: `SELECT
    sv.MaSV,
    sv.HoTen,
    kq.Diem,
    CASE
        WHEN kq.Diem >= 8.5 THEN N'Giỏi'
        WHEN kq.Diem >= 7.0 THEN N'Khá'
        WHEN kq.Diem >= 5.0 THEN N'Trung bình'
        ELSE N'Không đạt'
    END AS XepLoai
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.MaMH = 'CSDL'
ORDER BY kq.Diem DESC;`,
      output: {
        columns: ["MaSV", "HoTen", "Diem", "XepLoai"],
        rows: [
          ["SV01", "Nguyễn Minh Anh", "9.0", "Giỏi"],
          ["SV03", "Lê Thu Hà", "8.0", "Khá"],
          ["SV02", "Trần Quốc Bảo", "7.5", "Khá"]
        ]
      },
      explanation: "Biểu thức CASE WHEN kiểm tra tuần tự từ trên xuống dưới và dừng ngay tại nhánh WHEN đầu tiên thỏa mãn, do đó cần sắp xếp ngưỡng điểm giảm dần (8.5 → 7.0 → 5.0)."
    },
    {
      id: "ex-08",
      number: 8,
      level: "Trung bình",
      topic: "SUBQUERY & MAX",
      title: "Tìm sinh viên có điểm cao nhất môn CSDL",
      problem: "Tìm thông tin sinh viên đạt điểm cao nhất ở môn 'CSDL' (xử lý được cả trường hợp nhiều sinh viên đồng hạng nhất).",
      sql: `SELECT sv.MaSV, sv.HoTen, kq.Diem
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.MaMH = 'CSDL'
  AND kq.Diem = (
      SELECT MAX(Diem)
      FROM KETQUA
      WHERE MaMH = 'CSDL'
  );`,
      output: {
        columns: ["MaSV", "HoTen", "Diem"],
        rows: [
          ["SV01", "Nguyễn Minh Anh", "9.0"]
        ]
      },
      explanation: "Dùng = (SELECT MAX(Diem) ...) ưu việt hơn LIMIT 1 / TOP 1 vì nếu có 2 sinh viên cùng đạt 9.0 thì câu lệnh này vẫn lấy đủ cả 2 người."
    },
    {
      id: "ex-09",
      number: 9,
      level: "Trung bình",
      topic: "WEIGHTED AVG",
      title: "Tính điểm trung bình tích lũy theo số tín chỉ (GPA)",
      problem: "Tính điểm trung bình có trọng số tín chỉ cho từng sinh viên theo công thức: SUM(Diem * SoTinChi) / SUM(SoTinChi).",
      sql: `SELECT
    sv.MaSV,
    sv.HoTen,
    SUM(mh.SoTinChi) AS TongTinChi,
    ROUND(SUM(kq.Diem * mh.SoTinChi) / SUM(mh.SoTinChi), 2) AS GPA
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
INNER JOIN MONHOC mh ON kq.MaMH = mh.MaMH
GROUP BY sv.MaSV, sv.HoTen
ORDER BY GPA DESC;`,
      output: {
        columns: ["MaSV", "HoTen", "TongTinChi", "GPA"],
        rows: [
          ["SV01", "Nguyễn Minh Anh", "7", "8.71"],
          ["SV03", "Lê Thu Hà", "3", "8.00"],
          ["SV02", "Trần Quốc Bảo", "6", "6.75"]
        ]
      },
      explanation: "SV01 học CSDL (3 TC, 9.0) và CTDL (4 TC, 8.5) nên GPA = (9.0×3 + 8.5×4) / (3+4) = 61 / 7 ≈ 8.71. Phép nối thêm bảng MONHOC cung cấp cột SoTinChi để tính trọng số."
    },
    {
      id: "ex-10",
      number: 10,
      level: "Nâng cao",
      topic: "CORRELATED SUBQUERY",
      title: "Tìm sinh viên đạt điểm cao nhất ở TỪNG môn học",
      problem: "Với mỗi môn học đã có kết quả thi, liệt kê tên môn học, họ tên sinh viên đạt điểm cao nhất môn đó và điểm số tương ứng.",
      sql: `SELECT mh.TenMH, sv.HoTen, kq.Diem
FROM KETQUA kq
INNER JOIN SINHVIEN sv ON kq.MaSV = sv.MaSV
INNER JOIN MONHOC mh ON kq.MaMH = mh.MaMH
WHERE kq.Diem = (
    SELECT MAX(kq2.Diem)
    FROM KETQUA kq2
    WHERE kq2.MaMH = kq.MaMH
)
ORDER BY mh.TenMH;`,
      output: {
        columns: ["TenMH", "HoTen", "Diem"],
        rows: [
          ["Cấu trúc dữ liệu", "Nguyễn Minh Anh", "8.5"],
          ["Cơ sở dữ liệu", "Nguyễn Minh Anh", "9.0"],
          ["Mạng máy tính", "Trần Quốc Bảo", "6.0"]
        ]
      },
      explanation: "Đây là truy vấn con tương quan (Correlated Subquery): với mỗi dòng kq ở truy vấn ngoài, truy vấn con tìm MAX(Diem) của đúng môn kq.MaMH đó rồi so sánh bằng."
    },
    {
      id: "ex-11",
      number: 11,
      level: "Nâng cao",
      topic: "NOT EXISTS / PHÉP CHIA",
      title: "Tìm sinh viên đã thi TẤT CẢ các môn có 3 tín chỉ",
      problem: "Tìm mã sinh viên và họ tên của các sinh viên đã dự thi tất cả các môn học có SoTinChi = 3 (CSDL và MMT).",
      sql: `SELECT sv.MaSV, sv.HoTen
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
INNER JOIN MONHOC mh ON kq.MaMH = mh.MaMH
WHERE mh.SoTinChi = 3
GROUP BY sv.MaSV, sv.HoTen
HAVING COUNT(DISTINCT kq.MaMH) = (
    SELECT COUNT(*)
    FROM MONHOC
    WHERE SoTinChi = 3
);`,
      output: {
        columns: ["MaSV", "HoTen"],
        rows: [
          ["SV02", "Trần Quốc Bảo"]
        ]
      },
      explanation: "Trong bảng MONHOC có 2 môn 3 tín chỉ (CSDL và MMT). Chỉ có SV02 đã thi đủ cả 2 môn này (COUNT DISTINCT = 2), nên SV02 là kết quả duy nhất của phép chia quan hệ."
    },
    {
      id: "ex-12",
      number: 12,
      level: "Nâng cao",
      topic: "DML & TRANSACTION",
      title: "Cập nhật điểm cộng an toàn trong Transaction",
      problem: "Viết giao dịch cộng thêm 0.5 điểm môn 'CSDL' cho toàn bộ sinh viên khoa 'CNTT', đảm bảo điểm sau khi cộng không vượt quá 10.0.",
      sql: `BEGIN TRANSACTION;

UPDATE KETQUA
SET Diem = CASE
    WHEN Diem + 0.5 > 10.0 THEN 10.0
    ELSE Diem + 0.5
END
WHERE MaMH = 'CSDL'
  AND MaSV IN (
      SELECT MaSV FROM SINHVIEN WHERE MaKhoa = 'CNTT'
  );

COMMIT;`,
      output: {
        columns: ["MaSV", "MaMH", "Diem (Trước → Sau)"],
        rows: [
          ["SV01", "CSDL", "9.0 → 9.5"],
          ["SV02", "CSDL", "7.5 → 8.0"]
        ]
      },
      explanation: "Kết hợp UPDATE với subquery lọc đúng sinh viên khoa CNTT, dùng CASE WHEN để chặn trần 10.0 (tránh vi phạm ràng buộc CHECK Diem <= 10), và bọc trong BEGIN TRANSACTION ... COMMIT để đảm bảo tính nguyên tử."
    }
  ]
};
