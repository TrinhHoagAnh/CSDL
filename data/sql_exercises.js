window.CSDL_DATA.sqlPractice = {
  dbName: "QL_SINHVIEN_LAB",
  tablesMeta: [
    {
      name: "KHOA",
      columns: [
        { name: "MaKhoa", type: "VARCHAR(10)", key: "PK" },
        { name: "TenKhoa", type: "NVARCHAR(100)", key: "" },
        { name: "NamThanhLap", type: "INT", key: "" }
      ]
    },
    {
      name: "SINHVIEN",
      columns: [
        { name: "MaSV", type: "VARCHAR(10)", key: "PK" },
        { name: "HoTen", type: "NVARCHAR(100)", key: "" },
        { name: "NamSinh", type: "INT", key: "" },
        { name: "GioiTinh", type: "NVARCHAR(10)", key: "" },
        { name: "MaKhoa", type: "VARCHAR(10)", key: "FK" },
        { name: "HocBong", type: "INT", key: "" }
      ]
    },
    {
      name: "MONHOC",
      columns: [
        { name: "MaMH", type: "VARCHAR(10)", key: "PK" },
        { name: "TenMH", type: "NVARCHAR(100)", key: "" },
        { name: "SoTinChi", type: "INT", key: "" }
      ]
    },
    {
      name: "KETQUA",
      columns: [
        { name: "MaSV", type: "VARCHAR(10)", key: "PK, FK" },
        { name: "MaMH", type: "VARCHAR(10)", key: "PK, FK" },
        { name: "Diem", type: "DECIMAL(4,2)", key: "" }
      ]
    }
  ],

  seedData: {
    KHOA: [
      { MaKhoa: "CNTT", TenKhoa: "Công nghệ thông tin", NamThanhLap: 2001 },
      { MaKhoa: "KTPM", TenKhoa: "Kỹ thuật phần mềm", NamThanhLap: 2008 },
      { MaKhoa: "HTTT", TenKhoa: "Hệ thống thông tin", NamThanhLap: 2005 },
      { MaKhoa: "KHMT", TenKhoa: "Khoa học máy tính", NamThanhLap: 2015 }
    ],
    SINHVIEN: [
      { MaSV: "SV01", HoTen: "Nguyễn Minh Anh", NamSinh: 2004, GioiTinh: "Nữ", MaKhoa: "CNTT", HocBong: 2000000 },
      { MaSV: "SV02", HoTen: "Trần Quốc Bảo", NamSinh: 2004, GioiTinh: "Nam", MaKhoa: "CNTT", HocBong: 0 },
      { MaSV: "SV03", HoTen: "Lê Thu Hà", NamSinh: 2005, GioiTinh: "Nữ", MaKhoa: "KTPM", HocBong: 1500000 },
      { MaSV: "SV04", HoTen: "Phạm Gia Huy", NamSinh: 2004, GioiTinh: "Nam", MaKhoa: "HTTT", HocBong: 0 },
      { MaSV: "SV05", HoTen: "Nguyễn Đức Hùng", NamSinh: 2003, GioiTinh: "Nam", MaKhoa: "CNTT", HocBong: 1000000 },
      { MaSV: "SV06", HoTen: "Võ Ngọc Linh", NamSinh: 2005, GioiTinh: "Nữ", MaKhoa: "KTPM", HocBong: null },
      { MaSV: "SV07", HoTen: "Hoàng Minh Tuấn", NamSinh: 2003, GioiTinh: "Nam", MaKhoa: "HTTT", HocBong: 2500000 },
      { MaSV: "SV08", HoTen: "Đặng Thị Mai", NamSinh: 2004, GioiTinh: "Nữ", MaKhoa: "CNTT", HocBong: null }
    ],
    MONHOC: [
      { MaMH: "CSDL", TenMH: "Cơ sở dữ liệu", SoTinChi: 3 },
      { MaMH: "CTDL", TenMH: "Cấu trúc dữ liệu", SoTinChi: 4 },
      { MaMH: "MMT", TenMH: "Mạng máy tính", SoTinChi: 3 },
      { MaMH: "HDH", TenMH: "Hệ điều hành", SoTinChi: 3 },
      { MaMH: "AI", TenMH: "Trí tuệ nhân tạo", SoTinChi: 4 }
    ],
    KETQUA: [
      { MaSV: "SV01", MaMH: "CSDL", Diem: 9.0 },
      { MaSV: "SV01", MaMH: "CTDL", Diem: 8.5 },
      { MaSV: "SV01", MaMH: "MMT", Diem: 8.0 },
      { MaSV: "SV01", MaMH: "HDH", Diem: 9.5 },
      { MaSV: "SV02", MaMH: "CSDL", Diem: 7.5 },
      { MaSV: "SV02", MaMH: "MMT", Diem: 6.0 },
      { MaSV: "SV02", MaMH: "HDH", Diem: 7.0 },
      { MaSV: "SV03", MaMH: "CSDL", Diem: 8.0 },
      { MaSV: "SV03", MaMH: "CTDL", Diem: 9.0 },
      { MaSV: "SV05", MaMH: "CSDL", Diem: 4.5 },
      { MaSV: "SV05", MaMH: "CTDL", Diem: 5.5 },
      { MaSV: "SV05", MaMH: "MMT", Diem: 6.5 },
      { MaSV: "SV06", MaMH: "CSDL", Diem: 8.5 },
      { MaSV: "SV06", MaMH: "HDH", Diem: 7.5 },
      { MaSV: "SV07", MaMH: "CTDL", Diem: 9.0 },
      { MaSV: "SV07", MaMH: "MMT", Diem: 8.5 },
      { MaSV: "SV08", MaMH: "CSDL", Diem: 9.0 }
    ]
  },

  exercises: [
    /* ===================== 01–10: DỄ (SELECT / WHERE / ORDER BY) ===================== */
    {
      id: "sql_01",
      number: 1,
      level: "Dễ",
      topic: "SELECT",
      title: "Lấy toàn bộ danh sách khoa",
      prompt: "Viết câu lệnh lấy tất cả các cột của bảng KHOA.",
      hint: "Dùng SELECT * FROM KHOA;",
      solution: "SELECT * FROM KHOA;",
      orderMatters: false
    },
    {
      id: "sql_02",
      number: 2,
      level: "Dễ",
      topic: "SELECT",
      title: "Chọn các cột cụ thể của sinh viên",
      prompt: "Liệt kê MaSV, HoTen và NamSinh của toàn bộ sinh viên trong bảng SINHVIEN.",
      hint: "Liệt kê đúng 3 cột MaSV, HoTen, NamSinh sau SELECT.",
      solution: "SELECT MaSV, HoTen, NamSinh FROM SINHVIEN;",
      orderMatters: false
    },
    {
      id: "sql_03",
      number: 3,
      level: "Dễ",
      topic: "WHERE",
      title: "Lọc sinh viên khoa CNTT",
      prompt: "Liệt kê MaSV và HoTen của các sinh viên thuộc khoa 'CNTT'.",
      hint: "Dùng mệnh đề WHERE MaKhoa = 'CNTT'.",
      solution: "SELECT MaSV, HoTen FROM SINHVIEN WHERE MaKhoa = 'CNTT';",
      orderMatters: false
    },
    {
      id: "sql_04",
      number: 4,
      level: "Dễ",
      topic: "WHERE & AND",
      title: "Lọc sinh viên nữ sinh từ năm 2004 trở đi",
      prompt: "Liệt kê MaSV, HoTen, NamSinh của các sinh viên có GioiTinh = 'Nữ' và NamSinh >= 2004.",
      hint: "Kết hợp 2 điều kiện bằng toán tử AND trong WHERE.",
      solution: "SELECT MaSV, HoTen, NamSinh FROM SINHVIEN WHERE GioiTinh = 'Nữ' AND NamSinh >= 2004;",
      orderMatters: false
    },
    {
      id: "sql_05",
      number: 5,
      level: "Dễ",
      topic: "BETWEEN",
      title: "Lọc sinh viên theo khoảng học bổng",
      prompt: "Liệt kê MaSV, HoTen, HocBong của các sinh viên có HocBong từ 1000000 đến 2000000 (bao gồm cả 2 đầu mút).",
      hint: "Dùng WHERE HocBong BETWEEN 1000000 AND 2000000.",
      solution: "SELECT MaSV, HoTen, HocBong FROM SINHVIEN WHERE HocBong BETWEEN 1000000 AND 2000000;",
      orderMatters: false
    },
    {
      id: "sql_06",
      number: 6,
      level: "Dễ",
      topic: "LIKE",
      title: "Tìm sinh viên mang họ Nguyễn",
      prompt: "Liệt kê MaSV, HoTen của các sinh viên có họ bắt đầu bằng 'Nguyễn'.",
      hint: "Dùng WHERE HoTen LIKE 'Nguyễn%'.",
      solution: "SELECT MaSV, HoTen FROM SINHVIEN WHERE HoTen LIKE 'Nguyễn%';",
      orderMatters: false
    },
    {
      id: "sql_07",
      number: 7,
      level: "Dễ",
      topic: "IS NULL",
      title: "Tìm sinh viên chưa có thông tin học bổng",
      prompt: "Liệt kê MaSV, HoTen của các sinh viên có HocBong mang giá trị NULL.",
      hint: "Không dùng = NULL mà phải dùng WHERE HocBong IS NULL.",
      solution: "SELECT MaSV, HoTen FROM SINHVIEN WHERE HocBong IS NULL;",
      orderMatters: false
    },
    {
      id: "sql_08",
      number: 8,
      level: "Dễ",
      topic: "DISTINCT & ORDER BY",
      title: "Các năm sinh không trùng lặp tăng dần",
      prompt: "Liệt kê các giá trị NamSinh không trùng lặp trong bảng SINHVIEN, sắp xếp tăng dần.",
      hint: "Dùng SELECT DISTINCT NamSinh FROM SINHVIEN ORDER BY NamSinh ASC.",
      solution: "SELECT DISTINCT NamSinh FROM SINHVIEN ORDER BY NamSinh ASC;",
      orderMatters: true
    },
    {
      id: "sql_09",
      number: 9,
      level: "Dễ",
      topic: "ORDER BY & LIMIT",
      title: "Top 3 sinh viên có học bổng cao nhất",
      prompt: "Liệt kê MaSV, HoTen, HocBong của 3 sinh viên có học bổng cao nhất (bỏ qua NULL), sắp xếp giảm dần theo HocBong.",
      hint: "Lọc HocBong IS NOT NULL, sắp xếp ORDER BY HocBong DESC rồi LIMIT 3.",
      solution: "SELECT MaSV, HoTen, HocBong FROM SINHVIEN WHERE HocBong IS NOT NULL ORDER BY HocBong DESC LIMIT 3;",
      orderMatters: true
    },
    {
      id: "sql_10",
      number: 10,
      level: "Dễ",
      topic: "IN",
      title: "Lọc môn học theo danh sách mã",
      prompt: "Liệt kê MaMH, TenMH, SoTinChi của các môn có MaMH thuộc danh sách ('CSDL', 'CTDL', 'AI').",
      hint: "Dùng WHERE MaMH IN ('CSDL', 'CTDL', 'AI').",
      solution: "SELECT MaMH, TenMH, SoTinChi FROM MONHOC WHERE MaMH IN ('CSDL', 'CTDL', 'AI');",
      orderMatters: false
    },

    /* ===================== 11–20: DỄ → TRUNG BÌNH (BIỂU THỨC, CASE, AGGREGATE ĐƠN) ===================== */
    {
      id: "sql_11",
      number: 11,
      level: "Dễ",
      topic: "Biểu thức cột",
      title: "Tính tuổi sinh viên năm 2026",
      prompt: "Liệt kê MaSV, HoTen và cột tính tuổi (2026 - NamSinh) đặt tên là Tuoi của tất cả sinh viên.",
      hint: "Dùng (2026 - NamSinh) AS Tuoi trong SELECT.",
      solution: "SELECT MaSV, HoTen, (2026 - NamSinh) AS Tuoi FROM SINHVIEN;",
      orderMatters: false
    },
    {
      id: "sql_12",
      number: 12,
      level: "Dễ",
      topic: "COUNT",
      title: "Đếm tổng số sinh viên",
      prompt: "Đếm tổng số sinh viên hiện có trong bảng SINHVIEN, đặt tên cột kết quả là TongSV.",
      hint: "Dùng SELECT COUNT(*) AS TongSV FROM SINHVIEN.",
      solution: "SELECT COUNT(*) AS TongSV FROM SINHVIEN;",
      orderMatters: false
    },
    {
      id: "sql_13",
      number: 13,
      level: "Dễ",
      topic: "COUNT(col)",
      title: "Đếm sinh viên có thông tin học bổng (khác NULL)",
      prompt: "Đếm số sinh viên có cột HocBong khác NULL (kể cả bằng 0), đặt tên cột là SoSVCoThongTinHB.",
      hint: "COUNT(HocBong) tự động bỏ qua các giá trị NULL.",
      solution: "SELECT COUNT(HocBong) AS SoSVCoThongTinHB FROM SINHVIEN;",
      orderMatters: false
    },
    {
      id: "sql_14",
      number: 14,
      level: "Dễ",
      topic: "MAX / MIN / AVG",
      title: "Thống kê điểm môn CSDL",
      prompt: "Tính điểm cao nhất (DiemCaoNhat), thấp nhất (DiemThapNhat) và trung bình làm tròn 2 chữ số (DiemTB) của môn 'CSDL'.",
      hint: "Dùng MAX(Diem), MIN(Diem), ROUND(AVG(Diem), 2) với WHERE MaMH = 'CSDL'.",
      solution: "SELECT MAX(Diem) AS DiemCaoNhat, MIN(Diem) AS DiemThapNhat, ROUND(AVG(Diem), 2) AS DiemTB FROM KETQUA WHERE MaMH = 'CSDL';",
      orderMatters: false
    },
    {
      id: "sql_15",
      number: 15,
      level: "Dễ",
      topic: "SUM",
      title: "Tổng quỹ học bổng toàn trường",
      prompt: "Tính tổng tiền HocBong của tất cả sinh viên trong bảng SINHVIEN, đặt tên cột là TongHocBong.",
      hint: "Dùng SELECT SUM(HocBong) AS TongHocBong FROM SINHVIEN.",
      solution: "SELECT SUM(HocBong) AS TongHocBong FROM SINHVIEN;",
      orderMatters: false
    },
    {
      id: "sql_16",
      number: 16,
      level: "Dễ",
      topic: "WHERE",
      title: "Tìm các lượt thi chưa đạt",
      prompt: "Liệt kê MaSV, MaMH, Diem của các bản ghi trong KETQUA có Diem < 5.0.",
      hint: "Dùng WHERE Diem < 5.0.",
      solution: "SELECT MaSV, MaMH, Diem FROM KETQUA WHERE Diem < 5.0;",
      orderMatters: false
    },
    {
      id: "sql_17",
      number: 17,
      level: "Dễ",
      topic: "WHERE & ORDER BY",
      title: "Các khoa thành lập trước năm 2010",
      prompt: "Liệt kê MaKhoa, TenKhoa, NamThanhLap của các khoa có NamThanhLap < 2010, sắp xếp tăng dần theo NamThanhLap.",
      hint: "Dùng WHERE NamThanhLap < 2010 ORDER BY NamThanhLap ASC.",
      solution: "SELECT MaKhoa, TenKhoa, NamThanhLap FROM KHOA WHERE NamThanhLap < 2010 ORDER BY NamThanhLap ASC;",
      orderMatters: true
    },
    {
      id: "sql_18",
      number: 18,
      level: "Trung bình",
      topic: "CASE WHEN",
      title: "Phân loại mức học bổng sinh viên",
      prompt: "Liệt kê MaSV, HoTen và cột MucHB: nếu HocBong >= 2000000 thì 'Cao', nếu HocBong > 0 thì 'Thấp', còn lại là 'Không có'.",
      hint: "Dùng biểu thức CASE WHEN HocBong >= 2000000 THEN 'Cao' WHEN HocBong > 0 THEN 'Thấp' ELSE 'Không có' END.",
      solution: `SELECT MaSV, HoTen,
  CASE
    WHEN HocBong >= 2000000 THEN 'Cao'
    WHEN HocBong > 0 THEN 'Thấp'
    ELSE 'Không có'
  END AS MucHB
FROM SINHVIEN;`,
      orderMatters: false
    },
    {
      id: "sql_19",
      number: 19,
      level: "Trung bình",
      topic: "NULL Handling",
      title: "Thay thế học bổng NULL bằng 0",
      prompt: "Liệt kê MaSV, HoTen và HocBongThuc (nếu HocBong là NULL thì hiển thị 0, ngược lại giữ nguyên giá trị HocBong).",
      hint: "Dùng CASE WHEN HocBong IS NULL THEN 0 ELSE HocBong END (hoặc COALESCE(HocBong, 0)).",
      solution: "SELECT MaSV, HoTen, CASE WHEN HocBong IS NULL THEN 0 ELSE HocBong END AS HocBongThuc FROM SINHVIEN;",
      orderMatters: false
    },
    {
      id: "sql_20",
      number: 20,
      level: "Dễ",
      topic: "SUM & WHERE",
      title: "Tổng số tín chỉ của các môn 3 tín chỉ",
      prompt: "Tính tổng SoTinChi của tất cả các môn học có SoTinChi = 3, đặt tên cột là TongTC.",
      hint: "Dùng SUM(SoTinChi) với WHERE SoTinChi = 3.",
      solution: "SELECT SUM(SoTinChi) AS TongTC FROM MONHOC WHERE SoTinChi = 3;",
      orderMatters: false
    },

    /* ===================== 21–30: TRUNG BÌNH (JOIN: INNER, LEFT, MULTI-TABLE, SELF) ===================== */
    {
      id: "sql_21",
      number: 21,
      level: "Trung bình",
      topic: "INNER JOIN",
      title: "Hiển thị sinh viên kèm tên khoa",
      prompt: "Liệt kê MaSV, HoTen và TenKhoa của tất cả sinh viên bằng cách nối bảng SINHVIEN và KHOA.",
      hint: "Dùng INNER JOIN KHOA k ON sv.MaKhoa = k.MaKhoa.",
      solution: `SELECT sv.MaSV, sv.HoTen, k.TenKhoa
FROM SINHVIEN sv
INNER JOIN KHOA k ON sv.MaKhoa = k.MaKhoa;`,
      orderMatters: false
    },
    {
      id: "sql_22",
      number: 22,
      level: "Trung bình",
      topic: "INNER JOIN",
      title: "Bảng điểm môn CSDL giảm dần",
      prompt: "Liệt kê MaSV, HoTen và Diem của tất cả sinh viên đã thi môn 'CSDL', sắp xếp theo Diem giảm dần, nếu bằng điểm thì theo MaSV tăng dần.",
      hint: "Nối SINHVIEN với KETQUA, lọc kq.MaMH = 'CSDL', ORDER BY kq.Diem DESC, sv.MaSV ASC.",
      solution: `SELECT sv.MaSV, sv.HoTen, kq.Diem
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.MaMH = 'CSDL'
ORDER BY kq.Diem DESC, sv.MaSV ASC;`,
      orderMatters: true
    },
    {
      id: "sql_23",
      number: 23,
      level: "Trung bình",
      topic: "Multi-JOIN",
      title: "Xem bảng điểm chi tiết của sinh viên SV01",
      prompt: "Liệt kê MaMH, TenMH và Diem của sinh viên có MaSV = 'SV01', sắp xếp theo Diem giảm dần.",
      hint: "Nối KETQUA với MONHOC qua MaMH, lọc kq.MaSV = 'SV01'.",
      solution: `SELECT mh.MaMH, mh.TenMH, kq.Diem
FROM KETQUA kq
INNER JOIN MONHOC mh ON kq.MaMH = mh.MaMH
WHERE kq.MaSV = 'SV01'
ORDER BY kq.Diem DESC;`,
      orderMatters: true
    },
    {
      id: "sql_24",
      number: 24,
      level: "Trung bình",
      topic: "Multi-JOIN",
      title: "Kết quả học tập của sinh viên khoa KTPM",
      prompt: "Liệt kê MaSV, HoTen, TenMH, Diem của tất cả sinh viên thuộc khoa 'KTPM'.",
      hint: "Nối 3 bảng SINHVIEN, KETQUA, MONHOC và lọc sv.MaKhoa = 'KTPM'.",
      solution: `SELECT sv.MaSV, sv.HoTen, mh.TenMH, kq.Diem
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
INNER JOIN MONHOC mh ON kq.MaMH = mh.MaMH
WHERE sv.MaKhoa = 'KTPM';`,
      orderMatters: false
    },
    {
      id: "sql_25",
      number: 25,
      level: "Trung bình",
      topic: "LEFT JOIN",
      title: "Tìm sinh viên chưa thi môn nào",
      prompt: "Liệt kê MaSV và HoTen của các sinh viên chưa có bất kỳ dòng nào trong bảng KETQUA.",
      hint: "Dùng LEFT JOIN KETQUA kq ON sv.MaSV = kq.MaSV rồi lọc WHERE kq.MaSV IS NULL.",
      solution: `SELECT sv.MaSV, sv.HoTen
FROM SINHVIEN sv
LEFT JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.MaSV IS NULL;`,
      orderMatters: false
    },
    {
      id: "sql_26",
      number: 26,
      level: "Trung bình",
      topic: "LEFT JOIN",
      title: "Tìm môn học chưa có sinh viên nào thi",
      prompt: "Liệt kê MaMH và TenMH của các môn học chưa xuất hiện trong bảng KETQUA.",
      hint: "Dùng LEFT JOIN từ MONHOC sang KETQUA và lọc WHERE kq.MaMH IS NULL.",
      solution: `SELECT mh.MaMH, mh.TenMH
FROM MONHOC mh
LEFT JOIN KETQUA kq ON mh.MaMH = kq.MaMH
WHERE kq.MaMH IS NULL;`,
      orderMatters: false
    },
    {
      id: "sql_27",
      number: 27,
      level: "Trung bình",
      topic: "LEFT JOIN",
      title: "Tìm khoa chưa có sinh viên nào",
      prompt: "Liệt kê MaKhoa và TenKhoa của các khoa hiện chưa có sinh viên nào trong bảng SINHVIEN.",
      hint: "Dùng LEFT JOIN từ KHOA sang SINHVIEN và lọc WHERE sv.MaSV IS NULL.",
      solution: `SELECT k.MaKhoa, k.TenKhoa
FROM KHOA k
LEFT JOIN SINHVIEN sv ON k.MaKhoa = sv.MaKhoa
WHERE sv.MaSV IS NULL;`,
      orderMatters: false
    },
    {
      id: "sql_28",
      number: 28,
      level: "Trung bình",
      topic: "LEFT JOIN & ON",
      title: "Danh sách toàn bộ sinh viên kèm điểm CSDL (nếu có)",
      prompt: "Liệt kê MaSV, HoTen của TẤT CẢ sinh viên kèm Diem môn 'CSDL' (ai chưa thi CSDL thì Diem hiện NULL), sắp xếp theo MaSV tăng dần.",
      hint: "Đặt điều kiện kq.MaMH = 'CSDL' ngay trong mệnh đề ON của LEFT JOIN (không đặt ở WHERE!).",
      solution: `SELECT sv.MaSV, sv.HoTen, kq.Diem
FROM SINHVIEN sv
LEFT JOIN KETQUA kq ON sv.MaSV = kq.MaSV AND kq.MaMH = 'CSDL'
ORDER BY sv.MaSV ASC;`,
      orderMatters: true
    },
    {
      id: "sql_29",
      number: 29,
      level: "Trung bình",
      topic: "SELF JOIN",
      title: "Tìm cặp sinh viên cùng khoa và cùng năm sinh",
      prompt: "Tìm các cặp sinh viên (SV1, SV2 — trả về MaSV1, MaSV2, MaKhoa, NamSinh) học cùng khoa và sinh cùng năm, sao cho MaSV1 < MaSV2 để tránh lặp cặp.",
      hint: "Nối SINHVIEN a với SINHVIEN b trên a.MaKhoa = b.MaKhoa AND a.NamSinh = b.NamSinh AND a.MaSV < b.MaSV.",
      solution: `SELECT a.MaSV AS MaSV1, b.MaSV AS MaSV2, a.MaKhoa, a.NamSinh
FROM SINHVIEN a
INNER JOIN SINHVIEN b
  ON a.MaKhoa = b.MaKhoa
 AND a.NamSinh = b.NamSinh
 AND a.MaSV < b.MaSV;`,
      orderMatters: false
    },
    {
      id: "sql_30",
      number: 30,
      level: "Trung bình",
      topic: "4-Table JOIN",
      title: "Bảng vinh danh các bài thi đạt từ 8.5 trở lên",
      prompt: "Liệt kê HoTen, TenKhoa, TenMH, Diem của các lượt thi đạt Diem >= 8.5, sắp xếp theo Diem giảm dần, rồi HoTen tăng dần.",
      hint: "Nối 4 bảng SINHVIEN, KHOA, KETQUA, MONHOC và lọc kq.Diem >= 8.5.",
      solution: `SELECT sv.HoTen, k.TenKhoa, mh.TenMH, kq.Diem
FROM KETQUA kq
INNER JOIN SINHVIEN sv ON kq.MaSV = sv.MaSV
INNER JOIN KHOA k ON sv.MaKhoa = k.MaKhoa
INNER JOIN MONHOC mh ON kq.MaMH = mh.MaMH
WHERE kq.Diem >= 8.5
ORDER BY kq.Diem DESC, sv.HoTen ASC;`,
      orderMatters: true
    },

    /* ===================== 31–40: TRUNG BÌNH → KHÓ (GROUP BY & HAVING) ===================== */
    {
      id: "sql_31",
      number: 31,
      level: "Trung bình",
      topic: "GROUP BY",
      title: "Đếm số sinh viên theo từng mã khoa",
      prompt: "Thống kê MaKhoa và số sinh viên (SoSV) của từng khoa hiện có trong bảng SINHVIEN.",
      hint: "Dùng GROUP BY MaKhoa cùng COUNT(*) AS SoSV.",
      solution: `SELECT MaKhoa, COUNT(*) AS SoSV
FROM SINHVIEN
GROUP BY MaKhoa;`,
      orderMatters: false
    },
    {
      id: "sql_32",
      number: 32,
      level: "Trung bình",
      topic: "LEFT JOIN & GROUP BY",
      title: "Đếm sinh viên theo mọi khoa (kể cả khoa 0 SV)",
      prompt: "Thống kê MaKhoa, TenKhoa và SoSV của TẤT CẢ các khoa (khoa chưa có sinh viên phải hiện 0), sắp xếp SoSV giảm dần, MaKhoa tăng dần.",
      hint: "LEFT JOIN từ KHOA sang SINHVIEN và dùng COUNT(sv.MaSV) thay vì COUNT(*).",
      solution: `SELECT k.MaKhoa, k.TenKhoa, COUNT(sv.MaSV) AS SoSV
FROM KHOA k
LEFT JOIN SINHVIEN sv ON k.MaKhoa = sv.MaKhoa
GROUP BY k.MaKhoa, k.TenKhoa
ORDER BY SoSV DESC, k.MaKhoa ASC;`,
      orderMatters: true
    },
    {
      id: "sql_33",
      number: 33,
      level: "Trung bình",
      topic: "GROUP BY",
      title: "Điểm trung bình của từng môn học đã có điểm",
      prompt: "Liệt kê MaMH, TenMH và điểm trung bình làm tròn 2 chữ số (DiemTB) của các môn học đã có sinh viên dự thi.",
      hint: "Nối MONHOC với KETQUA, GROUP BY mh.MaMH, mh.TenMH và dùng ROUND(AVG(kq.Diem), 2).",
      solution: `SELECT mh.MaMH, mh.TenMH, ROUND(AVG(kq.Diem), 2) AS DiemTB
FROM MONHOC mh
INNER JOIN KETQUA kq ON mh.MaMH = kq.MaMH
GROUP BY mh.MaMH, mh.TenMH;`,
      orderMatters: false
    },
    {
      id: "sql_34",
      number: 34,
      level: "Trung bình",
      topic: "GROUP BY",
      title: "Số môn đã thi và điểm trung bình của từng sinh viên",
      prompt: "Liệt kê MaSV, HoTen, SoMon và DiemTB (làm tròn 2 chữ số) của những sinh viên đã thi ít nhất 1 môn, sắp xếp DiemTB giảm dần.",
      hint: "Nối SINHVIEN và KETQUA, GROUP BY sv.MaSV, sv.HoTen.",
      solution: `SELECT sv.MaSV, sv.HoTen, COUNT(kq.MaMH) AS SoMon, ROUND(AVG(kq.Diem), 2) AS DiemTB
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
GROUP BY sv.MaSV, sv.HoTen
ORDER BY DiemTB DESC;`,
      orderMatters: true
    },
    {
      id: "sql_35",
      number: 35,
      level: "Trung bình",
      topic: "HAVING",
      title: "Sinh viên đã thi từ 3 môn trở lên",
      prompt: "Liệt kê MaSV, HoTen và SoMon của các sinh viên đã dự thi từ 3 môn học trở lên.",
      hint: "Dùng GROUP BY sv.MaSV, sv.HoTen HAVING COUNT(kq.MaMH) >= 3.",
      solution: `SELECT sv.MaSV, sv.HoTen, COUNT(kq.MaMH) AS SoMon
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
GROUP BY sv.MaSV, sv.HoTen
HAVING COUNT(kq.MaMH) >= 3;`,
      orderMatters: false
    },
    {
      id: "sql_36",
      number: 36,
      level: "Trung bình",
      topic: "HAVING",
      title: "Sinh viên có điểm trung bình từ 8.0 trở lên",
      prompt: "Liệt kê MaSV, HoTen và DiemTB (làm tròn 2 chữ số) của các sinh viên có điểm trung bình >= 8.0, sắp xếp DiemTB giảm dần.",
      hint: "Dùng HAVING AVG(kq.Diem) >= 8.0 sau GROUP BY.",
      solution: `SELECT sv.MaSV, sv.HoTen, ROUND(AVG(kq.Diem), 2) AS DiemTB
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
GROUP BY sv.MaSV, sv.HoTen
HAVING AVG(kq.Diem) >= 8.0
ORDER BY DiemTB DESC;`,
      orderMatters: true
    },
    {
      id: "sql_37",
      number: 37,
      level: "Trung bình",
      topic: "HAVING & SUM",
      title: "Các khoa có tổng học bổng từ 2 triệu trở lên",
      prompt: "Liệt kê MaKhoa và TongHB (tổng học bổng của khoa) chỉ lấy các khoa có TongHB >= 2000000.",
      hint: "Dùng GROUP BY MaKhoa HAVING SUM(HocBong) >= 2000000.",
      solution: `SELECT MaKhoa, SUM(HocBong) AS TongHB
FROM SINHVIEN
GROUP BY MaKhoa
HAVING SUM(HocBong) >= 2000000;`,
      orderMatters: false
    },
    {
      id: "sql_38",
      number: 38,
      level: "Dễ",
      topic: "GROUP BY",
      title: "Thống kê số sinh viên theo giới tính",
      prompt: "Đếm số lượng sinh viên theo từng GioiTinh (trả về GioiTinh, SoLuong).",
      hint: "Dùng SELECT GioiTinh, COUNT(*) AS SoLuong FROM SINHVIEN GROUP BY GioiTinh.",
      solution: `SELECT GioiTinh, COUNT(*) AS SoLuong
FROM SINHVIEN
GROUP BY GioiTinh;`,
      orderMatters: false
    },
    {
      id: "sql_39",
      number: 39,
      level: "Khó",
      topic: "Weighted AVG (GPA)",
      title: "Tính GPA tích lũy có trọng số tín chỉ",
      prompt: "Với mỗi sinh viên đã có điểm, tính MaSV, HoTen, TongTC và GPA = ROUND(SUM(Diem * SoTinChi) / SUM(SoTinChi), 2), sắp xếp GPA giảm dần.",
      hint: "Nối SINHVIEN, KETQUA, MONHOC rồi gom nhóm theo sv.MaSV, sv.HoTen.",
      solution: `SELECT
  sv.MaSV,
  sv.HoTen,
  SUM(mh.SoTinChi) AS TongTC,
  ROUND(SUM(kq.Diem * mh.SoTinChi) / SUM(mh.SoTinChi), 2) AS GPA
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
INNER JOIN MONHOC mh ON kq.MaMH = mh.MaMH
GROUP BY sv.MaSV, sv.HoTen
ORDER BY GPA DESC;`,
      orderMatters: true
    },
    {
      id: "sql_40",
      number: 40,
      level: "Khó",
      topic: "HAVING đa điều kiện",
      title: "Môn học đông sinh viên thi và điểm trung bình cao",
      prompt: "Liệt kê MaMH, TenMH, SoSV và DiemTB (làm tròn 2 chữ số) của các môn có từ 3 sinh viên thi trở lên và điểm trung bình >= 7.5.",
      hint: "Kết hợp COUNT(kq.MaSV) >= 3 AND AVG(kq.Diem) >= 7.5 trong HAVING.",
      solution: `SELECT mh.MaMH, mh.TenMH, COUNT(kq.MaSV) AS SoSV, ROUND(AVG(kq.Diem), 2) AS DiemTB
FROM MONHOC mh
INNER JOIN KETQUA kq ON mh.MaMH = kq.MaMH
GROUP BY mh.MaMH, mh.TenMH
HAVING COUNT(kq.MaSV) >= 3 AND AVG(kq.Diem) >= 7.5;`,
      orderMatters: false
    },

    /* ===================== 41–50: KHÓ (SUBQUERY, EXISTS, PHÉP CHIA, SET OPS, DML) ===================== */
    {
      id: "sql_41",
      number: 41,
      level: "Khó",
      topic: "Subquery MAX",
      title: "Thủ khoa môn CSDL (xử lý đồng hạng)",
      prompt: "Tìm MaSV, HoTen, Diem của tất cả sinh viên đạt điểm CAO NHẤT ở môn 'CSDL'.",
      hint: "Dùng WHERE kq.MaMH = 'CSDL' AND kq.Diem = (SELECT MAX(Diem) FROM KETQUA WHERE MaMH = 'CSDL').",
      solution: `SELECT sv.MaSV, sv.HoTen, kq.Diem
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.MaMH = 'CSDL'
  AND kq.Diem = (SELECT MAX(Diem) FROM KETQUA WHERE MaMH = 'CSDL');`,
      orderMatters: false
    },
    {
      id: "sql_42",
      number: 42,
      level: "Khó",
      topic: "Subquery AVG",
      title: "Sinh viên có điểm CSDL cao hơn trung bình môn",
      prompt: "Liệt kê MaSV, HoTen, Diem của các sinh viên có điểm môn 'CSDL' lớn hơn điểm trung bình của môn 'CSDL'.",
      hint: "So sánh kq.Diem > (SELECT AVG(Diem) FROM KETQUA WHERE MaMH = 'CSDL').",
      solution: `SELECT sv.MaSV, sv.HoTen, kq.Diem
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
WHERE kq.MaMH = 'CSDL'
  AND kq.Diem > (SELECT AVG(Diem) FROM KETQUA WHERE MaMH = 'CSDL');`,
      orderMatters: false
    },
    {
      id: "sql_43",
      number: 43,
      level: "Khó",
      topic: "Subquery MAX",
      title: "Sinh viên nhận học bổng cao nhất trường",
      prompt: "Tìm MaSV, HoTen, HocBong của sinh viên có HocBong cao nhất trong bảng SINHVIEN.",
      hint: "Dùng WHERE HocBong = (SELECT MAX(HocBong) FROM SINHVIEN).",
      solution: `SELECT MaSV, HoTen, HocBong
FROM SINHVIEN
WHERE HocBong = (SELECT MAX(HocBong) FROM SINHVIEN);`,
      orderMatters: false
    },
    {
      id: "sql_44",
      number: 44,
      level: "Khó",
      topic: "Subquery IN",
      title: "Sinh viên thuộc các khoa thành lập sau năm 2004",
      prompt: "Liệt kê MaSV, HoTen, MaKhoa của các sinh viên thuộc những khoa có NamThanhLap > 2004 (dùng Subquery với IN hoặc JOIN).",
      hint: "Dùng WHERE MaKhoa IN (SELECT MaKhoa FROM KHOA WHERE NamThanhLap > 2004).",
      solution: `SELECT MaSV, HoTen, MaKhoa
FROM SINHVIEN
WHERE MaKhoa IN (SELECT MaKhoa FROM KHOA WHERE NamThanhLap > 2004);`,
      orderMatters: false
    },
    {
      id: "sql_45",
      number: 45,
      level: "Khó",
      topic: "Subquery NOT IN",
      title: "Sinh viên đã thi CSDL nhưng chưa thi CTDL",
      prompt: "Tìm MaSV và HoTen của các sinh viên đã thi môn 'CSDL' nhưng chưa thi môn 'CTDL'.",
      hint: "Lọc MaSV IN (SELECT MaSV FROM KETQUA WHERE MaMH = 'CSDL') AND MaSV NOT IN (SELECT MaSV FROM KETQUA WHERE MaMH = 'CTDL').",
      solution: `SELECT MaSV, HoTen
FROM SINHVIEN
WHERE MaSV IN (SELECT MaSV FROM KETQUA WHERE MaMH = 'CSDL')
  AND MaSV NOT IN (SELECT MaSV FROM KETQUA WHERE MaMH = 'CTDL');`,
      orderMatters: false
    },
    {
      id: "sql_46",
      number: 46,
      level: "Khó",
      topic: "Giao tập hợp",
      title: "Sinh viên thi cả hai môn CSDL và MMT",
      prompt: "Liệt kê MaSV và HoTen của các sinh viên đã dự thi CẢ HAI môn 'CSDL' và 'MMT'.",
      hint: "Dùng 2 điều kiện IN với KETQUA hoặc tự nối KETQUA với chính nó.",
      solution: `SELECT MaSV, HoTen
FROM SINHVIEN
WHERE MaSV IN (SELECT MaSV FROM KETQUA WHERE MaMH = 'CSDL')
  AND MaSV IN (SELECT MaSV FROM KETQUA WHERE MaMH = 'MMT');`,
      orderMatters: false
    },
    {
      id: "sql_47",
      number: 47,
      level: "Khó",
      topic: "Derived Table / MAX per Group",
      title: "Sinh viên đạt điểm cao nhất ở TỪNG môn học",
      prompt: "Với mỗi môn học đã có kết quả, liệt kê MaMH, TenMH, HoTen và Diem của sinh viên đạt điểm cao nhất môn đó, sắp xếp theo MaMH tăng dần, HoTen tăng dần.",
      hint: "Tạo bảng con (SELECT MaMH, MAX(Diem) AS MaxDiem FROM KETQUA GROUP BY MaMH) rồi JOIN ngược lại với KETQUA, SINHVIEN, MONHOC.",
      solution: `SELECT mh.MaMH, mh.TenMH, sv.HoTen, kq.Diem
FROM KETQUA kq
INNER JOIN (
  SELECT MaMH, MAX(Diem) AS MaxDiem
  FROM KETQUA
  GROUP BY MaMH
) m ON kq.MaMH = m.MaMH AND kq.Diem = m.MaxDiem
INNER JOIN SINHVIEN sv ON kq.MaSV = sv.MaSV
INNER JOIN MONHOC mh ON kq.MaMH = mh.MaMH
ORDER BY mh.MaMH ASC, sv.HoTen ASC;`,
      orderMatters: true
    },
    {
      id: "sql_48",
      number: 48,
      level: "Khó",
      topic: "Phép chia quan hệ",
      title: "Sinh viên đã thi TẤT CẢ các môn 3 tín chỉ",
      prompt: "Tìm MaSV và HoTen của những sinh viên đã dự thi TẤT CẢ các môn học có SoTinChi = 3.",
      hint: "Nối SINHVIEN, KETQUA, MONHOC với WHERE mh.SoTinChi = 3, GROUP BY sv.MaSV, sv.HoTen HAVING COUNT(DISTINCT kq.MaMH) = (SELECT COUNT(*) FROM MONHOC WHERE SoTinChi = 3).",
      solution: `SELECT sv.MaSV, sv.HoTen
FROM SINHVIEN sv
INNER JOIN KETQUA kq ON sv.MaSV = kq.MaSV
INNER JOIN MONHOC mh ON kq.MaMH = mh.MaMH
WHERE mh.SoTinChi = 3
GROUP BY sv.MaSV, sv.HoTen
HAVING COUNT(DISTINCT kq.MaMH) = (SELECT COUNT(*) FROM MONHOC WHERE SoTinChi = 3);`,
      orderMatters: false
    },
    {
      id: "sql_49",
      number: 49,
      level: "Khó",
      topic: "DML — UPDATE",
      title: "Cộng 0.5 điểm môn CSDL cho sinh viên khoa CNTT",
      prompt: "Viết lệnh UPDATE cộng thêm 0.5 điểm môn 'CSDL' cho tất cả sinh viên thuộc khoa 'CNTT' (hệ thống sẽ tự chạy kiểm tra lại bảng KETQUA sau khi cập nhật).",
      hint: "Dùng UPDATE KETQUA SET Diem = Diem + 0.5 WHERE MaMH = 'CSDL' AND MaSV IN (SELECT MaSV FROM SINHVIEN WHERE MaKhoa = 'CNTT').",
      solution: `UPDATE KETQUA
SET Diem = Diem + 0.5
WHERE MaMH = 'CSDL'
  AND MaSV IN (SELECT MaSV FROM SINHVIEN WHERE MaKhoa = 'CNTT');`,
      type: "dml",
      checkQuery: "SELECT MaSV, MaMH, Diem FROM KETQUA WHERE MaMH = 'CSDL' ORDER BY MaSV ASC;",
      orderMatters: true
    },
    {
      id: "sql_50",
      number: 50,
      level: "Khó",
      topic: "DML — DELETE",
      title: "Xóa các kết quả thi dưới 5.0",
      prompt: "Viết lệnh DELETE xóa tất cả các dòng trong bảng KETQUA có Diem < 5.0 (hệ thống sẽ tự kiểm tra lại bảng KETQUA sau khi xóa).",
      hint: "Dùng DELETE FROM KETQUA WHERE Diem < 5.0.",
      solution: "DELETE FROM KETQUA WHERE Diem < 5.0;",
      type: "dml",
      checkQuery: "SELECT MaSV, MaMH, Diem FROM KETQUA ORDER BY MaSV ASC, MaMH ASC;",
      orderMatters: true
    }
  ]
};
