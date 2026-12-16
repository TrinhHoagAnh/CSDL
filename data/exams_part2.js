window.CSDL_DATA.exams.push(
  {
    "id": "exam6",
    "number": 6,
    "title": "Đề tổng hợp số 6",
    "subtitle": "Tình huống thực tế: phát hiện lỗi thiết kế, bẫy NULL và JOIN",
    "durationMinutes": 30,
    "difficulty": "Trung bình",
    "questions": [
      {
        "id": "ex6_q1",
        "chapter": 1,
        "q": "Một ứng dụng thương mại điện tử bổ sung thêm cột `diem_tich_luy` vào bảng `KhachHang` nhưng không làm hỏng các màn hình báo cáo cũ chỉ đọc `ten_kh` và `email`. Tính chất nào của kiến trúc 3 mức ANSI-SPARC giúp đạt được điều này?",
        "options": [
          "Độc lập dữ liệu vật lý",
          "Độc lập dữ liệu logic",
          "Tính toàn vẹn tham chiếu",
          "Tính bền vững (Durability) của giao dịch"
        ],
        "answer": 1,
        "explain": "Độc lập dữ liệu logic cho phép thay đổi lược đồ khái niệm (thêm thuộc tính, thêm bảng) mà không cần sửa các lược đồ ngoài (view/ứng dụng) không dùng tới phần thay đổi đó."
      },
      {
        "id": "ex6_q2",
        "chapter": 1,
        "q": "Trong hệ quản trị CSDL, thành phần nào chịu trách nhiệm quyết định trang dữ liệu nào được giữ lại trong RAM và trang nào bị đẩy xuống đĩa khi bộ nhớ đệm đầy?",
        "options": [
          "Query Optimizer (Bộ tối ưu hóa truy vấn)",
          "Data Dictionary (Từ điển dữ liệu)",
          "Buffer Manager (Bộ quản lý bộ đệm)",
          "DDL Compiler (Bộ biên dịch DDL)"
        ],
        "answer": 2,
        "explain": "Buffer Manager thuộc Storage Manager, quản lý việc nạp trang từ đĩa vào RAM (buffer pool) và áp dụng các chính sách thay thế trang (như LRU, Clock) khi bộ đệm đầy."
      },
      {
        "id": "ex6_q3",
        "chapter": 1,
        "q": "Một công ty khởi nghiệp nhỏ không có nhân sự DBA chuyên trách muốn triển khai CSDL nhanh, tự động sao lưu và co giãn tài nguyên theo lưu lượng. Mô hình triển khai nào phù hợp nhất?",
        "options": [
          "On-Premise đặt máy chủ tại văn phòng",
          "DBaaS (Database as a Service trên đám mây)",
          "Lưu trữ trực tiếp bằng các tệp CSV trên ổ đĩa cục bộ",
          "Tự xây dựng hệ quản trị CSDL từ đầu bằng C++"
        ],
        "answer": 1,
        "explain": "DBaaS (như Amazon RDS, Cloud SQL, Azure SQL) tự động hóa cài đặt, vá lỗi, sao lưu và mở rộng quy mô, giảm gánh nặng vận hành DBA cho nhóm nhỏ."
      },
      {
        "id": "ex6_q4",
        "chapter": 2,
        "q": "Trong mô hình ER, một sinh viên có thể đăng ký nhiều môn học, mỗi môn học có nhiều sinh viên đăng ký, và cần lưu `diem_tong_ket` cho từng lần đăng ký. Thuộc tính `diem_tong_ket` nên được đặt ở đâu?",
        "options": [
          "Đặt trên tập thực thể `SinhVien`",
          "Đặt trên tập thực thể `MonHoc`",
          "Đặt trên tập liên kết `DangKy` giữa `SinhVien` và `MonHoc`",
          "Tạo thuộc tính đa trị trên `SinhVien`"
        ],
        "answer": 2,
        "explain": "Với liên kết nhiều-nhiều (M:N), thuộc tính mô tả riêng cho từng cặp thực thể tham gia liên kết (như điểm của 1 sinh viên ở 1 môn cụ thể) bắt buộc phải đặt trên tập liên kết."
      },
      {
        "id": "ex6_q5",
        "chapter": 2,
        "q": "Khi thiết kế sơ đồ ER cho hệ thống quản lý hóa đơn, tập thực thể `ChiTietHoaDon` không có khóa chính độc lập mà chỉ được phân biệt trong phạm vi một `HoaDon` nhờ `so_thu_tu_dong`. `ChiTietHoaDon` là gì?",
        "options": [
          "Thực thể mạnh có thuộc tính phức hợp",
          "Thực thể yếu với `so_thu_tu_dong` là khóa bộ phận (discriminator)",
          "Tập thực thể kết tập (Aggregation)",
          "Lớp con trong quan hệ kế thừa ISA"
        ],
        "answer": 1,
        "explain": "Thực thể yếu (Weak Entity) không có đủ thuộc tính để tạo khóa riêng, phải phụ thuộc tồn tại vào thực thể chủ (`HoaDon`) và dùng khóa bộ phận (`so_thu_tu_dong`) kết hợp khóa của thực thể chủ."
      },
      {
        "id": "ex6_q6",
        "chapter": 2,
        "q": "Trong mô hình EER, tập thực thể `NhanVien` được chuyên biệt hóa thành `KySu`, `KeToan`, `QuanLy` với ràng buộc `{Disjoint, Total}`. Điều nào sau đây bị VI PHẠM ràng buộc này?",
        "options": [
          "Một nhân viên chỉ thuộc nhóm `KySu`",
          "Tất cả các nhóm con đều kế thừa thuộc tính `ma_nv` từ `NhanVien`",
          "Mọi nhân viên đều thuộc đúng một trong ba nhóm trên",
          "Một nhân viên vừa thuộc nhóm `KySu` vừa thuộc nhóm `QuanLy`"
        ],
        "answer": 3,
        "explain": "Disjoint (rời nhau) quy định một thực thể lớp cha thuộc TỐI ĐA một lớp con; Total (đầy đủ) quy định thuộc ÍT NHẤT một lớp con. Do đó một nhân viên thuộc đồng thời 2 lớp con vi phạm Disjoint."
      },
      {
        "id": "ex6_q7",
        "chapter": 2,
        "q": "Trong liên kết 1:N giữa `PhongBan` (bên 1) và `NhanVien` (bên N), thuộc tính `ngay_gia_nhap_phong` có thể di chuyển từ liên kết sang tập thực thể nào mà không làm mất ngữ nghĩa?",
        "options": [
          "Chỉ có thể đặt trên `PhongBan`",
          "Bắt buộc tạo một thực thể yếu riêng biệt",
          "Có thể đặt trên `NhanVien` (bên N)",
          "Không thể đặt trên cả `NhanVien` lẫn `PhongBan`"
        ],
        "answer": 2,
        "explain": "Trong liên kết 1:N, mỗi `NhanVien` thuộc tối đa một `PhongBan`, nên thuộc tính của liên kết có thể chuyển sang thực thể bên N (`NhanVien`). Ngược lại, đặt trên `PhongBan` sẽ sai vì một phòng có nhiều nhân viên."
      },
      {
        "id": "ex6_q8",
        "chapter": 3,
        "q": "Khi ánh xạ liên kết M:N giữa `TacGia(ma_tg)` và `Sach(ma_sach)` có thuộc tính liên kết `vai_tro` sang mô hình quan hệ, cách làm chuẩn là gì?",
        "options": [
          "Thêm cột `ma_tg` và `vai_tro` vào bảng `Sach`",
          "Tạo bảng mới `VietSach(ma_tg, ma_sach, vai_tro)` với khóa chính `(ma_tg, ma_sach)`",
          "Thêm cột `ma_sach` và `vai_tro` vào bảng `TacGia`",
          "Gộp toàn bộ thuộc tính của `TacGia` và `Sach` thành một bảng duy nhất"
        ],
        "answer": 1,
        "explain": "Theo bước 5 của thuật toán ánh xạ ER → Quan hệ, liên kết M:N luôn được ánh xạ thành một quan hệ mới gồm khóa chính của hai bảng tham gia làm khóa ngoại (và hợp thành khóa chính) cùng các thuộc tính của liên kết."
      },
      {
        "id": "ex6_q9",
        "chapter": 3,
        "q": "Bảng `DonHang` có khóa ngoại `ma_kh` tham chiếu đến `KhachHang(ma_kh)` với tùy chọn `ON DELETE RESTRICT`. Điều gì xảy ra khi thực hiện xóa một khách hàng đã có 3 đơn hàng trong `DonHang`?",
        "options": [
          "Xóa khách hàng và tự động xóa luôn 3 đơn hàng đó",
          "Xóa khách hàng và đặt `ma_kh` của 3 đơn hàng thành `NULL`",
          "Chuyển 3 đơn hàng sang khách hàng mặc định có `ma_kh = 0`",
          "Hệ quản trị CSDL từ chối thao tác xóa và báo lỗi vi phạm khóa ngoại"
        ],
        "answer": 3,
        "explain": "`ON DELETE RESTRICT` (hoặc `NO ACTION`) ngăn không cho xóa bản ghi cha nếu vẫn còn bản ghi con đang tham chiếu tới nó, nhằm bảo toàn toàn vẹn tham chiếu."
      },
      {
        "id": "ex6_q10",
        "chapter": 3,
        "q": "Lỗi thiết kế nào xảy ra nếu bảng `SinhVien` định nghĩa khóa chính `(ma_sv, email)` và cho phép cột `email` nhận giá trị `NULL`?",
        "options": [
          "Vi phạm ràng buộc toàn vẹn thực thể (Entity Integrity)",
          "Vi phạm ràng buộc miền giá trị (Domain Constraint)",
          "Vi phạm ràng buộc toàn vẹn tham chiếu (Referential Integrity)",
          "Không có lỗi vì `ma_sv` đã khác `NULL`"
        ],
        "answer": 0,
        "explain": "Toàn vẹn thực thể quy định MỌI thuộc tính tham gia vào khóa chính đều không được phép nhận giá trị NULL, kể cả khi khóa chính là khóa tổ hợp."
      },
      {
        "id": "ex6_q11",
        "chapter": 3,
        "q": "Hai bảng `PhongBan(ma_pb, truong_phong_id)` và `NhanVien(ma_nv, ma_pb)` có khóa ngoại tham chiếu vòng lẫn nhau (bài toán con gà - quả trứng). Giải pháp hợp lý khi chèn dữ liệu khởi tạo là gì?",
        "options": [
          "Xóa bỏ cả hai khóa ngoại vĩnh viễn để dễ chèn dữ liệu",
          "Cho phép một khóa ngoại tạm nhận `NULL` (ví dụ `truong_phong_id`), chèn trước rồi `UPDATE` sau, hoặc dùng ràng buộc `DEFERRABLE` trong cùng giao dịch",
          "Gộp `PhongBan` và `NhanVien` thành một bảng không có khóa chính",
          "Đổi thứ tự cột trong câu lệnh `CREATE TABLE`"
        ],
        "answer": 1,
        "explain": "Khi hai bảng tham chiếu vòng, ta có thể để một FK cho phép NULL (chèn PhongBan với `truong_phong_id = NULL`, chèn NhanVien, rồi UPDATE lại) hoặc dùng `DEFERRABLE INITIALLY DEFERRED` để kiểm tra FK lúc COMMIT."
      },
      {
        "id": "ex6_q12",
        "chapter": 4,
        "q": "Trong đại số quan hệ, hai quan hệ R và S được gọi là khả hợp (union-compatible) để thực hiện phép `R ∪ S` hoặc `R − S` khi nào?",
        "options": [
          "R và S có cùng bậc (số thuộc tính) và các cặp thuộc tính tương ứng có cùng miền giá trị",
          "R và S có cùng số lượng bộ (lực lượng bằng nhau)",
          "R và S phải có ít nhất một thuộc tính trùng tên để làm khóa kết nối",
          "R phải là tập con của S"
        ],
        "answer": 0,
        "explain": "Điều kiện khả hợp cho phép hợp (∪), giao (∩), hiệu (−) là hai quan hệ phải có cùng số thuộc tính (bậc) và miền giá trị của từng cặp thuộc tính tương ứng phải tương thích nhau."
      },
      {
        "id": "ex6_q13",
        "chapter": 4,
        "q": "Khi tối ưu hóa cây biểu thức đại số quan hệ cho truy vấn kết nối hai bảng lớn `DonHang ⋈ KhachHang` kèm điều kiện lọc `KhachHang.thanh_pho = 'Ha Noi'`, quy tắc nào giúp giảm mạnh chi phí xử lý?",
        "options": [
          "Thực hiện sắp xếp toàn bộ bảng trước khi lọc",
          "Chuyển phép kết nối `⋈` thành tích Đề-các `×` rồi mới lọc ở gốc cây",
          "Loại bỏ hoàn toàn phép chiếu `π` ở mọi nút trung gian",
          "Đẩy phép chọn `σ` xuống càng gần các bảng lá càng tốt (trước phép kết nối `⋈`)"
        ],
        "answer": 3,
        "explain": "Đẩy phép chọn (`σ`) xuống trước phép kết nối (`⋈`) giúp giảm đáng kể số bộ tham gia kết nối, từ đó giảm mạnh chi phí I/O và bộ nhớ trung gian."
      },
      {
        "id": "ex6_q14",
        "chapter": 4,
        "q": "Trong MySQL (InnoDB), sự khác biệt cơ bản giữa ràng buộc `PRIMARY KEY` và `UNIQUE` trên một cột là gì?",
        "options": [
          "Một bảng chỉ có tối đa 1 `PRIMARY KEY` (không cho phép `NULL`), còn có thể có nhiều `UNIQUE` (và `UNIQUE` trong MySQL cho phép nhiều giá trị `NULL`)",
          "`PRIMARY KEY` cho phép trùng lặp còn `UNIQUE` thì không",
          "`UNIQUE` tự động ngăn xóa bản ghi còn `PRIMARY KEY` thì không",
          "`PRIMARY KEY` chỉ dùng được cho kiểu `INT`, không dùng được cho `VARCHAR`"
        ],
        "answer": 0,
        "explain": "Mỗi bảng chỉ có một khóa chính và mọi cột khóa chính đều `NOT NULL`. Trong khi đó một bảng có thể có nhiều ràng buộc `UNIQUE`, và trong MySQL InnoDB, nhiều giá trị `NULL` không bị coi là trùng nhau trên cột `UNIQUE`."
      },
      {
        "id": "ex6_q15",
        "chapter": 5,
        "q": "Cho quan hệ `R(A, B, C)` có một bảng dữ liệu hiện tại gồm hai bộ `(1, 2, 3)` và `(1, 2, 4)`. Kết luận nào sau đây CHẮC CHẮN ĐÚNG về phụ thuộc hàm `A, B → C`?",
        "options": [
          "`A, B → C` chắc chắn đúng trên lược đồ R",
          "Không thể kết luận gì từ hai bộ dữ liệu này",
          "`C → A, B` chắc chắn bị bác bỏ trên R",
          "`A, B → C` chắc chắn bị bác bỏ (không thỏa mãn) trên R"
        ],
        "answer": 3,
        "explain": "Hai bộ có cùng giá trị `(A, B) = (1, 2)` nhưng khác nhau ở `C` (`3 ≠ 4`). Đây là phản ví dụ đủ để bác bỏ chắc chắn phụ thuộc hàm `A, B → C`."
      },
      {
        "id": "ex6_q16",
        "chapter": 5,
        "q": "Cho lược đồ `R(A, B, C, D)` và tập phụ thuộc hàm `F = { A → B, B → C, C → D }`. Bao đóng `{A}+` là tập nào?",
        "options": [
          "{A, B}",
          "{A, B, C}",
          "{B, C, D}",
          "{A, B, C, D}"
        ],
        "answer": 3,
        "explain": "Bắt đầu với `{A}`: dùng `A → B` được `{A, B}`; dùng `B → C` được `{A, B, C}`; dùng `C → D` được `{A, B, C, D}`. Vậy `{A}+ = {A, B, C, D}`."
      },
      {
        "id": "ex6_q17",
        "chapter": 5,
        "q": "Trong hệ tiên đề Armstrong, quy tắc nào khẳng định: nếu `X → Y` thì `XZ → YZ` với mọi tập thuộc tính `Z`?",
        "options": [
          "Quy tắc phản xạ (Reflexivity)",
          "Quy tắc tăng trưởng (Augmentation)",
          "Quy tắc bắc cầu (Transitivity)",
          "Quy tắc giả bắc cầu (Pseudotransitivity)"
        ],
        "answer": 1,
        "explain": "Hệ tiên đề Armstrong gồm 3 quy tắc gốc: Phản xạ (`Y ⊆ X ⇒ X → Y`), Tăng trưởng (`X → Y ⇒ XZ → YZ`), và Bắc cầu (`X → Y, Y → Z ⇒ X → Z`)."
      },
      {
        "id": "ex6_q18",
        "chapter": 5,
        "q": "Một sinh viên suy luận: từ `AB → C` suy ra `A → C` và `B → C`. Suy luận này đúng hay sai?",
        "options": [
          "Sai, quy tắc phân rã chỉ áp dụng cho vế phải (`X → YZ ⇒ X → Y` và `X → Z`), không được tách vế trái",
          "Đúng, theo quy tắc phân rã (Decomposition)",
          "Đúng nếu `A` và `B` cùng kiểu dữ liệu",
          "Đúng theo tiên đề phản xạ của Armstrong"
        ],
        "answer": 0,
        "explain": "Đây là lỗi kinh điển: chỉ được phân rã vế phải (`X → YZ ⇒ X → Y, X → Z`), tuyệt đối KHÔNG được phân rã vế trái vì `AB → C` không suy ra `A → C`."
      },
      {
        "id": "ex6_q19",
        "chapter": 6,
        "q": "Bảng `DonHang_Loi(ma_dh, ma_sp, ten_sp, so_luong)` có khóa chính `(ma_dh, ma_sp)`. Khi xóa đơn hàng duy nhất có chứa sản phẩm `SP09`, toàn bộ thông tin `ten_sp` của `SP09` cũng biến mất khỏi CSDL. Đây là dị thường nào?",
        "options": [
          "Dị thường xóa (Deletion Anomaly)",
          "Dị thường cập nhật (Update Anomaly)",
          "Dị thường chèn (Insertion Anomaly)",
          "Dị thường đọc bẩn (Dirty Read)"
        ],
        "answer": 0,
        "explain": "Dị thường xóa xảy ra khi việc xóa một thực thể (đơn hàng) vô tình làm mất thông tin về một thực thể khác (sản phẩm) do gộp chung hai khái niệm vào một bảng."
      },
      {
        "id": "ex6_q20",
        "chapter": 6,
        "q": "Bảng `NhanVien(ma_nv, ho_ten, danh_sach_sdt)` lưu giá trị `'090111222, 098333444'` trong một ô của cột `danh_sach_sdt`. Bảng này đang vi phạm dạng chuẩn nào ngay từ mức thấp nhất?",
        "options": [
          "Vi phạm 1NF (Dạng chuẩn 1)",
          "Đạt 1NF nhưng vi phạm 2NF",
          "Đạt 2NF nhưng vi phạm 3NF",
          "Đạt 3NF nhưng vi phạm BCNF"
        ],
        "answer": 0,
        "explain": "1NF yêu cầu mọi giá trị trong mỗi ô của bảng đều phải là giá trị nguyên tố (atomic), không chứa danh sách hay tập hợp đa trị."
      },
      {
        "id": "ex6_q21",
        "chapter": 6,
        "q": "Cho `R(ma_sv, ma_mh, diem, ten_mh)` với khóa chính `(ma_sv, ma_mh)` và phụ thuộc hàm `ma_mh → ten_mh`. Bảng `R` đạt dạng chuẩn cao nhất là bao nhiêu?",
        "options": [
          "Chưa đạt 1NF",
          "Đạt 1NF nhưng vi phạm 2NF (do phụ thuộc bộ phận `ma_mh → ten_mh`)",
          "Đạt 2NF nhưng vi phạm 3NF",
          "Đạt BCNF"
        ],
        "answer": 1,
        "explain": "`ten_mh` là thuộc tính không khóa nhưng phụ thuộc hàm vào `ma_mh` — chỉ là một phần của khóa chính `(ma_sv, ma_mh)`. Đây là phụ thuộc bộ phận, vi phạm 2NF."
      },
      {
        "id": "ex6_q22",
        "chapter": 6,
        "q": "Cho `R(ma_nv, ten_nv, ma_pb, ten_pb)` với khóa chính `ma_nv` và các phụ thuộc hàm `ma_nv → ten_nv, ma_pb` và `ma_pb → ten_pb`. Bảng `R` vi phạm dạng chuẩn nào?",
        "options": [
          "Vi phạm 1NF",
          "Vi phạm 2NF",
          "Đạt 2NF nhưng vi phạm 3NF (do phụ thuộc bắc cầu `ma_nv → ma_pb → ten_pb`)",
          "Đạt BCNF"
        ],
        "answer": 2,
        "explain": "Khóa chính chỉ có 1 thuộc tính `ma_nv` nên tự động đạt 2NF. Tuy nhiên `ten_pb` (không khóa) phụ thuộc bắc cầu vào `ma_nv` qua thuộc tính không khóa `ma_pb`, nên vi phạm 3NF."
      },
      {
        "id": "ex6_q23",
        "chapter": 7,
        "q": "Trong SQL, kết quả của biểu thức `WHERE ma_pb <> 10` đối với một dòng có `ma_pb IS NULL` là gì?",
        "options": [
          "Đúng (TRUE), dòng đó được chọn vào kết quả",
          "Sai (FALSE), dòng đó bị loại",
          "Hệ quản trị CSDL báo lỗi cú pháp",
          "Không xác định (UNKNOWN), dòng đó bị loại khỏi kết quả `WHERE`"
        ],
        "answer": 3,
        "explain": "Theo logic 3 giá trị trong SQL, mọi phép so sánh (`=`, `<>`, `<`, `>`) với `NULL` đều trả về `UNKNOWN`. Mệnh đề `WHERE` chỉ giữ lại các dòng có điều kiện đánh giá là `TRUE`, nên dòng `NULL` bị loại."
      },
      {
        "id": "ex6_q24",
        "chapter": 7,
        "q": "Truy vấn `SELECT ma_sv FROM SinhVien WHERE ma_sv NOT IN (SELECT ma_sv FROM DangKy)` trả về 0 dòng dù thực tế có nhiều sinh viên chưa đăng ký môn nào. Nguyên nhân phổ biến nhất là gì?",
        "options": [
          "Cột `ma_sv` trong bảng `DangKy` có chứa ít nhất một giá trị `NULL`",
          "`NOT IN` không hỗ trợ truy vấn con trong SQL chuẩn",
          "Bảng `SinhVien` chưa được sắp xếp bằng `ORDER BY`",
          "Phải dùng `DISTINCT` trước `ma_sv` thì `NOT IN` mới chạy"
        ],
        "answer": 0,
        "explain": "`x NOT IN (a, b, NULL)` tương đương `x <> a AND x <> b AND x <> NULL`. Vì `x <> NULL` là `UNKNOWN`, cả biểu thức không bao giờ là `TRUE`, khiến truy vấn trả về rỗng. Cần lọc `IS NOT NULL` hoặc dùng `NOT EXISTS`."
      },
      {
        "id": "ex6_q25",
        "chapter": 7,
        "q": "Xét truy vấn:\n`SELECT kh.ten_kh, dh.ma_dh FROM KhachHang kh LEFT JOIN DonHang dh ON kh.ma_kh = dh.ma_kh WHERE dh.trang_thai = 'DA_GIAO';`\nLỗi logic nào xảy ra với truy vấn này?",
        "options": [
          "Điều kiện `dh.trang_thai = 'DA_GIAO'` ở mệnh đề `WHERE` loại bỏ các dòng có `dh.trang_thai IS NULL`, biến `LEFT JOIN` thành `INNER JOIN`",
          "Không thể dùng bí danh bảng `kh` và `dh` trong `LEFT JOIN`",
          "`LEFT JOIN` chỉ được dùng khi có `ORDER BY`",
          "Truy vấn sẽ nhân đôi tất cả các dòng của `KhachHang`"
        ],
        "answer": 0,
        "explain": "Với khách hàng chưa có đơn hàng, `LEFT JOIN` sinh ra dòng với các cột của `dh` là `NULL`. Sau đó `WHERE dh.trang_thai = 'DA_GIAO'` lọc bỏ hết các dòng `NULL` đó. Muốn giữ lại khách chưa có đơn, phải đưa điều kiện bảng phải vào mệnh đề `ON`."
      },
      {
        "id": "ex6_q26",
        "chapter": 7,
        "q": "Để tìm các dòng có cột `ten_sp` chứa đúng ký tự gạch dưới `_` (ví dụ `'USB_32GB'`), câu lệnh SQL nào sau đây viết ĐÚNG chuẩn?",
        "options": [
          "`WHERE ten_sp LIKE '%_%'`",
          "`WHERE ten_sp = '%_%'`",
          "`WHERE ten_sp LIKE '%\\_%' ESCAPE '\\'`",
          "`WHERE ten_sp LIKE '*_*'`"
        ],
        "answer": 2,
        "explain": "Trong `LIKE`, ký tự `_` là wildcard đại diện cho đúng 1 ký tự bất kỳ. Để tìm ký tự `_` theo nghĩa đen, phải dùng ký tự thoát cùng mệnh đề `ESCAPE` (ví dụ `LIKE '%\\_%' ESCAPE '\\'`)."
      },
      {
        "id": "ex6_q27",
        "chapter": 8,
        "q": "Một lập trình viên chạy lệnh `DELETE FROM HoaDon;` mà quên mệnh đề `WHERE` trong một giao dịch chưa `COMMIT`. Lệnh nào giúp khôi phục lại toàn bộ dữ liệu vừa xóa?",
        "options": [
          "`DROP TABLE HoaDon;`",
          "`TRUNCATE TABLE HoaDon;`",
          "`ROLLBACK;`",
          "`SAVEPOINT HoaDon;`"
        ],
        "answer": 2,
        "explain": "`DELETE` là lệnh DML có ghi nhật ký undo log; nếu đang trong giao dịch chưa `COMMIT`, lệnh `ROLLBACK` sẽ hoàn tác toàn bộ các dòng đã xóa."
      },
      {
        "id": "ex6_q28",
        "chapter": 8,
        "q": "Sự khác biệt quan trọng về khả năng hoàn tác (`ROLLBACK`) của lệnh `TRUNCATE TABLE` giữa MySQL và PostgreSQL là gì?",
        "options": [
          "Cả MySQL và PostgreSQL đều không bao giờ cho phép rollback `TRUNCATE`",
          "Trong MySQL có thể rollback `TRUNCATE`, còn PostgreSQL thì không",
          "Trong MySQL, `TRUNCATE` gây implicit commit nên không thể rollback; còn trong PostgreSQL, `TRUNCATE` là transaction-safe nên có thể rollback nếu chưa `COMMIT`",
          "`TRUNCATE` xóa luôn cả cấu trúc bảng nên cả hai đều không rollback được"
        ],
        "answer": 2,
        "explain": "MySQL coi `TRUNCATE` là lệnh DDL gây tự động commit ngầm (implicit commit) nên không rollback được. Ngược lại, PostgreSQL và SQL Server hỗ trợ transactional DDL/TRUNCATE, cho phép rollback trong giao dịch."
      },
      {
        "id": "ex6_q29",
        "chapter": 8,
        "q": "Giao dịch T1 cập nhật số dư tài khoản A từ 10 triệu xuống 8 triệu nhưng CHƯA `COMMIT`. Giao dịch T2 đọc được giá trị 8 triệu này rồi dùng để tính lãi. Sau đó T1 bị lỗi và `ROLLBACK` về 10 triệu. Hiện tượng bất thường nào đã xảy ra?",
        "options": [
          "Non-repeatable Read (Đọc không lặp lại)",
          "Phantom Read (Đọc bóng ma)",
          "Deadlock (Khóa chết)",
          "Dirty Read (Đọc bẩn)"
        ],
        "answer": 3,
        "explain": "Dirty Read xảy ra khi một giao dịch đọc dữ liệu chưa được `COMMIT` của giao dịch khác — dữ liệu đó sau có thể bị `ROLLBACK`, dẫn đến tính toán sai lệch."
      },
      {
        "id": "ex6_q30",
        "chapter": 8,
        "q": "Để đảm bảo cột `tuoi` trong bảng `NhanVien` luôn nằm trong khoảng từ 18 đến 65 khi chèn hoặc cập nhật, cơ chế ràng buộc nào là đơn giản, đúng chuẩn và hiệu quả nhất?",
        "options": [
          "Ràng buộc `FOREIGN KEY` tự tham chiếu",
          "Ràng buộc `CHECK (tuoi BETWEEN 18 AND 65)`",
          "Tạo `VIEW` có mệnh đề `WHERE`",
          "Viết câu lệnh `SELECT` kiểm tra trước ở tầng giao diện mà không cần ràng buộc trong CSDL"
        ],
        "answer": 1,
        "explain": "Ràng buộc `CHECK` được thiết kế chuyên biệt cho điều kiện miền giá trị/từng bộ trên một bảng, được HQT CSDL tự động kiểm tra tại mọi thao tác `INSERT`/`UPDATE`."
      }
    ]
  },
  {
    "id": "exam7",
    "number": 7,
    "title": "Đề tổng hợp số 7",
    "subtitle": "Chuyên sâu Đại số quan hệ, Bao đóng, Tìm khóa & Chuẩn hóa",
    "durationMinutes": 30,
    "difficulty": "Nâng cao",
    "questions": [
      {
        "id": "ex7_q1",
        "chapter": 1,
        "q": "Trong hệ quản trị CSDL, sự khác biệt giữa Lược đồ (Schema) và Thể hiện (Instance / State) là gì?",
        "options": [
          "Lược đồ thay đổi liên tục sau mỗi lệnh `INSERT`, còn thể hiện cố định lâu dài",
          "Lược đồ là cấu trúc định nghĩa CSDL (ít thay đổi), còn thể hiện là tập dữ liệu thực tế tại một thời điểm cụ thể (thay đổi thường xuyên)",
          "Lược đồ chỉ tồn tại ở mức vật lý, còn thể hiện chỉ tồn tại ở mức ngoài",
          "Lược đồ và thể hiện là hai tên gọi khác nhau của cùng một bảng"
        ],
        "answer": 1,
        "explain": "Schema (lược đồ) là bản thiết kế/cấu trúc của CSDL (tên bảng, cột, kiểu dữ liệu, ràng buộc), ít thay đổi; Instance (thể hiện) là ảnh chụp dữ liệu tại một thời điểm cụ thể."
      },
      {
        "id": "ex7_q2",
        "chapter": 1,
        "q": "Chỉ mục B+Tree trong CSDL quan hệ thường được dùng thay cho B-Tree cổ điển chủ yếu vì lợi thế nào?",
        "options": [
          "B+Tree không cần cân bằng cây khi chèn dữ liệu",
          "B+Tree chỉ lưu được khóa kiểu chuỗi",
          "Mọi con trỏ dữ liệu nằm ở nút lá và các nút lá liên kết tuần tự nhau, giúp truy vấn khoảng (`BETWEEN`, `>`, `<`) rất nhanh và tăng bậc phân nhánh ở nút trong",
          "B+Tree cho phép tìm kiếm với độ phức tạp $O(1)$ không cần đọc đĩa"
        ],
        "answer": 2,
        "explain": "Ở B+Tree, các nút trong chỉ chứa khóa dẫn đường (tăng fan-out, giảm chiều cao cây), còn nút lá chứa toàn bộ khóa/dữ liệu và nối thành danh sách liên kết, cực kỳ tối ưu cho range scan."
      },
      {
        "id": "ex7_q3",
        "chapter": 1,
        "q": "Trong các vai trò quản lý dữ liệu doanh nghiệp, đâu là trách nhiệm đặc trưng của DA (Data Administrator) so với DBA (Database Administrator)?",
        "options": [
          "Cấu hình bộ nhớ đệm, lập chỉ mục vật lý và sao lưu phục hồi hệ thống",
          "Tối ưu hóa kế hoạch thực thi truy vấn SQL trên từng máy chủ",
          "Hoạch định chính sách dữ liệu, tiêu chuẩn định nghĩa dữ liệu và quản trị tài sản dữ liệu ở tầm nghiệp vụ",
          "Cài đặt bản vá bảo mật cho phần mềm DBMS"
        ],
        "answer": 2,
        "explain": "DA tập trung vào góc độ nghiệp vụ và chiến lược (chính sách, chuẩn dữ liệu, quyền sở hữu dữ liệu), còn DBA phụ trách khía cạnh kỹ thuật vận hành DBMS (cài đặt, tối ưu, backup, phân quyền hệ thống)."
      },
      {
        "id": "ex7_q4",
        "chapter": 2,
        "q": "Trong sơ đồ ER, khi nào ta cần dùng kỹ thuật Kết tập (Aggregation)?",
        "options": [
          "Khi một thực thể có thuộc tính đa trị",
          "Khi cần chia một thực thể thành nhiều lớp con kế thừa",
          "Khi cần biểu diễn một liên kết tham gia vào một liên kết khác mà không muốn tạo vòng lặp dư thừa",
          "Khi hai thực thể có quan hệ 1:1 bắt buộc"
        ],
        "answer": 2,
        "explain": "Aggregation đóng gói một tập liên kết cùng các tập thực thể tham gia nó thành một thực thể trừu tượng bậc cao hơn để có thể liên kết với tập thực thể khác (ví dụ: cặp `(NhanVien, DuAn)` liên kết với `ThietBi`)."
      },
      {
        "id": "ex7_q5",
        "chapter": 2,
        "q": "Khóa của một tập liên kết nhị phân `R` giữa hai tập thực thể `E1(K1)` và `E2(K2)` khi bản số là `1:N` (`E1` bên 1, `E2` bên N) là gì?",
        "options": [
          "`K1`",
          "`K2` (khóa của tập thực thể bên N)",
          "`K1 ∪ K2`",
          "Cả `K1` lẫn `K2` đều là khóa tối thiểu độc lập"
        ],
        "answer": 1,
        "explain": "Với liên kết 1:N, mỗi thực thể thuộc `E2` (bên N) chỉ liên kết với tối đa một thực thể thuộc `E1` (bên 1), nên `K2` xác định duy nhất một thể hiện của liên kết `R`."
      },
      {
        "id": "ex7_q6",
        "chapter": 2,
        "q": "Trong mô hình ER, tập thực thể `NhanVien` có liên kết đệ quy `QuanLy` với hai vai trò `nguoi_quan_ly` (1) và `nhan_vien_duoc_quan_ly` (N). Khẳng định nào đúng?",
        "options": [
          "Mỗi nhân viên có thể có nhiều người quản lý trực tiếp",
          "Liên kết đệ quy không thể có bản số 1:N",
          "Một người quản lý có thể quản lý nhiều nhân viên, nhưng mỗi nhân viên chỉ có tối đa một người quản lý trực tiếp",
          "Khi ánh xạ sang quan hệ bắt buộc phải tạo thêm bảng trung gian"
        ],
        "answer": 2,
        "explain": "Bản số 1:N trên liên kết đệ quy nghĩa là 1 quản lý → nhiều nhân viên, và mỗi nhân viên → tối đa 1 quản lý. Khi ánh xạ chỉ cần thêm cột khóa ngoại `ma_ql` tự tham chiếu ngay trong bảng `NhanVien`."
      },
      {
        "id": "ex7_q7",
        "chapter": 3,
        "q": "Một quan hệ toán học theo mô hình Codd (1970) có bậc (degree) là 5 và lực lượng (cardinality) là 120. Điều này có nghĩa là gì?",
        "options": [
          "Bảng có 5 dòng và 120 cột",
          "Bảng có 5 khóa ngoại và 120 khóa chính",
          "Bảng có 5 thuộc tính (cột) và 120 bộ (dòng)",
          "Bảng có 5 chỉ mục và kích thước 120 KB"
        ],
        "answer": 2,
        "explain": "Bậc (degree) là số thuộc tính của lược đồ quan hệ; lực lượng (cardinality) là số bộ (dòng) hiện có trong thể hiện quan hệ."
      },
      {
        "id": "ex7_q8",
        "chapter": 3,
        "q": "Khác biệt nào sau đây giữa Quan hệ thuần túy (lý thuyết Codd) và Bảng SQL thực tế là CHÍNH XÁC?",
        "options": [
          "Quan hệ thuần túy là một tập hợp (set — không có bộ trùng, không thứ tự bộ), còn bảng SQL là một đa tập (multiset/bag — có thể chứa dòng trùng nếu không có PK/UNIQUE)",
          "Quan hệ thuần túy cho phép các bộ trùng nhau, còn bảng SQL cấm tuyệt đối mọi dòng trùng nhau",
          "Quan hệ thuần túy bắt buộc các cột phải có thứ tự cố định, còn bảng SQL không quan tâm thứ tự cột",
          "Bảng SQL không hỗ trợ giá trị `NULL`, còn quan hệ thuần túy bắt buộc có `NULL`"
        ],
        "answer": 0,
        "explain": "Trong lý thuyết quan hệ, một quan hệ là tập hợp các bộ nên không bao giờ có 2 bộ giống hệt nhau. Trong SQL thực tế, bảng không định nghĩa khóa vẫn có thể chứa các dòng trùng lặp (bag semantics)."
      },
      {
        "id": "ex7_q9",
        "chapter": 3,
        "q": "Khi ánh xạ phân cấp kế thừa EER (lớp cha `PhuongTien`, hai lớp con `OTo` và `XeMay`), Phương án B (chỉ tạo bảng cho từng lớp con, lặp lại thuộc tính lớp cha ở mỗi bảng con) chỉ áp dụng tốt nhất khi ràng buộc kế thừa là gì?",
        "options": [
          "{Disjoint, Total}",
          "{Overlapping, Partial}",
          "{Overlapping, Total}",
          "Chỉ áp dụng khi lớp cha không có khóa chính"
        ],
        "answer": 0,
        "explain": "Phương án B (mỗi lớp con một bảng riêng chứa cả thuộc tính lớp cha) chỉ phù hợp khi phân hoạch là `{Disjoint, Total}`: nếu Partial sẽ mất các thực thể chỉ thuộc lớp cha; nếu Overlapping sẽ gây dư thừa dữ liệu lặp lại ở nhiều bảng con."
      },
      {
        "id": "ex7_q10",
        "chapter": 3,
        "q": "Theo thuật toán ánh xạ ER → Quan hệ 7 bước, một thuộc tính đa trị `so_dien_thoai` của thực thể `KhachHang(ma_kh, ho_ten)` được ánh xạ như thế nào?",
        "options": [
          "Tạo các cột `sdt_1, sdt_2, sdt_3` trong bảng `KhachHang`",
          "Tạo bảng mới `KhachHang_SDT(ma_kh, so_dien_thoai)` với `ma_kh` là khóa ngoại tham chiếu `KhachHang` và khóa chính là `(ma_kh, so_dien_thoai)`",
          "Lưu tất cả số điện thoại vào một cột chuỗi ngăn cách bằng dấu phẩy",
          "Bỏ qua không ánh xạ vì mô hình quan hệ không hỗ trợ"
        ],
        "answer": 1,
        "explain": "Bước 6 của thuật toán ánh xạ: mỗi thuộc tính đa trị `A` của thực thể `E` được ánh xạ thành một quan hệ mới gồm khóa chính của `E` và thuộc tính `A`, hợp của chúng làm khóa chính."
      },
      {
        "id": "ex7_q11",
        "chapter": 4,
        "q": "Tập 5 phép toán cơ sở (đầy đủ) của Đại số quan hệ mà mọi phép toán cơ bản khác (như giao `∩`, kết nối `⋈`, chia `÷`) đều có thể biểu diễn qua chúng là tập nào?",
        "options": [
          "`{ σ, π, ⋈, ∪, ∩ }`",
          "`{ σ, π, ×, ∪, − }`",
          "`{ σ, π, ÷, ∪, − }`",
          "`{ π, ×, ⋈, ∩, ρ }`"
        ],
        "answer": 1,
        "explain": "5 phép toán cơ sở độc lập của đại số quan hệ là: Chọn (`σ`), Chiếu (`π`), Tích Đề-các (`×`), Hợp (`∪`), và Hiệu (`−`). Phép giao `R ∩ S = R − (R − S)`, kết nối dùng `σ` và `×`, phép chia dùng `π, ×, −`."
      },
      {
        "id": "ex7_q12",
        "chapter": 4,
        "q": "Cho `DangKy(ma_sv, ma_mh)` và `MonBatBuoc(ma_mh)`. Biểu thức đại số quan hệ `DangKy ÷ MonBatBuoc` trả về kết quả gì?",
        "options": [
          "Các sinh viên đăng ký ít nhất một môn bắt buộc",
          "Các môn bắt buộc có ít nhất một sinh viên đăng ký",
          "Các sinh viên chưa đăng ký môn bắt buộc nào",
          "Các sinh viên đã đăng ký TẤT CẢ các môn trong `MonBatBuoc`"
        ],
        "answer": 3,
        "explain": "Phép chia `R(X, Y) ÷ S(Y)` tìm tất cả các giá trị `x ∈ X` sao cho với MỌI `y ∈ S`, bộ `(x, y)` đều xuất hiện trong `R` — tức lượng từ phổ quát 'tất cả'."
      },
      {
        "id": "ex7_q13",
        "chapter": 4,
        "q": "Cho biểu thức chia `R(A, B) ÷ S(B)`. Cách biểu diễn tương đương chỉ dùng các phép toán cơ sở là gì?",
        "options": [
          "`(π_A(R) × S) − R`",
          "`π_A(R) ∩ π_A(R × S)`",
          "`π_A(R) − π_A(R − (π_A(R) × S))`",
          "`π_A(R) − π_A((π_A(R) × S) − R)`"
        ],
        "answer": 3,
        "explain": "`π_A(R) × S` tạo mọi cặp lý tưởng `(a, b)`. Trừ đi `R` thu được các cặp bị thiếu. Chiếu lên `A` được các `a` không đủ mọi `b`. Lấy `π_A(R)` trừ đi tập này còn lại các `a` khớp với MỌI `b ∈ S`."
      },
      {
        "id": "ex7_q14",
        "chapter": 4,
        "q": "Theo định lý Aho-Ullman (1979), phép toán nào sau đây KHÔNG THỂ biểu diễn bằng một biểu thức đại số quan hệ thuần túy (chỉ gồm `σ, π, ×, ∪, −`) trên đồ thị tổng quát có độ sâu tùy ý?",
        "options": [
          "Tìm bao đóng bắc cầu — ví dụ tìm toàn bộ cấp dưới trực tiếp và gián tiếp ở mọi tầng của một giám đốc",
          "Tìm tất cả nhân viên không có quản lý",
          "Tìm các sinh viên học tất cả các môn của khoa CNTT",
          "Tìm cặp sản phẩm có cùng mức giá"
        ],
        "answer": 0,
        "explain": "Đại số quan hệ thuần túy không có khả năng đệ quy không giới hạn độ sâu (transitive closure), như định lý Aho-Ullman chứng minh. Trong SQL hiện đại, bài toán này cần `WITH RECURSIVE`."
      },
      {
        "id": "ex7_q15",
        "chapter": 5,
        "q": "Cho `R(A, B, C, D, E)` và `F = { AB → C, C → D, D → E, E → A }`. Dùng phương pháp phân loại thuộc tính `L / M / R / N`, tập thuộc tính chỉ xuất hiện ở vế trái (`L`) và không xuất hiện ở đâu (`N`) là gì?",
        "options": [
          "`L = {B}`, `N = ∅`",
          "`L = {A, B}`, `N = ∅`",
          "`L = {B}`, `N = {E}`",
          "`L = ∅`, `N = {B}`"
        ],
        "answer": 0,
        "explain": "Vế trái gồm `{A, B, C, D, E}`, vế phải gồm `{A, C, D, E}`. Thuộc tính chỉ ở vế trái: `L = {B}`. Cả hai vế: `M = {A, C, D, E}`. Chỉ ở vế phải: `R = ∅`. Không xuất hiện: `N = ∅`. Mọi khóa ứng viên đều phải chứa `B`."
      },
      {
        "id": "ex7_q16",
        "chapter": 5,
        "q": "Tiếp tục với `R(A, B, C, D, E)` và `F = { AB → C, C → D, D → E, E → A }`. Có bao nhiêu khóa ứng viên (candidate keys) của `R`?",
        "options": [
          "4 khóa: `AB`, `BC`, `BD`, `BE`",
          "2 khóa: `AB` và `BC`",
          "1 khóa duy nhất: `AB`",
          "5 khóa: `A`, `B`, `C`, `D`, `E`"
        ],
        "answer": 0,
        "explain": "Mọi khóa phải chứa `B`. Kiểm tra `{B}+ = {B}` (chưa đủ). Thử thêm từng thuộc tính trong `M = {A, C, D, E}`: `{AB}+ = ABCDE`, `{BC}+ = BCDEA`, `{BD}+ = BDEAC`, `{BE}+ = BEACD`. Cả 4 đều là khóa tối thiểu."
      },
      {
        "id": "ex7_q17",
        "chapter": 5,
        "q": "Cho tập phụ thuộc hàm `F = { A → B, B → C, A → C, AB → D }`. Phủ tối thiểu (canonical cover) của `F` là tập nào sau đây?",
        "options": [
          "`{ A → B, B → C, B → D }`",
          "`{ A → B, B → C, A → C, AB → D }`",
          "`{ A → B, A → C, B → D }`",
          "`{ A → B, B → C, A → D }`"
        ],
        "answer": 3,
        "explain": "1) Vế phải đã đơn. 2) Ở `AB → D`: vì `A → B` nên `B` dư thừa ở vế trái, rút gọn thành `A → D`. 3) Xét `A → C`: bỏ nó đi, tính `{A}+` theo `{A → B, B → C, A → D}` vẫn có `C`, nên `A → C` dư thừa. Còn lại `{ A → B, B → C, A → D }`."
      },
      {
        "id": "ex7_q18",
        "chapter": 5,
        "q": "Cho `R(A, B, C, D)` với `F = { A → B, B → C, C → D }`. Khi chiếu tập phụ thuộc hàm `F` xuống lược đồ con `R1(A, C, D)`, phụ thuộc hàm không tầm thường nào sau đây thuộc phép chiếu `π_{R1}(F)`?",
        "options": [
          "Chỉ có `C → D` (mất hoàn toàn liên hệ từ `A` đến `C`)",
          "`A → C` và `C → D` (cùng các hệ quả như `A → D`)",
          "Chỉ có `A → B`",
          "Không có phụ thuộc hàm không tầm thường nào"
        ],
        "answer": 1,
        "explain": "Phép chiếu FD lấy trên bao đóng `F+` chứ không chỉ nhặt các FD có sẵn trong `F`! Từ `A → B` và `B → C` suy ra `A → C ∈ F+`, và cả `A, C` đều nằm trong `R1`, nên `A → C` thuộc phép chiếu lên `R1`."
      },
      {
        "id": "ex7_q19",
        "chapter": 6,
        "q": "Phân rã `R(A, B, C)` thành `R1(A, B)` và `R2(B, C)` đảm bảo kết nối không mất mát thông tin (lossless join) khi nào?",
        "options": [
          "Luôn luôn không mất mát với mọi tập phụ thuộc hàm `F` vì có chung thuộc tính `B`",
          "Khi `R1 ∩ R2 = {B}` là siêu khóa của ít nhất một trong hai lược đồ `R1` hoặc `R2` (tức `B → A` hoặc `B → C` thuộc `F+`)",
          "Chỉ khi `A → C` thuộc `F+`",
          "Khi `R1` và `R2` có số thuộc tính bằng nhau"
        ],
        "answer": 1,
        "explain": "Định lý phân rã nhị phân lossless join: phân rã `(R1, R2)` không mất mát thông tin khi và chỉ khi `(R1 ∩ R2) → (R1 − R2)` hoặc `(R1 ∩ R2) → (R2 − R1)` thuộc `F+`."
      },
      {
        "id": "ex7_q20",
        "chapter": 6,
        "q": "Theo định nghĩa hiện đại của dạng chuẩn 3 (3NF), một lược đồ `R` đạt 3NF khi với mọi phụ thuộc hàm không tầm thường `X → A` trong `F+`, ít nhất một trong hai điều kiện nào thỏa mãn?",
        "options": [
          "`X` chỉ gồm 1 thuộc tính, HOẶC `A` là thuộc tính không khóa",
          "`X` là khóa chính, HOẶC `A` là khóa ngoại",
          "`X` là siêu khóa của `R`, HOẶC `A` là thuộc tính khóa (prime attribute — thuộc ít nhất một khóa ứng viên của `R`)",
          "`X` là siêu khóa của `R` (không có ngoại lệ nào khác)"
        ],
        "answer": 2,
        "explain": "Định nghĩa 3NF: với mọi `X → A` không tầm thường, hoặc `X` là siêu khóa, hoặc `A` là thuộc tính khóa (prime). Nếu bỏ điều kiện thứ hai ('`A` là thuộc tính khóa') thì ta được định nghĩa của BCNF."
      },
      {
        "id": "ex7_q21",
        "chapter": 6,
        "q": "Cho lược đồ `R(S, J, D)` (Sinh viên `S`, Môn học `J`, Giảng viên `D`) với `F = { SJ → D, D → J }`. Dạng chuẩn cao nhất mà `R` đạt được là gì?",
        "options": [
          "Đạt 2NF, vi phạm 3NF",
          "Đạt 3NF, vi phạm BCNF",
          "Đạt BCNF",
          "Vi phạm 2NF"
        ],
        "answer": 1,
        "explain": "Các khóa ứng viên là `SJ` và `SD`, nên mọi thuộc tính `S, J, D` đều là thuộc tính khóa (prime). Vì vậy `R` tự động đạt 3NF. Tuy nhiên với `D → J`, vế trái `D` không phải siêu khóa (`{D}+ = DJ ≠ SJD`), nên `R` vi phạm BCNF."
      },
      {
        "id": "ex7_q22",
        "chapter": 6,
        "q": "Khi phân rã lược đồ `R(S, J, D)` với `F = { SJ → D, D → J }` về BCNF thành `R1(D, J)` và `R2(S, D)`, sự đánh đổi nào xảy ra?",
        "options": [
          "Phân rã bị mất mát thông tin (lossy join)",
          "Phân rã vừa lossless vừa bảo toàn toàn bộ phụ thuộc hàm",
          "Phân rã vừa mất mát thông tin vừa mất cả hai phụ thuộc hàm",
          "Phân rã không mất mát thông tin nhưng KHÔNG bảo toàn phụ thuộc hàm `SJ → D`"
        ],
        "answer": 3,
        "explain": "`R1 ∩ R2 = D` và `D → J` nên phân rã là lossless. Tuy nhiên `R1` chỉ giữ `D → J`, `R2` không có FD không tầm thường nào; hợp của chúng không suy ra được `SJ → D`. Đây là ví dụ kinh điển cho đánh đổi 3NF (luôn có phân rã lossless + bảo toàn FD) vs BCNF (luôn lossless nhưng không phải lúc nào cũng bảo toàn FD)."
      },
      {
        "id": "ex7_q23",
        "chapter": 7,
        "q": "Thứ tự thực thi logic chuẩn của các mệnh đề trong một câu truy vấn SQL cơ bản là gì?",
        "options": [
          "`SELECT → FROM → WHERE → DISTINCT → ORDER BY`",
          "`WHERE → FROM → SELECT → ORDER BY → DISTINCT`",
          "`FROM → SELECT → WHERE → ORDER BY → DISTINCT`",
          "`FROM → WHERE → SELECT → DISTINCT → ORDER BY`"
        ],
        "answer": 3,
        "explain": "SQL đánh giá logic theo thứ tự: `FROM` (lấy nguồn và JOIN) → `WHERE` (lọc dòng) → `SELECT` (chiếu biểu thức/tạo alias) → `DISTINCT` (khử trùng) → `ORDER BY` (sắp xếp). Vì vậy `WHERE` không dùng được bí danh cột khai báo ở `SELECT`, còn `ORDER BY` thì dùng được."
      },
      {
        "id": "ex7_q24",
        "chapter": 7,
        "q": "Khi cần liệt kê tất cả các cặp nhân viên KHÁC NHAU cùng thuộc một phòng ban, tránh lặp lại cặp `(A, B)` và `(B, A)` cũng như cặp `(A, A)`, điều kiện tự kết nối (self-join) chuẩn trên khóa chính `ma_nv` là gì?",
        "options": [
          "`a.ma_pb = b.ma_pb AND a.ma_nv < b.ma_nv`",
          "`a.ma_pb = b.ma_pb AND a.ma_nv <> b.ma_nv`",
          "`a.ma_pb = b.ma_pb AND a.ma_nv <= b.ma_nv`",
          "`a.ma_pb = b.ma_pb`"
        ],
        "answer": 0,
        "explain": "Dùng `a.ma_nv <> b.ma_nv` vẫn sinh ra cả `(NV1, NV2)` lẫn `(NV2, NV1)`. Dùng bất đẳng thức chặt `a.ma_nv < b.ma_nv` loại đồng thời cặp tự ghép và cặp đối xứng."
      },
      {
        "id": "ex7_q25",
        "chapter": 7,
        "q": "Để lọc tất cả các đơn hàng phát sinh trong ngày `2026-05-10` trên cột `thoi_diem_tao` có kiểu `TIMESTAMP` (lưu cả giờ, phút, giây, mili-giây), cách viết nào chính xác và tận dụng tốt chỉ mục nhất?",
        "options": [
          "`WHERE thoi_diem_tao BETWEEN '2026-05-10' AND '2026-05-11'`",
          "`WHERE thoi_diem_tao >= '2026-05-10 00:00:00' AND thoi_diem_tao < '2026-05-11 00:00:00'`",
          "`WHERE thoi_diem_tao = '2026-05-10'`",
          "`WHERE DATE(thoi_diem_tao) = '2026-05-10'`"
        ],
        "answer": 1,
        "explain": "Khoảng nửa mở `[2026-05-10 00:00:00, 2026-05-11 00:00:00)` vừa bắt trọn mọi mili-giây cuối ngày 10, không dính mốc 00:00:00 ngày 11 (khác `BETWEEN`), vừa không bọc hàm lên cột nên vẫn dùng được chỉ mục B+Tree."
      },
      {
        "id": "ex7_q26",
        "chapter": 7,
        "q": "So sánh `UNION` và `UNION ALL` trong SQL, phát biểu nào ĐÚNG?",
        "options": [
          "`UNION` giữ lại mọi dòng trùng lặp còn `UNION ALL` loại bỏ dòng trùng",
          "`UNION` tương đương phép giao `INTERSECT`",
          "`UNION ALL` không yêu cầu hai truy vấn con có cùng số cột",
          "`UNION` loại bỏ các dòng trùng lặp (thường tốn chi phí sort/hash), còn `UNION ALL` nối trực tiếp giữ nguyên mọi dòng trùng và chạy nhanh hơn"
        ],
        "answer": 3,
        "explain": "`UNION` thực hiện khử trùng (như `DISTINCT` trên kết quả hợp), còn `UNION ALL` ghép thẳng hai tập kết quả nên nhanh hơn rõ rệt khi đã biết không có trùng lặp hoặc cần giữ trùng."
      },
      {
        "id": "ex7_q27",
        "chapter": 8,
        "q": "Trong kỹ thuật ghi nhật ký trước (WAL — Write-Ahead Logging), nguyên tắc cốt lõi để đảm bảo đồng thời tính Nguyên tử (Atomicity) và Bền vững (Durability) là gì?",
        "options": [
          "Mọi bản ghi nhật ký (redo/undo log) mô tả thay đổi phải được ghi xuống đĩa ổn định TRƯỚC khi trang dữ liệu tương ứng được đẩy xuống đĩa hoặc giao dịch báo `COMMIT` thành công",
          "Ghi dữ liệu vào bảng chính trên đĩa trước, sau đó mới ghi nhật ký log",
          "Chỉ ghi log khi hệ thống gặp sự cố mất điện",
          "Lưu toàn bộ nhật ký log trong RAM để tăng tốc độ"
        ],
        "answer": 0,
        "explain": "WAL bắt buộc ghi log xuống đĩa trước (write-ahead): nhờ undo log trên đĩa ta hoàn tác được giao dịch chưa commit (Atomicity), và nhờ redo log đã flush lúc commit ta khôi phục được giao dịch đã commit khi sập nguồn (Durability)."
      },
      {
        "id": "ex7_q28",
        "chapter": 8,
        "q": "Khác biệt giữa `CHECK` và `CREATE ASSERTION` trong chuẩn SQL là gì?",
        "options": [
          "`CHECK` cho phép chứa truy vấn con nhiều bảng, còn `ASSERTION` thì không",
          "`ASSERTION` chỉ chạy trên MySQL còn `CHECK` chỉ chạy trên Oracle",
          "`CHECK` chỉ kiểm tra ràng buộc trên phạm vi một dòng của một bảng, còn `ASSERTION` cho phép biểu diễn ràng buộc toàn cục liên quan đến nhiều bảng (dù hầu hết DBMS thương mại chưa hỗ trợ trực tiếp `ASSERTION`)",
          "Không có sự khác biệt nào, chỉ khác từ khóa"
        ],
        "answer": 2,
        "explain": "`CHECK` gắn với một bảng/cột cụ thể; `CREATE ASSERTION` là ràng buộc mức lược đồ có thể kiểm tra điều kiện tổng hợp xuyên nhiều bảng (trong thực tế thường được thay thế bằng Trigger hoặc ràng buộc tầng ứng dụng)."
      },
      {
        "id": "ex7_q29",
        "chapter": 8,
        "q": "Hai giao dịch T1 và T2 cùng đọc số tồn kho = 10. T1 bán 3 cái và ghi 7; T2 bán 2 cái (tính từ 10) và ghi đè thành 8. Kết quả tồn kho là 8 thay vì 5. Đây là hiện tượng gì?",
        "options": [
          "Dirty Read",
          "Phantom Read",
          "Lost Update (Cập nhật bị mất)",
          "Non-repeatable Read"
        ],
        "answer": 2,
        "explain": "Lost Update xảy ra khi hai giao dịch cùng đọc một giá trị cũ rồi lần lượt ghi đè lên nhau, làm mất hoàn toàn kết quả cập nhật của giao dịch ghi trước."
      },
      {
        "id": "ex7_q30",
        "chapter": 8,
        "q": "Khi một giao dịch đã thiết lập `SAVEPOINT sp1;`, rồi thực hiện thêm vài lệnh `UPDATE`, sau đó gọi `ROLLBACK TO sp1;`, trạng thái của giao dịch như thế nào?",
        "options": [
          "Toàn bộ giao dịch kết thúc và mọi thay đổi từ đầu giao dịch đều bị hủy",
          "Hệ thống tự động đóng kết nối CSDL",
          "Các thay đổi trước `sp1` tự động được `COMMIT` vĩnh viễn",
          "Chỉ các thay đổi sau `sp1` bị hoàn tác; các thay đổi trước `sp1` vẫn còn và giao dịch vẫn đang mở (chưa `COMMIT`)"
        ],
        "answer": 3,
        "explain": "`ROLLBACK TO sp1` chỉ quay lui bộ phận về điểm đánh dấu `sp1`, giữ nguyên giao dịch ở trạng thái đang hoạt động để tiếp tục xử lý hoặc quyết định `COMMIT`/`ROLLBACK` toàn bộ sau đó."
      }
    ]
  },
  {
    "id": "exam8",
    "number": 8,
    "title": "Đề tổng hợp số 8",
    "subtitle": "Giao dịch đồng thời, Mức cô lập, MVCC & Toàn vẹn dữ liệu",
    "durationMinutes": 30,
    "difficulty": "Nâng cao",
    "questions": [
      {
        "id": "ex8_q1",
        "chapter": 1,
        "q": "Trong bốn tính chất ACID của giao dịch CSDL, tính chất nào đảm bảo rằng trạng thái CSDL trước và sau một giao dịch thành công đều thỏa mãn mọi ràng buộc toàn vẹn đã định nghĩa?",
        "options": [
          "Atomicity (Nguyên tử)",
          "Consistency (Nhất quán)",
          "Isolation (Cô lập)",
          "Durability (Bền vững)"
        ],
        "answer": 1,
        "explain": "Consistency đảm bảo giao dịch chuyển CSDL từ một trạng thái hợp lệ sang một trạng thái hợp lệ khác, không vi phạm bất kỳ ràng buộc khóa, miền giá trị hay toàn vẹn nào."
      },
      {
        "id": "ex8_q2",
        "chapter": 1,
        "q": "Metadata (siêu dữ liệu) mô tả tên bảng, kiểu dữ liệu cột, chỉ mục và ràng buộc toàn vẹn được DBMS lưu trữ tập trung ở đâu?",
        "options": [
          "Trong bộ nhớ đệm truy vấn (Query Cache)",
          "Trong tệp nhật ký undo log",
          "Trong Từ điển dữ liệu / Danh mục hệ thống (Data Dictionary / System Catalog)",
          "Trong mã nguồn ứng dụng phía client"
        ],
        "answer": 2,
        "explain": "Data Dictionary (System Catalog) lưu toàn bộ metadata của CSDL; chính Query Processor và Storage Manager đọc metadata này để phân tích cú pháp, kiểm tra quyền và tối ưu hóa truy vấn."
      },
      {
        "id": "ex8_q3",
        "chapter": 1,
        "q": "Khi DBA thay đổi cấu trúc lưu trữ vật lý của một bảng từ tệp heap sang tệp có chỉ mục cụm B+Tree mà không cần sửa bất kỳ câu lệnh SQL nào ở mức khái niệm hay ứng dụng, đó là minh họa cho tính chất nào?",
        "options": [
          "Độc lập dữ liệu logic",
          "Độc lập dữ liệu vật lý",
          "Tính nguyên tử của giao dịch",
          "Tính toàn vẹn tham chiếu"
        ],
        "answer": 1,
        "explain": "Độc lập dữ liệu vật lý cho phép thay đổi lược đồ trong (tổ chức tệp, thêm/xóa chỉ mục, phân vùng đĩa) mà không ảnh hưởng tới lược đồ khái niệm và lược đồ ngoài."
      },
      {
        "id": "ex8_q4",
        "chapter": 1,
        "q": "Thành phần Query Processor (Bộ xử lý truy vấn) trong kiến trúc DBMS thực hiện chuỗi công việc nào theo đúng thứ tự?",
        "options": [
          "Phân tích cú pháp & kiểm tra ngữ nghĩa (Parser) → Tối ưu hóa kế hoạch thực thi (Optimizer) → Thực thi kế hoạch (Execution Engine)",
          "Thực thi trực tiếp trên đĩa → Phân tích cú pháp → Tối ưu hóa",
          "Nén dữ liệu → Ghi nhật ký WAL → Phân tích cú pháp",
          "Tạo khóa ngoại → Tạo chỉ mục → Chạy bộ quản lý bộ đệm"
        ],
        "answer": 0,
        "explain": "Query Processor tiếp nhận câu SQL, phân tích cú pháp và kiểm tra schema (Parser), chọn kế hoạch thực thi chi phí thấp nhất (Optimizer), rồi chạy kế hoạch đó qua Execution Engine."
      },
      {
        "id": "ex8_q5",
        "chapter": 2,
        "q": "Trong ký hiệu ER chuẩn, việc một tập thực thể tham gia ĐẦY ĐỦ (total participation) vào một tập liên kết được biểu diễn như thế nào và có ý nghĩa gì?",
        "options": [
          "Đường nét đứt; mỗi thực thể có thể không tham gia liên kết nào",
          "Hình bầu dục gạch chân; thuộc tính là khóa chính",
          "Hình thoi nét đôi; liên kết không có thuộc tính",
          "Đường nét đôi; mọi thực thể trong tập thực thể đó bắt buộc phải tham gia ít nhất một thể hiện của tập liên kết"
        ],
        "answer": 3,
        "explain": "Tham gia đầy đủ (total participation) biểu diễn bằng đường nét đôi (hoặc min = 1 trong ký hiệu `(min, max)`), bắt buộc mọi thực thể phải tham gia ít nhất 1 liên kết."
      },
      {
        "id": "ex8_q6",
        "chapter": 2,
        "q": "So sánh sơ đồ lớp UML với sơ đồ ER truyền thống, điểm khác biệt nổi bật là gì?",
        "options": [
          "UML biểu diễn lớp (gồm cả thuộc tính và phương thức) và ghi bản số (multiplicity) ở ĐẦU ĐỐI DIỆN so với ký hiệu `(min, max)` kiểu Elmasri/ER truyền thống",
          "UML chỉ mô tả được khóa ngoại, không mô tả được thuộc tính",
          "ER hỗ trợ kế thừa còn UML hoàn toàn không có khái niệm kế thừa",
          "UML không thể ánh xạ sang mô hình quan hệ"
        ],
        "answer": 0,
        "explain": "Trong UML Class Diagram, lớp có thêm ngăn phương thức (operations) và multiplicity được đặt ở phía lớp đích (ngược vị trí với ký hiệu `(min, max)` truyền thống của ER)."
      },
      {
        "id": "ex8_q7",
        "chapter": 2,
        "q": "Một thực thể `NhanVien` có thuộc tính `tuoi` có thể tính được từ `ngay_sinh` và ngày hiện tại. Trong mô hình ER, `tuoi` là loại thuộc tính gì?",
        "options": [
          "Thuộc tính suy dẫn (Derived attribute)",
          "Thuộc tính đa trị (Multivalued attribute)",
          "Thuộc tính phức hợp (Composite attribute)",
          "Thuộc tính khóa bộ phận (Partial key)"
        ],
        "answer": 0,
        "explain": "Thuộc tính suy dẫn (biểu diễn bằng hình bầu dục nét đứt) có giá trị tính toán được từ các thuộc tính lưu trữ khác, giúp tránh lưu trữ dư thừa và lỗi không đồng bộ theo thời gian."
      },
      {
        "id": "ex8_q8",
        "chapter": 3,
        "q": "Trong 3 loại ràng buộc toàn vẹn nền tảng của mô hình quan hệ, ràng buộc nào yêu cầu mọi giá trị khác `NULL` của khóa ngoại trong bảng con phải khớp với một giá trị khóa chính (hoặc khóa ứng viên) hiện có trong bảng cha?",
        "options": [
          "Toàn vẹn miền giá trị (Domain Integrity)",
          "Toàn vẹn thực thể (Entity Integrity)",
          "Toàn vẹn ngữ nghĩa thời gian (Temporal Integrity)",
          "Toàn vẹn tham chiếu (Referential Integrity)"
        ],
        "answer": 3,
        "explain": "Toàn vẹn tham chiếu đảm bảo không tồn tại 'con trỏ treo' (dangling reference): giá trị khóa ngoại hoặc là `NULL` (nếu cột cho phép), hoặc phải tồn tại trong bảng cha được tham chiếu."
      },
      {
        "id": "ex8_q9",
        "chapter": 3,
        "q": "Khi ánh xạ phân cấp kế thừa EER (lớp cha `NhanVien` có các lớp con `LapTrinhVien`, `KiemThuVien`) theo Phương án C (gộp tất cả vào MỘT bảng duy nhất `NhanVien` kèm cột phân loại `loai_nv`), nhược điểm chính là gì?",
        "options": [
          "Phải `JOIN` nhiều bảng mỗi khi truy vấn thông tin nhân viên",
          "Mất hoàn toàn thuộc tính của lớp cha",
          "Không thể định nghĩa khóa chính cho bảng",
          "Phát sinh nhiều giá trị `NULL` ở các cột riêng của lớp con không áp dụng cho bản ghi đó, và chỉ phù hợp khi các lớp con rời nhau (Disjoint)"
        ],
        "answer": 3,
        "explain": "Phương án C (Single Table Inheritance) tránh được `JOIN` nhưng tạo nhiều `NULL` cho các thuộc tính chuyên biệt của lớp con, đồng thời chỉ dùng một cột `type` phân biệt được khi lớp con Disjoint (nếu Overlapping cần Phương án D với nhiều cột cờ boolean)."
      },
      {
        "id": "ex8_q10",
        "chapter": 3,
        "q": "Với chính sách `ON DELETE SET NULL` trên khóa ngoại `NhanVien.ma_pb` tham chiếu `PhongBan.ma_pb`, điều kiện nào PHẢI thỏa mãn để chính sách này hoạt động được?",
        "options": [
          "Cột `NhanVien.ma_pb` phải có ràng buộc `NOT NULL`",
          "Bảng `PhongBan` không được có khóa chính",
          "Cột `NhanVien.ma_pb` phải CHO PHÉP nhận giá trị `NULL` (không phải một phần của khóa chính)",
          "Mỗi phòng ban chỉ được có tối đa 1 nhân viên"
        ],
        "answer": 2,
        "explain": "Nếu `NhanVien.ma_pb` khai báo `NOT NULL` hoặc nằm trong `PRIMARY KEY`, thao tác đặt `NULL` khi xóa phòng ban sẽ vi phạm ràng buộc `NOT NULL`/toàn vẹn thực thể và bị từ chối."
      },
      {
        "id": "ex8_q11",
        "chapter": 3,
        "q": "Một trong 7 đặc tính cơ bản của quan hệ trong mô hình Codd khẳng định điều gì về thứ tự các thuộc tính và các bộ?",
        "options": [
          "Thứ tự các bộ quyết định khóa chính của quan hệ",
          "Các bộ bắt buộc phải sắp xếp tăng dần theo cột đầu tiên",
          "Thứ tự các bộ không có ý nghĩa, và về mặt lý thuyết thứ tự các thuộc tính cũng không quan trọng miễn là mỗi thuộc tính gắn với tên duy nhất",
          "Hai cột trong cùng một quan hệ có thể trùng tên nếu khác kiểu dữ liệu"
        ],
        "answer": 2,
        "explain": "Trong mô hình quan hệ Codd, quan hệ là tập hợp không có thứ tự các bộ; mỗi thuộc tính có tên phân biệt và mỗi ô chỉ chứa giá trị nguyên tố."
      },
      {
        "id": "ex8_q12",
        "chapter": 4,
        "q": "Phép toán nào sau đây trong Đại số quan hệ là KHÔNG ĐƠN ĐIỆU (non-monotonic — nghĩa là khi thêm bộ mới vào quan hệ đầu vào, kết quả đầu ra có thể BỊ MẤT bớt bộ so với trước)?",
        "options": [
          "Phép chọn (`σ`)",
          "Phép chiếu (`π`)",
          "Phép hiệu (`−`) và phép chia (`÷`)",
          "Phép kết nối tự nhiên (`⋈`)"
        ],
        "answer": 2,
        "explain": "Các phép `σ, π, ×, ∪, ⋈` đều đơn điệu: thêm dữ liệu vào đầu vào chỉ có thể làm kết quả giữ nguyên hoặc tăng thêm. Ngược lại, phép hiệu `R − S` (thêm bộ vào `S` làm mất bộ ở kết quả) và phép chia `R ÷ S` là không đơn điệu."
      },
      {
        "id": "ex8_q13",
        "chapter": 4,
        "q": "Trong đại số quan hệ, để kiểm tra ràng buộc toàn vẹn 'mọi `ma_pb` trong `NhanVien` đều phải tồn tại trong `PhongBan`' bằng dạng chuẩn `E = ∅`, biểu thức nào ĐÚNG?",
        "options": [
          "`π_{ma_pb}(NhanVien) ∩ π_{ma_pb}(PhongBan) = ∅`",
          "`π_{ma_pb}(NhanVien) ∪ π_{ma_pb}(PhongBan) = ∅`",
          "`π_{ma_pb}(PhongBan) − π_{ma_pb}(NhanVien) = ∅`",
          "`π_{ma_pb}(NhanVien) − π_{ma_pb}(PhongBan) = ∅`"
        ],
        "answer": 3,
        "explain": "Ràng buộc `R ⊆ S` tương đương với `R − S = ∅`. Do đó `π_{ma_pb}(NhanVien) ⊆ π_{ma_pb}(PhongBan)` được viết thành `π_{ma_pb}(NhanVien) − π_{ma_pb}(PhongBan) = ∅`."
      },
      {
        "id": "ex8_q14",
        "chapter": 4,
        "q": "Biện pháp phòng chống lỗ hổng SQL Injection triệt để và chuẩn mực nhất ở tầng truy cập dữ liệu là gì?",
        "options": [
          "Sử dụng truy vấn tham số hóa (Prepared Statements / Parameterized Queries) để tách biệt mã lệnh SQL và dữ liệu người dùng",
          "Chỉ cần dùng hàm thay thế bỏ ký tự khoảng trắng trong chuỗi đầu vào",
          "Ẩn thông báo lỗi SQL trên giao diện người dùng mà vẫn nối chuỗi SQL trực tiếp",
          "Đổi tên tất cả các bảng trong CSDL sang tiếng Việt không dấu"
        ],
        "answer": 0,
        "explain": "Prepared Statements biên dịch cấu trúc câu SQL trước rồi mới gắn tham số như dữ liệu thuần, khiến kẻ tấn công không thể thay đổi cú pháp câu truy vấn."
      },
      {
        "id": "ex8_q15",
        "chapter": 4,
        "q": "Trong bảo vệ quyền riêng tư dữ liệu công bố, một bảng dữ liệu đạt tính chất `k-anonymity` (ẩn danh bậc k) có nghĩa là gì?",
        "options": [
          "Mỗi tổ hợp giá trị của các thuộc tính định danh giả (quasi-identifiers như ngày sinh, giới tính, mã bưu chính) đều xuất hiện ít nhất `k` lần, khiến mỗi cá nhân không thể bị phân biệt với ít nhất `k − 1` người khác",
          "Bảng đã xóa đi k cột bất kỳ",
          "Mật khẩu của người dùng được mã hóa bằng thuật toán k vòng",
          "Chỉ có tối đa k người dùng được phép đọc bảng trong cùng một thời điểm"
        ],
        "answer": 0,
        "explain": "k-anonymity yêu cầu mỗi lớp tương đương theo tập quasi-identifier có kích thước tối thiểu `k` bản ghi, nhờ các kỹ thuật tổng quát hóa (generalization) hoặc che giấu (suppression)."
      },
      {
        "id": "ex8_q16",
        "chapter": 5,
        "q": "Cho `R(A, B, C, D)` và `F = { A → B, B → C, C → A }`. Nhận xét nào sau đây về thuộc tính `D` là CHÍNH XÁC?",
        "options": [
          "`D` không thuộc bất kỳ khóa ứng viên nào của `R`",
          "`D` một mình là khóa ứng viên của `R`",
          "`D` thuộc tập `N` (không xuất hiện ở cả hai vế của `F`) nên `D` BẮT BUỘC có mặt trong MỌI khóa ứng viên của `R`",
          "Có thể xóa thuộc tính `D` khỏi `R` mà không ảnh hưởng tập khóa"
        ],
        "answer": 2,
        "explain": "Vì `D` không bao giờ xuất hiện ở vế phải của bất kỳ FD không tầm thường nào, không có tập thuộc tính nào không chứa `D` có thể suy ra `D`. Do đó mọi khóa đều phải chứa `D` (các khóa là `AD`, `BD`, `CD`)."
      },
      {
        "id": "ex8_q17",
        "chapter": 5,
        "q": "Quy tắc thứ cấp nào của phụ thuộc hàm phát biểu: nếu `X → Y` và `YW → Z` thì `XW → Z`?",
        "options": [
          "Quy tắc hợp (Union)",
          "Quy tắc phân rã (Decomposition)",
          "Quy tắc giả bắc cầu (Pseudotransitivity)",
          "Quy tắc phản xạ (Reflexivity)"
        ],
        "answer": 2,
        "explain": "Giả bắc cầu (Pseudotransitivity): từ `X → Y`, tăng trưởng với `W` được `XW → YW`; kết hợp `YW → Z` theo bắc cầu suy ra `XW → Z`."
      },
      {
        "id": "ex8_q18",
        "chapter": 5,
        "q": "Cho `R(A, B, C, D)` và `F = { AB → C, C → D, D → B }`. Tập nào sau đây KHÔNG PHẢI là khóa ứng viên của `R`?",
        "options": [
          "`AB`",
          "`AC`",
          "`AD`",
          "`BC`"
        ],
        "answer": 3,
        "explain": "Thuộc tính `A` chỉ nằm ở vế trái (`L = {A}`), nên mọi khóa phải chứa `A`. Kiểm tra `{AB}+ = ABCD`, `{AC}+ = ACDB`, `{AD}+ = ADBC`, còn `{BC}+ = BCD` thiếu `A` nên `BC` không phải khóa."
      },
      {
        "id": "ex8_q19",
        "chapter": 6,
        "q": "Mục tiêu cốt lõi của thuật toán Tổng hợp 3NF (3NF Synthesis Algorithm) dựa trên phủ tối thiểu `Fc` là gì?",
        "options": [
          "Đảm bảo mọi bảng con đều đạt BCNF kể cả khi mất phụ thuộc hàm",
          "Gộp toàn bộ CSDL vào một bảng duy nhất để tăng tốc độ đọc",
          "Luôn tạo ra phân rã đạt 3NF, vừa kết nối KHÔNG mất mát thông tin (lossless join), vừa BẢO TOÀN toàn bộ phụ thuộc hàm",
          "Chỉ loại bỏ các thuộc tính khóa khỏi lược đồ"
        ],
        "answer": 2,
        "explain": "Thuật toán tổng hợp 3NF (tạo một quan hệ cho mỗi nhóm FD cùng vế trái trong `Fc`, và nếu chưa có quan hệ nào chứa một khóa của `R` thì thêm một quan hệ chứa khóa đó) luôn đảm bảo đồng thời 3 tính chất: 3NF, lossless join và dependency preservation."
      },
      {
        "id": "ex8_q20",
        "chapter": 6,
        "q": "Trong thuật toán tổng hợp 3NF, tại sao bước cuối cùng phải kiểm tra xem đã có lược đồ con nào chứa một khóa ứng viên của `R` hay chưa, và nếu chưa thì phải thêm một lược đồ chứa khóa đó?",
        "options": [
          "Để đảm bảo tất cả các bảng đều đạt BCNF",
          "Để đảm bảo tính kết nối không mất mát thông tin (lossless join)",
          "Để tăng số lượng khóa ngoại trong CSDL",
          "Để loại bỏ các phụ thuộc hàm dư thừa"
        ],
        "answer": 1,
        "explain": "Các bảng tạo từ từng FD trong phủ tối thiểu đã đảm bảo bảo toàn FD và đạt 3NF, nhưng có thể chưa đảm bảo lossless join (đặc biệt khi có thuộc tính nằm ngoài các FD hoặc khóa bị tách rời). Thêm một bảng chứa khóa ứng viên của `R` đảm bảo tính lossless join."
      },
      {
        "id": "ex8_q21",
        "chapter": 6,
        "q": "Xét lược đồ `R(A, B, C, D)` với `F = { A → B, B → C }`. Phân rã `R` thành `R1(A, B, C)` và `R2(A, D)` có tính chất nào?",
        "options": [
          "Không mất mát thông tin (lossless join) và bảo toàn phụ thuộc hàm",
          "Mất mát thông tin (lossy join)",
          "Không mất mát thông tin nhưng mất phụ thuộc hàm `B → C`",
          "Cả `R1` và `R2` đều đạt BCNF"
        ],
        "answer": 0,
        "explain": "`R1 ∩ R2 = {A}` và `{A}+ = {A, B, C} ⊇ R1`, nên phân rã là lossless. Cả `A → B` và `B → C` đều nằm trọn trong `R1`, nên bảo toàn toàn bộ FD. (Lưu ý `R1` chưa đạt 3NF vì có `A → B → C`)."
      },
      {
        "id": "ex8_q22",
        "chapter": 6,
        "q": "Trong trường hợp nào một lược đồ quan hệ đã đạt 2NF thì CHẮC CHẮN cũng đạt 3NF?",
        "options": [
          "Khi khóa chính có từ 2 thuộc tính trở lên",
          "Mọi lược đồ đạt 2NF đều tự động đạt 3NF",
          "Khi bảng có ít hơn 10 dòng dữ liệu",
          "Khi lược đồ có tối đa một thuộc tính không khóa (vì không thể tồn tại chuỗi bắc cầu giữa hai thuộc tính không khóa khác nhau)"
        ],
        "answer": 3,
        "explain": "Phụ thuộc bắc cầu vi phạm 3NF đòi hỏi `K → X → Y` với `X` không phải siêu khóa và `Y` không khóa (`Y ∉ X`). Nếu chỉ có 0 hoặc 1 thuộc tính không khóa, không thể có hai thuộc tính không khóa phân biệt tạo chuỗi bắc cầu."
      },
      {
        "id": "ex8_q23",
        "chapter": 7,
        "q": "Khi sắp xếp tăng dần (`ORDER BY diem ASC`), vị trí của các dòng có `diem IS NULL` giữa MySQL và PostgreSQL khác nhau như thế nào theo mặc định?",
        "options": [
          "Cả hai đều luôn đặt `NULL` ở cuối khi `ASC`",
          "MySQL coi `NULL` là nhỏ nhất nên đặt `NULL` ở ĐẦU khi `ASC`; PostgreSQL (và Oracle) mặc định đặt `NULL` ở CUỐI khi `ASC` (và hỗ trợ `NULLS FIRST / NULLS LAST`)",
          "Cả hai đều tự động loại bỏ các dòng `NULL` khỏi kết quả `ORDER BY`",
          "PostgreSQL báo lỗi nếu sắp xếp trên cột có chứa `NULL`"
        ],
        "answer": 1,
        "explain": "Chuẩn SQL không áp đặt vị trí mặc định của `NULL`: MySQL và SQL Server coi `NULL` nhỏ nhất (`NULLS FIRST` khi `ASC`), còn PostgreSQL và Oracle coi `NULL` lớn nhất (`NULLS LAST` khi `ASC`)."
      },
      {
        "id": "ex8_q24",
        "chapter": 7,
        "q": "Trong SQL, `FULL OUTER JOIN` giữa bảng `A` (4 dòng) và bảng `B` (5 dòng) khi có đúng 2 cặp dòng khớp điều kiện `ON` (quan hệ 1-1 trên cặp khớp) sẽ trả về bao nhiêu dòng?",
        "options": [
          "7 dòng",
          "2 dòng",
          "9 dòng",
          "20 dòng"
        ],
        "answer": 0,
        "explain": "`FULL OUTER JOIN` gồm: 2 dòng khớp + (4 − 2) = 2 dòng chỉ có ở `A` (cột `B` là `NULL`) + (5 − 2) = 3 dòng chỉ có ở `B` (cột `A` là `NULL`) = 7 dòng."
      },
      {
        "id": "ex8_q25",
        "chapter": 7,
        "q": "Cho truy vấn:\n`SELECT ma_sv FROM LopA EXCEPT SELECT ma_sv FROM LopB;`\nKết quả trả về là gì (theo chuẩn SQL / PostgreSQL)?",
        "options": [
          "Các `ma_sv` có mặt ở cả `LopA` và `LopB`",
          "Các `ma_sv` có mặt ở `LopB` nhưng không có ở `LopA`",
          "Tất cả các `ma_sv` của cả hai lớp",
          "Các `ma_sv` có mặt ở `LopA` nhưng KHÔNG có mặt ở `LopB` (đã loại bỏ trùng lặp)"
        ],
        "answer": 3,
        "explain": "`EXCEPT` (trong Oracle là `MINUS`) thực hiện phép hiệu tập hợp `A − B`, trả về các giá trị duy nhất thuộc truy vấn đầu mà không thuộc truy vấn thứ hai."
      },
      {
        "id": "ex8_q26",
        "chapter": 7,
        "q": "Trong logic 3 giá trị của SQL (`TRUE`, `FALSE`, `UNKNOWN`), giá trị của hai biểu thức `(TRUE OR UNKNOWN)` và `(FALSE AND UNKNOWN)` lần lượt là gì?",
        "options": [
          "`UNKNOWN` và `UNKNOWN`",
          "`TRUE` và `UNKNOWN`",
          "`TRUE` và `FALSE`",
          "`UNKNOWN` và `FALSE`"
        ],
        "answer": 2,
        "explain": "Với `OR`, chỉ cần một vế `TRUE` thì cả biểu thức chắc chắn `TRUE` bất kể vế kia là gì (`TRUE OR UNKNOWN = TRUE`). Với `AND`, chỉ cần một vế `FALSE` thì cả biểu thức chắc chắn `FALSE` (`FALSE AND UNKNOWN = FALSE`)."
      },
      {
        "id": "ex8_q27",
        "chapter": 8,
        "q": "Giao dịch T1 chạy câu `SELECT COUNT(*) FROM DonHang WHERE tong_tien > 5000000;` nhận được 10. Ngay sau đó T2 chèn thêm 2 đơn hàng mới có `tong_tien = 6000000` và `COMMIT`. T1 chạy lại đúng câu `SELECT` trên trong cùng giao dịch và nhận được 12. Hiện tượng này là gì?",
        "options": [
          "Dirty Read (Đọc bẩn)",
          "Phantom Read (Đọc bóng ma — xuất hiện thêm dòng mới thỏa mãn điều kiện phạm vi)",
          "Non-repeatable Read (Đọc không lặp lại do `UPDATE` dòng cũ)",
          "Lost Update (Cập nhật bị mất)"
        ],
        "answer": 1,
        "explain": "Phantom Read xảy ra khi giao dịch khác `INSERT` (hoặc `DELETE`) các dòng mới khớp với điều kiện `WHERE` phạm vi và `COMMIT`, làm tập dòng đọc lại ở lần thứ hai bị thay đổi số lượng."
      },
      {
        "id": "ex8_q28",
        "chapter": 8,
        "q": "Theo chuẩn ANSI SQL-92, mức cô lập (Isolation Level) nào là mức THẤP NHẤT đảm bảo ngăn chặn được cả Dirty Read lẫn Non-repeatable Read?",
        "options": [
          "`READ UNCOMMITTED`",
          "`REPEATABLE READ`",
          "`READ COMMITTED`",
          "`SERIALIZABLE`"
        ],
        "answer": 1,
        "explain": "`READ COMMITTED` chỉ chặn Dirty Read (vẫn có thể gặp Non-repeatable Read và Phantom Read). `REPEATABLE READ` là mức thấp nhất chặn được cả Dirty Read và Non-repeatable Read."
      },
      {
        "id": "ex8_q29",
        "chapter": 8,
        "q": "Ưu điểm lớn nhất của cơ chế MVCC (Multi-Version Concurrency Control — dùng trong PostgreSQL, InnoDB, Oracle) so với khóa bi quan thuần túy (2PL) là gì?",
        "options": [
          "Không cần dùng bộ nhớ hay không gian lưu trữ thêm cho các phiên bản cũ",
          "Thao tác đọc (`SELECT`) không bị chặn bởi thao tác ghi (`UPDATE/INSERT`) và ngược lại (readers don't block writers, writers don't block readers), nhờ mỗi giao dịch đọc trên một ảnh chụp phiên bản (snapshot) nhất quán",
          "Tự động loại bỏ hoàn toàn mọi khả năng xung đột ghi mà không cần khóa ghi",
          "Không cần ghi nhật ký giao dịch WAL"
        ],
        "answer": 1,
        "explain": "MVCC lưu nhiều phiên bản của cùng một bản ghi, giúp giao dịch đọc thấy snapshot phù hợp với thời điểm của nó mà không cần đặt khóa đọc làm tắc nghẽn giao dịch ghi."
      },
      {
        "id": "ex8_q30",
        "chapter": 8,
        "q": "Để tự động ghi nhật ký kiểm toán (audit log) vào bảng `LichSuLuong` mỗi khi có lệnh `UPDATE` thay đổi cột `luong` trên bảng `NhanVien`, cơ chế nào trong CSDL phù hợp nhất?",
        "options": [
          "Ràng buộc `CHECK`",
          "Ràng buộc `FOREIGN KEY`",
          "Ràng buộc `UNIQUE`",
          "Trigger (`AFTER UPDATE ON NhanVien FOR EACH ROW`)"
        ],
        "answer": 3,
        "explain": "Trigger cho phép tự động kích hoạt một khối lệnh SQL/thủ tục khi có sự kiện `INSERT`, `UPDATE`, `DELETE` xảy ra, rất phù hợp cho audit log và các quy tắc nghiệp vụ phức tạp vượt quá `CHECK`/`FK`."
      }
    ]
  },
  {
    "id": "exam9",
    "number": 9,
    "title": "Đề tổng hợp số 9",
    "subtitle": "Đề thi thử cuối kỳ chuẩn cấu trúc — Tổng hợp bẫy hay gặp",
    "durationMinutes": 30,
    "difficulty": "Thực chiến",
    "questions": [
      {
        "id": "ex9_q1",
        "chapter": 1,
        "q": "Phát biểu nào sau đây là SAI khi so sánh hệ quản trị CSDL (DBMS) với hệ thống quản lý tệp tin truyền thống?",
        "options": [
          "DBMS luôn có chi phí phần cứng và độ phức tạp cài đặt thấp hơn mọi tệp văn bản đơn giản",
          "DBMS cung cấp cơ chế điều khiển đồng thời và phục hồi sau sự cố",
          "DBMS giúp giảm dư thừa dữ liệu và kiểm soát tính nhất quán tốt hơn",
          "DBMS hỗ trợ độc lập dữ liệu và kiểm soát phân quyền truy cập chi tiết"
        ],
        "answer": 0,
        "explain": "DBMS mang lại nhiều lợi ích vượt trội nhưng đi kèm chi phí đầu tư, phần cứng, vận hành và độ phức tạp cao hơn so với tệp tin đơn giản trong các bài toán siêu nhỏ."
      },
      {
        "id": "ex9_q2",
        "chapter": 1,
        "q": "Trong kiến trúc 3 mức ANSI-SPARC, một `VIEW` trong SQL tương ứng trực tiếp với mức nào?",
        "options": [
          "Mức ngoài (External / View Level)",
          "Mức khái niệm (Conceptual Level)",
          "Mức trong (Internal / Physical Level)",
          "Mức lưu trữ bộ đệm (Buffer Level)"
        ],
        "answer": 0,
        "explain": "Mức ngoài (External Level) gồm nhiều khung nhìn (views) khác nhau tùy biến cho từng nhóm người dùng, giúp che giấu phần dữ liệu không cần thiết và tăng tính bảo mật."
      },
      {
        "id": "ex9_q3",
        "chapter": 1,
        "q": "Tính chất Durability (Bền vững) trong ACID có nghĩa là gì?",
        "options": [
          "Một giao dịch đang chạy không bao giờ bị lỗi",
          "Một khi giao dịch đã `COMMIT` thành công, mọi thay đổi của nó được đảm bảo tồn tại vĩnh viễn ngay cả khi hệ thống mất điện hoặc sập ngay sau đó",
          "Hai giao dịch không bao giờ được truy cập cùng một bảng",
          "Dữ liệu trong CSDL không bao giờ được phép `DELETE`"
        ],
        "answer": 1,
        "explain": "Durability đảm bảo kết quả của giao dịch đã `COMMIT` không bị mất khi có sự cố phần cứng/phần mềm, thường được bảo đảm bằng ghi nhật ký WAL xuống đĩa bền vững."
      },
      {
        "id": "ex9_q4",
        "chapter": 2,
        "q": "Bẫy hay gặp trong mô hình ER: Tập thực thể yếu `PhongHoc` phụ thuộc vào `ToaNha(ma_toa)` với khóa bộ phận là `so_phong`. Khóa chính đầy đủ của bảng `PhongHoc` sau khi ánh xạ sang mô hình quan hệ là gì?",
        "options": [
          "Chỉ `so_phong`",
          "Cặp khóa tổ hợp `(ma_toa, so_phong)`",
          "Chỉ `ma_toa`",
          "Một cột tự tăng `id` và xóa bỏ cột `ma_toa`"
        ],
        "answer": 1,
        "explain": "Khóa bộ phận `so_phong` chỉ duy nhất trong phạm vi một tòa nhà (tòa A có phòng 101, tòa B cũng có phòng 101). Do đó khóa chính của thực thể yếu luôn là hợp của khóa chính thực thể chủ và khóa bộ phận: `(ma_toa, so_phong)`."
      },
      {
        "id": "ex9_q5",
        "chapter": 2,
        "q": "Trong liên kết ba ngôi (ternary relationship) `CungCap(NhaCungCap, DuAn, LinhKien)` có thuộc tính `so_luong`, phát biểu nào ĐÚNG?",
        "options": [
          "Luôn có thể tách tương đương hoàn toàn thành 3 liên kết nhị phân `NCC-DuAn`, `DuAn-LinhKien`, `NCC-LinhKien` mà không mất thông tin",
          "Không thể thay thế tương đương bằng 3 liên kết nhị phân vì tách ra sẽ mất thông tin 'nhà cung cấp nào giao linh kiện nào cho ĐÚNG dự án nào'",
          "Liên kết ba ngôi không thể có thuộc tính đi kèm",
          "Liên kết ba ngôi không thể ánh xạ sang mô hình quan hệ"
        ],
        "answer": 1,
        "explain": "Đây là bẫy kinh điển: 3 liên kết nhị phân chỉ biết NCC A có giao cho DA1, DA1 cần LK1, NCC A có bán LK1 — nhưng không biết chắc NCC A có thực sự giao LK1 cho DA1 hay không (connection trap)."
      },
      {
        "id": "ex9_q6",
        "chapter": 2,
        "q": "Trong mô hình EER, ký hiệu `{Overlapping, Partial}` trên phân cấp kế thừa từ `Nguoi` xuống `SinhVien` và `GiangVien` cho phép tình huống nào sau đây?",
        "options": [
          "Mọi người bắt buộc phải thuộc đúng một trong hai lớp `SinhVien` hoặc `GiangVien`",
          "Một người có thể vừa là `SinhVien` vừa là `GiangVien`, và cũng có thể có người không thuộc lớp con nào trong hai lớp trên",
          "Không ai được phép vừa là `SinhVien` vừa là `GiangVien`",
          "Không ai được phép chỉ thuộc lớp cha `Nguoi`"
        ],
        "answer": 1,
        "explain": "Overlapping cho phép một thực thể thuộc nhiều lớp con cùng lúc; Partial cho phép thực thể lớp cha không thuộc bất kỳ lớp con nào."
      },
      {
        "id": "ex9_q7",
        "chapter": 2,
        "q": "Khi nào một liên kết 1:1 giữa `NhanVien` (tham gia một phần) và `PhongBan` (tham gia đầy đủ — mỗi phòng phải có đúng 1 trưởng phòng) nên đặt khóa ngoại `ma_truong_phong` ở bảng nào?",
        "options": [
          "Đặt `ma_pb_lam_truong` vào bảng `NhanVien`",
          "Bắt buộc tạo bảng trung gian thứ ba",
          "Đặt `ma_truong_phong` (với `NOT NULL UNIQUE`) vào bảng `PhongBan` (bên tham gia đầy đủ)",
          "Đặt khóa ngoại ở cả hai bảng giống hệt nhau"
        ],
        "answer": 2,
        "explain": "Theo bước 3 thuật toán ánh xạ ER → Quan hệ cho liên kết 1:1, nên đặt khóa ngoại ở bên tham gia ĐẦY ĐỦ (`PhongBan`) để tránh phát sinh hàng loạt giá trị `NULL` (vì đa số nhân viên không phải trưởng phòng)."
      },
      {
        "id": "ex9_q8",
        "chapter": 3,
        "q": "Cho bảng `LopHoc(ma_lop, ten_lop)` và `SinhVien(ma_sv, ten_sv, ma_lop)` với `SinhVien.ma_lop` là khóa ngoại tham chiếu `LopHoc.ma_lop`. Thao tác nào sau đây KHÔNG BAO GIỜ gây vi phạm toàn vẹn tham chiếu?",
        "options": [
          "`INSERT` một dòng mới vào `SinhVien`",
          "`DELETE` một dòng trong `SinhVien`",
          "`UPDATE` giá trị `ma_lop` trong `LopHoc`",
          "`DELETE` một dòng trong `LopHoc`"
        ],
        "answer": 1,
        "explain": "Xóa một dòng ở bảng CON (`SinhVien`) không bao giờ làm hỏng tham chiếu tới bảng CHA (`LopHoc`). Ngược lại, `INSERT`/`UPDATE` trên bảng con hoặc `DELETE`/`UPDATE` khóa chính trên bảng cha đều có thể vi phạm FK."
      },
      {
        "id": "ex9_q9",
        "chapter": 3,
        "q": "Một bảng có 2 khóa ứng viên là `ma_sv` và `email`. Nhà thiết kế chọn `ma_sv` làm `PRIMARY KEY`. Trong SQL, ràng buộc nào cần khai báo cho `email` để bảo toàn tính chất khóa ứng viên?",
        "options": [
          "`UNIQUE NOT NULL`",
          "`FOREIGN KEY`",
          "`CHECK (email IS NOT NULL)`",
          "`DEFAULT 'none'`"
        ],
        "answer": 0,
        "explain": "Khóa ứng viên không được chọn làm khóa chính gọi là khóa thay thế (alternate key), cần được ép duy nhất và không rỗng bằng `UNIQUE NOT NULL`."
      },
      {
        "id": "ex9_q10",
        "chapter": 3,
        "q": "Khi ánh xạ thực thể `KhachHang` có thuộc tính phức hợp `dia_chi(so_nha, duong, quan, thanh_pho)` sang mô hình quan hệ chuẩn, cách làm đúng là gì?",
        "options": [
          "Trải phẳng thành các thuộc tính thành phần đơn: `so_nha`, `duong`, `quan`, `thanh_pho` trong bảng `KhachHang`",
          "Tạo một cột duy nhất `dia_chi` kiểu `JSON`",
          "Tạo một bảng riêng chỉ chứa khóa chính `so_nha`",
          "Bỏ qua thuộc tính phức hợp khi ánh xạ"
        ],
        "answer": 0,
        "explain": "Bước 1 thuật toán ánh xạ ER → Quan hệ: thuộc tính phức hợp không đưa nguyên khối vào bảng mà được tách thành các thuộc tính thành phần đơn (nguyên tố) của nó."
      },
      {
        "id": "ex9_q11",
        "chapter": 3,
        "q": "Khi ánh xạ kế thừa EER theo Phương án A (tạo 1 bảng cho lớp cha chứa thuộc tính chung + mỗi lớp con 1 bảng riêng chứa khóa chính lớp cha làm PK/FK và thuộc tính riêng của lớp con), ưu điểm nổi bật là gì?",
        "options": [
          "Chỉ cần tạo duy nhất 1 bảng cho toàn bộ hệ thống",
          "Không bao giờ cần dùng phép `JOIN` khi truy vấn lớp con",
          "Áp dụng được cho MỌI loại ràng buộc kế thừa (cả Disjoint, Overlapping, Total, Partial) và không tạo nhiều giá trị `NULL` thừa",
          "Tự động ngăn chặn một thực thể thuộc nhiều lớp con mà không cần kiểm tra thêm"
        ],
        "answer": 2,
        "explain": "Phương án A (Class Table Inheritance) là phương án tổng quát nhất, áp dụng được cho mọi tổ hợp Disjoint/Overlapping và Total/Partial, tránh lãng phí `NULL`, chỉ đánh đổi bằng thao tác `JOIN` khi lấy đầy đủ thuộc tính lớp con."
      },
      {
        "id": "ex9_q12",
        "chapter": 4,
        "q": "Bẫy Đại số quan hệ: Cho `R(A, B)` có 3 bộ và `S(B, C)` có 4 bộ, trong đó KHÔNG có giá trị `B` nào giống nhau giữa `R` và `S`. Kết nối tự nhiên `R ⋈ S` có bao nhiêu bộ?",
        "options": [
          "12 bộ",
          "7 bộ",
          "3 bộ",
          "0 bộ (quan hệ rỗng)"
        ],
        "answer": 3,
        "explain": "Kết nối tự nhiên `R ⋈ S` ghép các bộ có giá trị bằng nhau trên thuộc tính trùng tên `B`. Khi không có giá trị `B` nào chung, kết quả là tập rỗng (0 bộ). (Chỉ khi `R` và `S` KHÔNG có thuộc tính trùng tên nào thì `R ⋈ S` mới suy biến thành tích Đề-các `R × S` gồm 12 bộ)."
      },
      {
        "id": "ex9_q13",
        "chapter": 4,
        "q": "Bẫy Đại số quan hệ: Cho `R(A, B)` và `S(C, D)` KHÔNG có bất kỳ thuộc tính nào trùng tên. Kết quả của phép kết nối tự nhiên `R ⋈ S` tương đương với phép toán nào?",
        "options": [
          "Quan hệ rỗng `∅`",
          "Tích Đề-các `R × S`",
          "Phép hợp `R ∪ S`",
          "Lỗi cú pháp không thực hiện được"
        ],
        "answer": 1,
        "explain": "Khi tập thuộc tính chung của `R` và `S` là rỗng, điều kiện bằng nhau trên thuộc tính chung luôn đúng một cách rỗng (vacuously true), nên `R ⋈ S` chính là tích Đề-các `R × S`."
      },
      {
        "id": "ex9_q14",
        "chapter": 4,
        "q": "Trong MySQL, để lưu số tiền tệ chính xác tuyệt đối đến từng xu (ví dụ giá sản phẩm, số dư tài khoản) và tránh sai số làm tròn nhị phân, kiểu dữ liệu nào nên dùng?",
        "options": [
          "`FLOAT`",
          "`DECIMAL(15, 2)` (hoặc `NUMERIC`)",
          "`DOUBLE`",
          "`VARCHAR(20)`"
        ],
        "answer": 1,
        "explain": "`FLOAT` và `DOUBLE` lưu theo chuẩn dấu phẩy động nhị phân IEEE 754 nên dễ gây sai số (ví dụ `0.1 + 0.2 = 0.30000000000000004`). Dữ liệu tài chính bắt buộc dùng kiểu thập phân chính xác `DECIMAL`/`NUMERIC`."
      },
      {
        "id": "ex9_q15",
        "chapter": 4,
        "q": "Phép đổi tên `ρ` (Rename) trong đại số quan hệ bắt buộc phải dùng trong tình huống nào sau đây?",
        "options": [
          "Khi cần tự kết nối (self-join) một quan hệ `NhanVien` với chính nó để so sánh nhân viên với người quản lý",
          "Khi cần lọc các dòng có lương lớn hơn 10 triệu",
          "Khi cần chiếu 2 cột từ một bảng duy nhất",
          "Khi cần tính hiệu của hai bảng đã giống tên cột"
        ],
        "answer": 0,
        "explain": "Khi kết nối một quan hệ với chính nó (self-join), ta cần `ρ` để đổi tên quan hệ (và/hoặc tên thuộc tính) thành hai bản sao phân biệt, tránh nhập nhằng tên thuộc tính."
      },
      {
        "id": "ex9_q16",
        "chapter": 5,
        "q": "Cho `R(A, B, C, D)` và `F = { A → B, BC → D, D → A }`. Tập tất cả các khóa ứng viên của `R` là gì?",
        "options": [
          "`AC`, `BC`, `CD`",
          "Chỉ có `AC`",
          "`AB`, `BC`, `CD`",
          "`A`, `B`, `C`, `D`"
        ],
        "answer": 0,
        "explain": "`C` chỉ nằm ở vế trái (`L = {C}`), không xuất hiện ở vế phải nên mọi khóa phải chứa `C`. `{C}+ = C`. Thử thêm từng thuộc tính khác: `{AC}+ = ACBD`, `{BC}+ = BCDA`, `{CD}+ = CDAB`. Vậy có đúng 3 khóa ứng viên: `AC`, `BC`, `CD`."
      },
      {
        "id": "ex9_q17",
        "chapter": 5,
        "q": "Cho hai tập phụ thuộc hàm `F = { A → B, B → C }` và `G = { A → BC, B → C }`. Khẳng định nào ĐÚNG?",
        "options": [
          "`F` và `G` không liên quan nhau",
          "`G` mạnh hơn `F` (`F+ ⊂ G+`)",
          "`F` mạnh hơn `G` (`G+ ⊂ F+`)",
          "`F` và `G` tương đương nhau (`F+ = G+`)"
        ],
        "answer": 3,
        "explain": "Từ `F`: có `A → B` và `A → C` (bắc cầu) nên `A → BC` (hợp), suy ra `G ⊆ F+`. Từ `G`: `A → BC` tách ra `A → B` và `A → C`, cùng `B → C`, suy ra `F ⊆ G+`. Vậy `F` và `G` tương đương nhau."
      },
      {
        "id": "ex9_q18",
        "chapter": 5,
        "q": "Bẫy tìm phủ tối thiểu: Khi rút gọn một tập phụ thuộc hàm `F` về phủ tối thiểu, thứ tự 3 bước chuẩn nào sau đây là AN TOÀN để không bỏ sót dư thừa?",
        "options": [
          "1) Loại thuộc tính dư ở vế phải → 2) Đảo ngược mũi tên → 3) Tách vế trái",
          "1) Loại phụ thuộc hàm dư thừa → 2) Tách vế phải → 3) Gộp vế trái",
          "1) Tách vế phải thành đơn thuộc tính → 2) Loại thuộc tính dư ở vế trái → 3) Loại phụ thuộc hàm dư thừa",
          "Thứ tự nào cũng cho kết quả duy nhất không bao giờ sai"
        ],
        "answer": 2,
        "explain": "Phải tách vế phải trước, sau đó rút gọn vế trái (vì việc rút gọn vế trái có thể làm một FD khác trở nên dư thừa), rồi cuối cùng mới loại các FD dư thừa. Lưu ý một tập `F` có thể có nhiều phủ tối thiểu khác nhau tùy thứ tự xét."
      },
      {
        "id": "ex9_q19",
        "chapter": 5,
        "q": "Phụ thuộc hàm `X → Y` được gọi là TẦM THƯỜNG (trivial) khi nào?",
        "options": [
          "Khi `X ∩ Y = ∅`",
          "Khi `X ⊆ Y`",
          "Khi `Y ⊆ X`",
          "Khi `X` là khóa chính"
        ],
        "answer": 2,
        "explain": "Theo tiên đề phản xạ của Armstrong, nếu `Y ⊆ X` thì `X → Y` luôn đúng trên mọi thể hiện dữ liệu bất kể ngữ nghĩa, nên gọi là phụ thuộc hàm tầm thường."
      },
      {
        "id": "ex9_q20",
        "chapter": 6,
        "q": "Bẫy kiểm tra dạng chuẩn: Cho `R(A, B, C)` với tập phụ thuộc hàm `F = { AB → C, C → B }`. Lược đồ `R` đạt dạng chuẩn cao nhất nào?",
        "options": [
          "Đạt 1NF, vi phạm 2NF",
          "Đạt 2NF, vi phạm 3NF",
          "Đạt BCNF",
          "Đạt 3NF, vi phạm BCNF"
        ],
        "answer": 3,
        "explain": "Các khóa ứng viên là `AB` và `AC` (vì `{AB}+ = ABC` và `{AC}+ = ACB`). Mọi thuộc tính `A, B, C` đều là thuộc tính khóa (prime), nên `R` tự động đạt 3NF. Tuy nhiên với `C → B`, vế trái `C` không phải siêu khóa nên `R` vi phạm BCNF."
      },
      {
        "id": "ex9_q21",
        "chapter": 6,
        "q": "Một lược đồ `R` chỉ có đúng 2 thuộc tính `R(A, B)`. Bất kể tập phụ thuộc hàm `F` là gì, `R` LUÔN LUÔN đạt tối thiểu dạng chuẩn nào?",
        "options": [
          "Chỉ chắc chắn đạt 1NF",
          "Chỉ chắc chắn đạt 2NF",
          "Luôn luôn đạt BCNF",
          "Chỉ chắc chắn đạt 3NF"
        ],
        "answer": 2,
        "explain": "Với 2 thuộc tính `A, B`, mọi FD không tầm thường chỉ có thể là `A → B` hoặc `B → A`. Trong cả hai trường hợp, vế trái của FD không tầm thường đều suy ra toàn bộ `{A, B}`, tức là siêu khóa! Do đó mọi quan hệ 2 thuộc tính luôn đạt BCNF."
      },
      {
        "id": "ex9_q22",
        "chapter": 6,
        "q": "Bẫy phân rã: Cho `R(A, B, C)` với `F = { A → B, A → C }`. Nếu ai đó phân rã `R` thành `R1(A, B)` và `R2(B, C)` thì phân rã này có bị mất mát thông tin (lossy) không?",
        "options": [
          "Có, bị mất mát thông tin (lossy) vì `R1 ∩ R2 = {B}`, mà `{B}+ = {B}` không chứa `A` cũng không chứa `C` (tức `B` không phải siêu khóa của `R1` hay `R2`)",
          "Không, vì `R1 ∩ R2 = {B}` khác rỗng",
          "Không, vì `A` là khóa của `R`",
          "Không thể xác định nếu không có dữ liệu mẫu"
        ],
        "answer": 0,
        "explain": "Rất nhiều người nhầm lẫn cứ có cột chung là lossless. Thực tế `R1 ∩ R2 = {B}` phải là siêu khóa của `R1` hoặc `R2`. Ở đây `B → A` và `B → C` đều không thuộc `F+`, nên nối `R1 ⋈ R2` sẽ sinh ra các bộ giả (spurious tuples) — tức lossy!"
      },
      {
        "id": "ex9_q23",
        "chapter": 6,
        "q": "Trong định nghĩa 3NF CỔ ĐIỂN (không có phụ thuộc bắc cầu vào khóa) và 3NF HIỆN ĐẠI (với mọi `X → A` không tầm thường, `X` là siêu khóa hoặc `A` là thuộc tính khóa), vì sao khi kiểm tra thi cử nên dùng định nghĩa hiện đại?",
        "options": [
          "Vì định nghĩa hiện đại cho phép dữ liệu không nguyên tố",
          "Vì định nghĩa cổ điển yêu cầu phải đạt BCNF trước",
          "Vì định nghĩa hiện đại xử lý chính xác và tổng quát mọi trường hợp có nhiều khóa ứng viên chồng lấn nhau, tránh bỏ sót ngoại lệ thuộc tính khóa",
          "Vì hai định nghĩa hoàn toàn mâu thuẫn nhau trên mọi bảng"
        ],
        "answer": 2,
        "explain": "Định nghĩa hiện đại kiểm tra trực tiếp trên từng FD không tầm thường `X → A`: chỉ cần `X` là siêu khóa hoặc `A` là thuộc tính khóa (prime), cực kỳ rõ ràng và không bị bẫy khi bảng có nhiều khóa chồng lấn."
      },
      {
        "id": "ex9_q24",
        "chapter": 7,
        "q": "Bẫy SQL kinh điển: Câu lệnh sau sẽ gây lỗi gì khi thực thi trên hầu hết các HQT CSDL chuẩn (PostgreSQL, SQL Server, Oracle, MySQL)?\n`SELECT ma_sp, don_gia * 1.1 AS gia_vat FROM SanPham WHERE gia_vat > 100000;`",
        "options": [
          "Không có lỗi, chạy bình thường trên mọi HQT CSDL",
          "Lỗi vì thiếu mệnh đề `ORDER BY`",
          "Lỗi vì không được nhân số thập phân `1.1` trong `SELECT`",
          "Lỗi cột `gia_vat` không tồn tại vì mệnh đề `WHERE` được đánh giá TRƯỚC mệnh đề `SELECT`, lúc đó bí danh `gia_vat` chưa được tạo"
        ],
        "answer": 3,
        "explain": "Theo thứ tự thực thi `FROM → WHERE → SELECT → DISTINCT → ORDER BY`, bí danh khai báo ở `SELECT` chưa tồn tại ở bước `WHERE`. Phải viết `WHERE don_gia * 1.1 > 100000` (hoặc dùng CTE/subquery)."
      },
      {
        "id": "ex9_q25",
        "chapter": 7,
        "q": "Bẫy `COUNT`: Bảng `NhanVien` có 5 dòng, trong đó cột `thuong` có 2 dòng nhận giá trị `NULL` và 3 dòng có giá trị lần lượt là `100, 100, 200`. Kết quả của `COUNT(*)`, `COUNT(thuong)` và `COUNT(DISTINCT thuong)` lần lượt là bao nhiêu?",
        "options": [
          "`5`, `5`, `3`",
          "`5`, `3`, `3`",
          "`3`, `3`, `2`",
          "`5`, `3`, `2`"
        ],
        "answer": 3,
        "explain": "`COUNT(*)` đếm tất cả các dòng (= 5). `COUNT(thuong)` bỏ qua `NULL` (= 3). `COUNT(DISTINCT thuong)` bỏ qua `NULL` và khử trùng (`100`, `200`) (= 2)."
      },
      {
        "id": "ex9_q26",
        "chapter": 7,
        "q": "Truy vấn `SELECT * FROM NhanVien WHERE ma_ql = NULL;` trả về kết quả gì ngay cả khi có 10 nhân viên có cột `ma_ql` đang là `NULL`?",
        "options": [
          "Trả về đúng 10 dòng đó",
          "Trả về tất cả các dòng có `ma_ql` khác `NULL`",
          "Trả về 0 dòng vì `ma_ql = NULL` luôn cho kết quả `UNKNOWN`, không phải `TRUE`; phải viết `WHERE ma_ql IS NULL`",
          "Trả về toàn bộ bảng `NhanVien`"
        ],
        "answer": 2,
        "explain": "Trong SQL, `NULL` không bằng bất cứ thứ gì kể cả chính nó (`NULL = NULL` là `UNKNOWN`). Để kiểm tra `NULL` bắt buộc phải dùng toán tử `IS NULL` hoặc `IS NOT NULL`."
      },
      {
        "id": "ex9_q27",
        "chapter": 7,
        "q": "Khi dùng `UNION` giữa hai truy vấn `Q1` và `Q2`, mệnh đề `ORDER BY` cuối cùng đặt ở cuối câu lệnh sẽ áp dụng cho phần nào?",
        "options": [
          "Chỉ sắp xếp kết quả của `Q2` trước khi hợp",
          "Chỉ sắp xếp kết quả của `Q1`",
          "`UNION` không cho phép dùng `ORDER BY`",
          "Sắp xếp toàn bộ tập kết quả sau khi đã thực hiện phép hợp `Q1 UNION Q2`"
        ],
        "answer": 3,
        "explain": "Trong SQL, `ORDER BY` đặt ở cuối biểu thức tập hợp (`UNION`/`INTERSECT`/`EXCEPT`) luôn sắp xếp toàn bộ kết quả cuối cùng, và dùng tên cột/bí danh của truy vấn đầu tiên (`Q1`)."
      },
      {
        "id": "ex9_q28",
        "chapter": 8,
        "q": "So sánh `DELETE FROM T`, `TRUNCATE TABLE T`, và `DROP TABLE T`, phát biểu nào CHÍNH XÁC?",
        "options": [
          "Cả ba lệnh đều xóa cả dữ liệu lẫn cấu trúc bảng `T`",
          "`DROP TABLE` kích hoạt trigger `ON DELETE` cho từng dòng trong bảng",
          "`TRUNCATE` cho phép dùng mệnh đề `WHERE` để xóa chọn lọc từng dòng",
          "`DELETE` và `TRUNCATE` xóa dữ liệu nhưng giữ lại cấu trúc bảng `T`, còn `DROP TABLE` xóa cả dữ liệu lẫn định nghĩa cấu trúc bảng `T` khỏi CSDL"
        ],
        "answer": 3,
        "explain": "`DELETE` (DML) xóa từng dòng có thể kèm `WHERE` và kích hoạt trigger; `TRUNCATE` xóa sạch toàn bộ bảng nhanh nhưng giữ lại cấu trúc bảng; `DROP TABLE` (DDL) xóa vĩnh viễn cả bảng và metadata của nó."
      },
      {
        "id": "ex9_q29",
        "chapter": 8,
        "q": "Trong MySQL InnoDB, mức cô lập giao dịch MẶC ĐỊNH là mức nào, và InnoDB kết hợp kỹ thuật gì để ngăn Phantom Read trên các truy vấn có khóa (locking reads)?",
        "options": [
          "`READ COMMITTED` kết hợp bảng băm",
          "`SERIALIZABLE` thuần túy không dùng MVCC",
          "`READ UNCOMMITTED` kết hợp ghi log bất đồng bộ",
          "`REPEATABLE READ` kết hợp MVCC (cho đọc thường) và Next-Key Lock / Gap Lock (cho đọc có khóa / cập nhật phạm vi)"
        ],
        "answer": 3,
        "explain": "Mức cô lập mặc định của MySQL InnoDB là `REPEATABLE READ` (trong khi PostgreSQL, Oracle, SQL Server mặc định là `READ COMMITTED`). InnoDB dùng MVCC + Next-Key Lock (khóa bản ghi + khoảng trống) để chặn Phantom Read."
      },
      {
        "id": "ex9_q30",
        "chapter": 8,
        "q": "Trong các nhóm toàn vẹn dữ liệu ở Chương 8 (Toàn vẹn thực thể, Toàn vẹn tham chiếu, Toàn vẹn miền giá trị & nghiệp vụ), việc khai báo `CHECK (ngay_ket_thuc >= ngay_bat_dau)` thuộc nhóm nào?",
        "options": [
          "Toàn vẹn miền giá trị / ràng buộc bộ theo nghiệp vụ (Domain / Tuple-level Integrity)",
          "Toàn vẹn tham chiếu (Referential Integrity)",
          "Toàn vẹn thực thể (Entity Integrity)",
          "Toàn vẹn cô lập giao dịch"
        ],
        "answer": 0,
        "explain": "`CHECK (ngay_ket_thuc >= ngay_bat_dau)` kiểm tra điều kiện hợp lệ giữa các cột trong cùng một dòng theo quy tắc nghiệp vụ, thuộc nhóm toàn vẹn miền giá trị / ràng buộc mức bộ."
      }
    ]
  },
  {
    "id": "exam10",
    "number": 10,
    "title": "Đề tổng hợp số 10",
    "subtitle": "Đề tổng ôn toàn diện cuối cùng — Từ lý thuyết đến vận dụng",
    "durationMinutes": 30,
    "difficulty": "Thực chiến",
    "questions": [
      {
        "id": "ex10_q1",
        "chapter": 1,
        "q": "Trong hệ thống CSDL, mục đích chính của mô hình quản lý giao dịch đảm bảo tính Nguyên tử (Atomicity) là gì?",
        "options": [
          "Đảm bảo tốc độ truy vấn luôn nhỏ hơn 1 mili-giây",
          "Đảm bảo mọi cột trong bảng đều chứa giá trị nguyên tố",
          "Đảm bảo mọi thao tác trong một giao dịch hoặc được thực hiện trọn vẹn toàn bộ, hoặc không có thao tác nào có hiệu lực nếu xảy ra lỗi giữa chừng",
          "Đảm bảo người dùng không thể xem cấu trúc bảng"
        ],
        "answer": 2,
        "explain": "Atomicity ('all or nothing') đảm bảo giao dịch không bao giờ để lại trạng thái dở dang (ví dụ trừ tiền tài khoản A nhưng chưa kịp cộng cho B khi máy chủ sập)."
      },
      {
        "id": "ex10_q2",
        "chapter": 1,
        "q": "Thành phần Storage Manager trong DBMS bao gồm những mô-đun chủ chốt nào?",
        "options": [
          "Parser, Optimizer và Execution Engine",
          "Trình biên dịch HTML và máy chủ web",
          "Chỉ gồm giao diện người dùng đồ họa (GUI)",
          "Authorization/Integrity Manager, Transaction Manager, File Manager và Buffer Manager"
        ],
        "answer": 3,
        "explain": "Storage Manager chịu trách nhiệm tương tác giữa dữ liệu mức thấp trên đĩa và các truy vấn: quản lý tệp (File Manager), bộ đệm RAM (Buffer Manager), giao dịch (Transaction Manager) và phân quyền/toàn vẹn."
      },
      {
        "id": "ex10_q3",
        "chapter": 1,
        "q": "Khi so sánh mô hình triển khai On-Premise với DBaaS (Cloud Database), ưu điểm nổi trội của On-Premise đối với các tổ chức tài chính/quốc phòng có yêu cầu tuân thủ đặc thù là gì?",
        "options": [
          "Kiểm soát tuyệt đối hạ tầng vật lý, chủ quyền dữ liệu và tùy biến bảo mật sâu tại chỗ",
          "Tự động co giãn tức thì trên nhiều châu lục chỉ bằng một cú nhấp chuột",
          "Không cần đầu tư chi phí phần cứng ban đầu (CAPEX bằng 0)",
          "Không cần đội ngũ DBA vận hành"
        ],
        "answer": 0,
        "explain": "On-Premise đòi hỏi chi phí đầu tư và đội ngũ DBA cao hơn nhưng mang lại quyền kiểm soát vật lý và chủ quyền dữ liệu hoàn toàn cho các hệ thống nhạy cảm."
      },
      {
        "id": "ex10_q4",
        "chapter": 1,
        "q": "Trong kiến trúc 3 mức ANSI-SPARC, có bao nhiêu lược đồ ở mỗi mức đối với một hệ CSDL thông thường?",
        "options": [
          "Nhiều lược đồ trong, nhiều lược đồ khái niệm, một lược đồ ngoài",
          "Một lược đồ trong, một lược đồ khái niệm, và có thể có NHIỀU lược đồ ngoài (views) cho các nhóm người dùng khác nhau",
          "Nhiều lược đồ trong, một lược đồ khái niệm, một lược đồ ngoài",
          "Mỗi bảng là một lược đồ khái niệm riêng biệt"
        ],
        "answer": 1,
        "explain": "Một CSDL có đúng 1 lược đồ vật lý (mức trong), đúng 1 lược đồ khái niệm (mô tả toàn bộ CSDL) và nhiều lược đồ ngoài (mỗi nhóm người dùng có khung nhìn riêng)."
      },
      {
        "id": "ex10_q5",
        "chapter": 2,
        "q": "Trong mô hình ER, sự khác biệt giữa tập thực thể (Entity Set) và thực thể cụ thể (Entity Instance) là gì?",
        "options": [
          "Thực thể cụ thể là tên bảng, còn tập thực thể là tên cột",
          "Tập thực thể là tập hợp các thực thể cùng kiểu có chung tập thuộc tính (ví dụ `SinhVien`), còn thực thể cụ thể là một đối tượng đơn lẻ (ví dụ sinh viên 'Nguyễn Văn A, mã B22DCCN001')",
          "Tập thực thể không có khóa, còn thực thể cụ thể luôn có khóa",
          "Hai khái niệm hoàn toàn đồng nghĩa"
        ],
        "answer": 1,
        "explain": "Entity Type/Set mô tả kiểu chung (tương ứng lược đồ bảng), còn Entity Instance là một thể hiện cụ thể thuộc tập đó (tương ứng một bộ/dòng trong bảng)."
      },
      {
        "id": "ex10_q6",
        "chapter": 2,
        "q": "Trong sơ đồ ER, một tập liên kết nhị phân `R` có bản số `M:N` giữa `E1(K1)` và `E2(K2)`. Khóa của tập liên kết `R` là gì?",
        "options": [
          "Chỉ `K1`",
          "Tổ hợp `K1 ∪ K2`",
          "Chỉ `K2`",
          "Tập rỗng `∅`"
        ],
        "answer": 1,
        "explain": "Với liên kết M:N, một thực thể ở `E1` gắn với nhiều thực thể ở `E2` và ngược lại, nên phải kết hợp cả hai khóa `K1 ∪ K2` mới xác định duy nhất một liên kết."
      },
      {
        "id": "ex10_q7",
        "chapter": 2,
        "q": "Trong mô hình EER, quá trình đi từ các tập thực thể cụ thể có chung nhiều thuộc tính (`XeTai`, `XeCon`) gom lại để tạo ra lớp cha chung (`PhuongTien`) được gọi là gì?",
        "options": [
          "Chuyên biệt hóa (Specialization — đi từ trên xuống)",
          "Tổng quát hóa (Generalization — đi từ dưới lên)",
          "Kết tập (Aggregation)",
          "Chuẩn hóa (Normalization)"
        ],
        "answer": 1,
        "explain": "Tổng quát hóa (Generalization) là quá trình bottom-up gom các lớp con có đặc điểm chung thành lớp cha; ngược lại Chuyên biệt hóa (Specialization) là quá trình top-down chia lớp cha thành các lớp con."
      },
      {
        "id": "ex10_q8",
        "chapter": 2,
        "q": "Nếu một thực thể `BenhNhan` có thể có nhiều lần khám khác nhau với cùng một `BacSi` vào các ngày khác nhau, làm thế nào để biểu diễn chính xác trong mô hình ER/quan hệ?",
        "options": [
          "Chỉ dùng cặp khóa `(ma_bn, ma_bs)` cho liên kết `KhamBenh`",
          "Đưa thêm `ngay_gio_kham` (hoặc tạo thực thể `PhieuKham(ma_phieu)` kết nối với `BenhNhan` và `BacSi`) vào khóa để phân biệt nhiều lần khám giữa cùng cặp bệnh nhân–bác sĩ",
          "Tạo 10 cột `bac_si_1` ... `bac_si_10` trong `BenhNhan`",
          "Đổi bản số thành 1:1"
        ],
        "answer": 1,
        "explain": "Nếu chỉ dùng `(ma_bn, ma_bs)` làm khóa thì một bệnh nhân chỉ được khám một bác sĩ tối đa 1 lần trong đời! Thêm `ngay_gio_kham` vào khóa tổ hợp hoặc chuyển `PhieuKham` thành thực thể riêng giải quyết triệt để vấn đề này."
      },
      {
        "id": "ex10_q9",
        "chapter": 3,
        "q": "Trong ánh xạ kế thừa EER (lớp cha `SanPham`, hai lớp con `SanPhamSo` và `SanPhamVatLy` có thể chồng lấn — `Overlapping`), Phương án D (gộp vào 1 bảng duy nhất `SanPham` dùng các cột cờ boolean `la_sp_so`, `la_sp_vat_ly`) khác Phương án C ở điểm nào?",
        "options": [
          "Phương án D tạo ra nhiều bảng hơn Phương án A",
          "Phương án D hỗ trợ được ràng buộc `Overlapping` (một bản ghi có thể bật đồng thời nhiều cờ `TRUE`), trong khi Phương án C chỉ dùng 1 cột `loai_sp` nên chỉ áp dụng được cho `Disjoint`",
          "Phương án D không bao giờ sinh ra giá trị `NULL`",
          "Phương án D chỉ áp dụng được khi không có thuộc tính riêng ở lớp con"
        ],
        "answer": 1,
        "explain": "Phương án C dùng 1 cột phân loại đơn trị nên chỉ biểu diễn được Disjoint; Phương án D dùng nhiều cột boolean (mỗi lớp con một cờ) nên cho phép một thực thể đồng thời thuộc nhiều lớp con (Overlapping)."
      },
      {
        "id": "ex10_q10",
        "chapter": 3,
        "q": "Theo thuật toán ánh xạ ER → Quan hệ 7 bước, bước 7 xử lý loại liên kết nào?",
        "options": [
          "Liên kết nhị phân 1:1",
          "Liên kết nhị phân 1:N",
          "Thuộc tính đa trị",
          "Liên kết bậc n (n ≥ 3, ví dụ liên kết 3 ngôi)"
        ],
        "answer": 3,
        "explain": "7 bước chuẩn: (1) Thực thể mạnh → (2) Thực thể yếu → (3) Liên kết 1:1 → (4) Liên kết 1:N → (5) Liên kết M:N → (6) Thuộc tính đa trị → (7) Liên kết bậc n (n ≥ 3) ánh xạ thành bảng mới chứa khóa ngoại của cả n thực thể tham gia."
      },
      {
        "id": "ex10_q11",
        "chapter": 3,
        "q": "Bảng `ChiTietDonHang` tham chiếu tới `DonHang(ma_dh)` với chính sách `ON DELETE CASCADE`. Khi xóa đơn hàng `'DH100'`, điều gì xảy ra?",
        "options": [
          "Hệ thống từ chối xóa `'DH100'`",
          "Chỉ xóa các dòng trong `ChiTietDonHang`, giữ nguyên `'DH100'` trong `DonHang`",
          "Các dòng trong `ChiTietDonHang` được đổi `ma_dh` thành `NULL`",
          "Đơn hàng `'DH100'` bị xóa và TẤT CẢ các dòng chi tiết có `ma_dh = 'DH100'` trong `ChiTietDonHang` cũng tự động bị xóa theo"
        ],
        "answer": 3,
        "explain": "`ON DELETE CASCADE` lan truyền thao tác xóa từ bảng cha sang tất cả các bản ghi con đang tham chiếu tới nó, rất phù hợp với quan hệ phụ thuộc tồn tại mạnh như `HoaDon` – `ChiTietHoaDon`."
      },
      {
        "id": "ex10_q12",
        "chapter": 3,
        "q": "Trong mô hình quan hệ, sự khác biệt giữa Siêu khóa (Superkey) và Khóa ứng viên (Candidate Key) là gì?",
        "options": [
          "Khóa ứng viên có thể chứa thuộc tính dư thừa còn siêu khóa thì không",
          "Siêu khóa là tập thuộc tính xác định duy nhất bộ; Khóa ứng viên là siêu khóa TỐI THIỂU (không chứa tập con thực sự nào cũng là siêu khóa)",
          "Mỗi quan hệ chỉ có tối đa một siêu khóa",
          "Siêu khóa bắt buộc chỉ gồm 1 thuộc tính"
        ],
        "answer": 1,
        "explain": "Mọi khóa ứng viên đều là siêu khóa, nhưng thêm bất kỳ thuộc tính nào vào khóa ứng viên sẽ tạo ra siêu khóa không tối thiểu (không còn là khóa ứng viên)."
      },
      {
        "id": "ex10_q13",
        "chapter": 4,
        "q": "Cho `SinhVien(ma_sv, ten_sv, ma_lop)` và `DangKy(ma_sv, ma_mh)`. Biểu thức đại số quan hệ nào tìm `ma_sv` của các sinh viên CHƯA ĐĂNG KÝ bất kỳ môn học nào?",
        "options": [
          "`π_{ma_sv}(SinhVien) − π_{ma_sv}(DangKy)`",
          "`π_{ma_sv}(SinhVien) ∩ π_{ma_sv}(DangKy)`",
          "`π_{ma_sv}(SinhVien ⋈ DangKy)`",
          "`π_{ma_sv}(DangKy) − π_{ma_sv}(SinhVien)`"
        ],
        "answer": 0,
        "explain": "Lấy tập tất cả `ma_sv` trong `SinhVien` trừ đi tập `ma_sv` đã xuất hiện trong `DangKy` sẽ thu được đúng những sinh viên chưa đăng ký môn nào."
      },
      {
        "id": "ex10_q14",
        "chapter": 4,
        "q": "Trong đại số quan hệ, phép kết nối Theta (`R ⋈_θ S`) tổng quát hơn phép kết nối bằng (Equi-join) và kết nối tự nhiên (Natural join) ở điểm nào?",
        "options": [
          "Điều kiện `θ` có thể sử dụng bất kỳ phép so sánh nào (`=`, `≠`, `<`, `≤`, `>`, `≥`) và kết quả giữ nguyên các cột của cả `R` lẫn `S` (không tự động gộp cột trùng tên như Natural Join)",
          "Phép kết nối Theta chỉ áp dụng được cho hai bảng khả hợp",
          "Phép kết nối Theta tự động loại bỏ mọi cột khác kiểu số",
          "Phép kết nối Theta không thể biểu diễn qua `σ` và `×`"
        ],
        "answer": 0,
        "explain": "`R ⋈_θ S = σ_θ(R × S)`: điều kiện `θ` có thể là bất kỳ biểu thức so sánh nào (như `R.gia < S.ngan_sach`), không giới hạn ở dấu `=` trên cột trùng tên."
      },
      {
        "id": "ex10_q15",
        "chapter": 4,
        "q": "Trong SQL chuẩn hiện đại (PostgreSQL, MySQL 8+, SQL Server), cú pháp nào vượt qua giới hạn của đại số quan hệ thuần túy (định lý Aho-Ullman) để truy vấn cấu trúc cây tổ chức hoặc đường đi đồ thị có độ sâu bất kỳ?",
        "options": [
          "`WITH RECURSIVE` (Recursive Common Table Expression — CTE đệ quy)",
          "`GROUP BY ROLLUP`",
          "`CROSS JOIN`",
          "`ORDER BY ... LIMIT`"
        ],
        "answer": 0,
        "explain": "`WITH RECURSIVE` gồm phần neo (anchor member) và phần đệ quy (recursive member) nối bằng `UNION`/`UNION ALL`, cho phép tính bao đóng bắc cầu trên cây phân cấp hoặc đồ thị."
      },
      {
        "id": "ex10_q16",
        "chapter": 4,
        "q": "Trong MySQL InnoDB, sự khác biệt chính giữa kiểu chuỗi `CHAR(10)` và `VARCHAR(10)` là gì?",
        "options": [
          "`CHAR(10)` chỉ lưu được chữ số",
          "`CHAR(10)` lưu được tối đa 10 MB còn `VARCHAR(10)` chỉ lưu được 10 byte",
          "`VARCHAR(10)` không thể dùng trong chỉ mục `INDEX`",
          "`CHAR(10)` có độ dài cố định (luôn cấp phát đủ cho 10 ký tự, tối ưu cho chuỗi độ dài cố định như mã 2 ký tự `'VN'`), còn `VARCHAR(10)` có độ dài biến đổi theo dữ liệu thực tế cộng thêm 1–2 byte lưu độ dài"
        ],
        "answer": 3,
        "explain": "`CHAR(n)` cố định độ dài (phù hợp mã cố định như mã quốc gia, mã trạng thái ngắn), còn `VARCHAR(n)` chỉ tốn dung lượng theo độ dài chuỗi thực tế cộng 1–2 byte độ dài."
      },
      {
        "id": "ex10_q17",
        "chapter": 5,
        "q": "Cho `R(A, B, C, D, E)` và `F = { A → BC, CD → E, B → D, E → A }`. Tập bao đóng `{B}+` bằng bao nhiêu?",
        "options": [
          "`{A, B, C, D, E}`",
          "`{B, C, D}`",
          "`{B, D}`",
          "`{B, D, E}`"
        ],
        "answer": 2,
        "explain": "Bắt đầu với `{B}`: từ `B → D` thu được `{B, D}`. Không còn FD nào có vế trái nằm trong `{B, D}` (vì `CD → E` cần thêm `C`). Vậy `{B}+ = {B, D}`."
      },
      {
        "id": "ex10_q18",
        "chapter": 5,
        "q": "Tiếp tục với `R(A, B, C, D, E)` và `F = { A → BC, CD → E, B → D, E → A }`. Tập nào sau đây LÀ một khóa ứng viên (candidate key) của `R`?",
        "options": [
          "`B`",
          "`BD`",
          "`CD`",
          "`C`"
        ],
        "answer": 2,
        "explain": "Tính bao đóng: `{B}+ = {B, D}`, `{BD}+ = {B, D}`, `{C}+ = {C}` đều chưa đủ 5 thuộc tính. Còn `{CD}+ = {C, D, E, A, B} = R`, đồng thời `{C}+` và `{D}+` đều không phải siêu khóa nên `CD` là một khóa ứng viên (cùng với `A`, `E`, `BC`)."
      },
      {
        "id": "ex10_q19",
        "chapter": 5,
        "q": "Cho `F = { A → B, B → C, C → D }`. Khẳng định nào sau đây về việc kiểm tra `A → D ∈ F+` là ĐÚNG?",
        "options": [
          "Tính bao đóng `{A}+` theo `F`; vì `D ∈ {A}+ = {A, B, C, D}` nên kết luận chắc chắn `A → D ∈ F+`",
          "Chỉ cần kiểm tra xem chuỗi `'A → D'` có được viết tường minh trong `F` hay không",
          "Phải liệt kê toàn bộ `2^4 = 16` tập con trước khi kiểm tra",
          "`A → D` không thuộc `F+` vì không có trong `F`"
        ],
        "answer": 0,
        "explain": "Thuật toán kiểm tra thành viên (membership test): `X → Y ∈ F+` khi và chỉ khi `Y ⊆ {X}+_F`. Cách này chạy thời gian tuyến tính, không cần sinh toàn bộ `F+`."
      },
      {
        "id": "ex10_q20",
        "chapter": 5,
        "q": "Khi tìm phủ tối thiểu cho `F = { AB → C, A → B }`, kết quả rút gọn đúng là gì?",
        "options": [
          "`{ AB → C, A → B }` (không rút gọn được thêm)",
          "`{ B → C, A → B }`",
          "`{ A → C, A → B }`",
          "`{ A → C }`"
        ],
        "answer": 2,
        "explain": "Xét `AB → C`: thử bỏ `B` khỏi vế trái, tính `{A}+` theo `F` được `{A, B, C}` có chứa `C`! Vậy `B` dư thừa ở vế trái `AB → C`, rút gọn thành `A → C`. Thu được `{ A → C, A → B }` không còn gì dư thừa."
      },
      {
        "id": "ex10_q21",
        "chapter": 6,
        "q": "Trong thuật toán phân rã về BCNF: khi tìm thấy một phụ thuộc hàm không tầm thường `X → Y` vi phạm BCNF trên lược đồ `R` (tức `X` không phải siêu khóa của `R`), ta tách `R` thành hai lược đồ con nào?",
        "options": [
          "`R1 = X ∪ Y` và `R2 = R − Y` (giữ lại `X` trong cả hai lược đồ để làm cầu nối lossless)",
          "`R1 = X` và `R2 = Y`",
          "`R1 = X ∪ Y` và `R2 = R − X`",
          "`R1 = Y` và `R2 = R − X`"
        ],
        "answer": 0,
        "explain": "Tách `R` thành `R1 = X ∪ Y` và `R2 = (R − Y) ∪ X = R − (Y − X)`. Khi đó `R1 ∩ R2 = X` và `X → Y` (nên `X` là siêu khóa của `R1`), đảm bảo phép tách luôn lossless join."
      },
      {
        "id": "ex10_q22",
        "chapter": 6,
        "q": "Khi nào trong thực tế thiết kế CSDL, kỹ sư có thể chủ động dừng ở 3NF (hoặc thậm chí phi chuẩn hóa có kiểm soát — denormalization) thay vì ép bằng mọi giá lên BCNF?",
        "options": [
          "Khi muốn cố tình tạo ra nhiều dị thường cập nhật nhất có thể",
          "Khi BCNF làm mất phụ thuộc hàm nghiệp vụ quan trọng (buộc phải `JOIN` tốn kém để kiểm tra ràng buộc mỗi khi ghi), hoặc khi hệ thống báo cáo đọc nhiều cần giảm số phép `JOIN` nặng",
          "Khi bảng có ít hơn 3 cột",
          "Vì 3NF không bao giờ cần khóa chính"
        ],
        "answer": 1,
        "explain": "Chuẩn hóa cao giúp loại bỏ dư thừa và dị thường ghi, nhưng có thể đánh đổi bảo toàn phụ thuộc hàm (BCNF) hoặc chi phí `JOIN` khi đọc. Kỹ sư cân bằng giữa 3NF, BCNF và phi chuẩn hóa có chủ đích theo đặc thù tải công việc."
      },
      {
        "id": "ex10_q23",
        "chapter": 6,
        "q": "Cho `R(A, B, C, D)` với khóa ứng viên duy nhất là `AB` và tập phụ thuộc hàm `F = { AB → C, AB → D, C → D }`. Dạng chuẩn cao nhất của `R` là gì?",
        "options": [
          "Đạt 2NF, vi phạm 3NF",
          "Đạt 1NF, vi phạm 2NF",
          "Đạt 3NF, vi phạm BCNF",
          "Đạt BCNF"
        ],
        "answer": 0,
        "explain": "Không có phụ thuộc bộ phận từ `A` hay `B` riêng lẻ vào thuộc tính không khóa nào, nên `R` đạt 2NF. Tuy nhiên có `C → D` với `C` không phải siêu khóa và `D` là thuộc tính không khóa (phụ thuộc bắc cầu `AB → C → D`), nên `R` vi phạm 3NF."
      },
      {
        "id": "ex10_q24",
        "chapter": 7,
        "q": "Chuẩn định dạng chuỗi ngày giờ quốc tế được khuyến nghị dùng trong mọi câu truy vấn SQL (tránh nhầm lẫn giữa `MM/DD/YYYY` và `DD/MM/YYYY` theo locale máy chủ) là chuẩn nào?",
        "options": [
          "DD-MM-YYYY (ví dụ `'10-05-2026'`)",
          "Chuỗi tiếng Việt `'Ngày 10 tháng 5 năm 2026'`",
          "MM/DD/YY (ví dụ `'05/10/26'`)",
          "ISO 8601: `YYYY-MM-DD` hoặc `YYYY-MM-DD HH:MM:SS` (ví dụ `'2026-05-10'`)"
        ],
        "answer": 3,
        "explain": "ISO 8601 (`YYYY-MM-DD`) không phụ thuộc cài đặt vùng miền (locale), được mọi DBMS hiểu thống nhất và có thứ tự từ điển trùng khớp với thứ tự thời gian."
      },
      {
        "id": "ex10_q25",
        "chapter": 7,
        "q": "Xét hai truy vấn tìm các khách hàng CHƯA có đơn hàng nào:\n- Q1: `SELECT kh.ma_kh FROM KhachHang kh LEFT JOIN DonHang dh ON kh.ma_kh = dh.ma_kh WHERE dh.ma_dh IS NULL;`\n- Q2: `SELECT kh.ma_kh FROM KhachHang kh WHERE NOT EXISTS (SELECT 1 FROM DonHang dh WHERE dh.ma_kh = kh.ma_kh);`\nNhận xét nào ĐÚNG (giả sử `dh.ma_dh` là khóa chính không `NULL`)?",
        "options": [
          "Q2 bị lỗi tương tự `NOT IN` khi `dh.ma_kh` có `NULL`",
          "Q1 sai hoàn toàn vì `LEFT JOIN` không bao giờ tạo ra `NULL`",
          "Cả Q1 và Q2 đều đúng logic và đều an toàn kể cả khi cột `dh.ma_kh` có chứa `NULL`",
          "Q1 trả về khách hàng đã có ít nhất 1 đơn hàng"
        ],
        "answer": 2,
        "explain": "Cả mẫu `LEFT JOIN ... WHERE right_pk IS NULL` (anti-join) và `NOT EXISTS` đều an toàn trước giá trị `NULL`, khác với `NOT IN` vốn rất dễ rơi vào bẫy trả về rỗng khi subquery chứa `NULL`."
      },
      {
        "id": "ex10_q26",
        "chapter": 7,
        "q": "Trong SQL, kết quả của phép giao `INTERSECT` giữa hai truy vấn `Q1` và `Q2` là gì?",
        "options": [
          "Tất cả các dòng xuất hiện ở `Q1` hoặc `Q2`",
          "Các dòng chỉ xuất hiện ở `Q1` mà không ở `Q2`",
          "Các dòng duy nhất xuất hiện đồng thời trong CẢ `Q1` và `Q2`",
          "Tích Đề-các của `Q1` và `Q2`"
        ],
        "answer": 2,
        "explain": "`INTERSECT` thực hiện phép giao tập hợp `Q1 ∩ Q2`, trả về các bộ xuất hiện ở cả hai tập kết quả (mặc định loại bỏ trùng lặp)."
      },
      {
        "id": "ex10_q27",
        "chapter": 7,
        "q": "Điều gì xảy ra nếu bạn chạy câu lệnh `SELECT DISTINCT ma_pb, chuc_vu FROM NhanVien;`?",
        "options": [
          "Chỉ khử trùng trên cột `ma_pb`, bỏ qua `chuc_vu`",
          "Sắp xếp tự động bảng theo `chuc_vu` giảm dần",
          "Báo lỗi cú pháp vì `DISTINCT` chỉ dùng được cho 1 cột",
          "Khử trùng trên TỔ HỢP CẶP giá trị `(ma_pb, chuc_vu)` — mỗi cặp `(phòng ban, chức vụ)` chỉ xuất hiện tối đa 1 lần"
        ],
        "answer": 3,
        "explain": "`DISTINCT` luôn áp dụng cho toàn bộ danh sách cột trong mệnh đề `SELECT`, loại bỏ các dòng có tổ hợp tất cả các cột được chọn giống hệt nhau."
      },
      {
        "id": "ex10_q28",
        "chapter": 8,
        "q": "Giao dịch T1 đọc `luong` của NV01 là 15 triệu. Trong lúc T1 chưa kết thúc, T2 cập nhật `luong` của NV01 lên 20 triệu và `COMMIT`. Sau đó T1 đọc lại `luong` của NV01 trong cùng giao dịch và thấy giá trị mới là 20 triệu. Đây là hiện tượng gì?",
        "options": [
          "Dirty Read",
          "Phantom Read",
          "Non-repeatable Read (Đọc không lặp lại)",
          "Lost Update"
        ],
        "answer": 2,
        "explain": "Non-repeatable Read xảy ra khi cùng một dòng dữ liệu được đọc hai lần trong một giao dịch nhưng cho ra hai giá trị khác nhau do giao dịch khác đã `UPDATE` (hoặc `DELETE`) và `COMMIT` xen giữa."
      },
      {
        "id": "ex10_q29",
        "chapter": 8,
        "q": "Trong 4 mức cô lập giao dịch chuẩn SQL (`READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`), sự đánh đổi tổng quát khi tăng dần mức cô lập từ thấp lên cao là gì?",
        "options": [
          "Mức cô lập chỉ ảnh hưởng tới dung lượng ổ đĩa, không ảnh hưởng tới đồng thời",
          "Cả tính nhất quán lẫn tốc độ đồng thời đều tăng tối đa ở `SERIALIZABLE`",
          "Mức cô lập cao hơn cho phép nhiều Dirty Read hơn",
          "Tính nhất quán dữ liệu cao hơn (ngăn được nhiều bất thường đồng thời hơn), nhưng mức độ song song (concurrency) giảm xuống và chi phí khóa/kiểm soát xung đột tăng lên"
        ],
        "answer": 3,
        "explain": "Tăng mức cô lập giúp bảo vệ dữ liệu chặt hơn trước các dị thường đồng thời, nhưng đồng thời tăng thời gian chờ khóa hoặc tỷ lệ abort/retry (trong SSI), làm giảm thông lượng đồng thời."
      },
      {
        "id": "ex10_q30",
        "chapter": 8,
        "q": "Nếu một hệ thống thanh toán ngân hàng cần đảm bảo tổng số dư của hai tài khoản chuyển khoản không bao giờ bị sai lệch do hai giao dịch đồng thời kiểm tra số dư cùng lúc (write skew), mức cô lập cao nhất nào đảm bảo kết quả tương đương thực thi tuần tự từng giao dịch?",
        "options": [
          "`SERIALIZABLE`",
          "`READ COMMITTED`",
          "`REPEATABLE READ` (dùng Snapshot Isolation thuần túy vẫn có thể bị write skew)",
          "`READ UNCOMMITTED`"
        ],
        "answer": 0,
        "explain": "`SERIALIZABLE` là mức cô lập cao nhất, đảm bảo kết quả thực thi đồng thời luôn tương đương với một thứ tự thực thi tuần tự nào đó, chặn được cả Phantom Read lẫn Write Skew."
      }
    ]
  }
);
