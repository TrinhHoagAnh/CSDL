window.CSDL_DATA.chapters.push({
  id: "ch2",
  number: 2,
  title: "Mô hình Thực thể - Liên kết (ER & EER)",
  shortTitle: "Mô hình ER & EER",
  icon: "🧩",
  color: "#7c3aed",
  summary: "Làm chủ quy trình thiết kế CSDL 6 giai đoạn, mô hình thực thể - liên kết (ER), thực thể yếu, mô hình mở rộng (EER) với kế thừa và ràng buộc, kết hợp (Aggregation) và đối chiếu chuẩn UML.",
  theory: [
    {
      heading: "1. Mô hình dữ liệu & Quy trình thiết kế 6 giai đoạn",
      points: [
        "<strong>3 thành phần của mô hình dữ liệu</strong>: <em>Cấu trúc</em> (kiểu dữ liệu, quan hệ), <em>Thao tác</em> (truy vấn, cập nhật) và <em>Ràng buộc</em> (toàn vẹn dữ liệu).",
        "<strong>Phân loại mô hình</strong>: Theo 3 cấp độ trừu tượng (Ngoài, Khái niệm, Trong) hoặc theo 3 nhóm: <code>Object-based</code> (ER, hướng đối tượng), <code>Record-based</code> (Phân cấp, Mạng, Quan hệ) và <code>Physical</code>.",
        "<strong>6 giai đoạn thiết kế CSDL</strong>: (1) Thu thập & phân tích yêu cầu → (2) Thiết kế mức khái niệm (vẽ ER/EER) → (3) Chọn DBMS → (4) Thiết kế mức logic (ánh xạ sang bảng quan hệ) → (5) Thiết kế mức vật lý (chỉ mục, lưu trữ) → (6) Cài đặt & tinh chỉnh."
      ],
      example: "Thiết kế CSDL giống xây nhà: Bước 1 hỏi nhu cầu chủ nhà, Bước 2 vẽ bản vẽ ý tưởng 3D (ER), Bước 3 chọn vật liệu/nhà thầu (chọn DBMS), Bước 4 vẽ bản kỹ thuật chi tiết từng phòng (mức logic), Bước 5 đi đường điện nước (mức vật lý), Bước 6 thi công và nghiệm thu."
    },
    {
      heading: "2. Thực thể, Tập thực thể & Thuộc tính trong ER",
      points: [
        "<strong>Thực thể (Entity)</strong> giống như <em>'Danh từ'</em> — có thể là đối tượng vật lý (Sinh viên, Sách) hoặc trừu tượng (Khóa học, Hợp đồng). <strong>Tập thực thể</strong> có thể <em>giao thoa</em> (vd: một người vừa thuộc tập Nhân viên ngân hàng vừa thuộc tập Khách hàng).",
        "<strong>Thuộc tính (Attribute)</strong> giống như <em>'Tính từ'</em> mô tả thực thể, gồm các loại: <strong>Đơn</strong> (tuổi) vs <strong>Kép/Phức hợp</strong> (Địa chỉ gồm Số nhà, Đường, Quận); <strong>Đơn trị</strong> (CCCD) vs <strong>Đa trị</strong> (Số điện thoại, hình oval nét đôi).",
        "<strong>Thuộc tính dẫn xuất</strong> (hình oval nét đứt, vd: Tuổi từ Ngày sinh) và giá trị <strong>Null</strong> (không áp dụng, chưa biết hoặc còn thiếu)."
      ],
      example: "Với thực thể SINHVIEN: MSSV là thuộc tính đơn/đơn trị (khóa), HoTen có thể là thuộc tính kép (Họ, Tên đệm, Tên), SoDienThoai là thuộc tính đa trị vì một bạn có thể dùng 2 SIM, còn Tuoi là thuộc tính dẫn xuất từ NgaySinh."
    },
    {
      heading: "3. Liên kết, Bậc, Bản số & Ràng buộc tham gia",
      points: [
        "<strong>Liên kết (Relationship)</strong> kết nối các thực thể và có thể mang <strong>thuộc tính riêng</strong> (vd: <code>SoGio</code> thuộc liên kết <code>THAMGIA</code> giữa Nhân viên và Dự án).",
        "<strong>Bậc liên kết</strong>: Nhị phân (2), Tam phân (3), n-ngôi. <strong>Liên kết đệ quy</strong> (1 tập thực thể liên kết với chính nó) <em>bắt buộc ghi rõ vai trò</em> (vd: <code>NHANVIEN</code> giám sát <code>NHANVIEN</code> với vai trò 'Người giám sát' và 'Người bị giám sát').",
        "<strong>Tỉ lệ lực lượng</strong> (<code>1:1</code>, <code>1:N</code>, <code>M:N</code>) cho biết số thực thể tối đa tham gia; <strong>Bản số (min, max)</strong> thể hiện cả tối thiểu và tối đa.",
        "<strong>Ràng buộc tham gia</strong>: <em>Đầy đủ (Total — nét đôi)</em> nghĩa là mọi thực thể đều bắt buộc tham gia (vd: mọi khoản vay <code>LOAN</code> phải có người vay); <em>Một phần (Partial — nét đơn)</em> nghĩa là không bắt buộc (vd: không phải mọi <code>CUSTOMER</code> đều vay tiền)."
      ],
      example: "Ở ngân hàng, mối liên kết BORROWER giữa CUSTOMER và LOAN: mỗi khoản vay bắt buộc phải có ít nhất một khách hàng đứng tên (LOAN tham gia đầy đủ), nhưng nhiều khách hàng chỉ gửi tiết kiệm chứ không vay (CUSTOMER tham gia một phần)."
    },
    {
      heading: "4. Thực thể yếu, Khóa liên kết & Tinh chỉnh lược đồ",
      points: [
        "<strong>Thực thể yếu (Weak Entity — hình chữ nhật nét đôi)</strong>: Không đủ thuộc tính để tự tạo khóa chính, phải phụ thuộc vào <strong>thực thể định danh (Owner)</strong> qua <strong>liên kết định danh (hình thoi nét đôi)</strong> luôn có tỉ lệ <code>M:1</code> từ yếu tới chủ và tham gia <em>đầy đủ</em>.",
        "<strong>Khóa của thực thể yếu</strong>: Có <em>khóa bộ phận / thuộc tính phân biệt</em> (gạch chân nét đứt); khóa chính đầy đủ = <code>Khóa thực thể định danh ∪ Khóa bộ phận</code> (vd: <code>THANNHAN</code>, <code>PAYMENT</code>, <code>CHUONG</code> sách).",
        "<strong>Khóa & vị trí thuộc tính của tập liên kết</strong>: Với <code>M:N</code>, khóa là <code>K1 ∪ K2</code> và thuộc tính bắt buộc giữ ở liên kết; với <code>1:N</code>, khóa là khóa phía <code>N</code> và thuộc tính chuyển về phía <code>N</code>; với <code>1:1</code>, khóa là <code>K1</code> hoặc <code>K2</code> và thuộc tính đặt ở một trong hai phía.",
        "<strong>Tinh chỉnh lược đồ</strong>: Chọn <em>Thực thể hay Thuộc tính</em> (vd: tách <code>TELEPHONE</code> thành thực thể nếu cần lưu thêm loại cước, vị trí lắp đặt) và <em>Liên kết hay Thực thể</em> (vd: biến <code>LOAN</code> thành thực thể để tránh dư thừa khi nhiều khách hàng đồng sở hữu một khoản vay)."
      ],
      example: "Chương sách (CHUONG) là thực thể yếu của SACH: nếu chỉ nói 'Chương 1' thì không biết của cuốn nào, phải ghép (MaSach, SoChuong) mới định danh duy nhất được. Nếu xóa cuốn sách, các chương thuộc sách đó cũng không còn ý nghĩa tồn tại độc lập."
    },
    {
      heading: "5. Mô hình ER mở rộng (EER): Kế thừa & 3 Ràng buộc",
      points: [
        "<strong>Cụ thể hóa (Specialization — top-down)</strong> tách 1 lớp cha thành các lớp con (vd: <code>NHANVIEN</code> → Kỹ sư, Thư ký); <strong>Tổng quát hóa (Generalization — bottom-up)</strong> gom các tập thực thể có đặc điểm chung thành 1 lớp cha (vd: Ô tô, Xe máy → <code>PHUONGTIEN</code>) — cùng dùng ký pháp <strong>tam giác ISA</strong>.",
        "<strong>Kế thừa</strong>: Lớp con kế thừa toàn bộ thuộc tính và liên kết của lớp cha. <em>Đơn kế thừa</em> tạo cấu trúc <strong>cây (hierarchy)</strong>; <em>Đa kế thừa</em> (1 lớp con có nhiều lớp cha) tạo cấu trúc <strong>lưới (lattice)</strong>.",
        "<strong>3 ràng buộc EER</strong>: (1) <em>Điều kiện thành viên</em>: xác định theo điều kiện/thuộc tính (<code>condition/attribute-defined</code>) hoặc do người dùng gán (<code>user-defined</code>); (2) <em>Giao nhau</em>: <code>Overlapping</code> (mặc định, thuộc nhiều lớp con) vs <code>Disjoint</code> (không giao nhau); (3) <em>Toàn bộ</em>: <code>Total</code> (nét đôi, mọi thực thể cha phải thuộc ít nhất 1 lớp con) vs <code>Partial</code> (nét đơn, mặc định)."
      ],
      example: "Tại trường đại học, lớp cha NGUOI có 2 lớp con NHANVIEN và SINHVIEN với ràng buộc Overlapping (một trợ giảng vừa là nhân viên vừa là học viên cao học) và Partial (khách mời hội thảo thuộc NGUOI nhưng không thuộc lớp con nào)."
    },
    {
      heading: "6. Kết hợp (Aggregation), Liên kết n-ngôi & Đối chiếu UML",
      points: [
        "<strong>Kết hợp (Aggregation)</strong>: Đóng gói một tập liên kết cùng các thực thể tham gia vào một <em>hình chữ nhật lớn</em> để coi như thực thể mức cao, cho phép tạo liên kết với liên kết khác (vd: <code>MANAGER</code> quản lý việc <code>EMPLOYEE</code> làm <code>PROJECT</code> qua <code>WORKS-ON</code>).",
        "<strong>Chuyển liên kết n-ngôi sang nhị phân</strong>: Tạo 1 tập thực thể mới nối bằng <code>n</code> liên kết nhị phân nhiều-một (<code>M:1</code>), tuy nhiên cách này <em>không tự động bảo toàn hoàn toàn ngữ nghĩa</em> ràng buộc lực lượng của liên kết n-ngôi gốc.",
        "<strong>Đối chiếu ER và Sơ đồ lớp UML</strong>: UML đặt thuộc tính ngay trong hộp lớp, dùng <em>Association Class</em> (đường nét đứt) cho thuộc tính liên kết; <strong>ĐẶC BIỆT: vị trí ghi lực lượng (multiplicity) ở UML NGƯỢC HẲN so với ER</strong>; tổng quát hóa <em>Disjoint</em> gộp chung một mũi tên rỗng, còn <em>Overlapping</em> dùng các mũi tên riêng biệt."
      ],
      example: "Trong sơ đồ ER, mối quan hệ '1 Khoa có nhiều Sinh viên' ghi chữ 1 cạnh KHOA và chữ N cạnh SINHVIEN; nhưng sang sơ đồ lớp UML, ký hiệu `1` lại ghi ở phía KHOA (đầu đối diện từ SINHVIEN nhìn sang) hay nói cách khác khi đọc từ KHOA sang SINHVIEN thì `0..*` nằm ngay sát lớp SINHVIEN — ngược chiều đặt nhãn theo quy ước (min, max) truyền thống của ER!"
    }
  ],
  questions: [
    {
      id: "ch2_q1",
      q: "Một mô hình dữ liệu (Data Model) đầy đủ gồm 3 thành phần cốt lõi nào?",
      options: [
        "Cấu trúc, Thao tác và Ràng buộc",
        "Phần cứng, Phần mềm và Người dùng",
        "Lược đồ ngoài, Lược đồ khái niệm và Lược đồ trong",
        "Bảng, Cột và Chỉ mục B-tree"
      ],
      answer: 0,
      explain: "Mô hình dữ liệu được cấu thành từ 3 yếu tố: Cấu trúc (mô tả dữ liệu và quan hệ), Thao tác (cách truy vấn/cập nhật) và Ràng buộc (quy tắc toàn vẹn)."
    },
    {
      id: "ch2_q2",
      q: "Mô hình Thực thể - Liên kết (ER) thuộc nhóm mô hình dữ liệu nào sau đây?",
      options: [
        "Record-based Data Model (Mô hình dựa trên bản ghi)",
        "Object-based Data Model (Mô hình dựa trên đối tượng)",
        "Physical Data Model (Mô hình mức vật lý)",
        "Hierarchical Data Model (Mô hình phân cấp)"
      ],
      answer: 1,
      explain: "Mô hình ER và mô hình hướng đối tượng thuộc nhóm Object-based Data Models (dùng ở mức khái niệm), còn Phân cấp, Mạng và Quan hệ thuộc nhóm Record-based."
    },
    {
      id: "ch2_q3",
      q: "Trong quy trình thiết kế CSDL gồm 6 giai đoạn, việc xây dựng lược đồ ER/EER diễn ra ở giai đoạn nào?",
      options: [
        "Giai đoạn 1: Thu thập và phân tích yêu cầu",
        "Giai đoạn 4: Thiết kế mức logic",
        "Giai đoạn 2: Thiết kế mức khái niệm",
        "Giai đoạn 5: Thiết kế mức vật lý"
      ],
      answer: 2,
      explain: "Giai đoạn 2 (Thiết kế mức khái niệm) chuyển hóa yêu cầu nghiệp vụ thành lược đồ khái niệm (ER/EER) độc lập với mọi DBMS."
    },
    {
      id: "ch2_q4",
      q: "Thứ tự đúng của 6 giai đoạn thiết kế CSDL là gì?",
      options: [
        "Thu thập yêu cầu → Chọn DBMS → Thiết kế khái niệm → Thiết kế logic → Thiết kế vật lý → Cài đặt",
        "Thiết kế khái niệm → Thu thập yêu cầu → Thiết kế logic → Chọn DBMS → Thiết kế vật lý → Cài đặt",
        "Thu thập yêu cầu → Thiết kế logic → Thiết kế khái niệm → Chọn DBMS → Thiết kế vật lý → Cài đặt",
        "Thu thập yêu cầu → Thiết kế khái niệm → Chọn DBMS → Thiết kế logic → Thiết kế vật lý → Cài đặt & tinh chỉnh"
      ],
      answer: 3,
      explain: "Sau khi có lược đồ khái niệm độc lập DBMS (bước 2), ta mới chọn DBMS (bước 3) để ánh xạ sang thiết kế logic phù hợp (bước 4), rồi vật lý (bước 5) và cài đặt (bước 6)."
    },
    {
      id: "ch2_q5",
      q: "Khi phân tích bài toán để vẽ sơ đồ ER, các 'Danh từ' và 'Tính từ' trong mô tả nghiệp vụ thường tương ứng với thành phần nào?",
      options: [
        "Danh từ → Thực thể (Entity); Tính từ → Thuộc tính (Attribute)",
        "Danh từ → Thuộc tính; Tính từ → Liên kết",
        "Danh từ → Khóa ngoại; Tính từ → Ràng buộc tham gia",
        "Danh từ → Bản số; Tính từ → Thực thể yếu"
      ],
      answer: 0,
      explain: "Trong phân tích ER, thực thể thường là các danh từ (Sinh viên, Sách, Hợp đồng), thuộc tính giống tính từ mô tả đặc điểm của thực thể, còn liên kết thường là động từ."
    },
    {
      id: "ch2_q6",
      q: "Trong hệ thống ngân hàng, một nhân viên của ngân hàng đồng thời cũng mở tài khoản tiết kiệm tại chính ngân hàng đó. Điều này minh họa tính chất nào của tập thực thể?",
      options: [
        "Các tập thực thể luôn phải rời nhau hoàn toàn",
        "Các tập thực thể có thể giao thoa (không nhất thiết rời nhau)",
        "Nhân viên bắt buộc phải là thực thể yếu của Khách hàng",
        "Đây là lỗi vi phạm ràng buộc khóa chính"
      ],
      answer: 1,
      explain: "Hai tập thực thể NHANVIEN và KHACHHANG có thể giao thoa — cùng một cá nhân ngoài đời thực có thể xuất hiện ở cả hai tập thực thể."
    },
    {
      id: "ch2_q7",
      q: "Thuộc tính `DiaChi` được tách thành các thành phần nhỏ hơn gồm `SoNha`, `TenDuong`, `QuanHuyen`, `ThanhPho`. Đây là loại thuộc tính nào?",
      options: [
        "Thuộc tính đa trị (Multivalued Attribute)",
        "Thuộc tính dẫn xuất (Derived Attribute)",
        "Thuộc tính kép / phức hợp (Composite Attribute)",
        "Thuộc tính khóa bộ phận (Partial Key)"
      ],
      answer: 2,
      explain: "Thuộc tính kép (Composite) có thể phân rã thành nhiều thuộc tính con mang ý nghĩa độc lập như Địa chỉ hay Họ tên."
    },
    {
      id: "ch2_q8",
      q: "Một nhân viên có thể sở hữu nhiều bằng cấp khác nhau (Cử nhân, Thạc sĩ, Chứng chỉ ngoại ngữ). Trong sơ đồ ER, thuộc tính `BangCap` nên được biểu diễn là loại thuộc tính nào?",
      options: [
        "Thuộc tính đơn trị",
        "Thuộc tính dẫn xuất (hình oval nét đứt)",
        "Thuộc tính khóa chính (gạch chân nét liền)",
        "Thuộc tính đa trị (Multivalued — hình oval nét đôi)"
      ],
      answer: 3,
      explain: "Vì một thực thể nhân viên có thể có nhiều giá trị cho thuộc tính BangCap tại cùng thời điểm, nó là thuộc tính đa trị (biểu diễn bằng hình elip/oval nét đôi)."
    },
    {
      id: "ch2_q9",
      q: "Giá trị `NULL` của một thuộc tính trong mô hình ER có thể mang ý nghĩa nào sau đây?",
      options: [
        "Không áp dụng (not applicable), chưa biết giá trị (unknown) hoặc giá trị bị thiếu (missing)",
        "Luôn có nghĩa là số 0 hoặc chuỗi rỗng ''",
        "Chứng tỏ thuộc tính đó là khóa chính",
        "Hệ thống đã xóa nhầm bảng dữ liệu"
      ],
      answer: 0,
      explain: "NULL biểu thị sự vắng mặt của giá trị do 3 trường hợp: không áp dụng (vd: số căn hộ cho nhà riêng), có tồn tại nhưng chưa biết, hoặc chưa xác định có tồn tại hay không."
    },
    {
      id: "ch2_q10",
      q: "Thuộc tính `SoGio` ghi nhận số giờ một nhân viên làm việc cho một dự án cụ thể nên được gắn vào đâu trong sơ đồ ER?",
      options: [
        "Gắn vào thực thể NHANVIEN",
        "Gắn vào tập liên kết THAMGIA giữa NHANVIEN và DUAN",
        "Gắn vào thực thể DUAN",
        "Tạo thành thuộc tính dẫn xuất của PHONGBAN"
      ],
      answer: 1,
      explain: "SoGio không chỉ phụ thuộc vào riêng nhân viên hay riêng dự án, mà mô tả chính mối quan hệ tham gia giữa cặp (Nhân viên, Dự án) đó nên là thuộc tính của liên kết THAMGIA."
    },
    {
      id: "ch2_q11",
      q: "Một kiểu liên kết kết nối đồng thời 3 tập thực thể `NHACUNGCAP`, `PHUTUNG` và `DUAN` được gọi là liên kết có bậc mấy?",
      options: [
        "Liên kết bậc 1 (Đệ quy)",
        "Liên kết bậc 2 (Nhị phân)",
        "Liên kết bậc 3 (Tam phân / Ternary)",
        "Liên kết đa trị"
      ],
      answer: 2,
      explain: "Bậc của liên kết (Degree) là số lượng tập thực thể tham gia vào liên kết đó; có 3 tập thực thể tham gia nên là liên kết tam phân (bậc 3)."
    },
    {
      id: "ch2_q12",
      q: "Khi biểu diễn một liên kết đệ quy (Recursive Relationship), ví dụ `NHANVIEN` giám sát `NHANVIEN`, yêu cầu BẮT BUỘC trên sơ đồ ER là gì?",
      options: [
        "Phải vẽ bằng hình thoi nét đôi",
        "Phải chuyển thành liên kết bậc 3",
        "Không được phép có thuộc tính khóa",
        "Phải ghi rõ tên vai trò (Role names) trên các nhánh nối (vd: Người giám sát / Người bị giám sát)"
      ],
      answer: 3,
      explain: "Vì cùng một tập thực thể tham gia liên kết với nhiều tư cách khác nhau, bắt buộc phải ghi tên vai trò trên từng nhánh để phân biệt ngữ nghĩa."
    },
    {
      id: "ch2_q13",
      q: "Trong hệ thống ngân hàng, mọi khoản vay (`LOAN`) bắt buộc phải có ít nhất một khách hàng (`CUSTOMER`) đứng tên vay, nhưng không phải khách hàng nào cũng có khoản vay. Ràng buộc tham gia ở đây là gì?",
      options: [
        "LOAN tham gia đầy đủ (Total); CUSTOMER tham gia một phần (Partial)",
        "Cả LOAN và CUSTOMER đều tham gia đầy đủ",
        "LOAN tham gia một phần; CUSTOMER tham gia đầy đủ",
        "Cả LOAN và CUSTOMER đều tham gia một phần"
      ],
      answer: 0,
      explain: "Mọi thực thể LOAN đều phải xuất hiện trong liên kết vay (Total - đường đôi), còn nhiều CUSTOMER không vay tiền nên chỉ tham gia một phần (Partial - đường đơn)."
    },
    {
      id: "ch2_q14",
      q: "Ký hiệu bản số `(min, max) = (1, N)` gắn trên nhánh nối giữa tập thực thể A và liên kết R có ý nghĩa gì?",
      options: [
        "Thực thể A không bắt buộc tham gia liên kết R",
        "Mỗi thực thể thuộc A phải tham gia ít nhất 1 lần và có thể tham gia nhiều lần vào liên kết R",
        "Tối đa chỉ có 1 thực thể A được phép tồn tại trong CSDL",
        "Liên kết R là liên kết đệ quy"
      ],
      answer: 1,
      explain: "Giá trị min = 1 biểu thị tham gia đầy đủ (ít nhất 1 lần), còn max = N biểu thị có thể tham gia nhiều lần."
    },
    {
      id: "ch2_q15",
      q: "Đặc điểm nào sau đây định nghĩa chính xác một 'Thực thể yếu' (Weak Entity)?",
      options: [
        "Thực thể chỉ có duy nhất một thuộc tính",
        "Thực thể có rất ít bản ghi trong CSDL",
        "Thực thể không có đủ thuộc tính để tự tạo thành khóa chính, phải phụ thuộc vào một thực thể định danh (Owner)",
        "Thực thể không tham gia bất kỳ liên kết nào"
      ],
      answer: 2,
      explain: "Thực thể yếu không thể tự định danh duy nhất bằng các thuộc tính của riêng nó mà phải mượn khóa của thực thể chủ (Owner) thông qua liên kết định danh."
    },
    {
      id: "ch2_q16",
      q: "Liên kết định danh (Identifying Relationship) nối từ Thực thể yếu tới Thực thể chủ (Owner) trong sơ đồ ER luôn có đặc điểm nào?",
      options: [
        "Vẽ hình thoi nét đơn, tỉ lệ M:N, tham gia một phần",
        "Vẽ hình thoi nét đôi, tỉ lệ 1:N từ yếu tới chủ",
        "Vẽ hình tam giác ISA, không có khóa bộ phận",
        "Vẽ hình thoi nét đôi, tỉ lệ M:1 từ yếu tới chủ, và thực thể yếu tham gia đầy đủ (nét đôi)"
      ],
      answer: 3,
      explain: "Mỗi thực thể yếu chỉ thuộc về duy nhất 1 thực thể chủ (nhiều yếu - một chủ: M:1) và bắt buộc phải gắn với chủ (tham gia đầy đủ), ký hiệu bằng hình thoi nét đôi."
    },
    {
      id: "ch2_q17",
      q: "Khóa chính đầy đủ của một Thực thể yếu được hình thành như thế nào?",
      options: [
        "Hợp giữa khóa chính của thực thể định danh (Owner) và khóa bộ phận (thuộc tính phân biệt) của thực thể yếu",
        "Chỉ dùng khóa bộ phận của chính thực thể yếu",
        "Tạo một thuộc tính đa trị làm khóa",
        "Lấy toàn bộ thuộc tính của cả hai thực thể cộng lại"
      ],
      answer: 0,
      explain: "Khóa chính thực thể yếu = Khóa thực thể chủ ∪ Khóa bộ phận (gạch chân nét đứt). Ví dụ: THANNHAN có khóa chính là (MaNV, TenThanNhan)."
    },
    {
      id: "ch2_q18",
      q: "Ví dụ nào sau đây là cặp (Thực thể chủ – Thực thể yếu) điển hình nhất trong thiết kế ER?",
      options: [
        "SINHVIEN – MONHOC",
        "LOAN (Khoản vay) – PAYMENT (Đợt thanh toán, đánh số 1, 2, 3 theo từng khoản vay)",
        "KHACHHANG – SANPHAM",
        "GIANGVIEN – PHONGHOC"
      ],
      answer: 1,
      explain: "Số đợt thanh toán (Payment_Number: 1, 2, 3...) chỉ phân biệt các đợt trả trong cùng một khoản vay; phải ghép (Loan_Number, Payment_Number) mới duy nhất."
    },
    {
      id: "ch2_q19",
      q: "Trong sơ đồ ER, thuộc tính phân biệt (Discriminator / Partial Key) của một thực thể yếu được ký hiệu như thế nào?",
      options: [
        "Gạch chân bằng nét liền đậm",
        "Đặt trong hình oval nét đôi",
        "Gạch chân bằng đường nét đứt",
        "Đặt trong hình chữ nhật nét đôi"
      ],
      answer: 2,
      explain: "Khóa chính của thực thể mạnh gạch chân nét liền, còn khóa bộ phận (thuộc tính phân biệt) của thực thể yếu gạch chân bằng nét đứt."
    },
    {
      id: "ch2_q20",
      q: "Xét tập liên kết nhị phân R giữa hai tập thực thể E1 (khóa K1) và E2 (khóa K2) với tỉ lệ lực lượng M:N. Khóa chính của tập liên kết R là gì?",
      options: [
        "Chỉ cần K1",
        "Chỉ cần K2",
        "K1 hoặc K2 đều được",
        "Hợp của cả hai khóa: K1 ∪ K2"
      ],
      answer: 3,
      explain: "Trong liên kết M:N, một thực thể E1 nối với nhiều E2 và ngược lại, nên phải ghép cặp (K1, K2) mới xác định duy nhất một bản ghi liên kết."
    },
    {
      id: "ch2_q21",
      q: "Xét tập liên kết nhị phân R giữa E1 (phía 1, khóa K1) và E2 (phía N, khóa K2) với tỉ lệ 1:N. Khóa của tập liên kết R là khóa nào?",
      options: [
        "Khóa K2 (khóa của thực thể phía nhiều - N)",
        "Khóa K1 (khóa của thực thể phía một - 1)",
        "Bắt buộc phải là K1 ∪ K2",
        "Tập liên kết 1:N không có khóa"
      ],
      answer: 0,
      explain: "Mỗi thực thể ở phía N chỉ liên kết với tối đa một thực thể ở phía 1, do đó K2 đã đủ để xác định duy nhất bản ghi trong tập liên kết R."
    },
    {
      id: "ch2_q22",
      q: "Xét tập liên kết 1:1 giữa `PHONGBAN` (khóa `MaPB`) và `NHANVIEN` (khóa `MaNV`) mô tả trưởng phòng quản lý phòng ban. Khóa của tập liên kết này có thể chọn là gì?",
      options: [
        "Bắt buộc ghép cả MaPB và MaNV",
        "MaPB hoặc MaNV đều có thể chọn làm khóa chính của tập liên kết",
        "Không thể chọn cả MaPB lẫn MaNV",
        "Phải tạo thêm một thực thể yếu trung gian"
      ],
      answer: 1,
      explain: "Với liên kết 1:1, mỗi thực thể ở bên này chỉ ứng với tối đa 1 thực thể ở bên kia, nên K1 (MaPB) hoặc K2 (MaNV) đều là khóa ứng viên hợp lệ."
    },
    {
      id: "ch2_q23",
      q: "Khi tinh chỉnh vị trí đặt thuộc tính của một tập liên kết có tỉ lệ 1:N (vd: ngày vào làm của Nhân viên thuộc Phòng ban), thuộc tính đó có thể chuyển về đặt ở đâu?",
      options: [
        "Chuyển về thực thể phía 1 (PHONGBAN)",
        "Bắt buộc phải tách thành thực thể độc lập",
        "Chuyển về thực thể phía N (NHANVIEN)",
        "Xóa bỏ thuộc tính đó vì không cần thiết"
      ],
      answer: 2,
      explain: "Trong liên kết 1:N, mỗi thực thể phía N chỉ gắn với 1 thực thể phía 1, nên thuộc tính của liên kết có thể đặt trực tiếp trên thực thể phía N (không đặt ở phía 1 vì sẽ thành đa trị)."
    },
    {
      id: "ch2_q24",
      q: "Với tập liên kết có tỉ lệ M:N (vd: `SINHVIEN` đăng ký `MONHOC` có thuộc tính `DiemThi`), thuộc tính `DiemThi` phải được đặt ở đâu?",
      options: [
        "Đặt ở thực thể SINHVIEN",
        "Đặt ở thực thể MONHOC",
        "Đặt ở cả hai thực thể SINHVIEN và MONHOC",
        "Bắt buộc giữ lại ngay trên tập liên kết (M:N)"
      ],
      answer: 3,
      explain: "Với liên kết M:N, một sinh viên học nhiều môn và một môn có nhiều sinh viên; không thể chuyển thuộc tính DiemThi về một phía nào nên bắt buộc giữ ở tập liên kết."
    },
    {
      id: "ch2_q25",
      q: "Trong bài toán tinh chỉnh lược đồ (Thực thể hay Thuộc tính), khi nào ta nên nâng `TELEPHONE` từ một thuộc tính của `NHANVIEN` lên thành một tập thực thể riêng?",
      options: [
        "Khi cần lưu thêm thông tin riêng về số điện thoại đó (như loại thuê bao, vị trí phòng lắp đặt, cước phí) hoặc dùng chung cho nhiều nhân viên",
        "Khi mỗi nhân viên chỉ có đúng một số điện thoại cá nhân và không cần lưu gì thêm",
        "Khi muốn giảm số lượng bảng trong CSDL",
        "Khi số điện thoại là thuộc tính dẫn xuất"
      ],
      answer: 0,
      explain: "Nếu một khái niệm có các thuộc tính riêng cần quản lý hoặc tham gia vào các liên kết độc lập (như số máy bàn dùng chung nhiều nhân viên), nên mô hình hóa nó thành Thực thể."
    },
    {
      id: "ch2_q26",
      q: "Trong thiết kế CSDL ngân hàng, vì sao nên mô hình hóa `LOAN` (Khoản vay) thành một Thực thể thay vì một Liên kết trực tiếp giữa `CUSTOMER` và `BRANCH`?",
      options: [
        "Vì liên kết không được phép có thuộc tính",
        "Để tránh dư thừa dữ liệu khi nhiều khách hàng cùng đồng sở hữu một khoản vay và dễ liên kết LOAN với PAYMENT",
        "Vì CUSTOMER không thể nối trực tiếp với BRANCH",
        "Vì DBMS không hỗ trợ liên kết nhị phân"
      ],
      answer: 1,
      explain: "Nếu LOAN là liên kết, khi 2 vợ chồng cùng vay chung 1 khoản vay thì thông tin số tiền, lãi suất sẽ bị lặp lại; biến LOAN thành thực thể giúp tránh dư thừa và dễ nối với các đợt thanh toán PAYMENT."
    },
    {
      id: "ch2_q27",
      q: "Trong mô hình ER mở rộng (EER), quá trình đi từ trên xuống (top-down), tách một tập thực thể cha thành các phân lớp con dựa trên đặc điểm phân biệt được gọi là gì?",
      options: [
        "Tổng quát hóa (Generalization)",
        "Kết hợp (Aggregation)",
        "Cụ thể hóa (Specialization)",
        "Chuẩn hóa (Normalization)"
      ],
      answer: 2,
      explain: "Cụ thể hóa (Specialization) là quá trình top-down chia nhỏ lớp cha (vd: NHANVIEN) thành các lớp con chuyên biệt hơn (Kỹ sư, Thư ký, Quản lý)."
    },
    {
      id: "ch2_q28",
      q: "Quá trình đi từ dưới lên (bottom-up), nhận diện các tập thực thể có nhiều thuộc tính chung (vd: `OTO`, `XEMAY`, `XETAI`) để gom thành một lớp cha `PHUONGTIEN` gọi là gì?",
      options: [
        "Cụ thể hóa (Specialization)",
        "Liên kết đệ quy",
        "Phân rã thực thể yếu",
        "Tổng quát hóa (Generalization)"
      ],
      answer: 3,
      explain: "Tổng quát hóa (Generalization) là quá trình bottom-up tổng hợp các đặc điểm chung của nhiều tập thực thể để tạo ra siêu lớp (superclass)."
    },
    {
      id: "ch2_q29",
      q: "Trong sơ đồ EER, cả Cụ thể hóa (Specialization) và Tổng quát hóa (Generalization) đều được biểu diễn bằng ký hiệu hình học nào?",
      options: [
        "Hình tam giác ghi chữ ISA",
        "Hình thoi nét đôi",
        "Hình chữ nhật lớn bao quanh liên kết",
        "Hình elip nét đứt"
      ],
      answer: 0,
      explain: "Cả hai quá trình đều tạo ra mối quan hệ lớp cha – lớp con và dùng chung ký pháp tam giác ISA (ví dụ: Kỹ sư ISA Nhân viên)."
    },
    {
      id: "ch2_q30",
      q: "Tính chất 'Kế thừa' trong mô hình EER có ý nghĩa gì?",
      options: [
        "Lớp cha kế thừa mọi thuộc tính riêng của lớp con",
        "Lớp con tự động thừa hưởng toàn bộ thuộc tính và các liên kết mà lớp cha tham gia",
        "Các lớp con không được phép có thuộc tính riêng của mình",
        "Chỉ kế thừa khóa chính, không kế thừa các liên kết"
      ],
      answer: 1,
      explain: "Lớp con kế thừa cả thuộc tính lẫn mọi liên kết của lớp cha, đồng thời có thể bổ sung thêm thuộc tính và liên kết đặc thù của riêng nó."
    },
    {
      id: "ch2_q31",
      q: "Sự khác biệt về cấu trúc giữa 'Đơn kế thừa' và 'Đa kế thừa' trong mô hình EER là gì?",
      options: [
        "Đơn kế thừa tạo dạng lưới; Đa kế thừa tạo dạng cây",
        "Đa kế thừa chỉ cho phép tối đa 2 lớp con",
        "Đơn kế thừa (mỗi lớp con có tối đa 1 lớp cha) tạo cấu trúc Cây (Hierarchy); Đa kế thừa (1 lớp con có nhiều lớp cha) tạo cấu trúc Lưới (Lattice)",
        "Đơn kế thừa không dùng ký hiệu ISA"
      ],
      answer: 2,
      explain: "Trong đơn kế thừa, sơ đồ phân cấp là một cây; khi một lớp con kế thừa từ nhiều lớp cha (vd: Trợ giảng vừa là Nhân viên vừa là Sinh viên), cấu trúc trở thành dạng lưới (lattice)."
    },
    {
      id: "ch2_q32",
      q: "Lớp cha `NHANVIEN` có thuộc tính `LoaiNV` nhận giá trị 'BienChe' hoặc 'HopDong' để tự động xác định nhân viên thuộc lớp con `NV_BIENCHE` hay `NV_HOPDONG`. Đây là ràng buộc điều kiện thành viên kiểu nào?",
      options: [
        "User-defined (Do người dùng tự gán)",
        "Overlapping (Giao nhau)",
        "Partial (Một phần)",
        "Condition-defined / Attribute-defined (Xác định theo điều kiện/thuộc tính)"
      ],
      answer: 3,
      explain: "Khi việc phân loại vào lớp con dựa trên giá trị của một thuộc tính cụ thể ở lớp cha (LoaiNV), đó là specialization kiểu attribute-defined / condition-defined."
    },
    {
      id: "ch2_q33",
      q: "Nếu một thực thể thuộc lớp cha CHỈ ĐƯỢC PHÉP thuộc về tối đa MỘT lớp con (vd: nhân viên chỉ có thể là Biên chế HOẶC Hợp đồng, không thể là cả hai), ràng buộc này gọi là gì?",
      options: [
        "Disjoint (Không giao nhau)",
        "Overlapping (Giao nhau)",
        "Total (Toàn bộ)",
        "User-defined"
      ],
      answer: 0,
      explain: "Ràng buộc Disjoint quy định các lớp con rời nhau từng đôi một, một thực thể cha thuộc tối đa 1 lớp con."
    },
    {
      id: "ch2_q34",
      q: "Trong mô hình EER chuẩn, nếu sơ đồ KHÔNG ghi chú rõ ràng về ràng buộc giao nhau và ràng buộc toàn bộ, giá trị MẶC ĐỊNH được hiểu là gì?",
      options: [
        "Disjoint và Total",
        "Overlapping (Giao nhau) và Partial (Một phần)",
        "Disjoint và Partial",
        "Overlapping và Total"
      ],
      answer: 1,
      explain: "Theo chuẩn EER (giáo trình Silberschatz / Elmasri), mặc định khi không ghi ràng buộc bổ sung là Overlapping (cho phép giao nhau) và Partial (đường nối đơn, không bắt buộc mọi thực thể cha phải thuộc lớp con)."
    },
    {
      id: "ch2_q35",
      q: "Trong sơ đồ EER, ràng buộc 'Toàn bộ' (Total Generalization/Specialization — mọi thực thể của lớp cha bắt buộc phải thuộc ít nhất một lớp con) được biểu diễn bằng ký hiệu nào?",
      options: [
        "Đường nối nét đứt từ lớp cha tới tam giác ISA",
        "Hình thoi nét đôi",
        "Đường nối nét đôi từ lớp cha tới tam giác ISA",
        "Hình oval nét đôi"
      ],
      answer: 2,
      explain: "Đường nối nét đôi giữa lớp cha và tam giác ISA biểu thị ràng buộc Total (toàn bộ); đường đơn biểu thị Partial (một phần)."
    },
    {
      id: "ch2_q36",
      q: "Xét lớp cha `TAIKHOAN` chia thành 2 lớp con `TK_TIETKIEM` và `TK_THANHTOAN`. Quy định ngân hàng: mọi tài khoản bắt buộc phải là 1 trong 2 loại trên và không thể cùng lúc là cả 2 loại. Tổ hợp ràng buộc EER đúng là gì?",
      options: [
        "Overlapping và Partial",
        "Overlapping và Total",
        "Disjoint và Partial",
        "Disjoint (Không giao nhau) và Total (Toàn bộ)"
      ],
      answer: 3,
      explain: "Bắt buộc thuộc ít nhất 1 lớp con → Total; không thể đồng thời thuộc cả 2 lớp con → Disjoint."
    },
    {
      id: "ch2_q37",
      q: "Kỹ thuật 'Kết hợp' (Aggregation) trong mô hình ER mở rộng được sử dụng để giải quyết hạn chế nào của mô hình ER cơ bản?",
      options: [
        "ER cơ bản không cho phép tạo liên kết trực tiếp giữa một tập liên kết với một thực thể/liên kết khác",
        "ER cơ bản không biểu diễn được thuộc tính đa trị",
        "ER cơ bản không hỗ trợ khóa chính kép",
        "ER cơ bản không vẽ được liên kết 1:1"
      ],
      answer: 0,
      explain: "Aggregation coi một tập liên kết cùng các thực thể tham gia như một tập thực thể mức cao (đóng khung chữ nhật lớn) để có thể nối tiếp với các tập thực thể khác (vd: MANAGER quản lý liên kết WORKS-ON)."
    },
    {
      id: "ch2_q38",
      q: "Trong ví dụ kinh điển về Aggregation: một `MANAGER` quản lý các phân công `WORKS-ON` giữa `EMPLOYEE`, `BRANCH` và `JOB`. Thành phần nào sẽ được đặt trong hình chữ nhật lớn của Aggregation?",
      options: [
        "Chỉ riêng thực thể MANAGER",
        "Tập liên kết WORKS-ON cùng các thực thể tham gia (EMPLOYEE, BRANCH, JOB)",
        "Chỉ các thuộc tính khóa của EMPLOYEE",
        "Toàn bộ sơ đồ CSDL bao gồm cả MANAGER"
      ],
      answer: 1,
      explain: "Hình chữ nhật lớn đóng gói tập liên kết WORKS-ON và các thực thể tham gia để tạo thành 1 thực thể trừu tượng mức cao, từ đó nối bằng liên kết MANAGES tới MANAGER."
    },
    {
      id: "ch2_q39",
      q: "Khi chuyển một liên kết bậc n (n-ngôi) thành một tập thực thể mới và n liên kết nhị phân nhiều-một (M:1), nhận định nào sau đây ĐÚNG?",
      options: [
        "Cách chuyển này luôn bảo toàn 100% mọi ràng buộc ngữ nghĩa của liên kết n-ngôi gốc",
        "Liên kết n-ngôi không bao giờ có thể chuyển sang các liên kết nhị phân",
        "Cách chuyển này không tự động bảo toàn hoàn toàn các ràng buộc lực lượng của liên kết n-ngôi gốc (cần thêm ràng buộc ngoài)",
        "Các liên kết nhị phân mới tạo ra luôn có tỉ lệ M:N"
      ],
      answer: 2,
      explain: "Việc thay liên kết n-ngôi bằng 1 thực thể trung gian + n liên kết M:1 có thể làm mất khả năng biểu diễn một số ràng buộc phụ thuộc hàm/lực lượng của liên kết n-ngôi gốc."
    },
    {
      id: "ch2_q40",
      q: "Điểm khác biệt RẤT DỄ NHẦM LẪN giữa sơ đồ ER truyền thống và sơ đồ lớp UML khi biểu diễn lực lượng (Cardinality / Multiplicity) là gì?",
      options: [
        "UML không cho phép biểu diễn quan hệ 1:N",
        "ER không hỗ trợ quan hệ M:N",
        "UML chỉ dùng số 0 và 1, không dùng ký hiệu `*`",
        "Vị trí ghi nhãn lực lượng trên hai đầu đường nối của UML bị NGƯỢC lại so với quy ước (min, max) của ER"
      ],
      answer: 3,
      explain: "Trong ER (ký pháp min..max), ràng buộc số lần tham gia của A đặt ngay cạnh A; còn trong UML, lực lượng `0..*` đặt ở phía đối diện (sát lớp B để chỉ 1 đối tượng A liên kết với nhiều đối tượng B)."
    },
    {
      id: "ch2_q41",
      q: "Trong sơ đồ lớp UML, thuộc tính riêng của một liên kết (ví dụ `SoGio` của liên kết `THAMGIA`) được biểu diễn bằng khái niệm nào?",
      options: [
        "Association Class (Lớp liên kết nối bằng đường nét đứt vào đường liên kết)",
        "Hình thoi nét đôi",
        "Hình oval đặt trực tiếp trên mũi tên",
        "Thực thể yếu gạch chân nét đứt"
      ],
      answer: 0,
      explain: "UML không dùng hình thoi có oval mà dùng Association Class — một hộp lớp nối bằng đường gạch đứt vào chính giữa đường liên kết."
    },
    {
      id: "ch2_q42",
      q: "Trong sơ đồ lớp UML, làm thế nào để phân biệt tổng quát hóa kiểu 'Disjoint' (không giao nhau) và 'Overlapping' (giao nhau) bằng mũi tên?",
      options: [
        "Disjoint dùng mũi tên nét đứt; Overlapping dùng mũi tên nét đôi",
        "Disjoint gộp các nhánh con chung vào MỘT đầu mũi tên tam giác rỗng; Overlapping dùng các mũi tên tam giác rỗng RIÊNG BIỆT",
        "Disjoint dùng mũi tên đặc đen; Overlapping dùng hình thoi trắng",
        "UML không phân biệt được Disjoint và Overlapping"
      ],
      answer: 1,
      explain: "Theo quy ước UML đối chiếu trong tài liệu, các lớp con Disjoint chụm vào cùng một mũi tên tổng quát hóa, còn các lớp con Overlapping vẽ các mũi tên riêng biệt trỏ về lớp cha."
    },
    {
      id: "ch2_q43",
      q: "Ràng buộc toàn vẹn tham chiếu (Referential Integrity) trong thiết kế CSDL đảm bảo điều gì?",
      options: [
        "Mọi thuộc tính đều phải có giá trị khác NULL",
        "Tên của các thực thể không được trùng với tên thuộc tính",
        "Một giá trị tham chiếu (khóa ngoại) ở thực thể/bảng này phải tồn tại tương ứng ở khóa chính của thực thể/bảng được tham chiếu (hoặc là NULL nếu cho phép)",
        "Tốc độ tìm kiếm dữ liệu luôn đạt O(1)"
      ],
      answer: 2,
      explain: "Toàn vẹn tham chiếu ngăn chặn dữ liệu 'mồ côi' — ví dụ không thể gán một sinh viên vào mã lớp `L999` nếu lớp `L999` không tồn tại trong bảng LOP."
    },
    {
      id: "ch2_q44",
      q: "Bài tập thực tế (Thư viện): Một đầu sách (`DAUSACH`) có nhiều bản sao vật lý (`BANSAO`, đánh số bản sao 1, 2, 3 theo từng đầu sách). Độc giả mượn cụ thể từng `BANSAO`. Trong sơ đồ ER, `BANSAO` nên là gì?",
      options: [
        "Thuộc tính đơn trị của DAUSACH",
        "Liên kết đệ quy của DOCGIA",
        "Lớp cha của DAUSACH",
        "Thực thể yếu của DAUSACH với khóa bộ phận là `SoBanSao`"
      ],
      answer: 3,
      explain: "Mỗi bản sao vật lý có mã số bản sao (1, 2, 3) chỉ duy nhất trong phạm vi một đầu sách và không tồn tại độc lập nếu xóa đầu sách → BANSAO là thực thể yếu của DAUSACH."
    },
    {
      id: "ch2_q45",
      q: "Bài tập thực tế (Công trình xây dựng): Một công nhân có thể tham gia nhiều công trình, một công trình có nhiều công nhân, cần lưu `NgayBatDau` và `SoNgayCong` của từng công nhân tại từng công trình. Quan hệ giữa CONGNHAN và CONGTRINH là gì?",
      options: [
        "Liên kết M:N có hai thuộc tính riêng là NgayBatDau và SoNgayCong",
        "Liên kết 1:N từ CONGNHAN sang CONGTRINH",
        "Quan hệ kế thừa ISA Disjoint",
        "Thực thể yếu phụ thuộc vào nhau"
      ],
      answer: 0,
      explain: "Một công nhân làm nhiều công trình và một công trình cần nhiều công nhân (M:N); NgayBatDau và SoNgayCong phụ thuộc cặp (Công nhân, Công trình) nên là thuộc tính của liên kết."
    },
    {
      id: "ch2_q46",
      q: "Bài tập thực tế (Đại học): Một môn học (`MONHOC`) có thể yêu cầu nhiều môn học tiên quyết (cũng thuộc `MONHOC`) phải học trước. Mối quan hệ này được mô hình hóa như thế nào?",
      options: [
        "Liên kết tam phân giữa SINHVIEN, MONHOC và GIANGVIEN",
        "Liên kết đệ quy M:N trên tập thực thể MONHOC có ghi rõ vai trò ('Môn học' và 'Môn tiên quyết')",
        "Thực thể yếu MONHOC_TIENQUYET",
        "Tổng quát hóa Total trên MONHOC"
      ],
      answer: 1,
      explain: "Một môn học cần nhiều môn tiên quyết và một môn có thể là tiên quyết của nhiều môn khác → liên kết đệ quy M:N bắt buộc ghi rõ vai trò trên hai nhánh."
    },
    {
      id: "ch2_q47",
      q: "Giữa hai tập thực thể `SINHVIEN` và `LOP`, mỗi sinh viên thuộc duy nhất 1 lớp, mỗi lớp có tối thiểu 10 và tối đa 60 sinh viên. Bản số (min, max) đặt trên nhánh nối của `LOP` là bao nhiêu?",
      options: [
        "(1, 1)",
        "(0, N)",
        "(10, 60)",
        "(1, 60)"
      ],
      answer: 2,
      explain: "Theo ký pháp bản số (min, max), mỗi thực thể LOP tham gia vào liên kết với tối thiểu 10 và tối đa 60 sinh viên, nên ghi (10, 60) ở nhánh nối của LOP."
    },
    {
      id: "ch2_q48",
      q: "Khi nào ta có thể gặp một thực thể yếu có thực thể định danh (Owner) CŨNG là một thực thể yếu khác?",
      options: [
        "Không bao giờ xảy ra trong mô hình ER",
        "Chỉ xảy ra khi dùng sơ đồ lớp UML",
        "Khi hai thực thể có liên kết M:N",
        "Hoàn toàn có thể xảy ra (thực thể yếu nhiều cấp), vd: Tòa nhà → Tầng (yếu của Tòa nhà) → Phòng (yếu của Tầng)"
      ],
      answer: 3,
      explain: "Mô hình ER cho phép thực thể yếu lồng nhau (nhiều cấp): khóa chính của Phòng sẽ là (MaToaNha, SoTang, SoPhong)."
    },
    {
      id: "ch2_q49",
      q: "Trong mô hình EER, nếu một trường đại học có siêu lớp `NGUOI` với 2 lớp con `SINHVIEN` và `GIANGVIEN`, và thực tế có nghiên cứu sinh vừa đi học vừa đứng lớp giảng dạy, thì ràng buộc giao nhau phải chọn là gì?",
      options: [
        "Overlapping (Giao nhau)",
        "Disjoint (Không giao nhau)",
        "Attribute-defined với 1 giá trị đơn",
        "Liên kết định danh"
      ],
      answer: 0,
      explain: "Vì một cá nhân (nghiên cứu sinh) có thể đồng thời thuộc cả tập SINHVIEN và tập GIANGVIEN, ràng buộc phải là Overlapping."
    },
    {
      id: "ch2_q50",
      q: "Trong sơ đồ lớp UML, hộp biểu diễn một lớp (Class) thường được chia làm các phần chính nào và đặt thuộc tính ở đâu?",
      options: [
        "Thuộc tính vẽ bằng các hình oval tỏa ra xung quanh hộp lớp",
        "Hộp hình chữ nhật gồm tên lớp ở trên cùng và danh sách thuộc tính nằm ngay bên trong hộp (không vẽ oval bên ngoài)",
        "Thuộc tính được đặt trong hình thoi nối giữa hai lớp",
        "UML không biểu diễn thuộc tính của lớp"
      ],
      answer: 1,
      explain: "Khác với ER vẽ thuộc tính bằng các hình elip (oval) xung quanh hình chữ nhật, sơ đồ lớp UML liệt kê trực tiếp tên thuộc tính (và phương thức) ngay bên trong hộp chữ nhật của lớp."
    }
  ]
});
