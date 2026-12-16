window.CSDL_DATA.chapters.push({
  "id": "ch6",
  "number": 6,
  "title": "Các dạng Chuẩn hóa (1NF, 2NF, 3NF, BCNF)",
  "shortTitle": "Chuẩn hóa CSDL",
  "icon": "📐",
  "color": "#dc2626",
  "summary": "Các bất thường dữ liệu, hai tiêu chuẩn phân rã tốt (kết nối không mất mát & bảo toàn phụ thuộc), các dạng chuẩn 1NF, 2NF, 3NF, BCNF, thuật toán phân rã BCNF, tổng hợp 3NF (Bernstein) và đánh đổi thực tế.",
  "theory": [
    {
      "heading": "1. Các bất thường (Anomalies) & Tiêu chuẩn phân rã tốt",
      "points": [
        "<strong>Ba bất thường kinh điển:</strong> <em>Dư thừa</em> (lưu lặp cùng một thông tin ở nhiều dòng), <em>Bất thường cập nhật</em> (sửa thiếu dòng gây mâu thuẫn dữ liệu), và <em>Bất thường xóa</em> (xóa dòng cuối cùng vô tình làm mất thông tin độc lập). Chuẩn hóa giúp ghi sạch nhưng đánh đổi tăng chi phí đọc (nhiều phép <code>JOIN</code>).",
        "<strong>Phân rã quan hệ:</strong> Tách <code>R</code> thành <code>R₁, R₂</code> sao cho <code>R₁ ∪ R₂ = R</code> và <code>R₁ ∩ R₂ ≠ ∅</code> để có thể ghép lại.",
        "<strong>Tiêu chuẩn 1 — Kết nối không mất mát (Lossless join, BẮT BUỘC):</strong> Không sinh ra bộ giả (<em>spurious tuples</em>). Luôn có <code>R ⊆ R₁ ⋈ R₂</code>; 'mất mát' là mất độ chính xác thông tin do sinh dòng rác chứ không phải mất dòng gốc. Với 2 bảng, điều kiện cần và đủ là: <code>R₁ ∩ R₂ → R₁</code> <strong>hoặc</strong> <code>R₁ ∩ R₂ → R₂</code> (phần giao là siêu khóa của ít nhất một bảng con).",
        "<strong>Tiêu chuẩn 2 — Bảo toàn phụ thuộc (Dependency preservation):</strong> Hợp các tập FD chiếu <code>(F₁ ∪ F₂)⁺ = F⁺</code>. Nếu mất FD thì hệ thống phải <code>JOIN</code> bảng mỗi khi ghi để kiểm tra ràng buộc."
      ],
      "example": "Bảng <code>NV_Phong(MaNV, TenNV, MaPB, TenPB)</code> lặp <code>TenPB</code> nhiều lần. Tách thành <code>NhanVien(MaNV, TenNV, MaPB)</code> và <code>PhongBan(MaPB, TenPB)</code> có phần giao <code>MaPB</code> là khóa của <code>PhongBan</code> ⇒ vừa không mất mát, vừa bảo toàn mọi FD."
    },
    {
      "heading": "2. Quan hệ bao hàm, Dạng chuẩn 1 (1NF) & Dạng chuẩn 2 (2NF)",
      "points": [
        "<strong>Hệ thống phân cấp:</strong> <code>BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF</code>. Đạt dạng chuẩn cao hơn thì đương nhiên đạt mọi dạng chuẩn thấp hơn.",
        "<strong>Dạng chuẩn 1 (1NF):</strong> Mọi miền giá trị đều <em>nguyên tử</em>, mỗi ô chỉ chứa 1 giá trị đơn. Đây là dạng chuẩn duy nhất phụ thuộc ngữ nghĩa nghiệp vụ, không quyết định chỉ bằng FD. Thuộc tính phức hợp thì tách cột; thuộc tính đa trị thì tách bảng con (không thêm cột <code>SDT1, SDT2</code>). Lưu ý: kiểu <code>JSON</code>/<code>ARRAY</code> là phá vỡ 1NF có chủ ý.",
        "<strong>Dạng chuẩn 2 (2NF):</strong> Đạt 1NF và <strong>không có phụ thuộc bộ phận</strong> — không tồn tại thuộc tính không khóa nào phụ thuộc vào tập con thực sự của một khóa dự bị. Nếu mọi khóa dự bị chỉ gồm <strong>1 thuộc tính</strong> thì quan hệ tự động đạt 2NF.",
        "<strong>Cách sửa vi phạm 2NF:</strong> Nếu <code>X → Y</code> là phụ thuộc bộ phận, tách <code>X ∪ Y</code> ra bảng mới và xóa <code>Y</code> khỏi bảng gốc (giữ lại <code>X</code>)."
      ],
      "example": "Bảng <code>ChiTietHD(MaHD, MaSP, TenSP, SoLuong)</code> có khóa <code>{MaHD, MaSP}</code> nhưng <code>MaSP → TenSP</code> là phụ thuộc bộ phận (vi phạm 2NF). Tách thành <code>SanPham(MaSP, TenSP)</code> và <code>ChiTietHD(MaHD, MaSP, SoLuong)</code>."
    },
    {
      "heading": "3. Dạng chuẩn 3 (3NF)",
      "points": [
        "<strong>Phát biểu cổ điển:</strong> Đạt 2NF và không có <strong>phụ thuộc bắc cầu</strong> của thuộc tính không khóa vào khóa dự bị. Cụ thể, vi phạm khi tồn tại <code>A → B → C</code> thỏa đủ 4 điều kiện: <code>A → B</code>, <code>B → C</code>, <code>B ↛ A</code>, và <code>C ∉ A ∪ B</code> (với <code>A</code> là khóa, <code>C</code> là thuộc tính không khóa).",
        "<strong>Phát biểu hiện đại (tương đương & dễ dùng):</strong> Với mọi FD không tầm thường <code>X → A</code>, hoặc <code>X</code> là <strong>siêu khóa</strong>, hoặc <code>A</code> là <strong>thuộc tính khóa (prime)</strong>.",
        "<strong>Ý nghĩa:</strong> 3NF đảm bảo mọi thuộc tính không khóa chỉ phụ thuộc trực tiếp vào khóa, toàn bộ khóa, và không gì ngoài khóa."
      ],
      "example": "Bảng <code>SinhVien(MaSV, TenSV, MaLop, TenLop)</code> có khóa <code>MaSV</code> (đạt 2NF) nhưng có <code>MaSV → MaLop → TenLop</code> (<code>MaLop ↛ MaSV</code>, <code>TenLop</code> không khóa) ⇒ vi phạm 3NF. Tách thành <code>SinhVien(MaSV, TenSV, MaLop)</code> và <code>Lop(MaLop, TenLop)</code>."
    },
    {
      "heading": "4. Dạng chuẩn Boyce-Codd (BCNF)",
      "points": [
        "<strong>Định nghĩa:</strong> Quan hệ đạt BCNF nếu với mọi FD không tầm thường <code>X → Y</code>, vế trái <code>X</code> <strong>bắt buộc phải là siêu khóa</strong> (loại bỏ ngoại lệ 'vế phải là thuộc tính khóa' của 3NF).",
        "<strong>Khi nào 3NF khác BCNF?</strong> Chỉ khi quan hệ có <strong>các khóa dự bị chồng lấp</strong> (có thuộc tính chung) và tồn tại FD từ một tập không phải siêu khóa sang một thuộc tính khóa. Nếu chỉ có 1 khóa hoặc các khóa rời nhau hoàn toàn thì <code>3NF ≡ BCNF</code>.",
        "<strong>Trường hợp luôn đạt BCNF:</strong> Quan hệ chỉ có 2 thuộc tính, hoặc quan hệ mà mọi thuộc tính nằm trong khóa duy nhất (không có FD không tầm thường nào) luôn ở BCNF."
      ],
      "example": "Bảng <code>DangKy(MaSV, MonHoc, GiangVien)</code> với <code>{MaSV, MonHoc} → GiangVien</code> và <code>GiangVien → MonHoc</code> có 2 khóa chồng lấp là <code>{MaSV, MonHoc}</code> và <code>{MaSV, GiangVien}</code>. Bảng đạt 3NF (vì <code>MonHoc</code> là thuộc tính khóa) nhưng vi phạm BCNF (vì <code>GiangVien</code> không phải siêu khóa)."
    },
    {
      "heading": "5. Thuật toán phân rã BCNF & Tổng hợp 3NF (Bernstein)",
      "points": [
        "<strong>Phân rã BCNF (đệ quy):</strong> Tìm FD vi phạm <code>X → Y</code> (<code>X</code> không phải siêu khóa), tách <code>R</code> thành <code>R₁ = {X}⁺</code> và <code>R₂ = X ∪ (R \\ {X}⁺)</code>. Sau đó <strong>chiếu tập FD</strong> xuống từng bảng con (chú ý có thể xuất hiện FD mới) và tiếp tục đệ quy. Tính chất: <strong>LUÔN không mất mát</strong>, nhưng <strong>CÓ THỂ mất phụ thuộc hàm</strong>.",
        "<strong>Tổng hợp 3NF (Bernstein):</strong> (1) Tìm phủ tối thiểu <code>G</code>; (2) Mỗi nhóm FD có cùng vế trái <code>X → A₁...Aₖ</code> tạo một bảng <code>XA₁...Aₖ</code>; (3) Nếu chưa có bảng nào là <strong>siêu khóa của <code>R</code></strong> (kiểm tra <code>{Rᵢ}⁺ = R</code>, không nhầm với chứa đủ thuộc tính) thì thêm 1 bảng là khóa dự bị của <code>R</code>; (4) Xóa bảng là tập con của bảng khác.",
        "<strong>Ưu điểm vượt trội của Bernstein:</strong> Thuật toán tổng hợp 3NF <strong>LUÔN đảm bảo cả hai</strong> tiêu chuẩn vàng: kết nối không mất mát VÀ bảo toàn phụ thuộc hàm."
      ],
      "example": "Với <code>R(MaSV, MonHoc, GiangVien)</code>, phân rã BCNF theo <code>GiangVien → MonHoc</code> cho <code>R₁(GiangVien, MonHoc)</code> và <code>R₂(GiangVien, MaSV)</code> — không mất mát nhưng làm mất FD <code>{MaSV, MonHoc} → GiangVien</code>."
    },
    {
      "heading": "6. Đánh đổi 3NF vs BCNF & Phi chuẩn hóa thực tế",
      "points": [
        "<strong>Khi nào dừng ở 3NF?</strong> Khi phân rã lên BCNF làm mất một FD nghiệp vụ quan trọng (buộc phải <code>JOIN</code> bảng mỗi khi thêm/sửa để kiểm tra), thiết kế thực tế thường chấp nhận dừng ở 3NF để bảo toàn phụ thuộc.",
        "<strong>Phi chuẩn hóa có chủ ý (Denormalization):</strong> Trong các hệ thống đọc nhiều (báo cáo, thống kê, thương mại điện tử), người thiết kế có thể chủ động gộp bảng hoặc lưu thêm cột tổng hợp để giảm phép <code>JOIN</code>.",
        "<strong>Quy tắc triển khai:</strong> Luôn chuẩn hóa trước để thiết kế sạch và không sót ràng buộc; chỉ phi chuẩn hóa có kiểm soát ở điểm nghẽn hiệu năng và dùng <code>TRIGGER</code> hoặc logic ứng dụng để duy trì nhất quán khi ghi."
      ],
      "example": "Trang bán hàng lưu sẵn cột <code>TongTien</code> trong bảng <code>HoaDon</code> (dư thừa so với bảng <code>ChiTietHD</code>) để hiển thị danh sách đơn hàng tức thì mà không phải <code>JOIN</code> và tính <code>SUM</code> lại mỗi lần tải trang."
    }
  ],
  "questions": [
    {
      "id": "ch6_q1",
      "q": "Bất thường xóa (Deletion Anomaly) xảy ra trong trường hợp nào sau đây?",
      "options": [
        "Khi xóa một dòng dữ liệu cuối cùng về một thực thể phụ, ta vô tình làm mất luôn thông tin độc lập về thực thể khác",
        "Khi lệnh DELETE chạy chậm vì bảng không có chỉ mục",
        "Khi hệ quản trị CSDL từ chối xóa dòng do có khóa ngoại tham chiếu",
        "Khi người dùng quên mệnh đề WHERE trong lệnh DELETE"
      ],
      "answer": 0,
      "explain": "Ví dụ nếu lưu cả thông tin sinh viên và tên khoa trong cùng 1 bảng, khi xóa sinh viên cuối cùng của một khoa thì thông tin về khoa đó cũng bị mất sạch."
    },
    {
      "id": "ch6_q2",
      "q": "Bất thường cập nhật (Update Anomaly) có nguyên nhân trực tiếp từ đâu?",
      "options": [
        "Bảng không có cột ngày cập nhật (updated_at)",
        "Bảng bị tách thành quá nhiều bảng con",
        "Khóa chính của bảng là chuỗi ký tự thay vì số nguyên",
        "Một sự kiện/thông tin duy nhất bị lưu lặp lại ở nhiều dòng; nếu sửa không đồng bộ hết các dòng sẽ gây mâu thuẫn dữ liệu"
      ],
      "answer": 3,
      "explain": "Do dư thừa dữ liệu (lưu cùng một sự kiện ở nhiều dòng), khi cập nhật mà chỉ sửa một phần các dòng sẽ tạo ra dữ liệu mâu thuẫn."
    },
    {
      "id": "ch6_q3",
      "q": "Về mặt hiệu năng hệ thống, quá trình chuẩn hóa CSDL thực chất là sự đánh đổi như thế nào?",
      "options": [
        "Giảm cả chi phí đọc lẫn chi phí ghi",
        "Tăng dư thừa để tăng tốc độ ghi",
        "Đánh đổi chi phí ghi sạch và nhất quán lấy chi phí đọc (tăng số phép nối JOIN khi truy vấn)",
        "Chỉ làm giảm dung lượng ổ cứng, không ảnh hưởng tốc độ truy vấn"
      ],
      "answer": 2,
      "explain": "Chuẩn hóa tách bảng lớn thành các bảng nhỏ giúp thao tác ghi (INSERT/UPDATE/DELETE) sạch, tránh dị thường, nhưng truy vấn đọc dữ liệu tổng hợp sẽ cần nhiều phép JOIN hơn."
    },
    {
      "id": "ch6_q4",
      "q": "Khi phân rã một lược đồ quan hệ R thành hai lược đồ con S và T, điều kiện tối thiểu nào về tập thuộc tính phải thỏa mãn?",
      "options": [
        "S ∪ T = R và S ∩ T = ∅",
        "|S| = |T|",
        "S ⊂ T và T = R",
        "S ∪ T = R và S ∩ T ≠ ∅"
      ],
      "answer": 3,
      "explain": "Hợp các thuộc tính phải bằng đúng R (không mất cột) và phần giao S ∩ T phải khác rỗng để có thuộc tính chung kết nối lại."
    },
    {
      "id": "ch6_q5",
      "q": "Trong hai tiêu chuẩn đánh giá một phép phân rã tốt, tiêu chuẩn nào là BẮT BUỘC tuyệt đối không bao giờ được vi phạm?",
      "options": [
        "Kết nối không mất mát thông tin (Lossless join)",
        "Bảo toàn phụ thuộc hàm (Dependency preservation)",
        "Mọi bảng con chỉ được có tối đa 3 cột",
        "Số lượng bảng con không vượt quá 2"
      ],
      "answer": 0,
      "explain": "Kết nối không mất mát là bắt buộc vì nếu mất mát, dữ liệu nối lại sẽ sinh bộ giả và không bao giờ khôi phục được dữ liệu gốc. Bảo toàn phụ thuộc đôi khi có thể đánh đổi khi lên BCNF."
    },
    {
      "id": "ch6_q6",
      "q": "Trong khái niệm 'phân rã mất mát' (Lossy join), từ 'mất mát' thực chất mang ý nghĩa gì?",
      "options": [
        "Bị mất một số dòng dữ liệu gốc khi thực hiện phép nối tự nhiên R₁ ⋈ R₂",
        "Bị mất một số cột thuộc tính của bảng gốc",
        "Sinh thêm các bộ giả (spurious tuples) làm mất độ chính xác thông tin — vì thực tế luôn có R ⊆ R₁ ⋈ R₂",
        "Mất khóa chính của bảng gốc"
      ],
      "answer": 2,
      "explain": "Phép chiếu rồi nối lại luôn chứa toàn bộ các bộ gốc (R ⊆ R₁ ⋈ R₂), không bao giờ mất dòng gốc; 'mất mát' nghĩa là mất thông tin thật do bị trộn lẫn thêm các bộ giả."
    },
    {
      "id": "ch6_q7",
      "q": "Định lý kiểm tra phép phân rã R thành 2 bảng con R₁ và R₂ có kết nối không mất mát là gì?",
      "options": [
        "R₁ ∩ R₂ = ∅",
        "R₁ ∪ R₂ phải là siêu khóa của R",
        "R₁ ∩ R₂ → R₁ VÀ R₁ ∩ R₂ → R₂",
        "R₁ ∩ R₂ → R₁ HOẶC R₁ ∩ R₂ → R₂ (suy diễn từ F)"
      ],
      "answer": 3,
      "explain": "Phân rã thành 2 bảng (R₁, R₂) là không mất mát khi và chỉ khi phần giao R₁ ∩ R₂ là siêu khóa của ít nhất một trong hai bảng con (R₁ ∩ R₂ → R₁ hoặc R₁ ∩ R₂ → R₂)."
    },
    {
      "id": "ch6_q8",
      "q": "Khi nào một phép phân rã R thành (R₁, R₂, ..., Rₖ) được gọi là bảo toàn phụ thuộc hàm (Dependency preserving)?",
      "options": [
        "Khi (F₁ ∪ F₂ ∪ ... ∪ Fₖ)⁺ = F⁺, trong đó Fᵢ là phép chiếu của F xuống Rᵢ",
        "Khi mọi FD trong F đều xuất hiện nguyên vẹn trong ít nhất một bảng con Rᵢ",
        "Khi không có bảng con nào chứa thuộc tính chung",
        "Khi mọi bảng con đều đạt BCNF"
      ],
      "answer": 0,
      "explain": "Không nhất thiết mọi FD gốc phải nằm nguyên vẹn trong 1 bảng con; chỉ cần hợp các tập FD chiếu (F₁ ∪ ... ∪ Fₖ) tương đương với tập F gốc (có cùng bao đóng)."
    },
    {
      "id": "ch6_q9",
      "q": "Hậu quả thực tế khi một phép phân rã KHÔNG bảo toàn phụ thuộc hàm là gì?",
      "options": [
        "Không thể khôi phục dữ liệu gốc bằng phép JOIN",
        "Tất cả khóa ngoại đều bị vô hiệu hóa",
        "Các câu lệnh SELECT không chạy được nữa",
        "Hệ thống không thể kiểm tra ràng buộc bị mất trên từng bảng riêng lẻ mà phải thực hiện JOIN nhiều bảng mỗi khi ghi dữ liệu"
      ],
      "answer": 3,
      "explain": "Nếu một FD bị mất sau khi tách bảng, để đảm bảo dữ liệu không vi phạm FD đó mỗi lần INSERT/UPDATE, hệ thống buộc phải JOIN các bảng con lại rất tốn kém."
    },
    {
      "id": "ch6_q10",
      "q": "Cho R(A, B, C) với F = {A → B}. Phép phân rã R thành R₁(A, B) và R₂(B, C) có tính chất nào?",
      "options": [
        "Mất mát thông tin (Lossy), vì phần giao B không xác định được R₁ hay R₂",
        "Kết nối không mất mát vì phần giao là B",
        "Không mất mát và đạt BCNF",
        "Không xác định được vì thiếu dữ liệu mẫu"
      ],
      "answer": 0,
      "explain": "R₁ ∩ R₂ = {B}. Với F = {A → B}, ta có {B}⁺ = {B}, không chứa R₁ = {A, B} cũng không chứa R₂ = {B, C} ⇒ phân rã bị mất mát (sinh bộ giả)."
    },
    {
      "id": "ch6_q11",
      "q": "Cho R(A, B, C, D) với F = {A → B, B → C, C → D}. Xét phép phân rã R thành R₁(A, B, C) và R₂(C, D). Phát biểu nào đúng?",
      "options": [
        "Mất mát thông tin vì C không phải khóa của R₁",
        "Không hợp lệ vì R₁ ∩ R₂ chỉ có 1 thuộc tính",
        "Mất mát thông tin vì không bảo toàn A → D",
        "Kết nối không mất mát vì phần giao {C} thỏa C → CD (là siêu khóa của R₂)"
      ],
      "answer": 3,
      "explain": "R₁ ∩ R₂ = {C}. Tính {C}⁺ = {C, D} = R₂ ⇒ C → R₂. Do đó phép phân rã kết nối không mất mát."
    },
    {
      "id": "ch6_q12",
      "q": "Cho R(A, B, C, D) với F = {AB → C, C → D}. Phép phân rã nào sau đây là KẾT NỐI KHÔNG MẤT MÁT?",
      "options": [
        "R₁(A, B, C) và R₂(A, D)",
        "R₁(A, B, D) và R₂(B, C)",
        "R₁(A, B, C) và R₂(C, D)",
        "R₁(A, C) và R₂(B, D)"
      ],
      "answer": 2,
      "explain": "Với R₁(A, B, C) và R₂(C, D), phần giao là {C} và có {C}⁺ = {C, D} = R₂ ⇒ không mất mát. Các phương án khác có phần giao không là siêu khóa của bảng con nào (hoặc rỗng)."
    },
    {
      "id": "ch6_q13",
      "q": "Cho R(A, B, C) với F = {A → B, A → C}. Phân rã thành R₁(A, B) và R₂(A, C) có kết nối không mất mát và bảo toàn phụ thuộc không?",
      "options": [
        "Có không mất mát, nhưng mất phụ thuộc",
        "Mất mát thông tin, nhưng bảo toàn phụ thuộc",
        "Vừa kết nối không mất mát, vừa bảo toàn phụ thuộc",
        "Vừa mất mát, vừa mất phụ thuộc"
      ],
      "answer": 2,
      "explain": "R₁ ∩ R₂ = {A}. Có A → B ⇒ A → R₁ (không mất mát). Chiếu FD cho F₁ = {A → B} và F₂ = {A → C} ⇒ F₁ ∪ F₂ = F (bảo toàn phụ thuộc)."
    },
    {
      "id": "ch6_q14",
      "q": "Cho R(A, B, C) với F = {A → B, B → C, C → A}. Xét phân rã R₁(A, B) và R₂(B, C). Phép phân rã này có bảo toàn phụ thuộc không?",
      "options": [
        "Có, vì F₁ = {A → B, B → A} và F₂ = {B → C, C → B}, từ đó suy ra được C → A qua bắc cầu C → B → A",
        "Không, vì FD C → A không nằm trọn trong R₁ hay R₂",
        "Không, vì phân rã này bị mất mát thông tin",
        "Chỉ bảo toàn khi thêm bảng R₃(A, C)"
      ],
      "answer": 0,
      "explain": "Khi chiếu F xuống R₁(A, B) ta thu được {A → B, B → A}; xuống R₂(B, C) thu được {B → C, C → B}. Từ C → B và B → A suy ra C → A ⇒ (F₁ ∪ F₂)⁺ = F⁺ (bảo toàn phụ thuộc!)."
    },
    {
      "id": "ch6_q15",
      "q": "Cho R(MaSV, MonHoc, GiangVien) với F = {(MaSV, MonHoc) → GiangVien, GiangVien → MonHoc}. Phân rã thành R₁(GiangVien, MonHoc) và R₂(GiangVien, MaSV) có tính chất nào?",
      "options": [
        "Không mất mát và bảo toàn phụ thuộc",
        "Mất mát thông tin và không bảo toàn phụ thuộc",
        "Không mất mát nhưng KHÔNG bảo toàn phụ thuộc",
        "Mất mát thông tin nhưng bảo toàn phụ thuộc"
      ],
      "answer": 2,
      "explain": "R₁ ∩ R₂ = {GiangVien} và GiangVien → MonHoc ⇒ GiangVien → R₁ (không mất mát). Tuy nhiên F₁ = {GiangVien → MonHoc}, F₂ = ∅ không suy ra được (MaSV, MonHoc) → GiangVien ⇒ mất phụ thuộc."
    },
    {
      "id": "ch6_q16",
      "q": "Mối quan hệ bao hàm chính xác giữa các dạng chuẩn 1NF, 2NF, 3NF và BCNF là gì?",
      "options": [
        "1NF ⊂ 2NF ⊂ 3NF ⊂ BCNF",
        "BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF",
        "BCNF ⊂ 2NF ⊂ 3NF ⊂ 1NF",
        "3NF ⊂ BCNF ⊂ 2NF ⊂ 1NF"
      ],
      "answer": 1,
      "explain": "BCNF là chặt nhất: mọi quan hệ đạt BCNF đều đạt 3NF, mọi 3NF đều đạt 2NF, mọi 2NF đều đạt 1NF (BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF)."
    },
    {
      "id": "ch6_q17",
      "q": "Dạng chuẩn nào là dạng chuẩn DUY NHẤT không thể kiểm tra chỉ bằng tập phụ thuộc hàm mà phải dựa vào tính nguyên tử theo ngữ nghĩa nghiệp vụ?",
      "options": [
        "1NF",
        "2NF",
        "3NF",
        "BCNF"
      ],
      "answer": 0,
      "explain": "1NF yêu cầu miền giá trị nguyên tử (mỗi ô 1 giá trị đơn), phụ thuộc cách nghiệp vụ định nghĩa đơn vị dữ liệu (ví dụ DiaChi có cần tách thành SoNha, Quan, ThanhPho hay không)."
    },
    {
      "id": "ch6_q18",
      "q": "Bảng NhanVien(MaNV, HoTen, DanhSachSDT) có ô DanhSachSDT chứa '0901..., 0912...'. Cách xử lý chuẩn nhất để đưa về 1NF là gì?",
      "options": [
        "Thêm cố định các cột SDT1, SDT2, SDT3 vào bảng NhanVien",
        "Chuyển kiểu cột DanhSachSDT sang TEXT dài hơn",
        "Tách thành bảng con NhanVien_SDT(MaNV, SDT) với khóa chính (MaNV, SDT)",
        "Xóa bớt chỉ giữ lại 1 số điện thoại duy nhất"
      ],
      "answer": 2,
      "explain": "Thêm cột SDT1, SDT2 gây giới hạn số lượng và nhiều giá trị NULL. Cách chuẩn để xử lý thuộc tính đa trị là tách ra bảng con."
    },
    {
      "id": "ch6_q19",
      "q": "Việc sử dụng kiểu dữ liệu JSON hoặc ARRAY để lưu danh sách giá trị trong một cột của PostgreSQL/MySQL hiện đại được nhìn nhận như thế nào theo lý thuyết chuẩn hóa?",
      "options": [
        "Hoàn toàn tuân thủ 1NF vì hệ quản trị CSDL hỗ trợ sẵn",
        "Tự động đưa bảng đạt BCNF",
        "Là sự phá vỡ 1NF có chủ ý để đổi lấy tính linh hoạt cho dữ liệu bán cấu trúc",
        "Chỉ vi phạm 3NF chứ không vi phạm 1NF"
      ],
      "answer": 2,
      "explain": "Cột JSON/ARRAY chứa nhiều giá trị trong 1 ô là phá vỡ tính nguyên tử của 1NF một cách có chủ đích khi ưu tiên độ linh hoạt hơn chuẩn quan hệ thuần túy."
    },
    {
      "id": "ch6_q20",
      "q": "Một lược đồ quan hệ đạt 1NF sẽ vi phạm dạng chuẩn 2 (2NF) khi nào?",
      "options": [
        "Khi có một thuộc tính không khóa phụ thuộc hàm vào tập con thực sự của một khóa dự bị",
        "Khi có một thuộc tính khóa phụ thuộc hàm vào một khóa dự bị khác",
        "Khi bảng có nhiều hơn một khóa dự bị",
        "Khi khóa chính có 2 thuộc tính trở lên"
      ],
      "answer": 0,
      "explain": "Vi phạm 2NF xảy ra khi tồn tại phụ thuộc bộ phận (partial dependency): X → A với A là thuộc tính không khóa và X là tập con thực sự (X ⊂ K) của một khóa dự bị K."
    },
    {
      "id": "ch6_q21",
      "q": "Điều kiện nào sau đây ĐẢM BẢO một bảng đạt 1NF chắc chắn tự động đạt 2NF?",
      "options": [
        "Bảng không có khóa ngoại",
        "Tất cả các cột đều có ràng buộc NOT NULL",
        "Bảng chỉ có duy nhất 1 thuộc tính không khóa",
        "Mọi khóa dự bị của bảng đều chỉ gồm đúng 1 thuộc tính"
      ],
      "answer": 3,
      "explain": "Nếu mọi khóa dự bị K đều có |K| = 1 thì không tồn tại tập con thực sự khác rỗng của K ⇒ không thể có phụ thuộc bộ phận ⇒ tự động đạt 2NF."
    },
    {
      "id": "ch6_q22",
      "q": "Bảng PhanCong(MaNV, MaDA, SoGio, TenDA) có khóa dự bị duy nhất là {MaNV, MaDA} và tập FD {MaNV, MaDA → SoGio; MaDA → TenDA}. Bảng này vi phạm dạng chuẩn nào đầu tiên?",
      "options": [
        "1NF",
        "2NF",
        "3NF (nhưng đạt 2NF)",
        "BCNF (nhưng đạt 3NF)"
      ],
      "answer": 1,
      "explain": "TenDA là thuộc tính không khóa nhưng phụ thuộc vào MaDA — là tập con thực sự của khóa {MaNV, MaDA}. Đây là phụ thuộc bộ phận nên vi phạm 2NF."
    },
    {
      "id": "ch6_q23",
      "q": "Để khử vi phạm 2NF trong bảng PhanCong(MaNV, MaDA, SoGio, TenDA) có MaDA → TenDA, cách tách nào đúng?",
      "options": [
        "PhanCong(MaNV, MaDA, SoGio) và DuAn(MaDA, TenDA)",
        "PhanCong(MaNV, SoGio) và DuAn(MaDA, TenDA)",
        "PhanCong(MaNV, TenDA) và DuAn(MaDA, SoGio)",
        "Không cần tách, chỉ cần đổi khóa chính thành MaDA"
      ],
      "answer": 0,
      "explain": "Tách X ∪ Y = (MaDA, TenDA) thành bảng mới và giữ lại X = MaDA trong bảng gốc để kết nối không mất mát."
    },
    {
      "id": "ch6_q24",
      "q": "Cho R(A, B, C, D) với F = {AB → C, A → D}. Dạng chuẩn cao nhất của R (giả sử đã đạt 1NF) là gì?",
      "options": [
        "1NF",
        "2NF",
        "3NF",
        "BCNF"
      ],
      "answer": 0,
      "explain": "Khóa dự bị duy nhất của R là AB (L={A,B}, R={C,D}). Thuộc tính không khóa D phụ thuộc vào A ⊂ AB (phụ thuộc bộ phận) ⇒ vi phạm 2NF ⇒ dạng chuẩn cao nhất là 1NF."
    },
    {
      "id": "ch6_q25",
      "q": "Cho R(A, B, C, D) với khóa dự bị duy nhất {A, B} và F = {AB → C, AB → D}. Nếu không còn FD nào khác, R đạt dạng chuẩn cao nhất nào?",
      "options": [
        "Chỉ đạt 1NF",
        "Chỉ đạt 2NF",
        "Chỉ đạt 3NF",
        "Đạt BCNF"
      ],
      "answer": 3,
      "explain": "Mọi FD không tầm thường đều có vế trái là AB (chính là siêu khóa duy nhất) ⇒ đạt BCNF (do đó cũng đạt 3NF, 2NF, 1NF)."
    },
    {
      "id": "ch6_q26",
      "q": "Giả sử R(A, B, C, D) có 2 khóa dự bị là {A, B} và {C, D}, cùng FD A → C. Phụ thuộc A → C có vi phạm 2NF không?",
      "options": [
        "Không, vì vế phải C là thuộc tính khóa (prime, thuộc khóa {C, D}), nên không phải phụ thuộc bộ phận của thuộc tính không khóa",
        "Có, vì A là tập con thực sự của khóa {A, B}",
        "Có, vì C không phải siêu khóa",
        "Không, vì 2NF cho phép mọi phụ thuộc bộ phận"
      ],
      "answer": 0,
      "explain": "Phụ thuộc bộ phận vi phạm 2NF chỉ xét khi vế phải là thuộc tính KHÔNG KHÓA. Ở đây C là thuộc tính khóa (nằm trong khóa {C, D}) nên A → C không vi phạm 2NF (cũng không vi phạm 3NF, nhưng vi phạm BCNF)."
    },
    {
      "id": "ch6_q27",
      "q": "Theo phát biểu hiện đại, lược đồ quan hệ R đạt dạng chuẩn 3 (3NF) khi và chỉ khi với mọi FD không tầm thường X → A:",
      "options": [
        "X là siêu khóa VÀ A là thuộc tính khóa",
        "X chứa ít nhất 1 thuộc tính khóa",
        "X là khóa chính HOẶC A là thuộc tính không khóa",
        "X là siêu khóa HOẶC A là thuộc tính khóa (prime)"
      ],
      "answer": 3,
      "explain": "Định nghĩa hiện đại của 3NF: với mọi FD không tầm thường X → A, hoặc X là siêu khóa, hoặc A là thuộc tính khóa (nằm trong ít nhất một khóa dự bị)."
    },
    {
      "id": "ch6_q28",
      "q": "Theo phát biểu cổ điển, phụ thuộc bắc cầu A → B → C (với A là khóa, C không khóa) vi phạm 3NF phải thỏa đủ 4 điều kiện nào?",
      "options": [
        "A → B, B → C, B ↛ A, C ∉ A ∪ B",
        "A → B, B → C, B → A, C ∈ A ∪ B",
        "A → B, C → B, B ↛ A, C ∉ A",
        "B → A, B → C, A ↛ B, C ∉ B"
      ],
      "answer": 0,
      "explain": "Phụ thuộc bắc cầu thực sự yêu cầu: A → B, B → C, B ↛ A (tức B không phải khóa/siêu khóa) và C ∉ A ∪ B (không tầm thường)."
    },
    {
      "id": "ch6_q29",
      "q": "Tại sao trong định nghĩa phụ thuộc bắc cầu A → B → C cần điều kiện B ↛ A?",
      "options": [
        "Vì nếu B → A thì B cũng là một siêu khóa của quan hệ, nên B → C hoàn toàn hợp lệ và không vi phạm 3NF",
        "Vì nếu B → A thì A và B phải cùng kiểu dữ liệu",
        "Vì hệ tiên đề Armstrong cấm tồn tại đồng thời A → B và B → A",
        "Vì nếu B → A thì C sẽ trở thành khóa ngoại"
      ],
      "answer": 0,
      "explain": "Nếu A là khóa và B → A thì theo bắc cầu B → R (B là siêu khóa). Khi đó B → C có vế trái là siêu khóa nên không hề gây dư thừa hay vi phạm 3NF."
    },
    {
      "id": "ch6_q30",
      "q": "Bảng NhanVien(MaNV, TenNV, MaPB, TenPB, DiaChiPB) có khóa MaNV và F = {MaNV → TenNV, MaPB; MaPB → TenPB, DiaChiPB}. Bảng này đạt dạng chuẩn cao nhất nào?",
      "options": [
        "1NF",
        "2NF",
        "3NF",
        "BCNF"
      ],
      "answer": 1,
      "explain": "Khóa duy nhất chỉ có 1 thuộc tính (MaNV) ⇒ tự động đạt 2NF. Tuy nhiên MaPB → TenPB, DiaChiPB có vế trái MaPB không là siêu khóa và vế phải không phải prime ⇒ vi phạm 3NF. Dạng chuẩn cao nhất: 2NF."
    },
    {
      "id": "ch6_q31",
      "q": "Cho R(A, B, C, D) với F = {A → B, B → C, A → D}. Dạng chuẩn cao nhất của R là:",
      "options": [
        "1NF",
        "2NF",
        "3NF",
        "BCNF"
      ],
      "answer": 1,
      "explain": "Khóa duy nhất là A (1 thuộc tính ⇒ đạt 2NF). FD B → C có B không phải siêu khóa và C không phải thuộc tính khóa (phụ thuộc bắc cầu A → B → C) ⇒ vi phạm 3NF. Vậy cao nhất là 2NF."
    },
    {
      "id": "ch6_q32",
      "q": "Cho R(A, B, C, D) với F = {AB → C, C → D, D → A}. Dạng chuẩn cao nhất của R là:",
      "options": [
        "1NF",
        "2NF",
        "3NF",
        "BCNF"
      ],
      "answer": 2,
      "explain": "Các khóa dự bị của R là AB, BC, BD ⇒ mọi thuộc tính A, B, C, D đều là thuộc tính khóa (prime) ⇒ đạt 3NF. Nhưng C → D có C không là siêu khóa ({C}⁺ = {C, D, A} ≠ R) ⇒ vi phạm BCNF. Cao nhất là 3NF."
    },
    {
      "id": "ch6_q33",
      "q": "Nếu mọi thuộc tính của một lược đồ quan hệ R (đạt 1NF) đều là thuộc tính khóa (prime), ta có thể kết luận chắc chắn điều gì?",
      "options": [
        "R chắc chắn đạt BCNF",
        "R chỉ đạt tối đa 2NF",
        "R chắc chắn đạt ít nhất 3NF (nhưng chưa chắc đạt BCNF)",
        "R không có phụ thuộc hàm nào"
      ],
      "answer": 2,
      "explain": "Khi mọi thuộc tính đều là prime, điều kiện thứ hai của 3NF ('vế phải A là prime') luôn thỏa mãn với mọi FD ⇒ R chắc chắn đạt 3NF. Tuy nhiên vẫn có thể vi phạm BCNF nếu có vế trái không phải siêu khóa."
    },
    {
      "id": "ch6_q34",
      "q": "Định nghĩa chính xác của dạng chuẩn Boyce-Codd (BCNF) là gì?",
      "options": [
        "Với mọi FD không tầm thường X → Y, vế trái X phải là siêu khóa",
        "Với mọi FD X → Y (kể cả tầm thường), X phải là khóa chính",
        "Quan hệ chỉ có duy nhất 1 khóa dự bị",
        "Với mọi FD không tầm thường X → Y, X là siêu khóa hoặc Y là thuộc tính khóa"
      ],
      "answer": 0,
      "explain": "BCNF siết chặt 3NF bằng cách bỏ ngoại lệ 'vế phải là thuộc tính khóa': mọi FD không tầm thường X → Y đều buộc phải có X là siêu khóa."
    },
    {
      "id": "ch6_q35",
      "q": "3NF và BCNF chỉ có thể KHÁC NHAU trong tình huống nào?",
      "options": [
        "Khi bảng có ít hơn 3 thuộc tính",
        "Khi các khóa dự bị của bảng hoàn toàn rời nhau",
        "Khi bảng chỉ có duy nhất 1 khóa dự bị",
        "Khi bảng có ít nhất 2 khóa dự bị chồng lấp nhau (có thuộc tính chung)"
      ],
      "answer": 3,
      "explain": "Để một FD X → A đạt 3NF nhưng vi phạm BCNF, A phải là thuộc tính khóa còn X không phải siêu khóa — điều này chỉ xảy ra khi tồn tại các khóa dự bị chồng lấp (nhiều hơn 1 khóa và có giao khác rỗng, hoặc khóa phức hợp chồng lấp)."
    },
    {
      "id": "ch6_q36",
      "q": "Nếu một lược đồ quan hệ chỉ có DUY NHẤT 1 khóa dự bị và đã đạt 3NF, phát biểu nào sau đây đúng?",
      "options": [
        "Nó vẫn có thể vi phạm BCNF",
        "Nó chắc chắn đạt luôn BCNF (3NF ≡ BCNF)",
        "Nó chỉ đạt 2NF",
        "Cần kiểm tra thêm số dòng dữ liệu mới biết được"
      ],
      "answer": 1,
      "explain": "Khi chỉ có 1 khóa dự bị K, không thể tồn tại X → A (không tầm thường) với A ∈ K và X không là siêu khóa mà không tạo ra khóa khác chồng lấp (vì nếu X → A thì (K \\ {A}) ∪ X sẽ xác định K ⇒ siêu khóa khác). Do đó 3NF ≡ BCNF."
    },
    {
      "id": "ch6_q37",
      "q": "Một lược đồ quan hệ R chỉ gồm đúng 2 thuộc tính R(A, B) (đạt 1NF) luôn đạt dạng chuẩn cao nhất nào?",
      "options": [
        "Chỉ chắc chắn đạt 2NF",
        "Chỉ chắc chắn đạt 3NF",
        "Luôn đạt BCNF bất kể tập FD là gì",
        "Không thể xác định nếu không biết tập FD"
      ],
      "answer": 2,
      "explain": "Với 2 thuộc tính A, B, các FD không tầm thường duy nhất có thể có là A → B hoặc B → A. Nếu có A → B thì {A}⁺ = {A, B} = R nên A là siêu khóa; tương tự cho B → A. Do đó luôn đạt BCNF!"
    },
    {
      "id": "ch6_q38",
      "q": "Cho R(A, B, C) với F = {AB → C, C → B}. Dạng chuẩn cao nhất của R là gì?",
      "options": [
        "1NF",
        "2NF",
        "3NF",
        "BCNF"
      ],
      "answer": 2,
      "explain": "Các khóa dự bị là AB và AC (chồng lấp ở A). Mọi thuộc tính A, B, C đều là prime ⇒ đạt 3NF. Nhưng C → B có C không phải siêu khóa ({C}⁺ = {B, C} ≠ R) ⇒ vi phạm BCNF. Cao nhất là 3NF."
    },
    {
      "id": "ch6_q39",
      "q": "Cho R(A, B, C, D) với F = {A → BCD, B → ACD}. Dạng chuẩn cao nhất của R là gì?",
      "options": [
        "1NF",
        "2NF",
        "3NF (không đạt BCNF)",
        "BCNF"
      ],
      "answer": 3,
      "explain": "Các khóa dự bị là A và B (rời nhau). Mọi FD không tầm thường đều có vế trái là A hoặc B (đều là siêu khóa) ⇒ R đạt BCNF."
    },
    {
      "id": "ch6_q40",
      "q": "Cho R(A, B, C, D) không có phụ thuộc hàm không tầm thường nào (F = ∅). Dạng chuẩn cao nhất của R (đạt 1NF) là:",
      "options": [
        "1NF",
        "2NF",
        "3NF",
        "BCNF"
      ],
      "answer": 3,
      "explain": "Vì không tồn tại FD không tầm thường nào nên điều kiện BCNF ('với mọi FD không tầm thường X → Y, X là siêu khóa') thỏa mãn hiển nhiên ⇒ R đạt BCNF."
    },
    {
      "id": "ch6_q41",
      "q": "Cho R(A, B, C, D) với F = {AB → C, BC → D, CD → A, AD → B}. Dạng chuẩn cao nhất của R là:",
      "options": [
        "1NF",
        "2NF",
        "3NF (không đạt BCNF)",
        "BCNF"
      ],
      "answer": 3,
      "explain": "Kiểm tra bao đóng từng vế trái: {AB}⁺ = {A,B,C,D}, {BC}⁺ = {B,C,D,A}, {CD}⁺ = {C,D,A,B}, {AD}⁺ = {A,D,B,C}. Cả 4 vế trái đều là siêu khóa (cũng là 4 khóa dự bị) ⇒ R đạt BCNF!"
    },
    {
      "id": "ch6_q42",
      "q": "Trong thuật toán phân rã BCNF, khi phát hiện một FD vi phạm X → Y trên R (với X không là siêu khóa), ta tách R thành hai bảng con nào?",
      "options": [
        "R₁ = X ∪ Y và R₂ = R \\ Y",
        "R₁ = {X}⁺ và R₂ = X ∪ (R \\ {X}⁺)",
        "R₁ = X và R₂ = R \\ X",
        "R₁ = Y và R₂ = R \\ Y"
      ],
      "answer": 1,
      "explain": "Thuật toán chuẩn tách R thành R₁ = {X}⁺ (chứa toàn bộ bao đóng của X) và R₂ = X ∪ (R \\ {X}⁺), đảm bảo R₁ ∩ R₂ = X → R₁ nên luôn kết nối không mất mát."
    },
    {
      "id": "ch6_q43",
      "q": "Phát biểu nào ĐÚNG về tính chất của thuật toán phân rã BCNF?",
      "options": [
        "Luôn kết nối không mất mát và luôn bảo toàn phụ thuộc hàm",
        "Luôn kết nối không mất mát, nhưng có thể không bảo toàn phụ thuộc hàm",
        "Luôn bảo toàn phụ thuộc hàm, nhưng có thể bị mất mát thông tin",
        "Không cần chiếu lại tập FD xuống các bảng con sau mỗi bước tách"
      ],
      "answer": 1,
      "explain": "Phân rã BCNF luôn đảm bảo kết nối không mất mát (vì phần giao X xác định R₁ = {X}⁺), nhưng có thể làm mất FD; ngoài ra bắt buộc phải chiếu FD xuống bảng con ở mỗi bước đệ quy."
    },
    {
      "id": "ch6_q44",
      "q": "Áp dụng thuật toán phân rã BCNF cho R(A, B, C, D) với F = {A → B, B → C} (bắt đầu tách theo A → B). Kết quả cuối cùng là:",
      "options": [
        "R₁(A, B, C) và R₂(A, D)",
        "R₁(A, B), R₂(B, C) và R₃(A, D)",
        "R₁(A, B), R₂(B, C) và R₃(C, D)",
        "R₁(A, C), R₂(B, C) và R₃(A, D)"
      ],
      "answer": 1,
      "explain": "Bước 1 tách theo A → B: {A}⁺ = {A, B, C} ⇒ R₁(A, B, C) và R₂(A, D). R₂ đã đạt BCNF. Trên R₁(A, B, C) có {A → B, B → C}, khóa là A nên B → C vi phạm BCNF. Bước 2 tách R₁ theo B → C: {B}⁺ = {B, C} ⇒ R₁₁(B, C) và R₁₂(A, B). Kết quả: (A, B), (B, C), (A, D)."
    },
    {
      "id": "ch6_q45",
      "q": "Tại sao trong thuật toán phân rã BCNF, sau mỗi bước tách ta phải CHIẾU tập FD gốc xuống từng bảng con thay vì chỉ lấy các FD gốc nằm trọn trong bảng con đó?",
      "options": [
        "Để giảm số lượng bảng con sinh ra",
        "Vì một bảng con có thể thừa hưởng các FD bắc cầu 'đi vòng' qua thuộc tính đã bị tách ra, và FD mới đó có thể tiếp tục vi phạm BCNF trên bảng con",
        "Vì chiếu FD giúp bảng con tự động bảo toàn phụ thuộc",
        "Vì SQL yêu cầu mỗi bảng con phải có ít nhất 1 FD"
      ],
      "answer": 1,
      "explain": "Nếu không chiếu FD, ta có thể bỏ sót một FD bắc cầu tồn tại trên bảng con, dẫn đến dừng sớm khi bảng con thực chất vẫn vi phạm BCNF."
    },
    {
      "id": "ch6_q46",
      "q": "So sánh kết quả của thuật toán phân rã BCNF và thuật toán tổng hợp 3NF (Bernstein), khẳng định nào CHÍNH XÁC?",
      "options": [
        "Cả hai đều luôn không mất mát và luôn bảo toàn phụ thuộc",
        "BCNF luôn không mất mát (có thể mất FD); 3NF Bernstein luôn không mất mát VÀ luôn bảo toàn phụ thuộc",
        "3NF Bernstein luôn bảo toàn phụ thuộc nhưng có thể mất mát thông tin",
        "BCNF luôn cho ra ít bảng hơn 3NF Bernstein"
      ],
      "answer": 1,
      "explain": "Ưu điểm toán học lớn nhất của thuật toán tổng hợp 3NF (Bernstein) là luôn đảm bảo đồng thời cả kết nối không mất mát lẫn bảo toàn phụ thuộc hàm."
    },
    {
      "id": "ch6_q47",
      "q": "Trong bước 3 của thuật toán tổng hợp 3NF (Bernstein), làm thế nào để kiểm tra xem đã cần thêm một bảng chứa khóa dự bị của R hay chưa?",
      "options": [
        "Kiểm tra xem hợp thuộc tính của các bảng đã tạo có bằng R hay không",
        "Kiểm tra xem có bảng Rᵢ nào đã tạo là siêu khóa của R hay không (tức {Rᵢ}⁺ = R)",
        "Kiểm tra xem số lượng bảng đã tạo có lớn hơn số lượng FD hay không",
        "Luôn luôn thêm một bảng chứa khóa dự bị trong mọi trường hợp"
      ],
      "answer": 1,
      "explain": "Cần kiểm tra xem đã có bảng con Rᵢ nào thỏa {Rᵢ}⁺ = R (là siêu khóa của R) chưa — KHÔNG nhầm với việc hợp các bảng đã chứa đủ thuộc tính! Nếu chưa có siêu khóa thì mới thêm 1 bảng là khóa dự bị của R."
    },
    {
      "id": "ch6_q48",
      "q": "Áp dụng thuật toán tổng hợp 3NF (Bernstein) cho R(A, B, C, D, E) với phủ tối thiểu G = {A → B, C → D}. Tập các bảng kết quả là:",
      "options": [
        "R₁(A, B) và R₂(C, D)",
        "R₁(A, B), R₂(C, D) và R₃(E)",
        "R₁(A, B), R₂(C, D) và R₃(A, C, E)",
        "R₁(A, B, E) và R₂(C, D, E)"
      ],
      "answer": 2,
      "explain": "Bước 2 từ G tạo R₁(A, B) và R₂(C, D). Khóa duy nhất của R là ACE (L={A,C}, R={B,D}, N={E}). Chưa bảng nào là siêu khóa của R ⇒ Bước 3 thêm R₃(A, C, E). Bước 4 không có bảng nào là tập con bảng khác ⇒ {R₁(A,B), R₂(C,D), R₃(A,C,E)}."
    },
    {
      "id": "ch6_q49",
      "q": "Trong thực tế, khi gặp bảng như DangKy(MaSV, MonHoc, GiangVien) đạt 3NF nhưng tách lên BCNF sẽ làm mất FD nghiệp vụ (MaSV, MonHoc) → GiangVien, quyết định thiết kế hợp lý nhất thường là gì?",
      "options": [
        "Bắt buộc tách lên BCNF bằng mọi giá và bỏ qua ràng buộc nghiệp vụ",
        "Giữ nguyên ở 3NF để bảo toàn phụ thuộc hàm và tránh chi phí JOIN khi kiểm tra ràng buộc ghi",
        "Hạ xuống 1NF để dễ truy vấn",
        "Xóa cột GiangVien khỏi hệ thống"
      ],
      "answer": 1,
      "explain": "Khi BCNF xung đột với bảo toàn phụ thuộc, thực tế thường chấp nhận dừng ở 3NF để DBMS kiểm tra ràng buộc trực tiếp bằng UNIQUE/PRIMARY KEY mà không cần JOIN."
    },
    {
      "id": "ch6_q50",
      "q": "Phi chuẩn hóa có chủ ý (Denormalization) thường được áp dụng khi nào và đi kèm yêu cầu gì?",
      "options": [
        "Áp dụng ngay từ đầu để khỏi phải tìm khóa và phụ thuộc hàm",
        "Áp dụng khi hệ thống có lượng đọc/báo cáo rất lớn cần giảm JOIN, và phải có cơ chế (trigger/mã ứng dụng) giữ nhất quán dữ liệu khi ghi",
        "Áp dụng khi muốn giảm tối đa dung lượng lưu trữ trên đĩa",
        "Áp dụng để loại bỏ hoàn toàn các bất thường cập nhật và xóa"
      ],
      "answer": 1,
      "explain": "Phi chuẩn hóa có chủ ý chấp nhận một mức dư thừa có kiểm soát để tăng tốc độ đọc (giảm JOIN), đổi lại phải quản lý chặt tính nhất quán khi ghi bằng trigger hoặc logic ứng dụng."
    }
  ]
});
