window.CSDL_DATA.chapters.push({
  "id": "ch3",
  "number": 3,
  "title": "Mô hình Quan hệ & Ánh xạ ER → Quan hệ",
  "shortTitle": "Mô hình Quan hệ & Ánh xạ",
  "icon": "🗂️",
  "color": "#0891b2",
  "summary": "Nền tảng toán học của mô hình quan hệ (E. F. Codd 1970), 7 đặc tính quan hệ, phân biệt bảng SQL, hệ thống khóa, ràng buộc toàn vẹn và thuật toán 7 bước ánh xạ lược đồ ER sang lược đồ quan hệ.",
  "theory": [
    {
      "heading": "1. Mô hình Quan hệ & Định nghĩa hình thức",
      "points": [
        "Được <strong>E. F. Codd</strong> (IBM) đề xuất năm <strong>1970</strong>; là mô hình <strong>hướng bản ghi ở mức logic</strong>, xây dựng trên nền tảng toán học của <strong>lý thuyết tập hợp</strong> và <strong>logic vị từ bậc nhất</strong>.",
        "<strong>Lược đồ quan hệ</strong> ký hiệu <code>R(A₁:D₁, A₂:D₂, …, Aₙ:Dₙ)</code>, trong đó <code>Aᵢ</code> là thuộc tính và <code>Dᵢ</code> là <strong>miền giá trị</strong> (domain) quy định tập giá trị hợp lệ.",
        "<strong>Thể hiện quan hệ</strong> <code>r</code> là một tập con hữu hạn của tích Descartes: <code>r ⊆ D₁ × D₂ × … × Dₙ</code>. Mỗi phần tử của <code>r</code> là một <strong>bộ (tuple)</strong>.",
        "<strong>Bậc (degree)</strong> là số lượng thuộc tính (số cột); <strong>Lực lượng (cardinality)</strong> là số lượng bộ hiện có (số hàng).",
        "Thuật ngữ tương đương: <strong>Quan hệ / Bảng / Tệp</strong>; <strong>Bộ / Hàng / Bản ghi</strong>; <strong>Thuộc tính / Cột / Trường</strong>."
      ],
      "example": "Bảng <code>SINHVIEN(MaSV, HoTen, NgaySinh, Lop)</code> có bậc là 4; nếu lớp có 45 sinh viên đang theo học thì lực lượng tại thời điểm đó là 45."
    },
    {
      "heading": "2. 7 Đặc tính Quan hệ, Lược đồ vs Thể hiện & Bảng SQL",
      "points": [
        "7 đặc tính cốt lõi bắt nguồn từ lý thuyết tập hợp: tên quan hệ phân biệt, tên thuộc tính trong cùng quan hệ phân biệt, <strong>giá trị tại mỗi ô là nguyên tố (1NF)</strong>, mỗi cột đồng nhất miền giá trị, <strong>không có hai bộ trùng nhau</strong>, thứ tự hàng và thứ tự cột không quan trọng.",
        "<strong>2 kiểu vi phạm tính nguyên tố</strong>: thuộc tính <em>phức hợp</em> (gộp nhiều thành phần vào 1 ô → tách thành nhiều cột đơn) và thuộc tính <em>đa trị</em> (nhiều giá trị trong 1 ô → tách bảng riêng, không tạo <code>SDT1, SDT2</code>).",
        "<strong>Lược đồ (intension)</strong> là cấu trúc cố định, ít thay đổi; <strong>Thể hiện (extension/snapshot)</strong> là dữ liệu tại một thời điểm, thay đổi liên tục. Hai thể hiện chỉ khác thứ tự hàng hoặc thứ tự cột vẫn <strong>tương đương nhau</strong>.",
        "<strong>Khác biệt Bảng SQL vs Quan hệ lý thuyết</strong>: SQL cho phép trùng dòng nếu thiếu <code>PRIMARY KEY/UNIQUE</code>, thứ tự cột có ý nghĩa (khi dùng <code>SELECT *</code>, <code>INSERT</code> không liệt kê cột), hỗ trợ giá trị <code>NULL</code> kéo theo <strong>logic 3 giá trị</strong> (TRUE/FALSE/UNKNOWN), và <code>SELECT</code> trả về <strong>đa tập (bag)</strong> thay vì tập hợp."
      ],
      "example": "Lưu <code>DiaChi = '12 Lê Lợi, Q1, TP.HCM'</code> là vi phạm dạng phức hợp; còn lưu <code>SoDT = '0901..., 0912...'</code> trong cùng một ô là vi phạm dạng đa trị."
    },
    {
      "heading": "3. Hệ thống Khóa trong Mô hình Quan hệ",
      "points": [
        "<strong>Siêu khóa (Superkey)</strong>: tập thuộc tính xác định duy nhất mỗi bộ trong quan hệ. Mọi tập cha của siêu khóa cũng là siêu khóa.",
        "<strong>Khóa dự bị (Candidate Key)</strong>: siêu khóa <strong>tối thiểu</strong> (bỏ bất kỳ thuộc tính nào đi thì không còn là siêu khóa nữa).",
        "<strong>Khóa chính (Primary Key - PK)</strong>: một khóa dự bị được chọn làm định danh chính; các khóa dự bị còn lại gọi là <strong>Khóa thay thế (Alternate Key)</strong>.",
        "<strong>Khóa ngoại (Foreign Key - FK)</strong>: thuộc tính (hoặc tập thuộc tính) ở bảng con tham chiếu đến khóa chính (hoặc khóa dự bị) ở bảng cha. FK cần <strong>cùng miền giá trị tương thích</strong> (tên cột không bắt buộc giống), giá trị phải <code>NULL</code> hoặc khớp một giá trị tồn tại ở bảng cha.",
        "<strong>Khóa ngoại đệ quy</strong>: khóa ngoại tham chiếu đến khóa chính của <em>chính bảng đó</em> (ví dụ <code>MaQuanLy</code> tham chiếu <code>MaNV</code> trong bảng <code>NHANVIEN</code>)."
      ],
      "example": "Trong bảng <code>CONGDAN(CCCD, SoHoChieu, Email, HoTen)</code>: <code>{CCCD}</code> và <code>{SoHoChieu}</code> đều là khóa dự bị; nếu chọn <code>CCCD</code> làm khóa chính thì <code>SoHoChieu</code> là khóa thay thế, còn <code>{CCCD, HoTen}</code> chỉ là siêu khóa."
    },
    {
      "heading": "4. Ràng buộc Toàn vẹn & Xử lý Vi phạm Tham chiếu",
      "points": [
        "<strong>Toàn vẹn miền giá trị</strong>: mỗi giá trị thuộc tính phải thuộc miền <code>Dᵢ</code> đã khai báo (kiểu dữ liệu, định dạng, phạm vi).",
        "<strong>Toàn vẹn thực thể (Entity Integrity)</strong>: không có thuộc tính nào thuộc <strong>khóa chính</strong> được phép nhận giá trị <code>NULL</code>.",
        "<strong>Toàn vẹn tham chiếu (Referential Integrity)</strong>: giá trị khóa ngoại ở bảng con phải khớp với khóa chính của bảng cha hoặc nhận <code>NULL</code>.",
        "<strong>Ràng buộc ngữ nghĩa (nghiệp vụ)</strong>: các quy tắc riêng của hệ thống, cài đặt bằng <code>CHECK</code>, <code>ASSERTION</code> hoặc <code>TRIGGER</code>.",
        "<strong>4 cơ chế xử lý vi phạm khi xóa/sửa bảng cha</strong>: <code>NO ACTION / RESTRICT</code> (mặc định — từ chối thao tác), <code>CASCADE</code> (xóa/sửa dây chuyền bảng con), <code>SET NULL</code> (đặt FK về NULL), <code>SET DEFAULT</code> (đặt FK về giá trị mặc định)."
      ],
      "example": "Khi xóa một danh mục sản phẩm đang có hàng hóa tham chiếu, nếu cài <code>RESTRICT</code> hệ thống sẽ báo lỗi từ chối; nếu cài <code>SET NULL</code> thì các sản phẩm thuộc danh mục đó được giữ lại với <code>MaDanhMuc = NULL</code>."
    },
    {
      "heading": "5. Thuật toán Ánh xạ ER → Quan hệ (Bước 1–6)",
      "points": [
        "<strong>3 nguyên tắc xuyên suốt</strong>: thuộc tính <em>phức hợp</em> → chỉ giữ các thành phần đơn; <em>đa trị</em> → tách bảng mới có <code>PK = PK_cha + thuộc_tính_đa_trị</code>; <em>dẫn xuất</em> → thường không lưu mà tính khi truy vấn.",
        "<strong>B1 (Thực thể mạnh)</strong> → tạo 1 quan hệ với PK tương ứng. <strong>B2 (Thực thể yếu)</strong> → tạo 1 quan hệ có <code>PK = FK_chủ + khóa_bộ_phận</code>, FK phải <code>NOT NULL</code> và nên dùng <code>ON DELETE CASCADE</code>.",
        "<strong>B3 (Liên kết nhị phân)</strong>: <strong>1:N</strong> → đưa PK phía 1 sang phía N làm FK (tham gia toàn bộ → <code>NOT NULL</code>); <strong>M:N</strong> → tạo bảng nối mới có <code>PK = K₁ ∪ K₂</code>; <strong>1:1</strong> → đặt FK (+<code>UNIQUE</code>) vào phía tham gia toàn bộ, hoặc gộp 1 bảng nếu cả hai tham gia toàn bộ.",
        "<strong>B4 (Thực thể kết hợp)</strong>: không có định danh riêng → dùng khóa tổ hợp; có định danh riêng → dùng <em>surrogate key</em> (lưu ý thêm <code>UNIQUE</code> cho cặp FK gốc nếu muốn cấm trùng lặp).",
        "<strong>B5 (Đệ quy)</strong>: 1:N → thêm FK đệ quy (gần như luôn cho phép <code>NULL</code> để chèn nút gốc); M:N → tách thành 2 bảng và đặt tên cột khác nhau để phân biệt 2 vai trò. <strong>B6 (Nhiều ngôi)</strong> → tạo bảng mới gồm các FK (nếu có 1 phía lực lượng 1 thì loại khỏi PK; nếu lặp theo thời gian thì thêm cột ngày/giờ hoặc khóa thay thế)."
      ],
      "example": "Liên kết M:N giữa <code>SINHVIEN</code> và <code>MONHOC</code> (có thuộc tính <code>Diem</code>) ánh xạ thành bảng nối <code>DANGKY(<u>MaSV</u>, <u>MaMH</u>, Diem)</code>."
    },
    {
      "heading": "6. Ánh xạ Lớp cha/Lớp con (Bước 7) & Bài toán Con gà – Quả trứng",
      "points": [
        "<strong>Phương án A (Cha + các Con)</strong>: tạo bảng cho lớp cha và từng lớp con (PK con cũng là FK trỏ về cha) — áp dụng được cho <strong>mọi trường hợp</strong> (rời nhau/giao nhau, toàn bộ/bộ phận).",
        "<strong>Phương án B (Chỉ các lớp Con)</strong>: sao chép thuộc tính cha xuống từng bảng con — chỉ nên dùng khi <strong>toàn bộ và rời nhau (total, disjoint)</strong>.",
        "<strong>Phương án C (1 bảng + 1 cột phân biệt)</strong>: gộp tất cả vào 1 bảng, thêm cột loại — dùng khi <strong>rời nhau</strong>, nhưng sinh ra nhiều giá trị <code>NULL</code>.",
        "<strong>Phương án D (1 bảng + nhiều cột luận lý)</strong>: gộp vào 1 bảng, mỗi lớp con là một cột cờ boolean (<code>LaGiangVien</code>, <code>LaQuanLy</code>) — phù hợp khi <strong>giao nhau (overlapping)</strong>.",
        "<strong>Bài toán \"Con gà – Quả trứng\"</strong>: khi <code>NHANVIEN.MaPB NOT NULL</code> trỏ tới <code>PHONGBAN</code> và <code>PHONGBAN.MaTruongPhong NOT NULL</code> trỏ ngược lại <code>NHANVIEN</code>. Khắc phục khi tạo bảng bằng <code>ALTER TABLE</code> thêm FK sau; khắc phục khi chèn dữ liệu bằng ràng buộc trì hoãn <code>DEFERRABLE INITIALLY DEFERRED</code> (hoặc tạm cho phép NULL rồi <code>UPDATE</code>)."
      ],
      "example": "Hệ thống quản lý nhân sự có <code>NHANVIEN</code> gồm hai lớp con giao nhau là <code>KySu</code> và <code>QuanLy</code>: nếu muốn truy vấn nhanh trên 1 bảng duy nhất, chọn phương án D với hai cột cờ <code>LaKySu</code>, <code>LaQuanLy</code>."
    }
  ],
  "questions": [
    {
      "id": "ch3_q1",
      "q": "Mô hình cơ sở dữ liệu quan hệ được ai đề xuất và vào năm nào?",
      "options": [
        "E. F. Codd tại IBM năm 1970",
        "Peter Chen tại MIT năm 1976",
        "Charles Bachman năm 1969",
        "Raymond Boyce tại IBM năm 1974"
      ],
      "answer": 0,
      "explain": "Edgar F. Codd (IBM Research) công bố bài báo nền tảng về mô hình quan hệ vào năm 1970."
    },
    {
      "id": "ch3_q2",
      "q": "Nền tảng toán học trực tiếp của mô hình quan hệ là gì?",
      "options": [
        "Lý thuyết đồ thị và đại số tuyến tính",
        "Lý thuyết tập hợp và logic vị từ bậc nhất",
        "Giải tích số và xác suất thống kê",
        "Lý thuyết tự động hữu hạn và cây nhị phân"
      ],
      "answer": 1,
      "explain": "Mô hình quan hệ dựa trên lý thuyết tập hợp (quan hệ là tập con tích Descartes) và logic vị từ bậc nhất."
    },
    {
      "id": "ch3_q3",
      "q": "Xét về mức độ trừu tượng, mô hình quan hệ thuộc loại mô hình nào?",
      "options": [
        "Mô hình khái niệm mức cao",
        "Mô hình vật lý mức trong",
        "Mô hình hướng bản ghi ở mức logic",
        "Mô hình hướng đối tượng mức ngoài"
      ],
      "answer": 2,
      "explain": "Mô hình quan hệ là mô hình dữ liệu hướng bản ghi ở mức logic (representational/logical model)."
    },
    {
      "id": "ch3_q4",
      "q": "Cho lược đồ quan hệ R(A₁:D₁, A₂:D₂, …, Aₙ:Dₙ). Thể hiện quan hệ r được định nghĩa hình thức là gì?",
      "options": [
        "r = D₁ ∪ D₂ ∪ … ∪ Dₙ",
        "r = D₁ ∩ D₂ ∩ … ∩ Dₙ",
        "r ⊆ A₁ × A₂ × … × Aₙ",
        "r ⊆ D₁ × D₂ × … × Dₙ"
      ],
      "answer": 3,
      "explain": "Một thể hiện quan hệ r là một tập con hữu hạn của tích Descartes các miền giá trị D₁ × D₂ × … × Dₙ."
    },
    {
      "id": "ch3_q5",
      "q": "Trong mô hình quan hệ, 'Bậc (degree)' và 'Lực lượng (cardinality)' của một quan hệ lần lượt là gì?",
      "options": [
        "Số cột (thuộc tính) và số hàng (bộ)",
        "Số hàng (bộ) và số cột (thuộc tính)",
        "Số khóa dự bị và số khóa ngoại",
        "Số miền giá trị khác nhau và số bảng trong CSDL"
      ],
      "answer": 0,
      "explain": "Bậc (degree) là số thuộc tính (cột) của lược đồ; lực lượng (cardinality) là số bộ (hàng) trong thể hiện hiện tại."
    },
    {
      "id": "ch3_q6",
      "q": "Bộ ba thuật ngữ tương đương nào sau đây là ĐÚNG giữa Lý thuyết quan hệ — SQL — Hệ thống tệp truyền thống?",
      "options": [
        "Quan hệ — Bản ghi — Trường",
        "Bộ — Hàng — Bản ghi",
        "Thuộc tính — Bảng — Tệp",
        "Miền giá trị — Hàng — Tệp"
      ],
      "answer": 1,
      "explain": "Tương ứng đúng là: Quan hệ/Bảng/Tệp; Bộ/Hàng/Bản ghi; Thuộc tính/Cột/Trường."
    },
    {
      "id": "ch3_q7",
      "q": "Vì sao trong mô hình quan hệ lý thuyết, thứ tự các bộ (hàng) không quan trọng và không có hai bộ trùng nhau?",
      "options": [
        "Vì hệ quản trị tự động sắp xếp theo khóa chính",
        "Vì SQL bắt buộc luôn có mệnh đề ORDER BY",
        "Vì thể hiện quan hệ là một tập hợp (set) các bộ theo lý thuyết tập hợp",
        "Vì bộ nhớ đĩa cứng lưu trữ ngẫu nhiên"
      ],
      "answer": 2,
      "explain": "Trong lý thuyết tập hợp, tập hợp không phân biệt thứ tự phần tử và không chứa phần tử trùng lặp."
    },
    {
      "id": "ch3_q8",
      "q": "Đặc tính 'giá trị tại mỗi ô của quan hệ là nguyên tố (atomic)' gắn liền với chuẩn hóa nào?",
      "options": [
        "Dạng chuẩn 2 (2NF)",
        "Dạng chuẩn 3 (3NF)",
        "Dạng chuẩn Boyce-Codd (BCNF)",
        "Dạng chuẩn 1 (1NF)"
      ],
      "answer": 3,
      "explain": "Yêu cầu mọi giá trị thuộc tính đều nguyên tố (không phức hợp, không đa trị) chính là điều kiện của 1NF."
    },
    {
      "id": "ch3_q9",
      "q": "Điểm khác biệt nào sau đây giữa Bảng SQL thực tế và Quan hệ lý thuyết là ĐÚNG?",
      "options": [
        "Bảng SQL cho phép các dòng trùng nhau nếu không khai báo PRIMARY KEY hoặc UNIQUE",
        "Bảng SQL không hỗ trợ giá trị NULL",
        "Quan hệ lý thuyết luôn dùng logic 3 giá trị còn SQL dùng logic 2 giá trị",
        "Lệnh SELECT trong SQL luôn tự động loại bỏ các dòng trùng lặp"
      ],
      "answer": 0,
      "explain": "Trong SQL, bảng và kết quả SELECT là đa tập (bag), cho phép dòng trùng lặp trừ khi có ràng buộc PK/UNIQUE hoặc dùng DISTINCT."
    },
    {
      "id": "ch3_q10",
      "q": "Sự xuất hiện của giá trị NULL trong SQL kéo theo hệ quả logic nào?",
      "options": [
        "Mọi phép so sánh với NULL đều trả về FALSE",
        "SQL phải dùng logic 3 giá trị: TRUE, FALSE và UNKNOWN",
        "NULL bằng với số 0 và chuỗi rỗng ''",
        "Không thể sử dụng khóa ngoại trong bảng có NULL"
      ],
      "answer": 1,
      "explain": "So sánh với NULL cho kết quả UNKNOWN, dẫn đến hệ thống logic 3 giá trị (Three-Valued Logic) trong SQL."
    },
    {
      "id": "ch3_q11",
      "q": "Cột HoTen lưu 'Nguyễn Văn An' nhưng ứng dụng cần thường xuyên tìm kiếm và sắp xếp theo Tên ('An'). Đây là ví dụ của kiểu vi phạm tính nguyên tố nào và cách xử lý đúng?",
      "options": [
        "Thuộc tính đa trị → tách thành bảng riêng",
        "Thuộc tính dẫn xuất → xóa bỏ cột này",
        "Thuộc tính phức hợp → tách thành các cột đơn như Ho, TenDem, Ten",
        "Không vi phạm gì vì chuỗi ký tự luôn nguyên tố"
      ],
      "answer": 2,
      "explain": "Khi cần xử lý từng thành phần bên trong, giá trị gộp là thuộc tính phức hợp và cần tách thành các cột đơn."
    },
    {
      "id": "ch3_q12",
      "q": "Một sinh viên có thể có nhiều số điện thoại. Cách xử lý vi phạm thuộc tính đa trị nào sau đây là ĐÚNG chuẩn thiết kế quan hệ?",
      "options": [
        "Lưu tất cả số điện thoại cách nhau bằng dấu phẩy trong một cột SoDT",
        "Tạo cố định các cột SoDT1, SoDT2, SoDT3 trong bảng SINHVIEN",
        "Chuyển kiểu dữ liệu cột SoDT sang TEXT",
        "Tách thành bảng riêng SINHVIEN_SDT(MaSV, SoDT) với khóa chính là (MaSV, SoDT)"
      ],
      "answer": 3,
      "explain": "Tạo SDT1, SDT2 gây giới hạn số lượng và nhiều NULL; chuẩn thiết kế là tách bảng riêng có PK = PK cha + thuộc tính đa trị."
    },
    {
      "id": "ch3_q13",
      "q": "Khẳng định nào phân biệt ĐÚNG giữa Lược đồ (intension) và Thể hiện (extension) của một quan hệ?",
      "options": [
        "Lược đồ tương đối cố định mô tả cấu trúc; thể hiện là ảnh chụp dữ liệu thay đổi liên tục theo thời gian",
        "Lược đồ thay đổi mỗi khi thêm dòng mới; thể hiện cố định từ lúc tạo CSDL",
        "Lược đồ chỉ tồn tại ở mức vật lý; thể hiện chỉ tồn tại ở mức khung nhìn",
        "Lược đồ là tập các hàng; thể hiện là tập các cột"
      ],
      "answer": 0,
      "explain": "Lược đồ (intension) định nghĩa cấu trúc ít đổi; thể hiện (extension/snapshot) là dữ liệu tại một thời điểm, biến động thường xuyên."
    },
    {
      "id": "ch3_q14",
      "q": "Hai thể hiện r₁ và r₂ của cùng một lược đồ quan hệ R chỉ khác nhau về thứ tự các hàng và thứ tự các cột (kèm tên cột). Nhận xét nào đúng theo lý thuyết quan hệ?",
      "options": [
        "r₁ và r₂ là hai thể hiện khác nhau hoàn toàn",
        "r₁ và r₂ tương đương nhau về mặt quan hệ",
        "Chỉ tương đương nếu giữ nguyên thứ tự cột",
        "Chỉ tương đương nếu giữ nguyên thứ tự hàng"
      ],
      "answer": 1,
      "explain": "Trong mô hình quan hệ hình thức (dùng ánh xạ tên thuộc tính → giá trị), việc hoán vị hàng hoặc hoán vị cột (giữ nguyên tên cột) không làm thay đổi quan hệ."
    },
    {
      "id": "ch3_q15",
      "q": "Giả sử bảng SINHVIEN(MaSV, CCCD, HoTen, Email) có MaSV và CCCD đều duy nhất và không NULL. Tập thuộc tính nào sau đây là SIÊU KHÓA nhưng KHÔNG phải KHÓA DỰ BỊ?",
      "options": [
        "{MaSV}",
        "{CCCD}",
        "{MaSV, HoTen}",
        "{HoTen, Email}"
      ],
      "answer": 2,
      "explain": "{MaSV, HoTen} xác định duy nhất mỗi bộ nên là siêu khóa, nhưng không tối thiểu vì bỏ HoTen đi {MaSV} vẫn là siêu khóa."
    },
    {
      "id": "ch3_q16",
      "q": "Định nghĩa chính xác của Khóa dự bị (Candidate Key) là gì?",
      "options": [
        "Bất kỳ thuộc tính nào có giá trị không trùng lặp ở dữ liệu mẫu hiện tại",
        "Tập thuộc tính chứa khóa ngoại trỏ sang bảng khác",
        "Tập tất cả các thuộc tính của quan hệ",
        "Một siêu khóa tối thiểu (không có tập con thực sự nào là siêu khóa)"
      ],
      "answer": 3,
      "explain": "Khóa dự bị là siêu khóa thỏa tính tối thiểu: loại bỏ bất kỳ thuộc tính nào sẽ làm mất tính duy nhất."
    },
    {
      "id": "ch3_q17",
      "q": "Nếu một quan hệ có 3 khóa dự bị, người thiết kế chọn 1 khóa làm khóa chính (Primary Key) thì 2 khóa dự bị còn lại được gọi là gì?",
      "options": [
        "Khóa thay thế (Alternate Key)",
        "Khóa ngoại (Foreign Key)",
        "Khóa bộ phận (Partial Key)",
        "Khóa yếu (Weak Key)"
      ],
      "answer": 0,
      "explain": "Các khóa dự bị không được chọn làm khóa chính được gọi là khóa thay thế (Alternate Key / Secondary Key)."
    },
    {
      "id": "ch3_q18",
      "q": "Điều kiện nào sau đây là BẮT BUỘC đối với một Khóa ngoại (Foreign Key)?",
      "options": [
        "Tên cột khóa ngoại phải trùng khớp hoàn toàn với tên cột khóa chính ở bảng cha",
        "Miền giá trị của khóa ngoại phải tương thích với khóa được tham chiếu ở bảng cha",
        "Khóa ngoại tuyệt đối không bao giờ được phép chứa giá trị NULL",
        "Khóa ngoại bắt buộc phải tham chiếu đến một bảng khác, không được tham chiếu chính bảng chứa nó"
      ],
      "answer": 1,
      "explain": "Khóa ngoại chỉ cần miền giá trị tương thích; tên cột có thể khác, có thể nhận NULL (nếu nghiệp vụ cho phép), và có thể tham chiếu chính bảng mình (đệ quy)."
    },
    {
      "id": "ch3_q19",
      "q": "Ràng buộc Toàn vẹn thực thể (Entity Integrity) phát biểu điều gì?",
      "options": [
        "Mọi cột trong bảng đều không được chứa NULL",
        "Khóa ngoại không được chứa giá trị NULL",
        "Không có thuộc tính nào thuộc khóa chính được phép nhận giá trị NULL",
        "Mỗi bảng phải có ít nhất một khóa ngoại"
      ],
      "answer": 2,
      "explain": "Toàn vẹn thực thể đảm bảo định danh thực thể luôn xác định: mọi thành phần của Primary Key đều phải NOT NULL."
    },
    {
      "id": "ch3_q20",
      "q": "Ràng buộc Toàn vẹn tham chiếu (Referential Integrity) yêu cầu giá trị của khóa ngoại ở bảng con phải thỏa mãn điều gì?",
      "options": [
        "Luôn khác NULL và lớn hơn 0",
        "Duy nhất trong toàn bộ bảng con",
        "Trùng với giá trị trung bình của bảng cha",
        "Hoặc bằng NULL, hoặc khớp với một giá trị khóa chính (khóa dự bị) đang tồn tại ở bảng cha"
      ],
      "answer": 3,
      "explain": "Toàn vẹn tham chiếu cấm 'tham chiếu treo' (dangling reference): FK phải NULL hoặc khớp một giá trị hợp lệ ở bảng cha."
    },
    {
      "id": "ch3_q21",
      "q": "Quy định 'Lương của nhân viên không được vượt quá lương của trưởng phòng quản lý trực tiếp' thuộc loại ràng buộc nào?",
      "options": [
        "Ràng buộc ngữ nghĩa (nghiệp vụ) — cài bằng ASSERTION hoặc TRIGGER",
        "Ràng buộc miền giá trị",
        "Ràng buộc toàn vẹn thực thể",
        "Ràng buộc khóa dự bị"
      ],
      "answer": 0,
      "explain": "Đây là ràng buộc nghiệp vụ liên bộ/liên bảng, thuộc nhóm ràng buộc ngữ nghĩa, thường cài bằng ASSERTION hoặc TRIGGER."
    },
    {
      "id": "ch3_q22",
      "q": "Hành động mặc định của hầu hết các hệ quản trị CSDL SQL khi xóa một bản ghi ở bảng cha đang được bảng con tham chiếu là gì?",
      "options": [
        "CASCADE",
        "NO ACTION / RESTRICT (từ chối thao tác xóa)",
        "SET NULL",
        "SET DEFAULT"
      ],
      "answer": 1,
      "explain": "Mặc định trong chuẩn SQL là NO ACTION (hoặc RESTRICT), tức là từ chối thao tác làm vi phạm toàn vẹn tham chiếu."
    },
    {
      "id": "ch3_q23",
      "q": "Trong bảng DONHANG(MaDH, NgayDat) và CHITIET_DH(MaDH, MaSP, SoLuong), khi xóa một đơn hàng thì các dòng chi tiết của đơn hàng đó cũng phải tự động bị xóa theo. Nên khai báo hành động tham chiếu nào?",
      "options": [
        "ON DELETE RESTRICT",
        "ON DELETE SET NULL",
        "ON DELETE CASCADE",
        "ON DELETE SET DEFAULT"
      ],
      "answer": 2,
      "explain": "Chi tiết đơn hàng phụ thuộc tồn tại vào đơn hàng; xóa đơn hàng kéo theo xóa chi tiết dùng ON DELETE CASCADE."
    },
    {
      "id": "ch3_q24",
      "q": "Nếu cột MaPhong trong bảng NHANVIEN khai báo NOT NULL và tham chiếu PHONGBAN(MaPhong), điều gì xảy ra nếu ta đặt ON DELETE SET NULL và xóa một phòng ban đang có nhân viên?",
      "options": [
        "Hệ thống tự động bỏ ràng buộc NOT NULL và gán NULL",
        "Hệ thống tự động xóa luôn các nhân viên thuộc phòng đó",
        "Hệ thống gán giá trị 0 cho MaPhong",
        "Thao tác thất bại/báo lỗi vì xung đột giữa SET NULL và ràng buộc NOT NULL"
      ],
      "answer": 3,
      "explain": "SET NULL yêu cầu cột khóa ngoại phải cho phép NULL; nếu cột là NOT NULL thì hành động đặt NULL sẽ vi phạm ràng buộc và bị từ chối."
    },
    {
      "id": "ch3_q25",
      "q": "Khi ánh xạ một kiểu thực thể có thuộc tính dẫn xuất (ví dụ: Tuoi tính từ NgaySinh, ThanhTien tính từ SoLuong * DonGia) sang mô hình quan hệ, nguyên tắc chung là gì?",
      "options": [
        "Thường không lưu thành cột trong bảng mà tính toán khi truy vấn (trừ trường hợp tối ưu hiệu năng có kiểm soát)",
        "Bắt buộc tách thành một bảng mới",
        "Luôn đặt thuộc tính dẫn xuất làm khóa chính",
        "Bắt buộc lưu cứng và cấm cập nhật"
      ],
      "answer": 0,
      "explain": "Lưu thuộc tính dẫn xuất dễ gây dư thừa và mất nhất quán dữ liệu, nên mặc định không ánh xạ thành cột trừ khi có lý do hiệu năng."
    },
    {
      "id": "ch3_q26",
      "q": "Trong thuật toán ánh xạ ER → Quan hệ, Bước 1 (Thực thể mạnh) tạo ra quan hệ có khóa chính là gì?",
      "options": [
        "Một khóa ngoại từ thực thể khác",
        "Thuộc tính định danh (khóa) của kiểu thực thể mạnh đó (chỉ giữ thành phần đơn nếu khóa là phức hợp)",
        "Tất cả các thuộc tính đa trị của thực thể",
        "Không cần tạo khóa chính ở Bước 1"
      ],
      "answer": 1,
      "explain": "Mỗi thực thể mạnh ánh xạ thành 1 quan hệ gồm các thuộc tính đơn (và thành phần đơn của thuộc tính phức hợp), PK là khóa của thực thể."
    },
    {
      "id": "ch3_q27",
      "q": "Ở Bước 2 (Ánh xạ Thực thể yếu), ví dụ THANNHAN phụ thuộc NHANVIEN với khóa bộ phận TenTN, khóa chính của bảng THANNHAN là gì?",
      "options": [
        "Chỉ gồm TenTN",
        "Chỉ gồm MaNV",
        "Tổ hợp (MaNV, TenTN), trong đó MaNV là FK NOT NULL trỏ tới NHANVIEN",
        "Một thuộc tính bất kỳ của THANNHAN"
      ],
      "answer": 2,
      "explain": "Thực thể yếu không thể tự định danh nên PK = FK của thực thể chủ + khóa bộ phận, với FK bắt buộc NOT NULL."
    },
    {
      "id": "ch3_q28",
      "q": "Đối với khóa ngoại của bảng ánh xạ từ Thực thể yếu (như THANNHAN.MaNV → NHANVIEN.MaNV), hành động xóa nào được khuyến nghị sử dụng?",
      "options": [
        "ON DELETE SET NULL",
        "ON DELETE SET DEFAULT",
        "Không cần khai báo khóa ngoại",
        "ON DELETE CASCADE"
      ],
      "answer": 3,
      "explain": "Thực thể yếu phụ thuộc tồn tại vào thực thể chủ (và FK là một phần PK nên không thể SET NULL), do đó nên dùng ON DELETE CASCADE."
    },
    {
      "id": "ch3_q29",
      "q": "Ở Bước 3, khi ánh xạ liên kết nhị phân 1:N giữa PHONGBAN (1) và NHANVIEN (N), khóa ngoại được đặt ở bảng nào?",
      "options": [
        "Đưa khóa chính của PHONGBAN (phía 1) sang bảng NHANVIEN (phía N) làm khóa ngoại",
        "Đưa khóa chính của NHANVIEN (phía N) sang bảng PHONGBAN (phía 1) làm khóa ngoại",
        "Bắt buộc tạo một bảng nối thứ ba",
        "Gộp cả hai bảng thành một bảng duy nhất"
      ],
      "answer": 0,
      "explain": "Với liên kết 1:N, ta luôn đặt PK phía 1 sang phía N làm FK (đặt ngược lại sẽ tạo thuộc tính đa trị vi phạm 1NF)."
    },
    {
      "id": "ch3_q30",
      "q": "Trong liên kết 1:N giữa PHONGBAN (1) và NHANVIEN (N), nếu NHANVIEN tham gia TOÀN BỘ (mỗi nhân viên bắt buộc thuộc đúng 1 phòng ban), ràng buộc bổ sung trên khóa ngoại NHANVIEN.MaPB là gì?",
      "options": [
        "UNIQUE",
        "NOT NULL",
        "CHECK (MaPB > 0)",
        "DEFAULT NULL"
      ],
      "answer": 1,
      "explain": "Tham gia toàn bộ phía N có nghĩa mọi bản ghi phía N phải liên kết với một bản ghi phía 1, tương ứng ràng buộc NOT NULL trên FK."
    },
    {
      "id": "ch3_q31",
      "q": "Nếu liên kết nhị phân 1:N có thuộc tính riêng của liên kết (ví dụ NgayGiaNhap), thuộc tính này nên được đặt ở đâu khi ánh xạ?",
      "options": [
        "Đặt ở bảng phía 1",
        "Tách thành một bảng riêng chỉ chứa thuộc tính đó",
        "Đặt ở bảng phía N (cùng bảng chứa khóa ngoại)",
        "Bỏ qua không cần ánh xạ"
      ],
      "answer": 2,
      "explain": "Thuộc tính của liên kết 1:N đi theo khóa ngoại sang bảng phía N (mỗi thực thể phía N chỉ liên kết tối đa một thực thể phía 1)."
    },
    {
      "id": "ch3_q32",
      "q": "Ở Bước 3, liên kết nhị phân M:N giữa DUAN(MaDA, TenDA) và NHANVIEN(MaNV, HoTen) có thuộc tính SoGio được ánh xạ như thế nào?",
      "options": [
        "Thêm MaDA và SoGio vào bảng NHANVIEN",
        "Thêm MaNV và SoGio vào bảng DUAN",
        "Gộp DUAN và NHANVIEN thành một bảng duy nhất",
        "Tạo bảng mới PHANCONG(MaNV, MaDA, SoGio) với PK = (MaNV, MaDA)"
      ],
      "answer": 3,
      "explain": "Liên kết M:N luôn tạo bảng nối mới có khóa chính là hợp hai khóa chính K₁ ∪ K₂, đồng thời mang theo các thuộc tính của liên kết."
    },
    {
      "id": "ch3_q33",
      "q": "Trong liên kết nhị phân 1:1 giữa NHANVIEN (tham gia bộ phận) và PHONGBAN (tham gia toàn bộ — mỗi phòng đều có 1 trưởng phòng), cách ánh xạ tối ưu nhất là gì?",
      "options": [
        "Đưa MaNV làm khóa ngoại (kèm UNIQUE và NOT NULL) vào bảng PHONGBAN",
        "Đưa MaPB làm khóa ngoại vào bảng NHANVIEN để tạo nhiều NULL",
        "Tạo bảng nối riêng dù không cần thiết",
        "Không cần ràng buộc UNIQUE trên khóa ngoại"
      ],
      "answer": 0,
      "explain": "Đặt FK vào phía tham gia toàn bộ giúp tránh giá trị NULL dư thừa; thêm UNIQUE đảm bảo tính 1:1 và NOT NULL đảm bảo tham gia toàn bộ."
    },
    {
      "id": "ch3_q34",
      "q": "Khi nào ta có thể gộp hai kiểu thực thể tham gia liên kết 1:1 thành MỘT quan hệ duy nhất?",
      "options": [
        "Khi cả hai đều tham gia bộ phận",
        "Khi cả hai phía đều tham gia toàn bộ và không có lý do tách riêng biệt",
        "Khi một phía tham gia toàn bộ và phía kia bộ phận",
        "Không bao giờ được phép gộp liên kết 1:1"
      ],
      "answer": 1,
      "explain": "Nếu cả hai phía 1:1 đều tham gia toàn bộ (tương ứng 1-1 tuyệt đối), gộp thành 1 quan hệ giúp tránh dư thừa join mà không sinh NULL."
    },
    {
      "id": "ch3_q35",
      "q": "Ở Bước 4 (Thực thể kết hợp — Associative Entity), khi thực thể kết hợp ĐƯỢC gán một định danh nhân tạo riêng (surrogate key, ví dụ MaDonDat), lưu ý quan trọng nào về mặt ràng buộc cần nhớ?",
      "options": [
        "Không cần lưu khóa ngoại của hai thực thể gốc nữa",
        "Khóa nhân tạo có thể nhận giá trị NULL",
        "Nếu nghiệp vụ cấm một cặp (FK₁, FK₂) lặp lại, phải khai báo thêm ràng buộc UNIQUE(FK₁, FK₂)",
        "Phải xóa bảng hai thực thể gốc"
      ],
      "answer": 2,
      "explain": "Dùng surrogate key làm PK sẽ làm mất ràng buộc duy nhất mặc định trên cặp (FK₁, FK₂); cần thêm UNIQUE nếu không cho phép trùng cặp."
    },
    {
      "id": "ch3_q36",
      "q": "Ở Bước 5, khi ánh xạ liên kết đệ quy 1:N (NHANVIEN quản lý NHANVIEN), tại sao khóa ngoại đệ quy MaQuanLy gần như LUÔN phải cho phép giá trị NULL?",
      "options": [
        "Vì SQL không cho phép khóa ngoại đệ quy có NOT NULL",
        "Vì nhân viên nào cũng có thể không có mã nhân viên",
        "Vì để tiết kiệm dung lượng ổ đĩa",
        "Vì cần chèn nhân viên cấp cao nhất (Giám đốc/nút gốc) không có người quản lý phía trên"
      ],
      "answer": 3,
      "explain": "Nếu MaQuanLy là NOT NULL thì không thể chèn bản ghi gốc (CEO) hoặc tạo thành chu trình bắt buộc; cho phép NULL giúp biểu diễn đỉnh phân cấp."
    },
    {
      "id": "ch3_q37",
      "q": "Ánh xạ liên kết đệ quy M:N (ví dụ: MONHOC có nhiều môn tiên quyết và là tiên quyết của nhiều môn khác) tạo ra cấu trúc như thế nào?",
      "options": [
        "2 bảng: MONHOC(MaMH, …) và TIENQUYET(MaMH, MaMH_TienQuyet) với hai tên cột khác nhau để phân biệt vai trò",
        "1 bảng MONHOC thêm cột MaMH_TienQuyet",
        "3 bảng giống hệt nhau",
        "Không thể ánh xạ liên kết đệ quy M:N sang mô hình quan hệ"
      ],
      "answer": 0,
      "explain": "Đệ quy M:N tạo thành 2 bảng (bảng thực thể + bảng nối); trong bảng nối, hai cột FK đều trỏ về cùng PK nên phải đặt tên khác nhau theo vai trò."
    },
    {
      "id": "ch3_q38",
      "q": "Ở Bước 6 (Liên kết nhiều ngôi, ví dụ 3 ngôi giữa NHACUNGCAP – LINHKIEN – DUAN), cách ánh xạ mặc định khi cả 3 phía đều có lực lượng N là gì?",
      "options": [
        "Tách thành 3 liên kết nhị phân 1:N",
        "Tạo một bảng mới chứa khóa ngoại của cả 3 bảng và PK là tổ hợp cả 3 khóa ngoại đó",
        "Đưa khóa chính của 2 bảng bất kỳ vào bảng thứ 3",
        "Gộp tất cả 3 bảng thành 1 bảng lớn"
      ],
      "answer": 1,
      "explain": "Liên kết k-ngôi (N:N:N) ánh xạ thành bảng mới chứa k khóa ngoại trỏ về k thực thể và PK là tổ hợp k khóa ngoại."
    },
    {
      "id": "ch3_q39",
      "q": "Trong liên kết 3 ngôi giữa BACSI (N) – BENHNHAN (N) – THUOC (1) (nghĩa là mỗi cặp Bác sĩ – Bệnh nhân chỉ kê tối đa 1 loại thuốc), khóa chính của bảng kết quả nên chọn thế nào?",
      "options": [
        "Gồm cả 3 khóa (MaBS, MaBN, MaThuoc)",
        "Chỉ gồm (MaThuoc)",
        "Chỉ gồm (MaBS, MaBN), loại phía có lực lượng 1 (MaThuoc) ra khỏi PK",
        "Chỉ gồm (MaBS, MaThuoc)"
      ],
      "answer": 2,
      "explain": "Trong liên kết nhiều ngôi, nếu một phía có lực lượng 1 thì hai phía còn lại đã xác định duy nhất nó → loại phía lực lượng 1 khỏi PK để đảm bảo tính tối thiểu."
    },
    {
      "id": "ch3_q40",
      "q": "Nếu cùng một Bác sĩ có thể khám cùng một Bệnh nhân và kê cùng một loại Thuốc NHIỀU LẦN vào các ngày khác nhau, làm sao đảm bảo khóa chính bảng KHAMBENH không bị trùng?",
      "options": [
        "Bỏ khóa chính của bảng KHAMBENH",
        "Xóa bản ghi khám cũ mỗi khi khám lại",
        "Chỉ giữ lại cột MaBN làm khóa chính",
        "Đưa thêm thuộc tính thời gian (NgayGioKham) vào PK hoặc dùng khóa thay thế (MaPhieuKham)"
      ],
      "answer": 3,
      "explain": "Để lưu lịch sử lặp lại nhiều lần, cần bổ sung thuộc tính thời gian vào khóa tổ hợp hoặc tạo khóa định danh nhân tạo (surrogate key)."
    },
    {
      "id": "ch3_q41",
      "q": "Trong Bước 7 (Ánh xạ Lớp cha / Lớp con), phương án nào áp dụng được cho MỌI loại phân cấp (dù rời nhau hay giao nhau, toàn bộ hay bộ phận)?",
      "options": [
        "Phương án A: Tạo 1 bảng cho lớp cha và 1 bảng cho mỗi lớp con",
        "Phương án B: Chỉ tạo bảng cho các lớp con",
        "Phương án C: Gộp thành 1 bảng duy nhất kèm 1 cột phân biệt",
        "Phương án D: Gộp thành 1 bảng duy nhất không cần cột phân biệt"
      ],
      "answer": 0,
      "explain": "Phương án A (bảng cha + các bảng con có PK đồng thời là FK trỏ về cha) là phương án tổng quát nhất, dùng được cho mọi trường hợp."
    },
    {
      "id": "ch3_q42",
      "q": "Phương án B (chỉ tạo bảng cho các lớp con, sao chép toàn bộ thuộc tính lớp cha xuống từng bảng con) CHỈ nên dùng khi phân cấp thỏa điều kiện nào?",
      "options": [
        "Bộ phận và giao nhau (partial, overlapping)",
        "Toàn bộ và rời nhau (total, disjoint)",
        "Bộ phận và rời nhau (partial, disjoint)",
        "Toàn bộ và giao nhau (total, overlapping)"
      ],
      "answer": 1,
      "explain": "Nếu bộ phận sẽ mất thực thể chỉ thuộc lớp cha; nếu giao nhau sẽ gây dư thừa dữ liệu lặp lại ở nhiều bảng con. Do đó Phương án B chỉ phù hợp với toàn bộ & rời nhau."
    },
    {
      "id": "ch3_q43",
      "q": "ERD: Course(1) — has — Syllabus(1). Mỗi Course có đúng 1 Syllabus, mỗi Syllabus thuộc đúng 1 Course. Chọn lược đồ quan hệ đúng.",
      "options": [
        "COURSE(CID PK, SID FK); SYLLABUS(SID PK, ...) nhưng không UNIQUE",
        "COURSE(CID PK); SYLLABUS(SID PK, CID FK) và bỏ ràng buộc 1–1",
        "COURSE(CID PK); SYLLABUS(SID PK) và bảng trung gian COURSE_SYLLABUS",
        "COURSE(CID PK, SyllabusID UNIQUE/FK→SYLLABUS); SYLLABUS(SID PK, ...)"
      ],
      "answer": 3,
      "explain": "Ánh xạ liên kết 1–1 bằng cách đặt khóa ngoại ở một bảng và BẮT BUỘC gắn ràng buộc UNIQUE lên khóa ngoại đó (SyllabusID UNIQUE/FK→SYLLABUS) để đảm bảo mỗi Syllabus chỉ thuộc tối đa 1 Course."
    },
    {
      "id": "ch3_q44",
      "q": "Cho lược đồ ER bên dưới (Student — has(1:N) — Transcript là thực thể yếu có khóa cục bộ Term, và thuộc tính đa trị phức hợp Note gồm NoteNo, Text). Ánh xạ nào dưới đây phù hợp?",
      "diagram": "er_student_transcript",
      "options": [
        "STUDENT(SID PK, Name); TRANSCRIPT(Term PK, SID FK, GPA); NOTE(NoteNo PK, Term FK, Text)",
        "STUDENT(SID PK, Name); TRANSCRIPT(SID FK, Term, GPA, PK(Term)); NOTE(SID FK, Term FK, NoteNo, Text, PK(NoteNo))",
        "STUDENT(SID PK, Name, Term, GPA); NOTE(SID FK, NoteNo, Text, PK(SID, NoteNo))",
        "STUDENT(SID PK, Name); TRANSCRIPT(SID FK→STUDENT, Term, GPA, PK(SID, Term)); TRANSCRIPT_NOTE(SID FK, Term FK, NoteNo, Text, PK(SID, Term, NoteNo))"
      ],
      "answer": 3,
      "explain": "Thực thể yếu TRANSCRIPT lấy khóa chính kết hợp PK(SID, Term) từ thực thể chủ STUDENT + khóa cục bộ Term. Thuộc tính đa trị phức hợp Note tách thành bảng riêng TRANSCRIPT_NOTE tham chiếu khóa chính của TRANSCRIPT kết hợp với NoteNo làm PK(SID, Term, NoteNo)."
    },
    {
      "id": "ch3_q45",
      "q": "Cho lược đồ EER bên dưới với chuyên biệt hóa ISA (Overlapping: một người có thể vừa là Student vừa là Teacher). Ánh xạ nào dưới đây phù hợp?",
      "diagram": "er_person_isa",
      "options": [
        "PERSON(PID PK, Name, DOB, Major, Salary)",
        "PERSON(PID PK, Name, DOB); STUDENT(PID PK/FK→PERSON, Major); TEACHER(PID PK/FK→PERSON, Salary); STUDENT_TEACHER(PID PK, FK(PID)→STUDENT, FK(PID)→TEACHER)",
        "PERSON(PID PK, Name, DOB); STUDENT(SID PK, PID FK, Major); TEACHER(TID PK, PID FK, Salary)",
        "PERSON(PID PK, Name, DOB); STUDENT(PID PK/FK→PERSON, Major); TEACHER(PID PK/FK→PERSON, Salary)"
      ],
      "answer": 3,
      "explain": "Với ISA dạng Overlapping (chồng chéo), cách ánh xạ chuẩn là tạo bảng cha PERSON(PID PK, ...) và mỗi lớp con là một bảng riêng dùng chính PID vừa làm PK vừa làm FK→PERSON; cùng một PID có thể xuất hiện đồng thời ở cả STUDENT và TEACHER mà không cần bảng trung gian."
    },
    {
      "id": "ch3_q46",
      "q": "Cho lược đồ ER bên dưới (Airline 1:N Flight; Flight có 2 liên kết N:1 tới Airport là departs_from và lands_at). Ánh xạ nào dưới đây phù hợp?",
      "diagram": "er_airline_flight",
      "options": [
        "AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK); ROUTE(FlightID FK, FromAirportID, ToAirportID, PK(FromAirportID, ToAirportID))",
        "AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK→AIRLINE NOT NULL, OriginAirportID FK→AIRPORT NOT NULL, DestAirportID FK→AIRPORT NOT NULL)",
        "AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); DEPARTS(FlightID FK, AirportID FK); LANDS(FlightID FK, AirportID FK)",
        "AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK, AirportID FK)"
      ],
      "answer": 1,
      "explain": "Flight nằm ở phía nhiều (N) của cả 3 liên kết 1:N (operates, departs_from, lands_at), do đó bảng FLIGHT mang cả 3 khóa ngoại: AirlineID→AIRLINE, OriginAirportID→AIRPORT và DestAirportID→AIRPORT (đều NOT NULL do tham gia toàn phần)."
    },
    {
      "id": "ch3_q47",
      "q": "[Tương tự đề thi] ERD: Employee(1) — owns — Passport(1). Mỗi nhân viên có đúng 1 hộ chiếu và mỗi hộ chiếu thuộc đúng 1 nhân viên. Chọn ánh xạ lược đồ quan hệ đúng nhất:",
      "options": [
        "EMPLOYEE(EmpID PK, Name, PassNo FK→PASSPORT UNIQUE NOT NULL); PASSPORT(PassNo PK, IssueDate)",
        "EMPLOYEE(EmpID PK, Name, PassNo FK→PASSPORT); PASSPORT(PassNo PK, IssueDate) không có UNIQUE",
        "EMPLOYEE(EmpID PK, Name); PASSPORT(PassNo PK, IssueDate); EMP_PASS(EmpID, PassNo)",
        "EMPLOYEE(EmpID PK, Name); PASSPORT(PassNo PK, EmpID FK) bỏ ràng buộc duy nhất"
      ],
      "answer": 0,
      "explain": "Trong quan hệ 1–1 toàn phần, đặt khóa ngoại ở một phía và gắn UNIQUE NOT NULL (PassNo FK→PASSPORT UNIQUE NOT NULL) đảm bảo mỗi hộ chiếu chỉ gán cho đúng 1 nhân viên."
    },
    {
      "id": "ch3_q48",
      "q": "[Tương tự đề thi] ERD: Order(OrderID PK, OrderDate) —(1:N)— thực thể yếu OrderItem(khóa cục bộ LineNo, Qty) và OrderItem có thuộc tính đa trị Tag. Ánh xạ chuẩn là:",
      "options": [
        "ORDER(OrderID PK, OrderDate); ORDER_ITEM(LineNo PK, OrderID FK, Qty); ITEM_TAG(Tag PK, LineNo FK)",
        "ORDER(OrderID PK, OrderDate); ORDER_ITEM(OrderID FK, LineNo, Qty, PK(OrderID, LineNo)); ORDER_ITEM_TAG(OrderID FK, LineNo FK, Tag, PK(OrderID, LineNo, Tag))",
        "ORDER(OrderID PK, OrderDate, LineNo, Qty, Tag)",
        "ORDER(OrderID PK, OrderDate); ORDER_ITEM(OrderID PK, LineNo, Qty); ITEM_TAG(OrderID FK, Tag)"
      ],
      "answer": 1,
      "explain": "Thực thể yếu ORDER_ITEM có PK(OrderID, LineNo); thuộc tính đa trị Tag tách thành bảng ORDER_ITEM_TAG mang trọn khóa chính (OrderID, LineNo) của thực thể yếu kết hợp với Tag làm PK."
    },
    {
      "id": "ch3_q49",
      "q": "[Tương tự đề thi] ERD: Match(MatchID PK, MatchDate) có 2 liên kết N:1 khác nhau tới Team(TeamID PK, TeamName) là home_team và away_team. Lược đồ quan hệ đúng là:",
      "options": [
        "TEAM(TeamID PK, TeamName); MATCH(MatchID PK, MatchDate, TeamID FK→TEAM)",
        "TEAM(TeamID PK, TeamName); MATCH(MatchID PK, MatchDate, HomeTeamID FK→TEAM NOT NULL, AwayTeamID FK→TEAM NOT NULL)",
        "TEAM(TeamID PK, TeamName); MATCH(MatchID PK, MatchDate); HOME(MatchID, TeamID); AWAY(MatchID, TeamID)",
        "TEAM(TeamID PK, TeamName, MatchID FK→MATCH); MATCH(MatchID PK, MatchDate)"
      ],
      "answer": 1,
      "explain": "Vì một trận đấu (Match) có 2 vai trò N:1 độc lập tới Team, bảng MATCH phải chứa 2 cột khóa ngoại riêng biệt là HomeTeamID và AwayTeamID cùng tham chiếu TEAM(TeamID)."
    },
    {
      "id": "ch3_q50",
      "q": "[Tương tự đề thi] EER: User(UID PK, Email) chuyên biệt hóa ISA (Overlapping) thành Buyer(ShippingAddr) và Seller(ShopName). Một User có thể vừa mua vừa bán. Ánh xạ chuẩn là:",
      "options": [
        "USER(UID PK, Email); BUYER(UID PK/FK→USER, ShippingAddr); SELLER(UID PK/FK→USER, ShopName)",
        "USER(UID PK, Email, ShippingAddr, ShopName) bắt buộc bỏ mọi bảng con",
        "USER(UID PK, Email); BUYER(BuyerID PK, UID FK, ShippingAddr); SELLER(SellerID PK, UID FK, ShopName) không dùng UID làm PK",
        "Chỉ tạo 2 bảng BUYER và SELLER, xóa bỏ bảng cha USER"
      ],
      "answer": 0,
      "explain": "Ánh xạ ISA Overlapping chuẩn dùng bảng cha USER(UID PK, Email) và các bảng con BUYER, SELLER đều lấy UID vừa làm PK vừa làm FK→USER."
    }
  ]
});
