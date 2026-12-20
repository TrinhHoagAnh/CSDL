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
    },

    /* ===================== 51–60: DỄ — TẠO BẢNG CƠ BẢN (CREATE TABLE, PK, NOT NULL, DEFAULT, UNIQUE) ===================== */
    {
      id: "sql_51",
      number: 51,
      level: "Dễ",
      topic: "DDL — CREATE TABLE",
      title: "Tạo bảng LOP cơ bản",
      prompt: "Viết câu lệnh CREATE TABLE tạo bảng LOP gồm 2 cột: MaLop (VARCHAR(10)) và TenLop (VARCHAR(100)).",
      hint: "Dùng CREATE TABLE LOP (MaLop VARCHAR(10), TenLop VARCHAR(100));",
      solution: `CREATE TABLE LOP (
  MaLop VARCHAR(10),
  TenLop VARCHAR(100)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "LOP", columns: ["MaLop", "TenLop"] }],
        requiredKeywords: []
      }
    },
    {
      id: "sql_52",
      number: 52,
      level: "Dễ",
      topic: "DDL — PRIMARY KEY",
      title: "Tạo bảng GIANGVIEN có khóa chính",
      prompt: "Tạo bảng GIANGVIEN gồm các cột: MaGV (VARCHAR(10), khóa chính PRIMARY KEY), HoTen (VARCHAR(100)), HocVi (VARCHAR(50)).",
      hint: "Gắn PRIMARY KEY ngay sau kiểu dữ liệu của MaGV hoặc khai báo PRIMARY KEY (MaGV) ở cuối.",
      solution: `CREATE TABLE GIANGVIEN (
  MaGV VARCHAR(10) PRIMARY KEY,
  HoTen VARCHAR(100),
  HocVi VARCHAR(50)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "GIANGVIEN", columns: ["MaGV", "HoTen", "HocVi"] }],
        requiredKeywords: [{ pattern: "PRIMARY\\s+KEY", label: "ràng buộc PRIMARY KEY" }]
      }
    },
    {
      id: "sql_53",
      number: 53,
      level: "Dễ",
      topic: "DDL — NOT NULL",
      title: "Tạo bảng PHONGHOC với ràng buộc NOT NULL",
      prompt: "Tạo bảng PHONGHOC gồm: MaPhong (VARCHAR(10) PRIMARY KEY), TenPhong (VARCHAR(50) NOT NULL), SucChua (INT).",
      hint: "Thêm ràng buộc NOT NULL cho cột TenPhong.",
      solution: `CREATE TABLE PHONGHOC (
  MaPhong VARCHAR(10) PRIMARY KEY,
  TenPhong VARCHAR(50) NOT NULL,
  SucChua INT
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "PHONGHOC", columns: ["MaPhong", "TenPhong", "SucChua"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "NOT\\s+NULL", label: "NOT NULL cho TenPhong" }
        ]
      }
    },
    {
      id: "sql_54",
      number: 54,
      level: "Dễ",
      topic: "DDL — DEFAULT",
      title: "Tạo bảng SACH có giá trị mặc định DEFAULT",
      prompt: "Tạo bảng SACH gồm: MaSach (VARCHAR(10) PRIMARY KEY), TenSach (VARCHAR(100) NOT NULL), GiaBan (INT DEFAULT 0).",
      hint: "Khai báo DEFAULT 0 ngay trong định nghĩa cột GiaBan.",
      solution: `CREATE TABLE SACH (
  MaSach VARCHAR(10) PRIMARY KEY,
  TenSach VARCHAR(100) NOT NULL,
  GiaBan INT DEFAULT 0
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "SACH", columns: ["MaSach", "TenSach", "GiaBan"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "NOT\\s+NULL", label: "NOT NULL" },
          { pattern: "DEFAULT\\s+0", label: "DEFAULT 0 cho GiaBan" }
        ]
      }
    },
    {
      id: "sql_55",
      number: 55,
      level: "Dễ",
      topic: "DDL — UNIQUE",
      title: "Tạo bảng TAIKHOAN với Email duy nhất",
      prompt: "Tạo bảng TAIKHOAN gồm: UserID (INT PRIMARY KEY), Email (VARCHAR(100) UNIQUE NOT NULL), MatKhau (VARCHAR(100) NOT NULL).",
      hint: "Dùng ràng buộc UNIQUE và NOT NULL cho cột Email.",
      solution: `CREATE TABLE TAIKHOAN (
  UserID INT PRIMARY KEY,
  Email VARCHAR(100) UNIQUE NOT NULL,
  MatKhau VARCHAR(100) NOT NULL
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "TAIKHOAN", columns: ["UserID", "Email", "MatKhau"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "UNIQUE", label: "UNIQUE cho Email" },
          { pattern: "NOT\\s+NULL", label: "NOT NULL" }
        ]
      }
    },
    {
      id: "sql_56",
      number: 56,
      level: "Dễ",
      topic: "DDL — Kiểu dữ liệu",
      title: "Tạo bảng NHANVIEN với nhiều kiểu dữ liệu",
      prompt: "Tạo bảng NHANVIEN gồm: MaNV (VARCHAR(10) PRIMARY KEY), HoTen (VARCHAR(100) NOT NULL), Luong (INT), NgayVaoLam (DATE).",
      hint: "Sử dụng đầy đủ 4 cột MaNV, HoTen, Luong (INT) và NgayVaoLam (DATE).",
      solution: `CREATE TABLE NHANVIEN (
  MaNV VARCHAR(10) PRIMARY KEY,
  HoTen VARCHAR(100) NOT NULL,
  Luong INT,
  NgayVaoLam DATE
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "NHANVIEN", columns: ["MaNV", "HoTen", "Luong", "NgayVaoLam"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "\\bDATE\\b", label: "kiểu DATE cho NgayVaoLam" }
        ]
      }
    },
    {
      id: "sql_57",
      number: 57,
      level: "Dễ",
      topic: "DDL — DEFAULT",
      title: "Tạo bảng SANPHAM có nhiều giá trị mặc định",
      prompt: "Tạo bảng SANPHAM gồm: MaSP (VARCHAR(10) PRIMARY KEY), TenSP (VARCHAR(100) NOT NULL), DonGia (DECIMAL(10,2) DEFAULT 0), SoLuongTon (INT DEFAULT 0).",
      hint: "Gắn DEFAULT 0 cho cả DonGia và SoLuongTon.",
      solution: `CREATE TABLE SANPHAM (
  MaSP VARCHAR(10) PRIMARY KEY,
  TenSP VARCHAR(100) NOT NULL,
  DonGia DECIMAL(10,2) DEFAULT 0,
  SoLuongTon INT DEFAULT 0
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "SANPHAM", columns: ["MaSP", "TenSP", "DonGia", "SoLuongTon"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "DEFAULT\\s+0", label: "DEFAULT 0" }
        ]
      }
    },
    {
      id: "sql_58",
      number: 58,
      level: "Dễ",
      topic: "DDL — UNIQUE",
      title: "Tạo bảng KHACHHANG có số điện thoại duy nhất",
      prompt: "Tạo bảng KHACHHANG gồm: MaKH (VARCHAR(10) PRIMARY KEY), HoTen (VARCHAR(100) NOT NULL), DienThoai (VARCHAR(15) UNIQUE), DiaChi (VARCHAR(200)).",
      hint: "Khai báo DienThoai VARCHAR(15) UNIQUE.",
      solution: `CREATE TABLE KHACHHANG (
  MaKH VARCHAR(10) PRIMARY KEY,
  HoTen VARCHAR(100) NOT NULL,
  DienThoai VARCHAR(15) UNIQUE,
  DiaChi VARCHAR(200)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "KHACHHANG", columns: ["MaKH", "HoTen", "DienThoai", "DiaChi"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "UNIQUE", label: "UNIQUE cho DienThoai" }
        ]
      }
    },
    {
      id: "sql_59",
      number: 59,
      level: "Dễ",
      topic: "DDL — DEFAULT chuỗi",
      title: "Tạo bảng DOCGIA có giới tính mặc định",
      prompt: "Tạo bảng DOCGIA gồm: MaDG (VARCHAR(10) PRIMARY KEY), HoTen (VARCHAR(100) NOT NULL), GioiTinh (VARCHAR(10) DEFAULT 'Nam'), NamSinh (INT).",
      hint: "Gắn DEFAULT 'Nam' cho cột GioiTinh.",
      solution: `CREATE TABLE DOCGIA (
  MaDG VARCHAR(10) PRIMARY KEY,
  HoTen VARCHAR(100) NOT NULL,
  GioiTinh VARCHAR(10) DEFAULT 'Nam',
  NamSinh INT
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "DOCGIA", columns: ["MaDG", "HoTen", "GioiTinh", "NamSinh"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "DEFAULT\\s+'Nam'", label: "DEFAULT 'Nam' cho GioiTinh" }
        ]
      }
    },
    {
      id: "sql_60",
      number: 60,
      level: "Dễ",
      topic: "DDL + INSERT",
      title: "Tạo bảng THELOAI và thêm 1 dòng dữ liệu",
      prompt: "Tạo bảng THELOAI(MaTL VARCHAR(10) PRIMARY KEY, TenTL VARCHAR(100) NOT NULL) rồi thêm ngay 1 dòng ('CNTT', 'Cong nghe thong tin').",
      hint: "Viết 2 lệnh cách nhau bởi dấu chấm phẩy: CREATE TABLE THELOAI (...); INSERT INTO THELOAI VALUES ('CNTT', 'Cong nghe thong tin');",
      solution: `CREATE TABLE THELOAI (
  MaTL VARCHAR(10) PRIMARY KEY,
  TenTL VARCHAR(100) NOT NULL
);
INSERT INTO THELOAI (MaTL, TenTL) VALUES ('CNTT', 'Cong nghe thong tin');`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "THELOAI", columns: ["MaTL", "TenTL"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "INSERT\\s+INTO", label: "lệnh INSERT INTO" }
        ],
        minRows: { table: "THELOAI", count: 1 }
      }
    },

    /* ===================== 61–70: TRUNG BÌNH — CHECK, KHÓA KẾT HỢP, FOREIGN KEY, ALTER, DROP, INDEX ===================== */
    {
      id: "sql_61",
      number: 61,
      level: "Trung bình",
      topic: "DDL — CHECK",
      title: "Tạo bảng DIEMTHI với ràng buộc miền giá trị CHECK",
      prompt: "Tạo bảng DIEMTHI gồm: MaSV (VARCHAR(10)), MaMH (VARCHAR(10)), Diem (DECIMAL(4,2)) có ràng buộc CHECK kiểm tra Diem nằm trong đoạn 0 đến 10.",
      hint: "Dùng CHECK (Diem >= 0 AND Diem <= 10) hoặc CHECK (Diem BETWEEN 0 AND 10).",
      solution: `CREATE TABLE DIEMTHI (
  MaSV VARCHAR(10),
  MaMH VARCHAR(10),
  Diem DECIMAL(4,2) CHECK (Diem >= 0 AND Diem <= 10)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "DIEMTHI", columns: ["MaSV", "MaMH", "Diem"] }],
        requiredKeywords: [{ pattern: "CHECK\\s*\\(", label: "ràng buộc CHECK cho Diem" }]
      }
    },
    {
      id: "sql_62",
      number: 62,
      level: "Trung bình",
      topic: "DDL — Composite PK",
      title: "Tạo bảng DANGKY có khóa chính kết hợp (2 cột)",
      prompt: "Tạo bảng DANGKY gồm: MaSV (VARCHAR(10)), MaMH (VARCHAR(10)), HocKy (VARCHAR(20)) với khóa chính kết hợp là (MaSV, MaMH).",
      hint: "Khai báo ở mức bảng: PRIMARY KEY (MaSV, MaMH).",
      solution: `CREATE TABLE DANGKY (
  MaSV VARCHAR(10),
  MaMH VARCHAR(10),
  HocKy VARCHAR(20),
  PRIMARY KEY (MaSV, MaMH)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "DANGKY", columns: ["MaSV", "MaMH", "HocKy"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY\\s*\\(\\s*MaSV\\s*,\\s*MaMH\\s*\\)", label: "khóa chính kết hợp PRIMARY KEY (MaSV, MaMH)" }
        ]
      }
    },
    {
      id: "sql_63",
      number: 63,
      level: "Trung bình",
      topic: "DDL — CHECK IN",
      title: "Tạo bảng DONHANG với danh sách trạng thái hợp lệ",
      prompt: "Tạo bảng DONHANG gồm: MaDH (VARCHAR(10) PRIMARY KEY), NgayDat (DATE), TrangThai (VARCHAR(20)) với ràng buộc CHECK (TrangThai IN ('Moi', 'DangGiao', 'HoanThanh')).",
      hint: "Dùng CHECK (TrangThai IN ('Moi', 'DangGiao', 'HoanThanh')).",
      solution: `CREATE TABLE DONHANG (
  MaDH VARCHAR(10) PRIMARY KEY,
  NgayDat DATE,
  TrangThai VARCHAR(20) CHECK (TrangThai IN ('Moi', 'DangGiao', 'HoanThanh'))
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "DONHANG", columns: ["MaDH", "NgayDat", "TrangThai"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "CHECK\\s*\\(.*IN\\s*\\(", label: "ràng buộc CHECK (... IN (...))" }
        ]
      }
    },
    {
      id: "sql_64",
      number: 64,
      level: "Trung bình",
      topic: "DDL — FOREIGN KEY",
      title: "Tạo bảng HOSO có khóa ngoại tham chiếu KHOA",
      prompt: "Tạo bảng HOSO gồm: MaHS (VARCHAR(10) PRIMARY KEY), HoTen (VARCHAR(100) NOT NULL), Tuoi (INT), MaKhoa (VARCHAR(10)) với khóa ngoại MaKhoa tham chiếu KHOA(MaKhoa).",
      hint: "Khai báo FOREIGN KEY (MaKhoa) REFERENCES KHOA(MaKhoa) (hoặc REFERENCES KHOA(MaKhoa) trên cột MaKhoa).",
      solution: `CREATE TABLE HOSO (
  MaHS VARCHAR(10) PRIMARY KEY,
  HoTen VARCHAR(100) NOT NULL,
  Tuoi INT,
  MaKhoa VARCHAR(10),
  FOREIGN KEY (MaKhoa) REFERENCES KHOA(MaKhoa)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "HOSO", columns: ["MaHS", "HoTen", "Tuoi", "MaKhoa"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "REFERENCES\\s+KHOA\\s*\\(\\s*MaKhoa\\s*\\)", label: "khóa ngoại REFERENCES KHOA(MaKhoa)" }
        ]
      }
    },
    {
      id: "sql_65",
      number: 65,
      level: "Trung bình",
      topic: "DDL — FK & CHECK",
      title: "Tạo bảng LOPHOCPHAN tham chiếu MONHOC kèm CHECK",
      prompt: "Tạo bảng LOPHOCPHAN gồm: MaLHP (VARCHAR(10) PRIMARY KEY), MaMH (VARCHAR(10)), HocKy (VARCHAR(20)), SiSoToiDa (INT CHECK (SiSoToiDa > 0)), với MaMH tham chiếu MONHOC(MaMH).",
      hint: "Kết hợp PRIMARY KEY, CHECK (SiSoToiDa > 0) và FOREIGN KEY (MaMH) REFERENCES MONHOC(MaMH).",
      solution: `CREATE TABLE LOPHOCPHAN (
  MaLHP VARCHAR(10) PRIMARY KEY,
  MaMH VARCHAR(10),
  HocKy VARCHAR(20),
  SiSoToiDa INT CHECK (SiSoToiDa > 0),
  FOREIGN KEY (MaMH) REFERENCES MONHOC(MaMH)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "LOPHOCPHAN", columns: ["MaLHP", "MaMH", "HocKy", "SiSoToiDa"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "CHECK\\s*\\(", label: "ràng buộc CHECK (SiSoToiDa > 0)" },
          { pattern: "REFERENCES\\s+MONHOC\\s*\\(\\s*MaMH\\s*\\)", label: "khóa ngoại REFERENCES MONHOC(MaMH)" }
        ]
      }
    },
    {
      id: "sql_66",
      number: 66,
      level: "Trung bình",
      topic: "DDL — Composite PK & CHECK",
      title: "Tạo bảng PHANCONG có khóa chính 2 cột và CHECK",
      prompt: "Tạo bảng PHANCONG gồm: MaNV (VARCHAR(10)), MaDA (VARCHAR(10)), SoGio (INT CHECK (SoGio >= 0)) với khóa chính kết hợp (MaNV, MaDA).",
      hint: "Dùng PRIMARY KEY (MaNV, MaDA) và CHECK (SoGio >= 0).",
      solution: `CREATE TABLE PHANCONG (
  MaNV VARCHAR(10),
  MaDA VARCHAR(10),
  SoGio INT CHECK (SoGio >= 0),
  PRIMARY KEY (MaNV, MaDA)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "PHANCONG", columns: ["MaNV", "MaDA", "SoGio"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY\\s*\\(\\s*MaNV\\s*,\\s*MaDA\\s*\\)", label: "PRIMARY KEY (MaNV, MaDA)" },
          { pattern: "CHECK\\s*\\(", label: "ràng buộc CHECK cho SoGio" }
        ]
      }
    },
    {
      id: "sql_67",
      number: 67,
      level: "Trung bình",
      topic: "DDL — ALTER TABLE ADD",
      title: "Thêm cột Email vào bảng SINHVIEN đã có",
      prompt: "Dùng lệnh ALTER TABLE để thêm cột Email (VARCHAR(100)) vào bảng SINHVIEN hiện có trong hệ thống.",
      hint: "Dùng ALTER TABLE SINHVIEN ADD COLUMN Email VARCHAR(100);",
      solution: "ALTER TABLE SINHVIEN ADD COLUMN Email VARCHAR(100);",
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "SINHVIEN", columns: ["MaSV", "HoTen", "Email"] }],
        requiredKeywords: [{ pattern: "ALTER\\s+TABLE\\s+SINHVIEN", label: "lệnh ALTER TABLE SINHVIEN" }]
      }
    },
    {
      id: "sql_68",
      number: 68,
      level: "Trung bình",
      topic: "DDL — ALTER TABLE ADD",
      title: "Thêm cột TrangThai vào bảng MONHOC",
      prompt: "Dùng lệnh ALTER TABLE để thêm cột TrangThai (VARCHAR(20)) vào bảng MONHOC hiện có.",
      hint: "Dùng ALTER TABLE MONHOC ADD COLUMN TrangThai VARCHAR(20);",
      solution: "ALTER TABLE MONHOC ADD COLUMN TrangThai VARCHAR(20);",
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "MONHOC", columns: ["MaMH", "TenMH", "TrangThai"] }],
        requiredKeywords: [{ pattern: "ALTER\\s+TABLE\\s+MONHOC", label: "lệnh ALTER TABLE MONHOC" }]
      }
    },
    {
      id: "sql_69",
      number: 69,
      level: "Trung bình",
      topic: "DDL — DROP TABLE",
      title: "Xóa bảng KETQUA khỏi CSDL",
      prompt: "Viết lệnh DDL xóa hoàn toàn bảng KETQUA (cả dữ liệu lẫn cấu trúc) khỏi cơ sở dữ liệu.",
      hint: "Dùng DROP TABLE KETQUA;",
      solution: "DROP TABLE KETQUA;",
      type: "ddl",
      ddlSpec: {
        droppedTables: ["KETQUA"],
        requiredKeywords: [{ pattern: "DROP\\s+TABLE\\s+.*KETQUA", label: "lệnh DROP TABLE KETQUA" }]
      }
    },
    {
      id: "sql_70",
      number: 70,
      level: "Trung bình",
      topic: "DDL — CREATE INDEX",
      title: "Tạo chỉ mục Index tăng tốc tìm kiếm theo HoTen",
      prompt: "Viết lệnh tạo chỉ mục (Index) có tên idx_sv_hoten trên cột HoTen của bảng SINHVIEN.",
      hint: "Dùng CREATE INDEX idx_sv_hoten ON SINHVIEN(HoTen);",
      solution: "CREATE INDEX idx_sv_hoten ON SINHVIEN(HoTen);",
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "SINHVIEN", columns: ["MaSV", "HoTen"] }],
        requiredKeywords: [
          { pattern: "CREATE\\s+(UNIQUE\\s+)?INDEX\\s+idx_sv_hoten\\s+ON\\s+SINHVIEN\\s*\\(\\s*HoTen\\s*\\)", label: "CREATE INDEX idx_sv_hoten ON SINHVIEN(HoTen)" }
        ]
      }
    },

    /* ===================== 71–80: KHÓ — ĐA KHÓA NGOẠI, CASCADE, SELF-FK, TẠO NHIỀU BẢNG TỪ ER/EER ===================== */
    {
      id: "sql_71",
      number: 71,
      level: "Khó",
      topic: "DDL — Đa ràng buộc CHECK",
      title: "Tạo bảng CHITIET_HD có khóa chính kết hợp & 2 CHECK",
      prompt: "Tạo bảng CHITIET_HD gồm: MaHD (VARCHAR(10)), MaSP (VARCHAR(10)), SoLuong (INT CHECK (SoLuong > 0)), DonGia (DECIMAL(10,2) CHECK (DonGia >= 0)), khóa chính kết hợp (MaHD, MaSP).",
      hint: "Khai báo PRIMARY KEY (MaHD, MaSP) cùng 2 ràng buộc CHECK cho SoLuong > 0 và DonGia >= 0.",
      solution: `CREATE TABLE CHITIET_HD (
  MaHD VARCHAR(10),
  MaSP VARCHAR(10),
  SoLuong INT CHECK (SoLuong > 0),
  DonGia DECIMAL(10,2) CHECK (DonGia >= 0),
  PRIMARY KEY (MaHD, MaSP)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "CHITIET_HD", columns: ["MaHD", "MaSP", "SoLuong", "DonGia"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY\\s*\\(\\s*MaHD\\s*,\\s*MaSP\\s*\\)", label: "PRIMARY KEY (MaHD, MaSP)" },
          { pattern: "SoLuong\\s*>\\s*0", label: "CHECK SoLuong > 0" },
          { pattern: "DonGia\\s*>=\\s*0", label: "CHECK DonGia >= 0" }
        ]
      }
    },
    {
      id: "sql_72",
      number: 72,
      level: "Khó",
      topic: "DDL — ON DELETE CASCADE",
      title: "Tạo bảng PHIEUMUON với 2 khóa ngoại & ON DELETE CASCADE",
      prompt: "Tạo bảng PHIEUMUON(MaPM VARCHAR(10) PRIMARY KEY, MaSV VARCHAR(10), MaMH VARCHAR(10), NgayMuon DATE) có 2 khóa ngoại tham chiếu SINHVIEN(MaSV) và MONHOC(MaMH), trong đó khóa ngoại tới SINHVIEN có ON DELETE CASCADE.",
      hint: "Dùng FOREIGN KEY (MaSV) REFERENCES SINHVIEN(MaSV) ON DELETE CASCADE và FOREIGN KEY (MaMH) REFERENCES MONHOC(MaMH).",
      solution: `CREATE TABLE PHIEUMUON (
  MaPM VARCHAR(10) PRIMARY KEY,
  MaSV VARCHAR(10),
  MaMH VARCHAR(10),
  NgayMuon DATE,
  FOREIGN KEY (MaSV) REFERENCES SINHVIEN(MaSV) ON DELETE CASCADE,
  FOREIGN KEY (MaMH) REFERENCES MONHOC(MaMH)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "PHIEUMUON", columns: ["MaPM", "MaSV", "MaMH", "NgayMuon"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "REFERENCES\\s+SINHVIEN\\s*\\(\\s*MaSV\\s*\\)", label: "FK REFERENCES SINHVIEN(MaSV)" },
          { pattern: "ON\\s+DELETE\\s+CASCADE", label: "ON DELETE CASCADE" },
          { pattern: "REFERENCES\\s+MONHOC\\s*\\(\\s*MaMH\\s*\\)", label: "FK REFERENCES MONHOC(MaMH)" }
        ]
      }
    },
    {
      id: "sql_73",
      number: 73,
      level: "Khó",
      topic: "DDL — Self-Referencing FK",
      title: "Tạo bảng tự tham chiếu NHANVIEN_CTY (Quản lý — Nhân viên)",
      prompt: "Tạo bảng NHANVIEN_CTY(MaNV VARCHAR(10) PRIMARY KEY, HoTen VARCHAR(100) NOT NULL, MaQuanLy VARCHAR(10)) với khóa ngoại MaQuanLy tự tham chiếu về chính NHANVIEN_CTY(MaNV).",
      hint: "Khai báo FOREIGN KEY (MaQuanLy) REFERENCES NHANVIEN_CTY(MaNV).",
      solution: `CREATE TABLE NHANVIEN_CTY (
  MaNV VARCHAR(10) PRIMARY KEY,
  HoTen VARCHAR(100) NOT NULL,
  MaQuanLy VARCHAR(10),
  FOREIGN KEY (MaQuanLy) REFERENCES NHANVIEN_CTY(MaNV)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "NHANVIEN_CTY", columns: ["MaNV", "HoTen", "MaQuanLy"] }],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY", label: "PRIMARY KEY" },
          { pattern: "REFERENCES\\s+NHANVIEN_CTY\\s*\\(\\s*MaNV\\s*\\)", label: "khóa ngoại tự tham chiếu NHANVIEN_CTY(MaNV)" }
        ]
      }
    },
    {
      id: "sql_74",
      number: 74,
      level: "Khó",
      topic: "DDL — Quan hệ 1–N (2 bảng)",
      title: "Tạo 2 bảng DANHMUC và HANGHOA có liên kết 1–N",
      prompt: "Viết 2 lệnh CREATE TABLE liên tiếp: (1) DANHMUC(MaDM VARCHAR(10) PRIMARY KEY, TenDM VARCHAR(100) NOT NULL) và (2) HANGHOA(MaHH VARCHAR(10) PRIMARY KEY, TenHH VARCHAR(100), Gia INT, MaDM VARCHAR(10)) có khóa ngoại MaDM tham chiếu DANHMUC(MaDM).",
      hint: "Tạo bảng cha DANHMUC trước, rồi tạo bảng con HANGHOA có FOREIGN KEY (MaDM) REFERENCES DANHMUC(MaDM).",
      solution: `CREATE TABLE DANHMUC (
  MaDM VARCHAR(10) PRIMARY KEY,
  TenDM VARCHAR(100) NOT NULL
);

CREATE TABLE HANGHOA (
  MaHH VARCHAR(10) PRIMARY KEY,
  TenHH VARCHAR(100),
  Gia INT,
  MaDM VARCHAR(10),
  FOREIGN KEY (MaDM) REFERENCES DANHMUC(MaDM)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [
          { name: "DANHMUC", columns: ["MaDM", "TenDM"] },
          { name: "HANGHOA", columns: ["MaHH", "TenHH", "Gia", "MaDM"] }
        ],
        requiredKeywords: [
          { pattern: "REFERENCES\\s+DANHMUC\\s*\\(\\s*MaDM\\s*\\)", label: "khóa ngoại REFERENCES DANHMUC(MaDM)" }
        ]
      }
    },
    {
      id: "sql_75",
      number: 75,
      level: "Khó",
      topic: "DDL — Quan hệ 1–1 (UNIQUE FK)",
      title: "Tạo 2 bảng HOCVIEN và THE_HV có quan hệ 1–1 chặt chẽ",
      prompt: "Tạo 2 bảng: HOCVIEN(MaHV VARCHAR(10) PRIMARY KEY, HoTen VARCHAR(100)) và THE_HV(MaThe VARCHAR(10) PRIMARY KEY, MaHV VARCHAR(10) UNIQUE, NgayCap DATE) với MaHV tham chiếu HOCVIEN(MaHV) (đảm bảo 1–1 bằng UNIQUE).",
      hint: "Đặt UNIQUE trên MaHV ở bảng THE_HV và thêm FOREIGN KEY (MaHV) REFERENCES HOCVIEN(MaHV).",
      solution: `CREATE TABLE HOCVIEN (
  MaHV VARCHAR(10) PRIMARY KEY,
  HoTen VARCHAR(100)
);

CREATE TABLE THE_HV (
  MaThe VARCHAR(10) PRIMARY KEY,
  MaHV VARCHAR(10) UNIQUE,
  NgayCap DATE,
  FOREIGN KEY (MaHV) REFERENCES HOCVIEN(MaHV)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [
          { name: "HOCVIEN", columns: ["MaHV", "HoTen"] },
          { name: "THE_HV", columns: ["MaThe", "MaHV", "NgayCap"] }
        ],
        requiredKeywords: [
          { pattern: "UNIQUE", label: "UNIQUE trên MaHV để đảm bảo quan hệ 1–1" },
          { pattern: "REFERENCES\\s+HOCVIEN\\s*\\(\\s*MaHV\\s*\\)", label: "khóa ngoại REFERENCES HOCVIEN(MaHV)" }
        ]
      }
    },
    {
      id: "sql_76",
      number: 76,
      level: "Khó",
      topic: "DDL — Quan hệ M–N (3 bảng)",
      title: "Tạo 3 bảng TACGIA, DAUSACH và bảng trung gian VIETSACH",
      prompt: "Tạo 3 bảng cho quan hệ M–N: TACGIA(MaTG VARCHAR(10) PRIMARY KEY, TenTG VARCHAR(100)), DAUSACH(MaSach VARCHAR(10) PRIMARY KEY, TenSach VARCHAR(100)), và VIETSACH(MaTG VARCHAR(10), MaSach VARCHAR(10), VaiTro VARCHAR(50)) có khóa chính kết hợp (MaTG, MaSach) và 2 khóa ngoại tham chiếu 2 bảng trên.",
      hint: "Tạo 2 bảng thực thể TACGIA, DAUSACH trước, sau đó tạo bảng liên kết VIETSACH với PRIMARY KEY (MaTG, MaSach) và 2 FOREIGN KEY.",
      solution: `CREATE TABLE TACGIA (
  MaTG VARCHAR(10) PRIMARY KEY,
  TenTG VARCHAR(100)
);

CREATE TABLE DAUSACH (
  MaSach VARCHAR(10) PRIMARY KEY,
  TenSach VARCHAR(100)
);

CREATE TABLE VIETSACH (
  MaTG VARCHAR(10),
  MaSach VARCHAR(10),
  VaiTro VARCHAR(50),
  PRIMARY KEY (MaTG, MaSach),
  FOREIGN KEY (MaTG) REFERENCES TACGIA(MaTG),
  FOREIGN KEY (MaSach) REFERENCES DAUSACH(MaSach)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [
          { name: "TACGIA", columns: ["MaTG", "TenTG"] },
          { name: "DAUSACH", columns: ["MaSach", "TenSach"] },
          { name: "VIETSACH", columns: ["MaTG", "MaSach", "VaiTro"] }
        ],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY\\s*\\(\\s*MaTG\\s*,\\s*MaSach\\s*\\)", label: "PRIMARY KEY (MaTG, MaSach)" },
          { pattern: "REFERENCES\\s+TACGIA\\s*\\(\\s*MaTG\\s*\\)", label: "FK REFERENCES TACGIA(MaTG)" },
          { pattern: "REFERENCES\\s+DAUSACH\\s*\\(\\s*MaSach\\s*\\)", label: "FK REFERENCES DAUSACH(MaSach)" }
        ]
      }
    },
    {
      id: "sql_77",
      number: 77,
      level: "Khó",
      topic: "DDL — Thực thể yếu (ER → SQL)",
      title: "Ánh xạ Thực thể yếu: HOADON & DONGHOADON",
      prompt: "Tạo 2 bảng ánh xạ thực thể yếu: HOADON(MaHD VARCHAR(10) PRIMARY KEY, NgayLap DATE) và DONGHOADON(MaHD VARCHAR(10), STT INT, TenHang VARCHAR(100), ThanhTien INT) có khóa chính kết hợp (MaHD, STT) và khóa ngoại MaHD tham chiếu HOADON(MaHD) ON DELETE CASCADE.",
      hint: "Thực thể yếu DONGHOADON luôn dùng PRIMARY KEY (MaHD, STT) và ON DELETE CASCADE khi xóa HOADON.",
      solution: `CREATE TABLE HOADON (
  MaHD VARCHAR(10) PRIMARY KEY,
  NgayLap DATE
);

CREATE TABLE DONGHOADON (
  MaHD VARCHAR(10),
  STT INT,
  TenHang VARCHAR(100),
  ThanhTien INT,
  PRIMARY KEY (MaHD, STT),
  FOREIGN KEY (MaHD) REFERENCES HOADON(MaHD) ON DELETE CASCADE
);`,
      type: "ddl",
      ddlSpec: {
        tables: [
          { name: "HOADON", columns: ["MaHD", "NgayLap"] },
          { name: "DONGHOADON", columns: ["MaHD", "STT", "TenHang", "ThanhTien"] }
        ],
        requiredKeywords: [
          { pattern: "PRIMARY\\s+KEY\\s*\\(\\s*MaHD\\s*,\\s*STT\\s*\\)", label: "PRIMARY KEY (MaHD, STT)" },
          { pattern: "REFERENCES\\s+HOADON\\s*\\(\\s*MaHD\\s*\\)", label: "FK REFERENCES HOADON(MaHD)" },
          { pattern: "ON\\s+DELETE\\s+CASCADE", label: "ON DELETE CASCADE" }
        ]
      }
    },
    {
      id: "sql_78",
      number: 78,
      level: "Khó",
      topic: "DDL — EER ISA Overlapping",
      title: "Ánh xạ EER ISA (Overlapping): NGUOI → HOCSINH / GIAOVIEN",
      prompt: "Ánh xạ lược đồ EER ISA chồng chéo thành 3 bảng: NGUOI(MaNguoi VARCHAR(10) PRIMARY KEY, HoTen VARCHAR(100)), HOCSINH(MaNguoi VARCHAR(10) PRIMARY KEY, Lop VARCHAR(20)) và GIAOVIEN(MaNguoi VARCHAR(10) PRIMARY KEY, BoMon VARCHAR(50)) với MaNguoi ở 2 bảng con đều là khóa ngoại tham chiếu NGUOI(MaNguoi).",
      hint: "Cả HOCSINH và GIAOVIEN đều lấy MaNguoi làm PRIMARY KEY đồng thời có FOREIGN KEY (MaNguoi) REFERENCES NGUOI(MaNguoi).",
      solution: `CREATE TABLE NGUOI (
  MaNguoi VARCHAR(10) PRIMARY KEY,
  HoTen VARCHAR(100)
);

CREATE TABLE HOCSINH (
  MaNguoi VARCHAR(10) PRIMARY KEY,
  Lop VARCHAR(20),
  FOREIGN KEY (MaNguoi) REFERENCES NGUOI(MaNguoi)
);

CREATE TABLE GIAOVIEN (
  MaNguoi VARCHAR(10) PRIMARY KEY,
  BoMon VARCHAR(50),
  FOREIGN KEY (MaNguoi) REFERENCES NGUOI(MaNguoi)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [
          { name: "NGUOI", columns: ["MaNguoi", "HoTen"] },
          { name: "HOCSINH", columns: ["MaNguoi", "Lop"] },
          { name: "GIAOVIEN", columns: ["MaNguoi", "BoMon"] }
        ],
        requiredKeywords: [
          { pattern: "REFERENCES\\s+NGUOI\\s*\\(\\s*MaNguoi\\s*\\)", label: "khóa ngoại REFERENCES NGUOI(MaNguoi)" }
        ]
      }
    },
    {
      id: "sql_79",
      number: 79,
      level: "Khó",
      topic: "DDL — Đa liên kết N:1 cùng bảng",
      title: "Ánh xạ 2 liên kết N:1: SANBAY & CHUYENBAY (Đi / Đến)",
      prompt: "Tạo 2 bảng: SANBAY(MaSB VARCHAR(10) PRIMARY KEY, TenSB VARCHAR(100)) và CHUYENBAY(MaCB VARCHAR(10) PRIMARY KEY, MaSBDi VARCHAR(10) NOT NULL, MaSBDen VARCHAR(10) NOT NULL) với cả MaSBDi và MaSBDen đều là khóa ngoại tham chiếu SANBAY(MaSB).",
      hint: "Khai báo 2 FOREIGN KEY riêng biệt: FOREIGN KEY (MaSBDi) REFERENCES SANBAY(MaSB) và FOREIGN KEY (MaSBDen) REFERENCES SANBAY(MaSB).",
      solution: `CREATE TABLE SANBAY (
  MaSB VARCHAR(10) PRIMARY KEY,
  TenSB VARCHAR(100)
);

CREATE TABLE CHUYENBAY (
  MaCB VARCHAR(10) PRIMARY KEY,
  MaSBDi VARCHAR(10) NOT NULL,
  MaSBDen VARCHAR(10) NOT NULL,
  FOREIGN KEY (MaSBDi) REFERENCES SANBAY(MaSB),
  FOREIGN KEY (MaSBDen) REFERENCES SANBAY(MaSB)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [
          { name: "SANBAY", columns: ["MaSB", "TenSB"] },
          { name: "CHUYENBAY", columns: ["MaCB", "MaSBDi", "MaSBDen"] }
        ],
        requiredKeywords: [
          { pattern: "FOREIGN\\s+KEY\\s*\\(\\s*MaSBDi\\s*\\)\\s+REFERENCES\\s+SANBAY\\s*\\(\\s*MaSB\\s*\\)", label: "FK MaSBDi → SANBAY(MaSB)" },
          { pattern: "FOREIGN\\s+KEY\\s*\\(\\s*MaSBDen\\s*\\)\\s+REFERENCES\\s+SANBAY\\s*\\(\\s*MaSB\\s*\\)", label: "FK MaSBDen → SANBAY(MaSB)" }
        ]
      }
    },
    {
      id: "sql_80",
      number: 80,
      level: "Khó",
      topic: "DDL — Tổng hợp hoàn chỉnh",
      title: "Tạo bảng BANGDIEM_MOI đầy đủ PK 3 cột, 2 FK, DEFAULT & CHECK",
      prompt: "Tạo bảng BANGDIEM_MOI(MaSV VARCHAR(10), MaMH VARCHAR(10), LanThi INT DEFAULT 1, Diem DECIMAL(4,2) CHECK (Diem BETWEEN 0 AND 10), GhiChu VARCHAR(200)) với khóa chính 3 cột (MaSV, MaMH, LanThi) và 2 khóa ngoại tham chiếu SINHVIEN(MaSV) và MONHOC(MaMH).",
      hint: "Kết hợp DEFAULT 1 cho LanThi, CHECK (Diem BETWEEN 0 AND 10), PRIMARY KEY (MaSV, MaMH, LanThi) và 2 FOREIGN KEY.",
      solution: `CREATE TABLE BANGDIEM_MOI (
  MaSV VARCHAR(10),
  MaMH VARCHAR(10),
  LanThi INT DEFAULT 1,
  Diem DECIMAL(4,2) CHECK (Diem BETWEEN 0 AND 10),
  GhiChu VARCHAR(200),
  PRIMARY KEY (MaSV, MaMH, LanThi),
  FOREIGN KEY (MaSV) REFERENCES SINHVIEN(MaSV),
  FOREIGN KEY (MaMH) REFERENCES MONHOC(MaMH)
);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "BANGDIEM_MOI", columns: ["MaSV", "MaMH", "LanThi", "Diem", "GhiChu"] }],
        requiredKeywords: [
          { pattern: "DEFAULT\\s+1", label: "DEFAULT 1 cho LanThi" },
          { pattern: "CHECK\\s*\\(", label: "CHECK cho Diem (0..10)" },
          { pattern: "PRIMARY\\s+KEY\\s*\\(\\s*MaSV\\s*,\\s*MaMH\\s*,\\s*LanThi\\s*\\)", label: "PRIMARY KEY (MaSV, MaMH, LanThi)" },
          { pattern: "REFERENCES\\s+SINHVIEN\\s*\\(\\s*MaSV\\s*\\)", label: "FK REFERENCES SINHVIEN(MaSV)" },
          { pattern: "REFERENCES\\s+MONHOC\\s*\\(\\s*MaMH\\s*\\)", label: "FK REFERENCES MONHOC(MaMH)" }
        ]
      }
    },

    /* ===================== 81–85: INSERT (5 CÂU) ===================== */
    {
      id: "sql_81",
      number: 81,
      level: "Dễ",
      topic: "INSERT",
      title: "Thêm 1 khoa mới vào bảng KHOA",
      prompt: "Viết lệnh INSERT thêm khoa mới có MaKhoa = 'ATTT', TenKhoa = 'An toàn thông tin', NamThanhLap = 2018 vào bảng KHOA.",
      hint: "Dùng INSERT INTO KHOA (MaKhoa, TenKhoa, NamThanhLap) VALUES ('ATTT', 'An toàn thông tin', 2018);",
      solution: "INSERT INTO KHOA (MaKhoa, TenKhoa, NamThanhLap) VALUES ('ATTT', 'An toàn thông tin', 2018);",
      type: "dml",
      checkQuery: "SELECT MaKhoa, TenKhoa, NamThanhLap FROM KHOA ORDER BY MaKhoa ASC;",
      orderMatters: true
    },
    {
      id: "sql_82",
      number: 82,
      level: "Dễ",
      topic: "INSERT",
      title: "Thêm 1 môn học mới vào bảng MONHOC",
      prompt: "Thêm môn học mới có MaMH = 'WEB', TenMH = 'Lập trình Web', SoTinChi = 3 vào bảng MONHOC.",
      hint: "Dùng INSERT INTO MONHOC (MaMH, TenMH, SoTinChi) VALUES ('WEB', 'Lập trình Web', 3);",
      solution: "INSERT INTO MONHOC (MaMH, TenMH, SoTinChi) VALUES ('WEB', 'Lập trình Web', 3);",
      type: "dml",
      checkQuery: "SELECT MaMH, TenMH, SoTinChi FROM MONHOC ORDER BY MaMH ASC;",
      orderMatters: true
    },
    {
      id: "sql_83",
      number: 83,
      level: "Trung bình",
      topic: "INSERT",
      title: "Thêm sinh viên mới có học bổng NULL",
      prompt: "Thêm sinh viên mới vào bảng SINHVIEN: MaSV = 'SV09', HoTen = 'Bùi Minh Quân', NamSinh = 2005, GioiTinh = 'Nam', MaKhoa = 'CNTT', HocBong = NULL.",
      hint: "Truyền giá trị NULL (không đặt trong dấu nháy) cho cột HocBong.",
      solution: "INSERT INTO SINHVIEN (MaSV, HoTen, NamSinh, GioiTinh, MaKhoa, HocBong) VALUES ('SV09', 'Bùi Minh Quân', 2005, 'Nam', 'CNTT', NULL);",
      type: "dml",
      checkQuery: "SELECT MaSV, HoTen, NamSinh, GioiTinh, MaKhoa, HocBong FROM SINHVIEN WHERE MaSV = 'SV09';",
      orderMatters: false
    },
    {
      id: "sql_84",
      number: 84,
      level: "Trung bình",
      topic: "INSERT",
      title: "Thêm nhiều dòng cùng lúc vào bảng KHOA",
      prompt: "Thêm đồng thời 2 khoa mới vào bảng KHOA: ('DTVT', 'Điện tử viễn thông', 1998) và ('TMDT', 'Thương mại điện tử', 2016).",
      hint: "Liệt kê 2 bộ giá trị cách nhau bởi dấu phẩy sau VALUES: VALUES (...), (...);",
      solution: `INSERT INTO KHOA (MaKhoa, TenKhoa, NamThanhLap)
VALUES
  ('DTVT', 'Điện tử viễn thông', 1998),
  ('TMDT', 'Thương mại điện tử', 2016);`,
      type: "dml",
      checkQuery: "SELECT MaKhoa, TenKhoa, NamThanhLap FROM KHOA ORDER BY MaKhoa ASC;",
      orderMatters: true
    },
    {
      id: "sql_85",
      number: 85,
      level: "Khó",
      topic: "INSERT",
      title: "INSERT INTO ... SELECT thêm điểm hàng loạt",
      prompt: "Dùng INSERT INTO ... SELECT để thêm kết quả thi môn 'AI' với Diem = 8.0 vào bảng KETQUA cho TẤT CẢ sinh viên thuộc khoa 'CNTT'.",
      hint: "Dùng INSERT INTO KETQUA (MaSV, MaMH, Diem) SELECT MaSV, 'AI', 8.0 FROM SINHVIEN WHERE MaKhoa = 'CNTT';",
      solution: `INSERT INTO KETQUA (MaSV, MaMH, Diem)
SELECT MaSV, 'AI', 8.0
FROM SINHVIEN
WHERE MaKhoa = 'CNTT';`,
      type: "dml",
      checkQuery: "SELECT MaSV, MaMH, Diem FROM KETQUA WHERE MaMH = 'AI' ORDER BY MaSV ASC;",
      orderMatters: true
    },

    /* ===================== 86–90: DELETE (5 CÂU) ===================== */
    {
      id: "sql_86",
      number: 86,
      level: "Dễ",
      topic: "DELETE",
      title: "Xóa 1 khoa theo mã khóa chính",
      prompt: "Xóa khoa có MaKhoa = 'KHMT' khỏi bảng KHOA.",
      hint: "Dùng DELETE FROM KHOA WHERE MaKhoa = 'KHMT';",
      solution: "DELETE FROM KHOA WHERE MaKhoa = 'KHMT';",
      type: "dml",
      checkQuery: "SELECT MaKhoa, TenKhoa FROM KHOA ORDER BY MaKhoa ASC;",
      orderMatters: true
    },
    {
      id: "sql_87",
      number: 87,
      level: "Dễ",
      topic: "DELETE",
      title: "Xóa sinh viên chưa có thông tin học bổng (NULL)",
      prompt: "Xóa tất cả sinh viên có cột HocBong là NULL khỏi bảng SINHVIEN.",
      hint: "Dùng DELETE FROM SINHVIEN WHERE HocBong IS NULL;",
      solution: "DELETE FROM SINHVIEN WHERE HocBong IS NULL;",
      type: "dml",
      checkQuery: "SELECT MaSV, HoTen FROM SINHVIEN ORDER BY MaSV ASC;",
      orderMatters: true
    },
    {
      id: "sql_88",
      number: 88,
      level: "Trung bình",
      topic: "DELETE",
      title: "Xóa kết quả thi theo nhiều điều kiện AND",
      prompt: "Xóa các dòng trong bảng KETQUA của sinh viên 'SV05' có Diem < 6.0.",
      hint: "Kết hợp 2 điều kiện trong WHERE bằng AND: MaSV = 'SV05' AND Diem < 6.0.",
      solution: "DELETE FROM KETQUA WHERE MaSV = 'SV05' AND Diem < 6.0;",
      type: "dml",
      checkQuery: "SELECT MaSV, MaMH, Diem FROM KETQUA WHERE MaSV = 'SV05' ORDER BY MaMH ASC;",
      orderMatters: true
    },
    {
      id: "sql_89",
      number: 89,
      level: "Khó",
      topic: "DELETE",
      title: "Xóa kết quả thi của sinh viên khoa HTTT (Subquery)",
      prompt: "Xóa toàn bộ bản ghi trong bảng KETQUA thuộc về các sinh viên khoa 'HTTT' (dùng truy vấn con IN).",
      hint: "Dùng DELETE FROM KETQUA WHERE MaSV IN (SELECT MaSV FROM SINHVIEN WHERE MaKhoa = 'HTTT');",
      solution: `DELETE FROM KETQUA
WHERE MaSV IN (SELECT MaSV FROM SINHVIEN WHERE MaKhoa = 'HTTT');`,
      type: "dml",
      checkQuery: "SELECT MaSV, MaMH, Diem FROM KETQUA ORDER BY MaSV ASC, MaMH ASC;",
      orderMatters: true
    },
    {
      id: "sql_90",
      number: 90,
      level: "Khó",
      topic: "DELETE",
      title: "Xóa các môn học chưa có sinh viên nào thi",
      prompt: "Xóa khỏi bảng MONHOC tất cả các môn học chưa từng xuất hiện trong bảng KETQUA.",
      hint: "Dùng DELETE FROM MONHOC WHERE MaMH NOT IN (SELECT MaMH FROM KETQUA);",
      solution: `DELETE FROM MONHOC
WHERE MaMH NOT IN (SELECT MaMH FROM KETQUA);`,
      type: "dml",
      checkQuery: "SELECT MaMH, TenMH FROM MONHOC ORDER BY MaMH ASC;",
      orderMatters: true
    },

    /* ===================== 91–95: ALTER (5 CÂU) ===================== */
    {
      id: "sql_91",
      number: 91,
      level: "Dễ",
      topic: "ALTER",
      title: "Thêm cột DienThoai vào bảng KHOA",
      prompt: "Dùng ALTER TABLE để thêm cột DienThoai (VARCHAR(15)) vào bảng KHOA.",
      hint: "Dùng ALTER TABLE KHOA ADD COLUMN DienThoai VARCHAR(15);",
      solution: "ALTER TABLE KHOA ADD COLUMN DienThoai VARCHAR(15);",
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "KHOA", columns: ["MaKhoa", "TenKhoa", "DienThoai"] }],
        requiredKeywords: [{ pattern: "ALTER\\s+TABLE\\s+KHOA", label: "lệnh ALTER TABLE KHOA" }]
      }
    },
    {
      id: "sql_92",
      number: 92,
      level: "Dễ",
      topic: "ALTER",
      title: "Thêm cột DiaChi vào bảng SINHVIEN",
      prompt: "Dùng ALTER TABLE thêm cột DiaChi (VARCHAR(200)) vào bảng SINHVIEN.",
      hint: "Dùng ALTER TABLE SINHVIEN ADD COLUMN DiaChi VARCHAR(200);",
      solution: "ALTER TABLE SINHVIEN ADD COLUMN DiaChi VARCHAR(200);",
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "SINHVIEN", columns: ["MaSV", "HoTen", "DiaChi"] }],
        requiredKeywords: [{ pattern: "ALTER\\s+TABLE\\s+SINHVIEN", label: "lệnh ALTER TABLE SINHVIEN" }]
      }
    },
    {
      id: "sql_93",
      number: 93,
      level: "Trung bình",
      topic: "ALTER",
      title: "Thêm cột GhiChu vào bảng KETQUA",
      prompt: "Dùng ALTER TABLE thêm cột GhiChu (VARCHAR(100)) vào bảng KETQUA.",
      hint: "Dùng ALTER TABLE KETQUA ADD COLUMN GhiChu VARCHAR(100);",
      solution: "ALTER TABLE KETQUA ADD COLUMN GhiChu VARCHAR(100);",
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "KETQUA", columns: ["MaSV", "MaMH", "Diem", "GhiChu"] }],
        requiredKeywords: [{ pattern: "ALTER\\s+TABLE\\s+KETQUA", label: "lệnh ALTER TABLE KETQUA" }]
      }
    },
    {
      id: "sql_94",
      number: 94,
      level: "Trung bình",
      topic: "ALTER",
      title: "Xóa cột HocBong khỏi bảng SINHVIEN",
      prompt: "Dùng ALTER TABLE để xóa cột HocBong khỏi bảng SINHVIEN.",
      hint: "Dùng ALTER TABLE SINHVIEN DROP COLUMN HocBong;",
      solution: "ALTER TABLE SINHVIEN DROP COLUMN HocBong;",
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "SINHVIEN", columns: ["MaSV", "HoTen", "MaKhoa"] }],
        forbiddenColumns: [{ table: "SINHVIEN", column: "HocBong" }],
        requiredKeywords: [{ pattern: "ALTER\\s+TABLE\\s+SINHVIEN\\s+DROP\\s+COLUMN\\s+HocBong", label: "ALTER TABLE SINHVIEN DROP COLUMN HocBong" }]
      }
    },
    {
      id: "sql_95",
      number: 95,
      level: "Khó",
      topic: "ALTER",
      title: "Thêm 2 cột liên tiếp và đổi tên bảng",
      prompt: "Thêm 2 cột Email (VARCHAR(100)) và SDT (VARCHAR(15)) vào bảng SINHVIEN bằng 2 lệnh ALTER TABLE liên tiếp.",
      hint: "Viết 2 lệnh ALTER TABLE SINHVIEN ADD COLUMN ... cách nhau bằng dấu chấm phẩy.",
      solution: `ALTER TABLE SINHVIEN ADD COLUMN Email VARCHAR(100);
ALTER TABLE SINHVIEN ADD COLUMN SDT VARCHAR(15);`,
      type: "ddl",
      ddlSpec: {
        tables: [{ name: "SINHVIEN", columns: ["MaSV", "HoTen", "Email", "SDT"] }],
        requiredKeywords: [
          { pattern: "ALTER\\s+TABLE\\s+SINHVIEN.*Email", label: "thêm cột Email" },
          { pattern: "ALTER\\s+TABLE\\s+SINHVIEN.*SDT", label: "thêm cột SDT" }
        ]
      }
    },

    /* ===================== 96–100: DROP (5 CÂU) ===================== */
    {
      id: "sql_96",
      number: 96,
      level: "Dễ",
      topic: "DROP",
      title: "Xóa bảng MONHOC khỏi CSDL",
      prompt: "Viết lệnh DROP TABLE để xóa hoàn toàn bảng MONHOC khỏi cơ sở dữ liệu.",
      hint: "Dùng DROP TABLE MONHOC;",
      solution: "DROP TABLE MONHOC;",
      type: "ddl",
      ddlSpec: {
        droppedTables: ["MONHOC"],
        requiredKeywords: [{ pattern: "DROP\\s+TABLE\\s+.*MONHOC", label: "DROP TABLE MONHOC" }]
      }
    },
    {
      id: "sql_97",
      number: 97,
      level: "Dễ",
      topic: "DROP",
      title: "Xóa bảng an toàn với IF EXISTS",
      prompt: "Viết lệnh xóa bảng TAM_THOI một cách an toàn sao cho không báo lỗi nếu bảng chưa tồn tại (dùng DROP TABLE IF EXISTS).",
      hint: "Dùng DROP TABLE IF EXISTS TAM_THOI;",
      solution: "DROP TABLE IF EXISTS TAM_THOI;",
      type: "ddl",
      ddlSpec: {
        droppedTables: ["TAM_THOI"],
        requiredKeywords: [{ pattern: "DROP\\s+TABLE\\s+IF\\s+EXISTS\\s+TAM_THOI", label: "DROP TABLE IF EXISTS TAM_THOI" }]
      }
    },
    {
      id: "sql_98",
      number: 98,
      level: "Trung bình",
      topic: "DROP",
      title: "Xóa đồng thời 2 bảng KETQUA và MONHOC",
      prompt: "Viết 2 lệnh DROP TABLE liên tiếp để xóa bảng con KETQUA trước, sau đó xóa bảng MONHOC.",
      hint: "DROP TABLE KETQUA; DROP TABLE MONHOC;",
      solution: `DROP TABLE KETQUA;
DROP TABLE MONHOC;`,
      type: "ddl",
      ddlSpec: {
        droppedTables: ["KETQUA", "MONHOC"],
        requiredKeywords: [
          { pattern: "DROP\\s+TABLE\\s+.*KETQUA", label: "DROP TABLE KETQUA" },
          { pattern: "DROP\\s+TABLE\\s+.*MONHOC", label: "DROP TABLE MONHOC" }
        ]
      }
    },
    {
      id: "sql_99",
      number: 99,
      level: "Trung bình",
      topic: "DROP",
      title: "Tạo bảng tạm rồi xóa ngay bằng DROP TABLE",
      prompt: "Tạo bảng NHAP(Id INT, NoiDung VARCHAR(50)) rồi xóa ngay bảng NHAP đó bằng lệnh DROP TABLE.",
      hint: "Viết CREATE TABLE NHAP (...); sau đó DROP TABLE NHAP;",
      solution: `CREATE TABLE NHAP (Id INT, NoiDung VARCHAR(50));
DROP TABLE NHAP;`,
      type: "ddl",
      ddlSpec: {
        droppedTables: ["NHAP"],
        requiredKeywords: [
          { pattern: "CREATE\\s+TABLE\\s+NHAP", label: "CREATE TABLE NHAP" },
          { pattern: "DROP\\s+TABLE\\s+.*NHAP", label: "DROP TABLE NHAP" }
        ]
      }
    },
    {
      id: "sql_100",
      number: 100,
      level: "Khó",
      topic: "DROP",
      title: "Xóa toàn bộ 4 bảng đúng thứ tự con trước cha",
      prompt: "Xóa lần lượt cả 4 bảng trong CSDL theo đúng thứ tự ràng buộc khóa ngoại (bảng con trước, bảng cha sau): KETQUA → SINHVIEN → MONHOC → KHOA.",
      hint: "Viết 4 lệnh DROP TABLE theo thứ tự KETQUA, SINHVIEN, MONHOC, KHOA.",
      solution: `DROP TABLE KETQUA;
DROP TABLE SINHVIEN;
DROP TABLE MONHOC;
DROP TABLE KHOA;`,
      type: "ddl",
      ddlSpec: {
        droppedTables: ["KETQUA", "SINHVIEN", "MONHOC", "KHOA"],
        requiredKeywords: [
          { pattern: "DROP\\s+TABLE\\s+.*KETQUA[\\s\\S]*DROP\\s+TABLE\\s+.*SINHVIEN[\\s\\S]*DROP\\s+TABLE\\s+.*KHOA", label: "xóa KETQUA → SINHVIEN → KHOA theo đúng thứ tự con trước cha" }
        ]
      }
    },

    /* ===================== 101–105: COMMIT (5 CÂU — TCL) ===================== */
    {
      id: "sql_101",
      number: 101,
      level: "Dễ",
      topic: "COMMIT",
      title: "Giao dịch thêm khoa mới và xác nhận COMMIT",
      prompt: "Mở giao dịch (BEGIN TRANSACTION), thêm khoa ('ATTT', 'An toàn thông tin', 2018) vào bảng KHOA, rồi xác nhận lưu vĩnh viễn bằng COMMIT.",
      hint: "BEGIN TRANSACTION; INSERT INTO KHOA VALUES ('ATTT', 'An toàn thông tin', 2018); COMMIT;",
      solution: `BEGIN TRANSACTION;
INSERT INTO KHOA (MaKhoa, TenKhoa, NamThanhLap)
VALUES ('ATTT', 'An toàn thông tin', 2018);
COMMIT;`,
      type: "tcl",
      tclMode: "commit",
      checkQuery: "SELECT MaKhoa, TenKhoa, NamThanhLap FROM KHOA WHERE MaKhoa = 'ATTT';",
      requiredKeywords: [
        { pattern: "\\b(BEGIN(\\s+TRANSACTION)?|START\\s+TRANSACTION)\\b", label: "mở giao dịch BEGIN TRANSACTION / START TRANSACTION" },
        { pattern: "\\bCOMMIT\\b", label: "lệnh xác nhận COMMIT" }
      ]
    },
    {
      id: "sql_102",
      number: 102,
      level: "Dễ",
      topic: "COMMIT",
      title: "Giao dịch cộng học bổng cho SV02 và COMMIT",
      prompt: "Mở giao dịch, cập nhật HocBong = HocBong + 500000 cho sinh viên 'SV02' trong bảng SINHVIEN, sau đó COMMIT.",
      hint: "Bọc lệnh UPDATE SINHVIEN SET HocBong = HocBong + 500000 WHERE MaSV = 'SV02'; trong BEGIN TRANSACTION ... COMMIT;",
      solution: `BEGIN TRANSACTION;
UPDATE SINHVIEN
SET HocBong = HocBong + 500000
WHERE MaSV = 'SV02';
COMMIT;`,
      type: "tcl",
      tclMode: "commit",
      checkQuery: "SELECT MaSV, HocBong FROM SINHVIEN WHERE MaSV = 'SV02';",
      requiredKeywords: [
        { pattern: "\\b(BEGIN(\\s+TRANSACTION)?|START\\s+TRANSACTION)\\b", label: "BEGIN TRANSACTION" },
        { pattern: "\\bCOMMIT\\b", label: "COMMIT" }
      ]
    },
    {
      id: "sql_103",
      number: 103,
      level: "Trung bình",
      topic: "COMMIT",
      title: "Giao dịch phúc khảo điểm CSDL của SV05 và COMMIT",
      prompt: "Mở giao dịch, cập nhật Diem = 6.0 cho sinh viên 'SV05' ở môn 'CSDL' trong bảng KETQUA, rồi COMMIT.",
      hint: "Dùng BEGIN TRANSACTION; UPDATE KETQUA SET Diem = 6.0 WHERE MaSV = 'SV05' AND MaMH = 'CSDL'; COMMIT;",
      solution: `BEGIN TRANSACTION;
UPDATE KETQUA
SET Diem = 6.0
WHERE MaSV = 'SV05' AND MaMH = 'CSDL';
COMMIT;`,
      type: "tcl",
      tclMode: "commit",
      checkQuery: "SELECT MaSV, MaMH, Diem FROM KETQUA WHERE MaSV = 'SV05' AND MaMH = 'CSDL';",
      requiredKeywords: [
        { pattern: "\\b(BEGIN(\\s+TRANSACTION)?|START\\s+TRANSACTION)\\b", label: "BEGIN TRANSACTION" },
        { pattern: "\\bCOMMIT\\b", label: "COMMIT" }
      ]
    },
    {
      id: "sql_104",
      number: 104,
      level: "Trung bình",
      topic: "COMMIT",
      title: "Giao dịch đa bước: thêm môn học & thêm điểm rồi COMMIT",
      prompt: "Trong 1 giao dịch (BEGIN TRANSACTION ... COMMIT): thêm môn ('PYTHON', 'Lập trình Python', 3) vào MONHOC và thêm điểm ('SV01', 'PYTHON', 9.0) vào KETQUA.",
      hint: "Viết 2 lệnh INSERT liên tiếp bên trong cặp BEGIN TRANSACTION ... COMMIT;",
      solution: `BEGIN TRANSACTION;
INSERT INTO MONHOC (MaMH, TenMH, SoTinChi) VALUES ('PYTHON', 'Lập trình Python', 3);
INSERT INTO KETQUA (MaSV, MaMH, Diem) VALUES ('SV01', 'PYTHON', 9.0);
COMMIT;`,
      type: "tcl",
      tclMode: "commit",
      checkQuery: "SELECT MaSV, MaMH, Diem FROM KETQUA WHERE MaMH = 'PYTHON';",
      requiredKeywords: [
        { pattern: "\\b(BEGIN(\\s+TRANSACTION)?|START\\s+TRANSACTION)\\b", label: "BEGIN TRANSACTION" },
        { pattern: "\\bCOMMIT\\b", label: "COMMIT" }
      ]
    },
    {
      id: "sql_105",
      number: 105,
      level: "Khó",
      topic: "COMMIT",
      title: "Giao dịch chuyển khoa & cấp học bổng cho SV04",
      prompt: "Mở giao dịch, chuyển MaKhoa của 'SV04' sang 'CNTT' và cập nhật HocBong = 1000000 cho 'SV04', sau đó COMMIT.",
      hint: "UPDATE SINHVIEN SET MaKhoa = 'CNTT', HocBong = 1000000 WHERE MaSV = 'SV04'; bên trong BEGIN TRANSACTION ... COMMIT;",
      solution: `BEGIN TRANSACTION;
UPDATE SINHVIEN
SET MaKhoa = 'CNTT', HocBong = 1000000
WHERE MaSV = 'SV04';
COMMIT;`,
      type: "tcl",
      tclMode: "commit",
      checkQuery: "SELECT MaSV, MaKhoa, HocBong FROM SINHVIEN WHERE MaSV = 'SV04';",
      requiredKeywords: [
        { pattern: "\\b(BEGIN(\\s+TRANSACTION)?|START\\s+TRANSACTION)\\b", label: "BEGIN TRANSACTION" },
        { pattern: "\\bCOMMIT\\b", label: "COMMIT" }
      ]
    },

    /* ===================== 106–110: ROLLBACK (5 CÂU — TCL) ===================== */
    {
      id: "sql_106",
      number: 106,
      level: "Dễ",
      topic: "ROLLBACK",
      title: "Hủy thao tác xóa nhầm toàn bộ bảng KETQUA",
      prompt: "Mở giao dịch (BEGIN TRANSACTION), thử chạy lệnh DELETE FROM KETQUA; rồi lập tức khôi phục lại toàn bộ dữ liệu bằng ROLLBACK.",
      hint: "BEGIN TRANSACTION; DELETE FROM KETQUA; ROLLBACK;",
      solution: `BEGIN TRANSACTION;
DELETE FROM KETQUA;
ROLLBACK;`,
      type: "tcl",
      tclMode: "rollback",
      requiredKeywords: [
        { pattern: "\\b(BEGIN(\\s+TRANSACTION)?|START\\s+TRANSACTION)\\b", label: "BEGIN TRANSACTION" },
        { pattern: "DELETE\\s+FROM\\s+KETQUA", label: "lệnh DELETE FROM KETQUA" },
        { pattern: "\\bROLLBACK\\b", label: "lệnh hoàn tác ROLLBACK" }
      ]
    },
    {
      id: "sql_107",
      number: 107,
      level: "Dễ",
      topic: "ROLLBACK",
      title: "Hủy thao tác sửa nhầm học bổng toàn bảng SINHVIEN",
      prompt: "Mở giao dịch, chạy lệnh UPDATE SINHVIEN SET HocBong = 0; (quên WHERE) rồi lập tức hủy bỏ thay đổi bằng ROLLBACK.",
      hint: "BEGIN TRANSACTION; UPDATE SINHVIEN SET HocBong = 0; ROLLBACK;",
      solution: `BEGIN TRANSACTION;
UPDATE SINHVIEN SET HocBong = 0;
ROLLBACK;`,
      type: "tcl",
      tclMode: "rollback",
      requiredKeywords: [
        { pattern: "\\b(BEGIN(\\s+TRANSACTION)?|START\\s+TRANSACTION)\\b", label: "BEGIN TRANSACTION" },
        { pattern: "UPDATE\\s+SINHVIEN\\s+SET\\s+HocBong\\s*=\\s*0", label: "UPDATE SINHVIEN SET HocBong = 0" },
        { pattern: "\\bROLLBACK\\b", label: "ROLLBACK" }
      ]
    },
    {
      id: "sql_108",
      number: 108,
      level: "Trung bình",
      topic: "ROLLBACK",
      title: "Hủy giao dịch thêm sinh viên nhập sai thông tin",
      prompt: "Mở giao dịch, chèn sinh viên ('SV99', 'Test Loi', 2004, 'Nam', 'CNTT', 0) vào SINHVIEN rồi hủy bỏ giao dịch bằng ROLLBACK.",
      hint: "BEGIN TRANSACTION; INSERT INTO SINHVIEN VALUES (...); ROLLBACK;",
      solution: `BEGIN TRANSACTION;
INSERT INTO SINHVIEN (MaSV, HoTen, NamSinh, GioiTinh, MaKhoa, HocBong)
VALUES ('SV99', 'Test Loi', 2004, 'Nam', 'CNTT', 0);
ROLLBACK;`,
      type: "tcl",
      tclMode: "rollback",
      requiredKeywords: [
        { pattern: "\\b(BEGIN(\\s+TRANSACTION)?|START\\s+TRANSACTION)\\b", label: "BEGIN TRANSACTION" },
        { pattern: "INSERT\\s+INTO\\s+SINHVIEN", label: "INSERT INTO SINHVIEN" },
        { pattern: "\\bROLLBACK\\b", label: "ROLLBACK" }
      ]
    },
    {
      id: "sql_109",
      number: 109,
      level: "Trung bình",
      topic: "ROLLBACK",
      title: "Thử nghiệm cập nhật điểm rồi ROLLBACK giữ nguyên gốc",
      prompt: "Mở giao dịch, chạy UPDATE KETQUA SET Diem = 10 WHERE MaMH = 'CSDL'; rồi hoàn tác bằng ROLLBACK để bảng KETQUA giữ nguyên như ban đầu.",
      hint: "BEGIN TRANSACTION; UPDATE KETQUA SET Diem = 10 WHERE MaMH = 'CSDL'; ROLLBACK;",
      solution: `BEGIN TRANSACTION;
UPDATE KETQUA SET Diem = 10 WHERE MaMH = 'CSDL';
ROLLBACK;`,
      type: "tcl",
      tclMode: "rollback",
      requiredKeywords: [
        { pattern: "\\b(BEGIN(\\s+TRANSACTION)?|START\\s+TRANSACTION)\\b", label: "BEGIN TRANSACTION" },
        { pattern: "UPDATE\\s+KETQUA\\s+SET\\s+Diem\\s*=\\s*10", label: "UPDATE KETQUA SET Diem = 10" },
        { pattern: "\\bROLLBACK\\b", label: "ROLLBACK" }
      ]
    },
    {
      id: "sql_110",
      number: 110,
      level: "Khó",
      topic: "ROLLBACK",
      title: "Hoàn tác một phần giao dịch với SAVEPOINT & ROLLBACK TO",
      prompt: "Mở giao dịch: thêm khoa ('ATTT', 'An toàn thông tin', 2018) vào KHOA, tạo điểm lưu SAVEPOINT sp1;, thêm nhầm khoa ('LOI', 'Khoa lỗi', 2020), sau đó hoàn tác về sp1 bằng ROLLBACK TO sp1; và kết thúc bằng COMMIT;",
      hint: "BEGIN TRANSACTION; INSERT ...; SAVEPOINT sp1; INSERT ...; ROLLBACK TO sp1; COMMIT;",
      solution: `BEGIN TRANSACTION;
INSERT INTO KHOA (MaKhoa, TenKhoa, NamThanhLap) VALUES ('ATTT', 'An toàn thông tin', 2018);
SAVEPOINT sp1;
INSERT INTO KHOA (MaKhoa, TenKhoa, NamThanhLap) VALUES ('LOI', 'Khoa lỗi', 2020);
ROLLBACK TO sp1;
COMMIT;`,
      type: "tcl",
      tclMode: "savepoint",
      requiredKeywords: [
        { pattern: "\\b(BEGIN(\\s+TRANSACTION)?|START\\s+TRANSACTION)\\b", label: "BEGIN TRANSACTION" },
        { pattern: "\\bSAVEPOINT\\s+sp1\\b", label: "SAVEPOINT sp1" },
        { pattern: "\\bROLLBACK\\s+TO\\s+(SAVEPOINT\\s+)?sp1\\b", label: "ROLLBACK TO sp1" },
        { pattern: "\\bCOMMIT\\b", label: "COMMIT" }
      ]
    },

    /* ===================== 111–115: GRANT (5 CÂU — DCL) ===================== */
    {
      id: "sql_111",
      number: 111,
      level: "Dễ",
      topic: "GRANT",
      title: "Cấp quyền xem (SELECT) bảng SINHVIEN",
      prompt: "Viết lệnh DCL cấp quyền SELECT trên bảng SINHVIEN cho người dùng sv_user.",
      hint: "Cú pháp chuẩn: GRANT SELECT ON SINHVIEN TO sv_user;",
      solution: "GRANT SELECT ON SINHVIEN TO sv_user;",
      type: "dcl",
      dclSpec: {
        action: "GRANT",
        privileges: ["SELECT"],
        table: "SINHVIEN",
        user: "sv_user"
      }
    },
    {
      id: "sql_112",
      number: 112,
      level: "Dễ",
      topic: "GRANT",
      title: "Cấp quyền SELECT và INSERT trên bảng KETQUA",
      prompt: "Cấp đồng thời quyền SELECT và INSERT trên bảng KETQUA cho người dùng giangvien.",
      hint: "GRANT SELECT, INSERT ON KETQUA TO giangvien;",
      solution: "GRANT SELECT, INSERT ON KETQUA TO giangvien;",
      type: "dcl",
      dclSpec: {
        action: "GRANT",
        privileges: ["SELECT", "INSERT"],
        table: "KETQUA",
        user: "giangvien"
      }
    },
    {
      id: "sql_113",
      number: 113,
      level: "Trung bình",
      topic: "GRANT",
      title: "Cấp quyền SELECT, UPDATE, DELETE trên bảng MONHOC",
      prompt: "Cấp các quyền SELECT, UPDATE, DELETE trên bảng MONHOC cho người dùng daotao.",
      hint: "GRANT SELECT, UPDATE, DELETE ON MONHOC TO daotao;",
      solution: "GRANT SELECT, UPDATE, DELETE ON MONHOC TO daotao;",
      type: "dcl",
      dclSpec: {
        action: "GRANT",
        privileges: ["SELECT", "UPDATE", "DELETE"],
        table: "MONHOC",
        user: "daotao"
      }
    },
    {
      id: "sql_114",
      number: 114,
      level: "Trung bình",
      topic: "GRANT",
      title: "Cấp toàn quyền ALL PRIVILEGES trên bảng KHOA",
      prompt: "Cấp toàn quyền (ALL PRIVILEGES) trên bảng KHOA cho người dùng admin_db.",
      hint: "GRANT ALL PRIVILEGES ON KHOA TO admin_db;",
      solution: "GRANT ALL PRIVILEGES ON KHOA TO admin_db;",
      type: "dcl",
      dclSpec: {
        action: "GRANT",
        privileges: ["ALL"],
        table: "KHOA",
        user: "admin_db"
      }
    },
    {
      id: "sql_115",
      number: 115,
      level: "Khó",
      topic: "GRANT",
      title: "Cấp quyền kèm WITH GRANT OPTION (cho phép cấp tiếp)",
      prompt: "Cấp quyền SELECT trên bảng SINHVIEN cho người dùng truongkhoa kèm tùy chọn cho phép người này cấp tiếp quyền cho người khác (WITH GRANT OPTION).",
      hint: "GRANT SELECT ON SINHVIEN TO truongkhoa WITH GRANT OPTION;",
      solution: "GRANT SELECT ON SINHVIEN TO truongkhoa WITH GRANT OPTION;",
      type: "dcl",
      dclSpec: {
        action: "GRANT",
        privileges: ["SELECT"],
        table: "SINHVIEN",
        user: "truongkhoa",
        withGrantOption: true
      }
    },

    /* ===================== 116–120: REVOKE (5 CÂU — DCL) ===================== */
    {
      id: "sql_116",
      number: 116,
      level: "Dễ",
      topic: "REVOKE",
      title: "Thu hồi quyền DELETE trên bảng SINHVIEN",
      prompt: "Viết lệnh DCL thu hồi quyền DELETE trên bảng SINHVIEN từ người dùng sv_user.",
      hint: "Cú pháp chuẩn: REVOKE DELETE ON SINHVIEN FROM sv_user;",
      solution: "REVOKE DELETE ON SINHVIEN FROM sv_user;",
      type: "dcl",
      dclSpec: {
        action: "REVOKE",
        privileges: ["DELETE"],
        table: "SINHVIEN",
        user: "sv_user"
      }
    },
    {
      id: "sql_117",
      number: 117,
      level: "Dễ",
      topic: "REVOKE",
      title: "Thu hồi quyền INSERT và UPDATE trên bảng KETQUA",
      prompt: "Thu hồi đồng thời quyền INSERT và UPDATE trên bảng KETQUA từ người dùng trogiang.",
      hint: "REVOKE INSERT, UPDATE ON KETQUA FROM trogiang;",
      solution: "REVOKE INSERT, UPDATE ON KETQUA FROM trogiang;",
      type: "dcl",
      dclSpec: {
        action: "REVOKE",
        privileges: ["INSERT", "UPDATE"],
        table: "KETQUA",
        user: "trogiang"
      }
    },
    {
      id: "sql_118",
      number: 118,
      level: "Trung bình",
      topic: "REVOKE",
      title: "Thu hồi quyền SELECT trên bảng KHOA",
      prompt: "Thu hồi quyền SELECT trên bảng KHOA từ người dùng khach.",
      hint: "REVOKE SELECT ON KHOA FROM khach;",
      solution: "REVOKE SELECT ON KHOA FROM khach;",
      type: "dcl",
      dclSpec: {
        action: "REVOKE",
        privileges: ["SELECT"],
        table: "KHOA",
        user: "khach"
      }
    },
    {
      id: "sql_119",
      number: 119,
      level: "Trung bình",
      topic: "REVOKE",
      title: "Thu hồi toàn bộ quyền ALL PRIVILEGES trên MONHOC",
      prompt: "Thu hồi toàn bộ quyền (ALL PRIVILEGES) trên bảng MONHOC từ người dùng intern.",
      hint: "REVOKE ALL PRIVILEGES ON MONHOC FROM intern;",
      solution: "REVOKE ALL PRIVILEGES ON MONHOC FROM intern;",
      type: "dcl",
      dclSpec: {
        action: "REVOKE",
        privileges: ["ALL"],
        table: "MONHOC",
        user: "intern"
      }
    },
    {
      id: "sql_120",
      number: 120,
      level: "Khó",
      topic: "REVOKE",
      title: "Thu hồi quyền dây chuyền bằng CASCADE",
      prompt: "Thu hồi quyền SELECT trên bảng SINHVIEN từ người dùng truongkhoa kèm tùy chọn thu hồi dây chuyền (CASCADE) mọi quyền mà truongkhoa đã cấp tiếp cho người khác.",
      hint: "REVOKE SELECT ON SINHVIEN FROM truongkhoa CASCADE;",
      solution: "REVOKE SELECT ON SINHVIEN FROM truongkhoa CASCADE;",
      type: "dcl",
      dclSpec: {
        action: "REVOKE",
        privileges: ["SELECT"],
        table: "SINHVIEN",
        user: "truongkhoa",
        cascade: true
      }
    }
  ]
};
