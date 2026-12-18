window.CSDL_DIAGRAMS = {
  /* =========================================================
     CHƯƠNG 1: KIẾN TRÚC 3 MỨC & KIẾN TRÚC DBMS
     ========================================================= */
  ch1_three_level: {
    title: "Kiến trúc trừu tượng 3 mức ANSI-SPARC & Độc lập dữ liệu",
    svg: `<svg viewBox="0 0 720 330" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <defs>
        <marker id="arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Mức Ngoài -->
      <rect x="20" y="14" width="490" height="72" rx="12" class="svg-zone-blue"/>
      <text x="36" y="34" class="svg-label-sm svg-accent-blue">1. MỨC NGOÀI (External Level — Khung nhìn người dùng)</text>
      <rect x="42" y="44" width="132" height="32" rx="7" class="svg-box"/>
      <text x="108" y="64" text-anchor="middle" class="svg-text-sm">View 1: Sinh viên</text>
      <rect x="198" y="44" width="132" height="32" rx="7" class="svg-box"/>
      <text x="264" y="64" text-anchor="middle" class="svg-text-sm">View 2: Giảng viên</text>
      <rect x="354" y="44" width="136" height="32" rx="7" class="svg-box"/>
      <text x="422" y="64" text-anchor="middle" class="svg-text-sm">View 3: Phòng Đào tạo</text>

      <!-- Mũi tên ánh xạ Ngoài <-> Khái niệm -->
      <line x1="108" y1="86" x2="210" y2="128" class="svg-line" marker-end="url(#arr-b)" marker-start="url(#arr-b)"/>
      <line x1="264" y1="86" x2="264" y2="128" class="svg-line" marker-end="url(#arr-b)" marker-start="url(#arr-b)"/>
      <line x1="422" y1="86" x2="320" y2="128" class="svg-line" marker-end="url(#arr-b)" marker-start="url(#arr-b)"/>

      <!-- Hộp Độc lập dữ liệu Logic -->
      <rect x="526" y="88" width="176" height="44" rx="8" class="svg-badge-green"/>
      <text x="614" y="106" text-anchor="middle" class="svg-text-bold svg-accent-green">Độc lập dữ liệu LOGIC</text>
      <text x="614" y="122" text-anchor="middle" class="svg-text-xs">Ánh xạ Ngoài ↔ Khái niệm</text>

      <!-- Mức Khái niệm -->
      <rect x="20" y="132" width="490" height="66" rx="12" class="svg-zone-purple"/>
      <text x="36" y="153" class="svg-label-sm svg-accent-purple">2. MỨC KHÁI NIỆM (Conceptual Level — Lược đồ toàn cục)</text>
      <rect x="85" y="160" width="360" height="28" rx="7" class="svg-box"/>
      <text x="265" y="178" text-anchor="middle" class="svg-text-sm">Toàn bộ Thực thể, Bảng, Kiểu dữ liệu, Quan hệ &amp; Ràng buộc</text>

      <!-- Mũi tên ánh xạ Khái niệm <-> Trong -->
      <line x1="265" y1="198" x2="265" y2="240" class="svg-line" marker-end="url(#arr-b)" marker-start="url(#arr-b)"/>

      <!-- Hộp Độc lập dữ liệu Vật lý -->
      <rect x="526" y="198" width="176" height="44" rx="8" class="svg-badge-amber"/>
      <text x="614" y="216" text-anchor="middle" class="svg-text-bold svg-accent-amber">Độc lập dữ liệu VẬT LÝ</text>
      <text x="614" y="232" text-anchor="middle" class="svg-text-xs">Ánh xạ Khái niệm ↔ Trong</text>

      <!-- Mức Trong -->
      <rect x="20" y="244" width="490" height="68" rx="12" class="svg-zone-teal"/>
      <text x="36" y="265" class="svg-label-sm svg-accent-teal">3. MỨC TRONG (Internal Level — Lưu trữ vật lý)</text>
      <rect x="55" y="273" width="420" height="28" rx="7" class="svg-box"/>
      <text x="265" y="291" text-anchor="middle" class="svg-text-sm">Cấu trúc tệp trên đĩa, B-Tree Index, Băm (Hash), Nén &amp; Mã hóa</text>
    </svg>`
  },

  ch1_dbms_arch: {
    title: "Kiến trúc tổng quát của Hệ quản trị CSDL (DBMS)",
    svg: `<svg viewBox="0 0 700 280" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <defs>
        <marker id="arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Người dùng -->
      <rect x="30" y="16" width="180" height="40" rx="8" class="svg-box"/>
      <text x="120" y="40" text-anchor="middle" class="svg-text-sm">Người dùng cuối / Ứng dụng</text>
      <rect x="260" y="16" width="180" height="40" rx="8" class="svg-box"/>
      <text x="350" y="40" text-anchor="middle" class="svg-text-sm">Lập trình viên (DML/SQL)</text>
      <rect x="490" y="16" width="180" height="40" rx="8" class="svg-box"/>
      <text x="580" y="40" text-anchor="middle" class="svg-text-sm">Quản trị viên (DBA - DDL)</text>

      <line x1="120" y1="56" x2="210" y2="92" class="svg-line" marker-end="url(#arr-d)"/>
      <line x1="350" y1="56" x2="350" y2="92" class="svg-line" marker-end="url(#arr-d)"/>
      <line x1="580" y1="56" x2="490" y2="92" class="svg-line" marker-end="url(#arr-d)"/>

      <!-- Khối DBMS -->
      <rect x="40" y="94" width="620" height="90" rx="12" class="svg-zone-blue"/>
      <text x="56" y="114" class="svg-label-sm svg-accent-blue">HỆ QUẢN TRỊ CSDL (DBMS)</text>
      <rect x="60" y="124" width="175" height="46" rx="8" class="svg-box"/>
      <text x="147" y="144" text-anchor="middle" class="svg-text-bold">Bộ xử lý Truy vấn</text>
      <text x="147" y="160" text-anchor="middle" class="svg-text-xs">Biên dịch &amp; Tối ưu SQL</text>

      <rect x="262" y="124" width="175" height="46" rx="8" class="svg-box"/>
      <text x="350" y="144" text-anchor="middle" class="svg-text-bold">Quản lý Giao dịch</text>
      <text x="350" y="160" text-anchor="middle" class="svg-text-xs">ACID, Khóa &amp; Phục hồi</text>

      <rect x="465" y="124" width="175" height="46" rx="8" class="svg-box"/>
      <text x="552" y="144" text-anchor="middle" class="svg-text-bold">Quản lý Lưu trữ</text>
      <text x="552" y="160" text-anchor="middle" class="svg-text-xs">Bộ đệm (Buffer) &amp; File</text>

      <line x1="250" y1="184" x2="250" y2="214" class="svg-line" marker-end="url(#arr-d)"/>
      <line x1="470" y1="184" x2="470" y2="214" class="svg-line" marker-end="url(#arr-d)"/>

      <!-- Lưu trữ đĩa -->
      <rect x="90" y="216" width="240" height="48" rx="10" class="svg-zone-teal"/>
      <text x="210" y="238" text-anchor="middle" class="svg-text-bold svg-accent-teal">Dữ liệu thực tế (Database)</text>
      <text x="210" y="254" text-anchor="middle" class="svg-text-xs">Các bảng, bản ghi &amp; chỉ mục</text>

      <rect x="370" y="216" width="240" height="48" rx="10" class="svg-zone-purple"/>
      <text x="490" y="238" text-anchor="middle" class="svg-text-bold svg-accent-purple">Từ điển dữ liệu (Metadata)</text>
      <text x="490" y="254" text-anchor="middle" class="svg-text-xs">System Catalog: Lược đồ &amp; Ràng buộc</text>
    </svg>`
  },

  /* =========================================================
     CHƯƠNG 2: MÔ HÌNH THỰC THỂ - LIÊN KẾT (ER & EER)
     ========================================================= */
  er_symbols_legend: {
    title: "Bảng ký hiệu chuẩn Chen trong sơ đồ ER",
    svg: `<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Hàng 1 -->
      <rect x="24" y="22" width="120" height="42" class="svg-entity"/>
      <text x="84" y="47" text-anchor="middle" class="svg-text-bold">THỰC THỂ</text>
      <text x="84" y="80" text-anchor="middle" class="svg-text-xs">Thực thể mạnh</text>

      <rect x="190" y="20" width="124" height="46" class="svg-entity"/>
      <rect x="195" y="25" width="114" height="36" class="svg-entity"/>
      <text x="252" y="47" text-anchor="middle" class="svg-text-bold">TT YẾU</text>
      <text x="252" y="80" text-anchor="middle" class="svg-text-xs">Thực thể yếu (viền đôi)</text>

      <polygon points="420,16 484,43 420,70 356,43" class="svg-rel"/>
      <text x="420" y="47" text-anchor="middle" class="svg-text-sm">LIÊN KẾT</text>
      <text x="420" y="84" text-anchor="middle" class="svg-text-xs">Liên kết thường</text>

      <polygon points="598,14 666,43 598,72 530,43" class="svg-rel"/>
      <polygon points="598,20 656,43 598,66 540,43" class="svg-rel"/>
      <text x="598" y="47" text-anchor="middle" class="svg-text-xs">ĐỊNH DANH</text>
      <text x="598" y="86" text-anchor="middle" class="svg-text-xs">Liên kết định danh</text>

      <!-- Hàng 2 -->
      <ellipse cx="84" cy="144" rx="58" ry="22" class="svg-attr"/>
      <text x="84" y="148" text-anchor="middle" class="svg-text-sm" text-decoration="underline">MaSV</text>
      <text x="84" y="182" text-anchor="middle" class="svg-text-xs">Thuộc tính Khóa</text>

      <ellipse cx="252" cy="144" rx="60" ry="24" class="svg-attr"/>
      <ellipse cx="252" cy="144" rx="54" ry="19" class="svg-attr"/>
      <text x="252" y="148" text-anchor="middle" class="svg-text-sm">SoDT</text>
      <text x="252" y="182" text-anchor="middle" class="svg-text-xs">Thuộc tính Đa trị</text>

      <ellipse cx="420" cy="144" rx="58" ry="22" class="svg-attr svg-dashed"/>
      <text x="420" y="148" text-anchor="middle" class="svg-text-sm">Tuoi</text>
      <text x="420" y="182" text-anchor="middle" class="svg-text-xs">Thuộc tính Dẫn xuất</text>

      <!-- Nét đơn vs nét đôi -->
      <line x1="540" y1="134" x2="656" y2="134" class="svg-line"/>
      <text x="598" y="126" text-anchor="middle" class="svg-text-xs">Tham gia bộ phận (nét đơn)</text>
      <line x1="540" y1="160" x2="656" y2="160" class="svg-line"/>
      <line x1="540" y1="166" x2="656" y2="166" class="svg-line"/>
      <text x="598" y="184" text-anchor="middle" class="svg-text-xs">Tham gia toàn phần (nét đôi)</text>

      <!-- Chú thích khóa bộ phận -->
      <ellipse cx="360" cy="224" rx="88" ry="20" class="svg-attr"/>
      <text x="360" y="228" text-anchor="middle" class="svg-text-sm">TenThanNhan</text>
      <line x1="316" y1="232" x2="404" y2="232" class="svg-line svg-dashed"/>
      <text x="530" y="228" class="svg-text-xs">← Gạch chân nét đứt: Khóa bộ phận (Partial Key)</text>
    </svg>`
  },

  er_attributes_nv: {
    title: "Sơ đồ ER: Các loại thuộc tính của tập thực thể NHÂN_VIÊN",
    svg: `<svg viewBox="0 0 700 280" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Thực thể trung tâm -->
      <rect x="270" y="120" width="160" height="48" class="svg-entity"/>
      <text x="350" y="149" text-anchor="middle" class="svg-text-bold">NHÂN_VIÊN</text>

      <!-- MaNV (Khóa) -->
      <line x1="270" y1="136" x2="152" y2="104" class="svg-line"/>
      <ellipse cx="102" cy="96" rx="58" ry="22" class="svg-attr"/>
      <text x="102" y="100" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaNV</text>

      <!-- NgaySinh (Đơn) -->
      <line x1="270" y1="158" x2="152" y2="210" class="svg-line"/>
      <ellipse cx="108" cy="220" rx="58" ry="22" class="svg-attr"/>
      <text x="108" y="224" text-anchor="middle" class="svg-text-sm">NgaySinh</text>

      <!-- Tuoi (Dẫn xuất - nét đứt) -->
      <line x1="350" y1="168" x2="350" y2="212" class="svg-line"/>
      <ellipse cx="350" cy="234" rx="58" ry="22" class="svg-attr svg-dashed"/>
      <text x="350" y="238" text-anchor="middle" class="svg-text-sm">Tuoi</text>

      <!-- SoDT (Đa trị - oval đôi) -->
      <line x1="430" y1="156" x2="546" y2="206" class="svg-line"/>
      <ellipse cx="592" cy="218" rx="60" ry="24" class="svg-attr"/>
      <ellipse cx="592" cy="218" rx="54" ry="19" class="svg-attr"/>
      <text x="592" y="222" text-anchor="middle" class="svg-text-sm">SoDT</text>

      <!-- HoTen (Phức hợp) -->
      <line x1="395" y1="120" x2="462" y2="86" class="svg-line"/>
      <ellipse cx="496" cy="74" rx="52" ry="20" class="svg-attr"/>
      <text x="496" y="78" text-anchor="middle" class="svg-text-sm">HoTen</text>
      <!-- Các thuộc tính con của HoTen -->
      <line x1="464" y1="58" x2="412" y2="34" class="svg-line"/>
      <ellipse cx="378" cy="28" rx="38" ry="15" class="svg-attr"/>
      <text x="378" y="32" text-anchor="middle" class="svg-text-xs">Ho</text>

      <line x1="496" y1="54" x2="496" y2="38" class="svg-line"/>
      <ellipse cx="496" cy="24" rx="44" ry="15" class="svg-attr"/>
      <text x="496" y="28" text-anchor="middle" class="svg-text-xs">TenDem</text>

      <line x1="530" y1="58" x2="582" y2="34" class="svg-line"/>
      <ellipse cx="614" cy="28" rx="38" ry="15" class="svg-attr"/>
      <text x="614" y="32" text-anchor="middle" class="svg-text-xs">Ten</text>
    </svg>`
  },

  er_cardinality_1n_mn: {
    title: "Sơ đồ ER: Bản số 1:N, M:N, Ràng buộc tham gia & Thuộc tính liên kết",
    svg: `<svg viewBox="0 0 720 265" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Hàng trên: PHÒNG_BAN 1 --- LÀM_VIỆC === N NHÂN_VIÊN -->
      <rect x="30" y="34" width="140" height="48" class="svg-entity"/>
      <text x="100" y="63" text-anchor="middle" class="svg-text-bold">PHÒNG_BAN</text>

      <line x1="170" y1="58" x2="288" y2="58" class="svg-line"/>
      <text x="224" y="48" text-anchor="middle" class="svg-text-bold svg-accent-blue">1</text>

      <polygon points="354,26 420,58 354,90 288,58" class="svg-rel"/>
      <text x="354" y="62" text-anchor="middle" class="svg-text-xs">LÀM_VIỆC</text>

      <!-- Nét đôi toàn phần phía NHÂN_VIÊN -->
      <line x1="420" y1="55" x2="546" y2="55" class="svg-line"/>
      <line x1="420" y1="61" x2="546" y2="61" class="svg-line"/>
      <text x="484" y="46" text-anchor="middle" class="svg-text-bold svg-accent-blue">N</text>

      <rect x="546" y="34" width="144" height="48" class="svg-entity"/>
      <text x="618" y="63" text-anchor="middle" class="svg-text-bold">NHÂN_VIÊN</text>

      <!-- Hàng dưới: NHÂN_VIÊN M --- THAM_GIA (SoGio) --- N DỰ_ÁN -->
      <rect x="30" y="182" width="140" height="48" class="svg-entity"/>
      <text x="100" y="211" text-anchor="middle" class="svg-text-bold">NHÂN_VIÊN</text>

      <line x1="170" y1="206" x2="288" y2="206" class="svg-line"/>
      <text x="224" y="196" text-anchor="middle" class="svg-text-bold svg-accent-purple">M</text>

      <polygon points="354,174 420,206 354,238 288,206" class="svg-rel"/>
      <text x="354" y="210" text-anchor="middle" class="svg-text-xs">THAM_GIA</text>

      <!-- Thuộc tính SoGio gắn vào liên kết THAM_GIA -->
      <line x1="354" y1="174" x2="354" y2="146" class="svg-line"/>
      <ellipse cx="354" cy="128" rx="48" ry="18" class="svg-attr"/>
      <text x="354" y="132" text-anchor="middle" class="svg-text-sm">SoGio</text>

      <line x1="420" y1="206" x2="546" y2="206" class="svg-line"/>
      <text x="484" y="196" text-anchor="middle" class="svg-text-bold svg-accent-purple">N</text>

      <rect x="546" y="182" width="144" height="48" class="svg-entity"/>
      <text x="618" y="211" text-anchor="middle" class="svg-text-bold">DỰ_ÁN</text>
    </svg>`
  },

  er_minmax_notation: {
    title: "Sơ đồ ER với cặp ký hiệu (min, max)",
    svg: `<svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Dòng 1: KHÁCH_HÀNG (0, N) --- ĐẶT --- (1, 1) ĐƠN_HÀNG -->
      <rect x="30" y="28" width="150" height="46" class="svg-entity"/>
      <text x="105" y="56" text-anchor="middle" class="svg-text-bold">KHÁCH_HÀNG</text>

      <line x1="180" y1="51" x2="294" y2="51" class="svg-line"/>
      <text x="236" y="42" text-anchor="middle" class="svg-text-bold svg-accent-blue">(0, N)</text>

      <polygon points="360,20 426,51 360,82 294,51" class="svg-rel"/>
      <text x="360" y="55" text-anchor="middle" class="svg-text-sm">ĐẶT</text>

      <line x1="426" y1="51" x2="540" y2="51" class="svg-line"/>
      <text x="484" y="42" text-anchor="middle" class="svg-text-bold svg-accent-green">(1, 1)</text>

      <rect x="540" y="28" width="150" height="46" class="svg-entity"/>
      <text x="615" y="56" text-anchor="middle" class="svg-text-bold">ĐƠN_HÀNG</text>

      <!-- Dòng 2: NHÂN_VIÊN (0, 1) --- QUẢN_LÝ --- (1, 1) PHÒNG_BAN -->
      <rect x="30" y="138" width="150" height="46" class="svg-entity"/>
      <text x="105" y="166" text-anchor="middle" class="svg-text-bold">NHÂN_VIÊN</text>

      <line x1="180" y1="161" x2="294" y2="161" class="svg-line"/>
      <text x="236" y="152" text-anchor="middle" class="svg-text-bold svg-accent-amber">(0, 1)</text>

      <polygon points="360,130 426,161 360,192 294,161" class="svg-rel"/>
      <text x="360" y="165" text-anchor="middle" class="svg-text-xs">QUẢN_LÝ</text>

      <line x1="426" y1="161" x2="540" y2="161" class="svg-line"/>
      <text x="484" y="152" text-anchor="middle" class="svg-text-bold svg-accent-green">(1, 1)</text>

      <rect x="540" y="138" width="150" height="46" class="svg-entity"/>
      <text x="615" y="166" text-anchor="middle" class="svg-text-bold">PHÒNG_BAN</text>
    </svg>`
  },

  er_weak_entity: {
    title: "Sơ đồ Thực thể yếu (THÂN_NHÂN) & Liên kết định danh",
    svg: `<svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Thực thể mạnh NHÂN_VIÊN -->
      <rect x="34" y="96" width="146" height="50" class="svg-entity"/>
      <text x="107" y="126" text-anchor="middle" class="svg-text-bold">NHÂN_VIÊN</text>
      <line x1="107" y1="96" x2="107" y2="56" class="svg-line"/>
      <ellipse cx="107" cy="36" rx="52" ry="19" class="svg-attr"/>
      <text x="107" y="40" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaNV</text>

      <!-- Nét đơn (1) -->
      <line x1="180" y1="121" x2="282" y2="121" class="svg-line"/>
      <text x="230" y="111" text-anchor="middle" class="svg-text-bold svg-accent-blue">1</text>

      <!-- Liên kết định danh (hình thoi đôi) -->
      <polygon points="354,84 426,121 354,158 282,121" class="svg-rel"/>
      <polygon points="354,91 416,121 354,151 292,121" class="svg-rel"/>
      <text x="354" y="125" text-anchor="middle" class="svg-text-xs">CÓ_THÂN_NHÂN</text>

      <!-- Nét đôi toàn phần (N) -->
      <line x1="426" y1="118" x2="528" y2="118" class="svg-line"/>
      <line x1="426" y1="124" x2="528" y2="124" class="svg-line"/>
      <text x="478" y="108" text-anchor="middle" class="svg-text-bold svg-accent-blue">N</text>

      <!-- Thực thể yếu THÂN_NHÂN (HCN đôi) -->
      <rect x="528" y="93" width="158" height="56" class="svg-entity"/>
      <rect x="534" y="99" width="146" height="44" class="svg-entity"/>
      <text x="607" y="126" text-anchor="middle" class="svg-text-bold">THÂN_NHÂN</text>

      <!-- Khóa bộ phận TenTN (gạch chân nét đứt) -->
      <line x1="575" y1="93" x2="545" y2="56" class="svg-line"/>
      <ellipse cx="535" cy="36" rx="54" ry="19" class="svg-attr"/>
      <text x="535" y="40" text-anchor="middle" class="svg-text-bold">TenTN</text>
      <line x1="509" y1="44" x2="561" y2="44" class="svg-line svg-dashed"/>

      <!-- QuanHe -->
      <line x1="640" y1="93" x2="652" y2="56" class="svg-line"/>
      <ellipse cx="655" cy="36" rx="48" ry="19" class="svg-attr"/>
      <text x="655" y="40" text-anchor="middle" class="svg-text-sm">QuanHe</text>

      <!-- NgaySinh -->
      <line x1="607" y1="149" x2="607" y2="178" class="svg-line"/>
      <ellipse cx="607" cy="196" rx="54" ry="18" class="svg-attr"/>
      <text x="607" y="200" text-anchor="middle" class="svg-text-sm">NgaySinh</text>
    </svg>`
  },

  er_recursive: {
    title: "Sơ đồ Liên kết đệ quy (Bậc 1 / Tự thân) kèm vai trò (Role)",
    svg: `<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <rect x="90" y="76" width="160" height="52" class="svg-entity"/>
      <text x="170" y="107" text-anchor="middle" class="svg-text-bold">NHÂN_VIÊN</text>

      <!-- Nhánh trên: Người giám sát (1) -->
      <polyline points="250,88 340,88 340,56 430,56 430,74" fill="none" class="svg-line"/>
      <text x="342" y="46" text-anchor="middle" class="svg-text-xs svg-accent-blue">Vai trò: Người giám sát (1)</text>

      <!-- Hình thoi GIÁM_SÁT -->
      <polygon points="430,74 506,102 430,130 354,102" class="svg-rel"/>
      <text x="430" y="106" text-anchor="middle" class="svg-text-xs">GIÁM_SÁT</text>

      <!-- Nhánh dưới: Người bị giám sát (N) -->
      <polyline points="250,116 340,116 340,152 430,152 430,130" fill="none" class="svg-line"/>
      <text x="342" y="170" text-anchor="middle" class="svg-text-xs svg-accent-purple">Vai trò: Nhân viên bị giám sát (N)</text>
    </svg>`
  },

  er_ternary: {
    title: "Sơ đồ Liên kết 3 ngôi (Ternary Relationship — Bậc 3)",
    svg: `<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Thực thể trái -->
      <rect x="26" y="34" width="160" height="46" class="svg-entity"/>
      <text x="106" y="62" text-anchor="middle" class="svg-text-bold">NHÀ_CUNG_CẤP</text>
      <!-- Thực thể phải -->
      <rect x="494" y="34" width="160" height="46" class="svg-entity"/>
      <text x="574" y="62" text-anchor="middle" class="svg-text-bold">DỰ_ÁN</text>
      <!-- Thực thể dưới -->
      <rect x="260" y="190" width="160" height="46" class="svg-entity"/>
      <text x="340" y="218" text-anchor="middle" class="svg-text-bold">LINH_KIỆN</text>

      <!-- Hình thoi trung tâm -->
      <polygon points="340,68 416,104 340,140 264,104" class="svg-rel"/>
      <text x="340" y="108" text-anchor="middle" class="svg-text-sm">CUNG_CẤP</text>

      <!-- Kết nối 3 nhánh -->
      <line x1="186" y1="68" x2="282" y2="96" class="svg-line"/>
      <text x="234" y="72" text-anchor="middle" class="svg-text-bold svg-accent-blue">M</text>

      <line x1="494" y1="68" x2="398" y2="96" class="svg-line"/>
      <text x="446" y="72" text-anchor="middle" class="svg-text-bold svg-accent-blue">N</text>

      <line x1="340" y1="140" x2="340" y2="190" class="svg-line"/>
      <text x="356" y="170" class="svg-text-bold svg-accent-blue">P</text>

      <!-- Thuộc tính SoLuong -->
      <line x1="340" y1="68" x2="340" y2="42" class="svg-line"/>
      <ellipse cx="340" cy="24" rx="54" ry="17" class="svg-attr"/>
      <text x="340" y="28" text-anchor="middle" class="svg-text-sm">SoLuong</text>
    </svg>`
  },

  eer_inheritance_do: {
    title: "Sơ đồ EER: Chuyên biệt hóa Toàn phần Rời nhau (d) vs Bộ phận Gối nhau (o)",
    svg: `<svg viewBox="0 0 720 265" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- BÊN TRÁI: Toàn phần + Rời nhau (d) -->
      <text x="180" y="20" text-anchor="middle" class="svg-label-sm svg-accent-blue">Toàn phần (nét đôi) + Rời nhau (d)</text>
      <rect x="108" y="32" width="144" height="42" class="svg-entity"/>
      <text x="180" y="58" text-anchor="middle" class="svg-text-bold">NHÂN_VIÊN</text>
      <!-- Nét đôi xuống vòng tròn d -->
      <line x1="177" y1="74" x2="177" y2="112" class="svg-line"/>
      <line x1="183" y1="74" x2="183" y2="112" class="svg-line"/>
      <circle cx="180" cy="128" r="16" class="svg-box"/>
      <text x="180" y="133" text-anchor="middle" class="svg-text-bold svg-accent-blue">d</text>

      <!-- 3 lớp con trái -->
      <line x1="166" y1="138" x2="68" y2="196" class="svg-line"/>
      <line x1="180" y1="144" x2="180" y2="196" class="svg-line"/>
      <line x1="194" y1="138" x2="292" y2="196" class="svg-line"/>
      <!-- Ký hiệu tập con U -->
      <text x="108" y="168" class="svg-text-xs svg-accent-blue">⊂</text>
      <text x="186" y="176" class="svg-text-xs svg-accent-blue">⊂</text>
      <text x="242" y="168" class="svg-text-xs svg-accent-blue">⊂</text>

      <rect x="18" y="196" width="98" height="40" class="svg-entity"/>
      <text x="67" y="220" text-anchor="middle" class="svg-text-sm">KỸ_SƯ</text>
      <rect x="131" y="196" width="98" height="40" class="svg-entity"/>
      <text x="180" y="220" text-anchor="middle" class="svg-text-sm">THƯ_KÝ</text>
      <rect x="244" y="196" width="98" height="40" class="svg-entity"/>
      <text x="293" y="220" text-anchor="middle" class="svg-text-sm">KỸ_THUẬT</text>

      <!-- Đường ngăn cách -->
      <line x1="366" y1="18" x2="366" y2="248" class="svg-divider"/>

      <!-- BÊN PHẢI: Bộ phận + Gối nhau (o) -->
      <text x="545" y="20" text-anchor="middle" class="svg-label-sm svg-accent-purple">Bộ phận (nét đơn) + Gối nhau (o)</text>
      <rect x="473" y="32" width="144" height="42" class="svg-entity"/>
      <text x="545" y="58" text-anchor="middle" class="svg-text-bold">NGƯỜI</text>
      <!-- Nét đơn xuống vòng tròn o -->
      <line x1="545" y1="74" x2="545" y2="112" class="svg-line"/>
      <circle cx="545" cy="128" r="16" class="svg-box"/>
      <text x="545" y="133" text-anchor="middle" class="svg-text-bold svg-accent-purple">o</text>

      <!-- 2 lớp con phải -->
      <line x1="532" y1="140" x2="455" y2="196" class="svg-line"/>
      <line x1="558" y1="140" x2="635" y2="196" class="svg-line"/>
      <text x="484" y="170" class="svg-text-xs svg-accent-purple">⊂</text>
      <text x="598" y="170" class="svg-text-xs svg-accent-purple">⊂</text>

      <rect x="395" y="196" width="124" height="40" class="svg-entity"/>
      <text x="457" y="220" text-anchor="middle" class="svg-text-sm">SINH_VIÊN</text>
      <rect x="572" y="196" width="124" height="40" class="svg-entity"/>
      <text x="634" y="220" text-anchor="middle" class="svg-text-sm">GIẢNG_VIÊN</text>
    </svg>`
  },

  eer_aggregation: {
    title: "Sơ đồ Kết hợp (Aggregation) — Liên kết của một liên kết",
    svg: `<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Khung nét đứt bao quanh cụm thực thể-liên kết -->
      <rect x="34" y="20" width="612" height="106" rx="10" class="svg-zone-blue svg-dashed"/>
      <text x="50" y="38" class="svg-text-xs svg-accent-blue">Khối Kết hợp (Aggregation) đóng vai trò như 1 tập thực thể</text>

      <rect x="64" y="54" width="144" height="46" class="svg-entity"/>
      <text x="136" y="82" text-anchor="middle" class="svg-text-bold">NHÂN_VIÊN</text>

      <line x1="208" y1="77" x2="276" y2="77" class="svg-line"/>
      <polygon points="340,46 404,77 340,108 276,77" class="svg-rel"/>
      <text x="340" y="81" text-anchor="middle" class="svg-text-xs">THAM_GIA</text>
      <line x1="404" y1="77" x2="472" y2="77" class="svg-line"/>

      <rect x="472" y="54" width="144" height="46" class="svg-entity"/>
      <text x="544" y="82" text-anchor="middle" class="svg-text-bold">DỰ_ÁN</text>

      <!-- Liên kết với QUẢN_LÝ -->
      <line x1="340" y1="126" x2="340" y2="152" class="svg-line"/>
      <polygon points="340,152 406,178 340,204 274,178" class="svg-rel"/>
      <text x="340" y="182" text-anchor="middle" class="svg-text-xs">THEO_DÕI</text>
      <line x1="406" y1="178" x2="472" y2="178" class="svg-line"/>

      <rect x="472" y="155" width="144" height="46" class="svg-entity"/>
      <text x="544" y="183" text-anchor="middle" class="svg-text-bold">QUẢN_LÝ</text>
    </svg>`
  },

  er_vs_uml: {
    title: "Đối chiếu ký hiệu ER (Chen) và Biểu đồ lớp UML",
    svg: `<svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- UML Class PHÒNG_BAN -->
      <rect x="34" y="34" width="180" height="96" rx="4" class="svg-box"/>
      <line x1="34" y1="64" x2="214" y2="64" class="svg-line"/>
      <text x="124" y="54" text-anchor="middle" class="svg-text-bold">PHONG_BAN</text>
      <text x="46" y="84" class="svg-text-xs">+ MaPB : int {PK}</text>
      <text x="46" y="102" class="svg-text-xs">+ TenPB : string</text>
      <text x="46" y="120" class="svg-text-xs">+ DiaDiem : string</text>

      <!-- Đường liên kết UML -->
      <line x1="214" y1="82" x2="466" y2="82" class="svg-line"/>
      <text x="236" y="72" class="svg-text-bold svg-accent-blue">1</text>
      <text x="340" y="72" text-anchor="middle" class="svg-text-xs">làm việc tại ▶</text>
      <text x="424" y="72" class="svg-text-bold svg-accent-blue">1..*</text>

      <!-- UML Class NHÂN_VIÊN -->
      <rect x="466" y="34" width="196" height="96" rx="4" class="svg-box"/>
      <line x1="466" y1="64" x2="662" y2="64" class="svg-line"/>
      <text x="564" y="54" text-anchor="middle" class="svg-text-bold">NHAN_VIEN</text>
      <text x="478" y="84" class="svg-text-xs">+ MaNV : int {PK}</text>
      <text x="478" y="102" class="svg-text-xs">+ HoTen : string</text>
      <text x="478" y="120" class="svg-text-xs">+ Luong : decimal</text>

      <!-- Ghi chú đối chiếu -->
      <rect x="34" y="154" width="628" height="46" rx="8" class="svg-zone-teal"/>
      <text x="348" y="173" text-anchor="middle" class="svg-text-sm svg-accent-teal">Lưu ý quan trọng: UML đặt bội số (1, 1..*, 0..*) ở ĐẦU ĐỐI DIỆN so với ký hiệu (min, max) trong ER!</text>
      <text x="348" y="190" text-anchor="middle" class="svg-text-xs">1 PHONG_BAN có ít nhất 1 NHAN_VIEN (1..*) • Mỗi NHAN_VIEN thuộc đúng 1 PHONG_BAN (1)</text>
    </svg>`
  },

  /* =========================================================
     CHƯƠNG 3: MÔ HÌNH QUAN HỆ & ÁNH XẠ ER → QUAN HỆ
     ========================================================= */
  ch3_er_to_rel_mapping: {
    title: "Ánh xạ lược đồ ER sang các bảng Quan hệ (1:N & M:N)",
    svg: `<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <defs>
        <marker id="arr-fk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Bảng PHONG_BAN -->
      <text x="36" y="28" class="svg-label-sm svg-accent-blue">PHONG_BAN</text>
      <rect x="36" y="36" width="110" height="32" class="svg-tbl-pk"/>
      <text x="91" y="56" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaPB</text>
      <rect x="146" y="36" width="130" height="32" class="svg-box"/>
      <text x="211" y="56" text-anchor="middle" class="svg-text-sm">TenPB</text>

      <!-- Bảng NHAN_VIEN (nhận FK MaPB từ 1:N) -->
      <text x="36" y="112" class="svg-label-sm svg-accent-blue">NHAN_VIEN (Ánh xạ 1:N → thêm FK MaPB)</text>
      <rect x="36" y="120" width="100" height="32" class="svg-tbl-pk"/>
      <text x="86" y="140" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaNV</text>
      <rect x="136" y="120" width="120" height="32" class="svg-box"/>
      <text x="196" y="140" text-anchor="middle" class="svg-text-sm">HoTen</text>
      <rect x="256" y="120" width="105" height="32" class="svg-tbl-fk"/>
      <text x="308" y="140" text-anchor="middle" class="svg-text-bold svg-accent-amber">MaPB (FK)</text>

      <!-- Mũi tên FK MaPB -> PHONG_BAN.MaPB -->
      <path d="M 308 120 L 308 90 L 91 90 L 91 70" fill="none" class="svg-line-accent" marker-end="url(#arr-fk)"/>

      <!-- Bảng DU_AN -->
      <text x="450" y="112" class="svg-label-sm svg-accent-purple">DU_AN</text>
      <rect x="450" y="120" width="100" height="32" class="svg-tbl-pk"/>
      <text x="500" y="140" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaDA</text>
      <rect x="550" y="120" width="130" height="32" class="svg-box"/>
      <text x="615" y="140" text-anchor="middle" class="svg-text-sm">TenDA</text>

      <!-- Bảng PHAN_CONG (Ánh xạ M:N → bảng mới) -->
      <text x="160" y="198" class="svg-label-sm svg-accent-green">PHAN_CONG (Ánh xạ M:N → tách bảng mới, PK ghép = MaNV + MaDA)</text>
      <rect x="160" y="206" width="120" height="32" class="svg-tbl-pk"/>
      <text x="220" y="226" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaNV (FK)</text>
      <rect x="280" y="206" width="120" height="32" class="svg-tbl-pk"/>
      <text x="340" y="226" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaDA (FK)</text>
      <rect x="400" y="206" width="110" height="32" class="svg-box"/>
      <text x="455" y="226" text-anchor="middle" class="svg-text-sm">SoGio</text>

      <!-- Mũi tên FK từ PHAN_CONG -->
      <path d="M 220 206 L 220 176 L 86 176 L 86 154" fill="none" class="svg-line-accent" marker-end="url(#arr-fk)"/>
      <path d="M 340 206 L 340 176 L 500 176 L 500 154" fill="none" class="svg-line-accent" marker-end="url(#arr-fk)"/>
    </svg>`
  },

  ch3_fk_referential: {
    title: "Toàn vẹn Tham chiếu & 3 hành động khi xóa khóa chính (ON DELETE)",
    svg: `<svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Bảng cha -->
      <rect x="30" y="24" width="210" height="110" rx="8" class="svg-zone-blue"/>
      <text x="135" y="44" text-anchor="middle" class="svg-text-bold svg-accent-blue">Bảng Cha: PHONG_BAN</text>
      <rect x="44" y="54" width="182" height="28" class="svg-box"/>
      <text x="135" y="72" text-anchor="middle" class="svg-text-sm">MaPB = 1 | Phòng IT</text>
      <rect x="44" y="88" width="182" height="28" class="svg-badge-red"/>
      <text x="135" y="106" text-anchor="middle" class="svg-text-sm svg-accent-red">MaPB = 2 | Phòng Sale (XÓA?)</text>

      <!-- Bảng con -->
      <rect x="330" y="24" width="340" height="110" rx="8" class="svg-zone-purple"/>
      <text x="500" y="44" text-anchor="middle" class="svg-text-bold svg-accent-purple">Bảng Con: NHAN_VIEN (FK: MaPB)</text>
      <rect x="346" y="54" width="308" height="28" class="svg-box"/>
      <text x="500" y="72" text-anchor="middle" class="svg-text-sm">NV01 | Nguyễn An | MaPB = 1</text>
      <rect x="346" y="88" width="308" height="28" class="svg-tbl-fk"/>
      <text x="500" y="106" text-anchor="middle" class="svg-text-sm">NV02 | Trần Bình | MaPB = 2 (Đang tham chiếu!)</text>

      <!-- Đường nối -->
      <line x1="226" y1="102" x2="346" y2="102" class="svg-line-accent"/>

      <!-- 3 cách xử lý -->
      <rect x="30" y="154" width="200" height="50" rx="8" class="svg-badge-red"/>
      <text x="130" y="174" text-anchor="middle" class="svg-text-bold svg-accent-red">RESTRICT / NO ACTION</text>
      <text x="130" y="192" text-anchor="middle" class="svg-text-xs">Từ chối xóa phòng 2 vì còn NV02</text>

      <rect x="250" y="154" width="200" height="50" rx="8" class="svg-badge-amber"/>
      <text x="350" y="174" text-anchor="middle" class="svg-text-bold svg-accent-amber">CASCADE</text>
      <text x="350" y="192" text-anchor="middle" class="svg-text-xs">Tự động xóa theo dòng NV02</text>

      <rect x="470" y="154" width="200" height="50" rx="8" class="svg-badge-green"/>
      <text x="570" y="174" text-anchor="middle" class="svg-text-bold svg-accent-green">SET NULL</text>
      <text x="570" y="192" text-anchor="middle" class="svg-text-xs">Đổi NV02.MaPB thành NULL</text>
    </svg>`
  },

  /* =========================================================
     CHƯƠNG 4: ĐẠI SỐ QUAN HỆ & CÂY TRUY VẤN
     ========================================================= */
  ch4_query_tree: {
    title: "Tối ưu hóa Cây Truy vấn Đại số Quan hệ (Đẩy phép chọn σ xuống sớm)",
    svg: `<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- TRÁI: Chưa tối ưu -->
      <text x="175" y="22" text-anchor="middle" class="svg-label-sm svg-accent-red">❌ Chưa tối ưu (JOIN toàn bộ trước)</text>
      <rect x="110" y="34" width="130" height="30" rx="6" class="svg-box"/>
      <text x="175" y="53" text-anchor="middle" class="svg-text-sm">π HoTen, TenPB</text>
      <line x1="175" y1="64" x2="175" y2="88" class="svg-line"/>
      <rect x="95" y="88" width="160" height="30" rx="6" class="svg-badge-red"/>
      <text x="175" y="107" text-anchor="middle" class="svg-text-sm svg-accent-red">σ Luong &gt; 20 (lọc muộn)</text>
      <line x1="175" y1="118" x2="175" y2="144" class="svg-line"/>
      <rect x="125" y="144" width="100" height="30" rx="6" class="svg-box"/>
      <text x="175" y="163" text-anchor="middle" class="svg-text-bold">⋈ (MaPB)</text>
      <line x1="150" y1="174" x2="90" y2="206" class="svg-line"/>
      <line x1="200" y1="174" x2="260" y2="206" class="svg-line"/>
      <rect x="34" y="206" width="112" height="32" rx="6" class="svg-entity"/>
      <text x="90" y="226" text-anchor="middle" class="svg-text-sm">NHAN_VIEN</text>
      <rect x="204" y="206" width="112" height="32" rx="6" class="svg-entity"/>
      <text x="260" y="226" text-anchor="middle" class="svg-text-sm">PHONG_BAN</text>

      <!-- Mũi tên chuyển đổi -->
      <line x1="360" y1="20" x2="360" y2="245" class="svg-divider"/>

      <!-- PHẢI: Đã tối ưu -->
      <text x="545" y="22" text-anchor="middle" class="svg-label-sm svg-accent-green">✅ Đã tối ưu (Đẩy σ xuống sát lá)</text>
      <rect x="480" y="34" width="130" height="30" rx="6" class="svg-box"/>
      <text x="545" y="53" text-anchor="middle" class="svg-text-sm">π HoTen, TenPB</text>
      <line x1="545" y1="64" x2="545" y2="94" class="svg-line"/>
      <rect x="495" y="94" width="100" height="30" rx="6" class="svg-box"/>
      <text x="545" y="113" text-anchor="middle" class="svg-text-bold">⋈ (MaPB)</text>
      <line x1="520" y1="124" x2="460" y2="152" class="svg-line"/>
      <line x1="570" y1="124" x2="630" y2="206" class="svg-line"/>

      <rect x="394" y="152" width="132" height="30" rx="6" class="svg-badge-green"/>
      <text x="460" y="171" text-anchor="middle" class="svg-text-sm svg-accent-green">σ Luong &gt; 20</text>
      <line x1="460" y1="182" x2="460" y2="206" class="svg-line"/>

      <rect x="404" y="206" width="112" height="32" rx="6" class="svg-entity"/>
      <text x="460" y="226" text-anchor="middle" class="svg-text-sm">NHAN_VIEN</text>
      <rect x="574" y="206" width="112" height="32" rx="6" class="svg-entity"/>
      <text x="630" y="226" text-anchor="middle" class="svg-text-sm">PHONG_BAN</text>
    </svg>`
  },

  ch4_ra_operations: {
    title: "Minh họa trực quan 4 phép toán Đại số Quan hệ cốt lõi",
    svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Chọn σ (lọc hàng) -->
      <rect x="18" y="20" width="156" height="160" rx="10" class="svg-zone-blue"/>
      <text x="96" y="42" text-anchor="middle" class="svg-text-bold svg-accent-blue">Chọn (σ)</text>
      <text x="96" y="58" text-anchor="middle" class="svg-text-xs">Lọc theo HÀNG ngang</text>
      <rect x="36" y="72" width="120" height="22" class="svg-box"/>
      <rect x="36" y="98" width="120" height="22" class="svg-tbl-pk"/>
      <text x="96" y="113" text-anchor="middle" class="svg-text-xs">Thỏa điều kiện</text>
      <rect x="36" y="124" width="120" height="22" class="svg-box"/>
      <rect x="36" y="150" width="120" height="20" class="svg-tbl-pk"/>

      <!-- Chiếu π (lọc cột) -->
      <rect x="192" y="20" width="156" height="160" rx="10" class="svg-zone-purple"/>
      <text x="270" y="42" text-anchor="middle" class="svg-text-bold svg-accent-purple">Chiếu (π)</text>
      <text x="270" y="58" text-anchor="middle" class="svg-text-xs">Lọc theo CỘT dọc</text>
      <rect x="212" y="72" width="34" height="96" class="svg-tbl-pk"/>
      <rect x="252" y="72" width="34" height="96" class="svg-box"/>
      <rect x="292" y="72" width="34" height="96" class="svg-tbl-pk"/>
      <text x="229" y="124" text-anchor="middle" class="svg-text-xs">Giữ</text>
      <text x="309" y="124" text-anchor="middle" class="svg-text-xs">Giữ</text>

      <!-- Kết nối ⋈ -->
      <rect x="366" y="20" width="156" height="160" rx="10" class="svg-zone-teal"/>
      <text x="444" y="42" text-anchor="middle" class="svg-text-bold svg-accent-teal">Kết nối (⋈)</text>
      <text x="444" y="58" text-anchor="middle" class="svg-text-xs">Ghép 2 bảng theo khóa chung</text>
      <rect x="380" y="82" width="54" height="68" class="svg-box"/>
      <text x="407" y="120" text-anchor="middle" class="svg-text-sm">R(A,B)</text>
      <text x="444" y="121" text-anchor="middle" class="svg-text-bold svg-accent-teal">⋈</text>
      <rect x="454" y="82" width="54" height="68" class="svg-box"/>
      <text x="481" y="120" text-anchor="middle" class="svg-text-sm">S(B,C)</text>

      <!-- Phép chia ÷ -->
      <rect x="540" y="20" width="162" height="160" rx="10" class="svg-badge-amber"/>
      <text x="621" y="42" text-anchor="middle" class="svg-text-bold svg-accent-amber">Phép Chia (÷)</text>
      <text x="621" y="58" text-anchor="middle" class="svg-text-xs">Truy vấn "TẤT CẢ"</text>
      <rect x="556" y="78" width="130" height="84" rx="6" class="svg-box"/>
      <text x="621" y="102" text-anchor="middle" class="svg-text-xs">Tìm SV đã học</text>
      <text x="621" y="120" text-anchor="middle" class="svg-text-bold">TẤT CẢ các môn</text>
      <text x="621" y="138" text-anchor="middle" class="svg-text-xs">trong bảng MON_HOC</text>
      <text x="621" y="154" text-anchor="middle" class="svg-text-xs svg-accent-amber">R(SV, MH) ÷ S(MH)</text>
    </svg>`
  },

  /* =========================================================
     CHƯƠNG 5: PHỤ THUỘC HÀM & BAO ĐÓNG
     ========================================================= */
  ch5_fd_graph: {
    title: "Đồ thị Phụ thuộc hàm & Thuật toán tìm khóa (Phân loại L - M - R)",
    svg: `<svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <defs>
        <marker id="arr-fd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <text x="360" y="24" text-anchor="middle" class="svg-text-bold">Cho R(A, B, C, D, E) với tập F = { A → B,  BC → D,  D → E }</text>

      <!-- Các nút thuộc tính -->
      <circle cx="84" cy="96" r="24" class="svg-tbl-pk"/>
      <text x="84" y="101" text-anchor="middle" class="svg-text-bold">A</text>

      <circle cx="220" cy="96" r="24" class="svg-box"/>
      <text x="220" y="101" text-anchor="middle" class="svg-text-bold">B</text>

      <circle cx="220" cy="172" r="24" class="svg-tbl-pk"/>
      <text x="220" y="177" text-anchor="middle" class="svg-text-bold">C</text>

      <circle cx="380" cy="128" r="24" class="svg-box"/>
      <text x="380" y="133" text-anchor="middle" class="svg-text-bold">D</text>

      <circle cx="520" cy="128" r="24" class="svg-tbl-fk"/>
      <text x="520" y="133" text-anchor="middle" class="svg-text-bold">E</text>

      <!-- Mũi tên FD -->
      <line x1="108" y1="96" x2="192" y2="96" class="svg-line" marker-end="url(#arr-fd)"/>
      <line x1="244" y1="104" x2="354" y2="124" class="svg-line" marker-end="url(#arr-fd)"/>
      <line x1="244" y1="166" x2="354" y2="134" class="svg-line" marker-end="url(#arr-fd)"/>
      <line x1="404" y1="128" x2="492" y2="128" class="svg-line" marker-end="url(#arr-fd)"/>

      <!-- Hộp kết quả phân loại -->
      <rect x="564" y="54" width="142" height="146" rx="10" class="svg-zone-green"/>
      <text x="635" y="76" text-anchor="middle" class="svg-text-bold svg-accent-green">Tìm Khóa</text>
      <text x="576" y="100" class="svg-text-xs">• Nguồn (L): {A, C}</text>
      <text x="576" y="120" class="svg-text-xs">• Trung gian: {B, D}</text>
      <text x="576" y="140" class="svg-text-xs">• Chỉ vế phải: {E}</text>
      <line x1="574" y1="152" x2="696" y2="152" class="svg-divider"/>
      <text x="635" y="170" text-anchor="middle" class="svg-text-xs">{AC}⁺ = ABCDE</text>
      <text x="635" y="188" text-anchor="middle" class="svg-text-bold svg-accent-green">⇒ Khóa duy nhất: AC</text>
    </svg>`
  },

  /* =========================================================
     CHƯƠNG 6: CÁC DẠNG CHUẨN HÓA (1NF → 2NF → 3NF → BCNF)
     ========================================================= */
  ch6_norm_roadmap: {
    title: "Lộ trình Chuẩn hóa CSDL: 1NF → 2NF → 3NF → BCNF",
    svg: `<svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <defs>
        <marker id="arr-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="16" y="28" width="152" height="136" rx="10" class="svg-zone-blue"/>
      <text x="92" y="54" text-anchor="middle" class="svg-text-bold svg-accent-blue">1NF</text>
      <text x="92" y="78" text-anchor="middle" class="svg-text-xs">Mọi thuộc tính đều</text>
      <text x="92" y="96" text-anchor="middle" class="svg-text-bold">NGUYÊN TỐ</text>
      <text x="92" y="120" text-anchor="middle" class="svg-text-xs">Loại bỏ nhóm lặp,</text>
      <text x="92" y="138" text-anchor="middle" class="svg-text-xs">giá trị đa trị</text>

      <line x1="168" y1="96" x2="194" y2="96" class="svg-line" marker-end="url(#arr-n)"/>

      <rect x="198" y="28" width="152" height="136" rx="10" class="svg-zone-purple"/>
      <text x="274" y="54" text-anchor="middle" class="svg-text-bold svg-accent-purple">2NF</text>
      <text x="274" y="78" text-anchor="middle" class="svg-text-xs">Đạt 1NF + Loại bỏ</text>
      <text x="274" y="96" text-anchor="middle" class="svg-text-bold">PHỤ THUỘC</text>
      <text x="274" y="114" text-anchor="middle" class="svg-text-bold">BỘ PHẬN</text>
      <text x="274" y="138" text-anchor="middle" class="svg-text-xs">vào 1 phần khóa ghép</text>

      <line x1="350" y1="96" x2="376" y2="96" class="svg-line" marker-end="url(#arr-n)"/>

      <rect x="380" y="28" width="152" height="136" rx="10" class="svg-zone-teal"/>
      <text x="456" y="54" text-anchor="middle" class="svg-text-bold svg-accent-teal">3NF</text>
      <text x="456" y="78" text-anchor="middle" class="svg-text-xs">Đạt 2NF + Loại bỏ</text>
      <text x="456" y="96" text-anchor="middle" class="svg-text-bold">PHỤ THUỘC</text>
      <text x="456" y="114" text-anchor="middle" class="svg-text-bold">BẮC CẦU</text>
      <text x="456" y="138" text-anchor="middle" class="svg-text-xs">qua thuộc tính không khóa</text>

      <line x1="532" y1="96" x2="558" y2="96" class="svg-line" marker-end="url(#arr-n)"/>

      <rect x="562" y="28" width="144" height="136" rx="10" class="svg-badge-green"/>
      <text x="634" y="54" text-anchor="middle" class="svg-text-bold svg-accent-green">BCNF</text>
      <text x="634" y="78" text-anchor="middle" class="svg-text-xs">Mọi FD không tầm</text>
      <text x="634" y="96" text-anchor="middle" class="svg-text-xs">thường X → Y đều có</text>
      <text x="634" y="118" text-anchor="middle" class="svg-text-bold">X là SIÊU KHÓA</text>
      <text x="634" y="142" text-anchor="middle" class="svg-text-xs">(Chặt hơn 3NF)</text>
    </svg>`
  },

  ch6_partial_transitive: {
    title: "Phân biệt Phụ thuộc Bộ phận (vi phạm 2NF) và Phụ thuộc Bắc cầu (vi phạm 3NF)",
    svg: `<svg viewBox="0 0 720 245" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <defs>
        <marker id="arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Trên: Vi phạm 2NF -->
      <rect x="20" y="14" width="680" height="100" rx="10" class="svg-zone-purple"/>
      <text x="36" y="34" class="svg-label-sm svg-accent-purple">1. Vi phạm 2NF — Phụ thuộc Bộ phận (Khóa chính ghép: MaSV + MaMH)</text>
      <rect x="44" y="58" width="94" height="32" class="svg-tbl-pk"/>
      <text x="91" y="78" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaSV</text>
      <rect x="138" y="58" width="94" height="32" class="svg-tbl-pk"/>
      <text x="185" y="78" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaMH</text>
      <rect x="274" y="58" width="110" height="32" class="svg-box"/>
      <text x="329" y="78" text-anchor="middle" class="svg-text-sm">DiemThi</text>
      <rect x="434" y="58" width="116" height="32" class="svg-badge-red"/>
      <text x="492" y="78" text-anchor="middle" class="svg-text-sm svg-accent-red">HoTenSV ❌</text>

      <!-- Mũi tên MaSV -> HoTenSV (chỉ phụ thuộc 1 phần khóa) -->
      <path d="M 91 58 L 91 44 L 492 44 L 492 56" fill="none" class="svg-line-accent" marker-end="url(#arr-p)"/>
      <text x="625" y="78" text-anchor="middle" class="svg-text-xs svg-accent-red">Chỉ phụ thuộc MaSV</text>

      <!-- Dưới: Vi phạm 3NF -->
      <rect x="20" y="130" width="680" height="100" rx="10" class="svg-zone-blue"/>
      <text x="36" y="150" class="svg-label-sm svg-accent-blue">2. Vi phạm 3NF — Phụ thuộc Bắc cầu (Khóa chính: MaNV)</text>
      <rect x="44" y="176" width="110" height="32" class="svg-tbl-pk"/>
      <text x="99" y="196" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaNV</text>
      <rect x="220" y="176" width="120" height="32" class="svg-box"/>
      <text x="280" y="196" text-anchor="middle" class="svg-text-sm">MaPB</text>
      <rect x="410" y="176" width="130" height="32" class="svg-badge-red"/>
      <text x="475" y="196" text-anchor="middle" class="svg-text-sm svg-accent-red">TenPB ❌</text>

      <line x1="154" y1="192" x2="216" y2="192" class="svg-line" marker-end="url(#arr-p)"/>
      <line x1="340" y1="192" x2="406" y2="192" class="svg-line-accent" marker-end="url(#arr-p)"/>
      <text x="622" y="196" text-anchor="middle" class="svg-text-xs svg-accent-red">MaNV → MaPB → TenPB</text>
    </svg>`
  },

  /* =========================================================
     CHƯƠNG 7: SQL — CÁC PHÉP JOIN & THỨ TỰ THỰC THI
     ========================================================= */
  ch7_sql_joins: {
    title: "Biểu đồ Venn 4 phép JOIN phổ biến trong SQL",
    svg: `<svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- INNER JOIN -->
      <g transform="translate(15,15)">
        <rect x="0" y="0" width="160" height="160" rx="10" class="svg-box"/>
        <text x="80" y="24" text-anchor="middle" class="svg-text-bold svg-accent-blue">INNER JOIN</text>
        <clipPath id="clip-in"><circle cx="62" cy="86" r="34"/></clipPath>
        <circle cx="62" cy="86" r="34" class="svg-venn-empty"/>
        <circle cx="98" cy="86" r="34" class="svg-venn-empty"/>
        <circle cx="98" cy="86" r="34" class="svg-venn-fill" clip-path="url(#clip-in)"/>
        <circle cx="62" cy="86" r="34" fill="none" class="svg-line"/>
        <circle cx="98" cy="86" r="34" fill="none" class="svg-line"/>
        <text x="46" y="90" class="svg-text-xs">A</text>
        <text x="108" y="90" class="svg-text-xs">B</text>
        <text x="80" y="144" text-anchor="middle" class="svg-text-xs">Chỉ lấy phần khớp cả A &amp; B</text>
      </g>

      <!-- LEFT JOIN -->
      <g transform="translate(190,15)">
        <rect x="0" y="0" width="160" height="160" rx="10" class="svg-box"/>
        <text x="80" y="24" text-anchor="middle" class="svg-text-bold svg-accent-purple">LEFT JOIN</text>
        <circle cx="62" cy="86" r="34" class="svg-venn-fill"/>
        <circle cx="98" cy="86" r="34" class="svg-venn-empty"/>
        <circle cx="62" cy="86" r="34" fill="none" class="svg-line"/>
        <circle cx="98" cy="86" r="34" fill="none" class="svg-line"/>
        <text x="46" y="90" class="svg-text-xs">A</text>
        <text x="108" y="90" class="svg-text-xs">B</text>
        <text x="80" y="144" text-anchor="middle" class="svg-text-xs">Toàn bộ A (B không khớp → NULL)</text>
      </g>

      <!-- RIGHT JOIN -->
      <g transform="translate(365,15)">
        <rect x="0" y="0" width="160" height="160" rx="10" class="svg-box"/>
        <text x="80" y="24" text-anchor="middle" class="svg-text-bold svg-accent-teal">RIGHT JOIN</text>
        <circle cx="62" cy="86" r="34" class="svg-venn-empty"/>
        <circle cx="98" cy="86" r="34" class="svg-venn-fill"/>
        <circle cx="62" cy="86" r="34" fill="none" class="svg-line"/>
        <circle cx="98" cy="86" r="34" fill="none" class="svg-line"/>
        <text x="46" y="90" class="svg-text-xs">A</text>
        <text x="108" y="90" class="svg-text-xs">B</text>
        <text x="80" y="144" text-anchor="middle" class="svg-text-xs">Toàn bộ B (A không khớp → NULL)</text>
      </g>

      <!-- FULL OUTER JOIN -->
      <g transform="translate(540,15)">
        <rect x="0" y="0" width="164" height="160" rx="10" class="svg-box"/>
        <text x="82" y="24" text-anchor="middle" class="svg-text-bold svg-accent-green">FULL OUTER JOIN</text>
        <circle cx="64" cy="86" r="34" class="svg-venn-fill"/>
        <circle cx="100" cy="86" r="34" class="svg-venn-fill"/>
        <circle cx="64" cy="86" r="34" fill="none" class="svg-line"/>
        <circle cx="100" cy="86" r="34" fill="none" class="svg-line"/>
        <text x="48" y="90" class="svg-text-xs">A</text>
        <text x="110" y="90" class="svg-text-xs">B</text>
        <text x="82" y="144" text-anchor="middle" class="svg-text-xs">Lấy tất cả A và B</text>
      </g>
    </svg>`
  },

  ch7_sql_exec_order: {
    title: "Thứ tự thực thi logic của một câu truy vấn SQL (khác thứ tự viết!)",
    svg: `<svg viewBox="0 0 720 130" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <defs>
        <marker id="arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="14" y="34" width="88" height="46" rx="8" class="svg-zone-blue"/>
      <text x="58" y="54" text-anchor="middle" class="svg-text-bold svg-accent-blue">1. FROM</text>
      <text x="58" y="70" text-anchor="middle" class="svg-text-xs">&amp; JOIN</text>
      <line x1="102" y1="57" x2="118" y2="57" class="svg-line" marker-end="url(#arr-s)"/>

      <rect x="122" y="34" width="84" height="46" rx="8" class="svg-zone-blue"/>
      <text x="164" y="54" text-anchor="middle" class="svg-text-bold svg-accent-blue">2. WHERE</text>
      <text x="164" y="70" text-anchor="middle" class="svg-text-xs">Lọc dòng</text>
      <line x1="206" y1="57" x2="222" y2="57" class="svg-line" marker-end="url(#arr-s)"/>

      <rect x="226" y="34" width="94" height="46" rx="8" class="svg-zone-purple"/>
      <text x="273" y="54" text-anchor="middle" class="svg-text-bold svg-accent-purple">3. GROUP BY</text>
      <text x="273" y="70" text-anchor="middle" class="svg-text-xs">Gom nhóm</text>
      <line x1="320" y1="57" x2="336" y2="57" class="svg-line" marker-end="url(#arr-s)"/>

      <rect x="340" y="34" width="88" height="46" rx="8" class="svg-zone-purple"/>
      <text x="384" y="54" text-anchor="middle" class="svg-text-bold svg-accent-purple">4. HAVING</text>
      <text x="384" y="70" text-anchor="middle" class="svg-text-xs">Lọc nhóm</text>
      <line x1="428" y1="57" x2="444" y2="57" class="svg-line" marker-end="url(#arr-s)"/>

      <rect x="448" y="34" width="84" height="46" rx="8" class="svg-zone-teal"/>
      <text x="490" y="54" text-anchor="middle" class="svg-text-bold svg-accent-teal">5. SELECT</text>
      <text x="490" y="70" text-anchor="middle" class="svg-text-xs">&amp; DISTINCT</text>
      <line x1="532" y1="57" x2="548" y2="57" class="svg-line" marker-end="url(#arr-s)"/>

      <rect x="552" y="34" width="84" height="46" rx="8" class="svg-badge-green"/>
      <text x="594" y="54" text-anchor="middle" class="svg-text-bold svg-accent-green">6. ORDER</text>
      <text x="594" y="70" text-anchor="middle" class="svg-text-xs">Sắp xếp</text>
      <line x1="636" y1="57" x2="652" y2="57" class="svg-line" marker-end="url(#arr-s)"/>

      <rect x="656" y="34" width="52" height="46" rx="8" class="svg-badge-amber"/>
      <text x="682" y="54" text-anchor="middle" class="svg-text-bold svg-accent-amber">7.</text>
      <text x="682" y="70" text-anchor="middle" class="svg-text-xs">LIMIT</text>

      <text x="360" y="108" text-anchor="middle" class="svg-text-xs">Mẹo nhớ: Vì WHERE chạy TRƯỚC SELECT nên không dùng được Alias cột của SELECT trong WHERE (nhưng dùng được trong ORDER BY).</text>
    </svg>`
  },

  /* =========================================================
     CHƯƠNG 8: GIAO DỊCH (ACID) & TRANH CHẤP ĐỒNG THỜI
     ========================================================= */
  ch8_tx_states: {
    title: "Sơ đồ chuyển trạng thái của Giao dịch (Transaction State Diagram)",
    svg: `<svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <defs>
        <marker id="arr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <rect x="26" y="76" width="128" height="48" rx="24" class="svg-zone-blue"/>
      <text x="90" y="98" text-anchor="middle" class="svg-text-bold svg-accent-blue">Active</text>
      <text x="90" y="114" text-anchor="middle" class="svg-text-xs">Đang thực thi</text>

      <line x1="154" y1="90" x2="246" y2="56" class="svg-line" marker-end="url(#arr-t)"/>
      <text x="192" y="62" text-anchor="middle" class="svg-text-xs">Xong lệnh cuối</text>

      <rect x="250" y="24" width="166" height="48" rx="24" class="svg-zone-purple"/>
      <text x="333" y="46" text-anchor="middle" class="svg-text-bold svg-accent-purple">Partially Committed</text>
      <text x="333" y="62" text-anchor="middle" class="svg-text-xs">Chờ ghi bền vững</text>

      <line x1="416" y1="48" x2="514" y2="48" class="svg-line" marker-end="url(#arr-t)"/>
      <text x="464" y="40" text-anchor="middle" class="svg-text-xs svg-accent-green">COMMIT</text>

      <rect x="518" y="24" width="152" height="48" rx="24" class="svg-badge-green"/>
      <text x="594" y="46" text-anchor="middle" class="svg-text-bold svg-accent-green">Committed</text>
      <text x="594" y="62" text-anchor="middle" class="svg-text-xs">Hoàn tất bền vững</text>

      <!-- Nhánh lỗi -->
      <line x1="154" y1="112" x2="256" y2="154" class="svg-line-accent" marker-end="url(#arr-t)"/>
      <line x1="333" y1="72" x2="333" y2="138" class="svg-line-accent" marker-end="url(#arr-t)"/>
      <text x="358" y="112" class="svg-text-xs svg-accent-red">Lỗi hệ thống</text>

      <rect x="260" y="142" width="146" height="48" rx="24" class="svg-badge-red"/>
      <text x="333" y="164" text-anchor="middle" class="svg-text-bold svg-accent-red">Failed</text>
      <text x="333" y="180" text-anchor="middle" class="svg-text-xs">Thất bại</text>

      <line x1="406" y1="166" x2="514" y2="166" class="svg-line-accent" marker-end="url(#arr-t)"/>
      <text x="460" y="158" text-anchor="middle" class="svg-text-xs svg-accent-red">ROLLBACK</text>

      <rect x="518" y="142" width="152" height="48" rx="24" class="svg-badge-amber"/>
      <text x="594" y="164" text-anchor="middle" class="svg-text-bold svg-accent-amber">Aborted</text>
      <text x="594" y="180" text-anchor="middle" class="svg-text-xs">Đã hoàn tác toàn bộ</text>
    </svg>`
  },

  ch8_concurrency_anomalies: {
    title: "Dòng thời gian hiện tượng Đọc bẩn (Dirty Read) giữa 2 giao dịch T1 & T2",
    svg: `<svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Header cột -->
      <rect x="26" y="16" width="84" height="30" rx="6" class="svg-box"/>
      <text x="68" y="35" text-anchor="middle" class="svg-text-bold">Thời gian</text>
      <rect x="122" y="16" width="265" height="30" rx="6" class="svg-zone-blue"/>
      <text x="254" y="35" text-anchor="middle" class="svg-text-bold svg-accent-blue">Giao dịch T1</text>
      <rect x="400" y="16" width="274" height="30" rx="6" class="svg-zone-purple"/>
      <text x="537" y="35" text-anchor="middle" class="svg-text-bold svg-accent-purple">Giao dịch T2</text>

      <!-- t1 -->
      <text x="68" y="74" text-anchor="middle" class="svg-text-bold">t1</text>
      <rect x="122" y="54" width="265" height="30" rx="6" class="svg-box"/>
      <text x="254" y="73" text-anchor="middle" class="svg-text-xs">UPDATE TaiKhoan SET SoDu = 500 (chưa COMMIT)</text>

      <!-- t2 -->
      <text x="68" y="114" text-anchor="middle" class="svg-text-bold">t2</text>
      <rect x="400" y="94" width="274" height="30" rx="6" class="svg-badge-red"/>
      <text x="537" y="113" text-anchor="middle" class="svg-text-xs svg-accent-red">SELECT SoDu → Đọc thấy 500 (Dữ liệu "bẩn"!)</text>

      <!-- t3 -->
      <text x="68" y="154" text-anchor="middle" class="svg-text-bold">t3</text>
      <rect x="122" y="134" width="265" height="30" rx="6" class="svg-badge-amber"/>
      <text x="254" y="153" text-anchor="middle" class="svg-text-xs svg-accent-amber">ROLLBACK! (SoDu quay về giá trị cũ 1000)</text>

      <!-- t4 -->
      <text x="68" y="194" text-anchor="middle" class="svg-text-bold">t4</text>
      <rect x="400" y="174" width="274" height="30" rx="6" class="svg-badge-red"/>
      <text x="537" y="193" text-anchor="middle" class="svg-text-xs svg-accent-red">T2 xử lý sai dựa trên con số 500 không hề tồn tại!</text>
    </svg>`
  },

  /* =========================================================
     SƠ ĐỒ TÌNH HUỐNG TRẮC NGHIỆM CHƯƠNG ER & EER (KHÔNG LỘ ĐÁP ÁN)
     ========================================================= */
  er_quiz_clinic: {
    title: "Sơ đồ ER tình huống: Quản lý Khám chữa bệnh",
    svg: `<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- BÁC_SĨ (0,N) --- KHÁM --- (1,N) BỆNH_NHÂN -->
      <rect x="24" y="90" width="122" height="46" class="svg-entity"/>
      <text x="85" y="118" text-anchor="middle" class="svg-text-bold">BÁC_SĨ</text>
      <line x1="85" y1="90" x2="85" y2="54" class="svg-line"/>
      <ellipse cx="85" cy="36" rx="46" ry="17" class="svg-attr"/>
      <text x="85" y="40" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaBS</text>

      <line x1="146" y1="113" x2="210" y2="113" class="svg-line"/>
      <text x="178" y="103" text-anchor="middle" class="svg-text-bold svg-accent-blue">(0, N)</text>

      <polygon points="262,84 314,113 262,142 210,113" class="svg-rel"/>
      <text x="262" y="117" text-anchor="middle" class="svg-text-sm">KHÁM</text>

      <!-- Thuộc tính của KHÁM -->
      <line x1="242" y1="95" x2="214" y2="54" class="svg-line"/>
      <ellipse cx="204" cy="36" rx="52" ry="17" class="svg-attr"/>
      <text x="204" y="40" text-anchor="middle" class="svg-text-xs">NgayKham</text>
      <line x1="282" y1="95" x2="310" y2="54" class="svg-line"/>
      <ellipse cx="322" cy="36" rx="52" ry="17" class="svg-attr"/>
      <text x="322" y="40" text-anchor="middle" class="svg-text-xs">ChanDoan</text>

      <line x1="314" y1="113" x2="378" y2="113" class="svg-line"/>
      <text x="346" y="103" text-anchor="middle" class="svg-text-bold svg-accent-blue">(1, N)</text>

      <rect x="378" y="90" width="128" height="46" class="svg-entity"/>
      <text x="442" y="118" text-anchor="middle" class="svg-text-bold">BỆNH_NHÂN</text>
      <line x1="442" y1="90" x2="442" y2="54" class="svg-line"/>
      <ellipse cx="442" cy="36" rx="46" ry="17" class="svg-attr"/>
      <text x="442" y="40" text-anchor="middle" class="svg-text-bold" text-decoration="underline">MaBN</text>

      <!-- Liên kết định danh xuống HỒ_SƠ -->
      <line x1="442" y1="136" x2="442" y2="174" class="svg-line"/>
      <text x="458" y="160" class="svg-text-bold svg-accent-blue">1</text>

      <polygon points="442,174 504,204 442,234 380,204" class="svg-rel"/>
      <polygon points="442,180 494,204 442,228 390,204" class="svg-rel"/>
      <text x="442" y="208" text-anchor="middle" class="svg-text-xs">CÓ_HỒ_SƠ</text>

      <!-- Nét đôi sang thực thể yếu -->
      <line x1="504" y1="201" x2="562" y2="201" class="svg-line"/>
      <line x1="504" y1="207" x2="562" y2="207" class="svg-line"/>
      <text x="534" y="193" text-anchor="middle" class="svg-text-bold svg-accent-blue">N</text>

      <rect x="562" y="178" width="136" height="52" class="svg-entity"/>
      <rect x="568" y="184" width="124" height="40" class="svg-entity"/>
      <text x="630" y="208" text-anchor="middle" class="svg-text-bold">HỒ_SƠ</text>

      <line x1="630" y1="178" x2="630" y2="146" class="svg-line"/>
      <ellipse cx="630" cy="128" rx="52" ry="17" class="svg-attr"/>
      <text x="630" y="132" text-anchor="middle" class="svg-text-bold">LanKham</text>
      <line x1="600" y1="136" x2="660" y2="136" class="svg-line svg-dashed"/>
    </svg>`
  },

  er_quiz_library: {
    title: "Sơ đồ ER tình huống: Quản lý Thư viện (Đầu sách & Bản sao)",
    svg: `<svg viewBox="0 0 720 230" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- ĐẦU_SÁCH -->
      <rect x="26" y="94" width="128" height="46" class="svg-entity"/>
      <text x="90" y="122" text-anchor="middle" class="svg-text-bold">ĐẦU_SÁCH</text>
      <line x1="90" y1="94" x2="90" y2="54" class="svg-line"/>
      <ellipse cx="90" cy="36" rx="46" ry="17" class="svg-attr"/>
      <text x="90" y="40" text-anchor="middle" class="svg-text-bold" text-decoration="underline">ISBN</text>

      <line x1="154" y1="117" x2="210" y2="117" class="svg-line"/>
      <text x="182" y="107" text-anchor="middle" class="svg-text-bold svg-accent-blue">1</text>

      <!-- Liên kết định danh CÓ_BẢN_SAO -->
      <polygon points="266,86 322,117 266,148 210,117" class="svg-rel"/>
      <polygon points="266,92 312,117 266,142 220,117" class="svg-rel"/>
      <text x="266" y="121" text-anchor="middle" class="svg-text-xs">CÓ_BẢN</text>

      <!-- Nét đôi sang BẢN_SAO -->
      <line x1="322" y1="114" x2="378" y2="114" class="svg-line"/>
      <line x1="322" y1="120" x2="378" y2="120" class="svg-line"/>
      <text x="350" y="105" text-anchor="middle" class="svg-text-bold svg-accent-blue">N</text>

      <!-- Thực thể yếu BẢN_SAO -->
      <rect x="378" y="90" width="126" height="54" class="svg-entity"/>
      <rect x="384" y="96" width="114" height="42" class="svg-entity"/>
      <text x="441" y="122" text-anchor="middle" class="svg-text-bold">BẢN_SAO</text>
      <line x1="441" y1="90" x2="441" y2="54" class="svg-line"/>
      <ellipse cx="441" cy="36" rx="54" ry="17" class="svg-attr"/>
      <text x="441" y="40" text-anchor="middle" class="svg-text-bold">SoBanSao</text>
      <line x1="408" y1="44" x2="474" y2="44" class="svg-line svg-dashed"/>

      <!-- Liên kết MƯỢN tới ĐỘC_GIẢ -->
      <line x1="504" y1="117" x2="544" y2="117" class="svg-line"/>
      <polygon points="586,92 628,117 586,142 544,117" class="svg-rel"/>
      <text x="586" y="121" text-anchor="middle" class="svg-text-xs">MƯỢN</text>
      <line x1="586" y1="142" x2="586" y2="174" class="svg-line"/>
      <rect x="522" y="174" width="128" height="42" class="svg-entity"/>
      <text x="586" y="199" text-anchor="middle" class="svg-text-bold">ĐỘC_GIẢ</text>

      <!-- Thuộc tính NgayMuon -->
      <line x1="586" y1="92" x2="586" y2="56" class="svg-line"/>
      <ellipse cx="586" cy="38" rx="52" ry="17" class="svg-attr"/>
      <text x="586" y="42" text-anchor="middle" class="svg-text-xs">NgayMuon</text>
    </svg>`
  },

  er_quiz_school_eer: {
    title: "Sơ đồ EER tình huống: Phân lớp Tài khoản Ngân hàng & Nhân sự",
    svg: `<svg viewBox="0 0 720 240" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Trái: TAI_KHOAN === (d) -> TK_TIET_KIEM, TK_THANH_TOAN -->
      <rect x="108" y="20" width="144" height="42" class="svg-entity"/>
      <text x="180" y="46" text-anchor="middle" class="svg-text-bold">TÀI_KHOẢN</text>
      <line x1="177" y1="62" x2="177" y2="100" class="svg-line"/>
      <line x1="183" y1="62" x2="183" y2="100" class="svg-line"/>
      <circle cx="180" cy="116" r="16" class="svg-box"/>
      <text x="180" y="121" text-anchor="middle" class="svg-text-bold svg-accent-blue">d</text>
      <line x1="167" y1="128" x2="96" y2="180" class="svg-line"/>
      <line x1="193" y1="128" x2="264" y2="180" class="svg-line"/>
      <rect x="26" y="180" width="136" height="42" class="svg-entity"/>
      <text x="94" y="205" text-anchor="middle" class="svg-text-sm">TK_TIẾT_KIỆM</text>
      <rect x="196" y="180" width="142" height="42" class="svg-entity"/>
      <text x="267" y="205" text-anchor="middle" class="svg-text-sm">TK_THANH_TOÁN</text>

      <line x1="366" y1="16" x2="366" y2="226" class="svg-divider"/>

      <!-- Phải: NGUOI --- (o) -> SINH_VIEN, GIANG_VIEN -->
      <rect x="473" y="20" width="144" height="42" class="svg-entity"/>
      <text x="545" y="46" text-anchor="middle" class="svg-text-bold">NGƯỜI</text>
      <line x1="545" y1="62" x2="545" y2="100" class="svg-line"/>
      <circle cx="545" cy="116" r="16" class="svg-box"/>
      <text x="545" y="121" text-anchor="middle" class="svg-text-bold svg-accent-purple">o</text>
      <line x1="532" y1="128" x2="460" y2="180" class="svg-line"/>
      <line x1="558" y1="128" x2="630" y2="180" class="svg-line"/>
      <rect x="394" y="180" width="132" height="42" class="svg-entity"/>
      <text x="460" y="205" text-anchor="middle" class="svg-text-sm">SINH_VIÊN</text>
      <rect x="564" y="180" width="132" height="42" class="svg-entity"/>
      <text x="630" y="205" text-anchor="middle" class="svg-text-sm">GIẢNG_VIÊN</text>
    </svg>`
  },

  er_quiz_company_full: {
    title: "Sơ đồ ER tình huống: Công ty (1:1 Quản lý, 1:N Làm việc & Đệ quy)",
    svg: `<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- PHÒNG_BAN -->
      <rect x="30" y="96" width="140" height="48" class="svg-entity"/>
      <text x="100" y="125" text-anchor="middle" class="svg-text-bold">PHÒNG_BAN</text>

      <!-- Liên kết trên: QUẢN_LÝ (1:1) -->
      <polyline points="100,96 100,52 248,52" fill="none" class="svg-line"/>
      <text x="174" y="42" text-anchor="middle" class="svg-text-bold svg-accent-amber">1 (toàn phần)</text>
      <polygon points="310,24 372,52 310,80 248,52" class="svg-rel"/>
      <text x="310" y="56" text-anchor="middle" class="svg-text-xs">QUẢN_LÝ</text>
      <polyline points="372,52 500,52 500,96" fill="none" class="svg-line"/>
      <text x="436" y="42" text-anchor="middle" class="svg-text-bold svg-accent-amber">1 (bộ phận)</text>

      <!-- Liên kết giữa: LÀM_VIỆC (1:N) -->
      <line x1="170" y1="120" x2="248" y2="120" class="svg-line"/>
      <text x="208" y="110" text-anchor="middle" class="svg-text-bold svg-accent-blue">1</text>
      <polygon points="310,92 372,120 310,148 248,120" class="svg-rel"/>
      <text x="310" y="124" text-anchor="middle" class="svg-text-xs">LÀM_VIỆC</text>
      <line x1="372" y1="117" x2="430" y2="117" class="svg-line"/>
      <line x1="372" y1="123" x2="430" y2="123" class="svg-line"/>
      <text x="401" y="109" text-anchor="middle" class="svg-text-bold svg-accent-blue">N</text>

      <!-- NHÂN_VIÊN -->
      <rect x="430" y="96" width="140" height="48" class="svg-entity"/>
      <text x="500" y="125" text-anchor="middle" class="svg-text-bold">NHÂN_VIÊN</text>

      <!-- Liên kết đệ quy bên phải: GIÁM_SÁT -->
      <polyline points="570,108 646,108 646,162" fill="none" class="svg-line"/>
      <text x="646" y="98" text-anchor="middle" class="svg-text-xs svg-accent-purple">Quản lý (1)</text>
      <polygon points="646,162 700,192 646,222 592,192" class="svg-rel"/>
      <text x="646" y="196" text-anchor="middle" class="svg-text-xs">GIÁM_SÁT</text>
      <polyline points="592,192 500,192 500,144" fill="none" class="svg-line"/>
      <text x="536" y="210" text-anchor="middle" class="svg-text-xs svg-accent-purple">Nhân viên (N)</text>
    </svg>`
  },

  /* =========================================================
     SƠ ĐỒ ER/EER TRỌNG TÂM THI CUỐI KỲ (TỪ ẢNH ĐỀ THI THẬT)
     ========================================================= */
  er_student_transcript: {
    title: "Lược đồ ER: Student — has — Transcript (Thực thể yếu) & Thuộc tính đa trị phức hợp Note",
    svg: `<svg viewBox="0 0 720 270" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Student -->
      <rect x="40" y="90" width="130" height="46" class="svg-entity"/>
      <text x="105" y="118" text-anchor="middle" class="svg-text-bold">Student</text>
      <!-- SID (PK) & Name -->
      <line x1="78" y1="136" x2="62" y2="178" class="svg-line"/>
      <ellipse cx="58" cy="196" rx="44" ry="18" class="svg-attr"/>
      <text x="58" y="200" text-anchor="middle" text-decoration="underline" class="svg-text-bold">SID</text>
      <line x1="132" y1="136" x2="152" y2="178" class="svg-line"/>
      <ellipse cx="158" cy="196" rx="46" ry="18" class="svg-attr"/>
      <text x="158" y="200" text-anchor="middle" class="svg-text-sm">Name</text>

      <!-- 1 : N identifying relationship has -->
      <line x1="170" y1="113" x2="255" y2="113" class="svg-line"/>
      <text x="210" y="103" text-anchor="middle" class="svg-text-bold svg-accent-blue">1</text>
      <polygon points="315,78 375,113 315,148 255,113" class="svg-rel"/>
      <polygon points="315,85 365,113 315,141 265,113" fill="none" class="svg-rel"/>
      <text x="315" y="117" text-anchor="middle" class="svg-text-bold">has</text>
      <line x1="375" y1="110" x2="460" y2="110" class="svg-line"/>
      <line x1="375" y1="116" x2="460" y2="116" class="svg-line"/>
      <text x="418" y="102" text-anchor="middle" class="svg-text-bold svg-accent-blue">N</text>

      <!-- Weak Entity Transcript -->
      <rect x="460" y="88" width="150" height="50" class="svg-entity"/>
      <rect x="465" y="93" width="140" height="40" fill="none" class="svg-entity"/>
      <text x="535" y="118" text-anchor="middle" class="svg-text-bold">Transcript</text>

      <!-- Partial key Term & GPA -->
      <line x1="505" y1="88" x2="480" y2="52" class="svg-line"/>
      <ellipse cx="472" cy="34" rx="46" ry="18" class="svg-attr"/>
      <text x="472" y="38" text-anchor="middle" class="svg-text-bold">Term</text>
      <line x1="452" y1="42" x2="492" y2="42" class="svg-line svg-dashed"/>

      <line x1="565" y1="88" x2="592" y2="52" class="svg-line"/>
      <ellipse cx="602" cy="34" rx="44" ry="18" class="svg-attr"/>
      <text x="602" y="38" text-anchor="middle" class="svg-text-sm">GPA</text>

      <!-- Multivalued composite attribute Note -->
      <line x1="535" y1="138" x2="535" y2="164" class="svg-line"/>
      <ellipse cx="535" cy="184" rx="52" ry="20" class="svg-attr"/>
      <ellipse cx="535" cy="184" rx="46" ry="15" fill="none" class="svg-attr"/>
      <text x="535" y="188" text-anchor="middle" class="svg-text-bold svg-accent-amber">Note</text>

      <!-- Sub-attributes NoteNo & Text -->
      <line x1="500" y1="200" x2="465" y2="226" class="svg-line"/>
      <ellipse cx="452" cy="242" rx="48" ry="16" class="svg-attr"/>
      <text x="452" y="246" text-anchor="middle" class="svg-text-sm">NoteNo</text>

      <line x1="570" y1="200" x2="605" y2="226" class="svg-line"/>
      <ellipse cx="618" cy="242" rx="44" ry="16" class="svg-attr"/>
      <text x="618" y="246" text-anchor="middle" class="svg-text-sm">Text</text>
    </svg>`
  },

  er_person_isa: {
    title: "Lược đồ EER: Chuyên biệt hóa ISA (Overlapping) — Person → Student / Teacher",
    svg: `<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Attributes of Person -->
      <ellipse cx="220" cy="34" rx="44" ry="17" class="svg-attr"/>
      <text x="220" y="38" text-anchor="middle" text-decoration="underline" class="svg-text-bold">PID</text>
      <line x1="250" y1="48" x2="320" y2="76" class="svg-line"/>

      <ellipse cx="360" cy="34" rx="48" ry="17" class="svg-attr"/>
      <text x="360" y="38" text-anchor="middle" class="svg-text-sm">Name</text>
      <line x1="360" y1="51" x2="360" y2="76" class="svg-line"/>

      <ellipse cx="500" cy="34" rx="44" ry="17" class="svg-attr"/>
      <text x="500" y="38" text-anchor="middle" class="svg-text-sm">DOB</text>
      <line x1="470" y1="48" x2="400" y2="76" class="svg-line"/>

      <!-- Person -->
      <rect x="295" y="76" width="130" height="42" class="svg-entity"/>
      <text x="360" y="102" text-anchor="middle" class="svg-text-bold">Person</text>

      <!-- ISA Triangle -->
      <line x1="360" y1="118" x2="360" y2="142" class="svg-line"/>
      <polygon points="360,142 396,178 324,178" class="svg-rel"/>
      <text x="360" y="170" text-anchor="middle" class="svg-text-bold">ISA</text>
      <text x="456" y="166" text-anchor="middle" class="svg-text-bold svg-accent-amber">(Overlapping)</text>

      <!-- Branches to Student & Teacher -->
      <polyline points="360,178 360,192 230,192 230,208" fill="none" class="svg-line"/>
      <polyline points="360,192 490,192 490,208" fill="none" class="svg-line"/>

      <!-- Student & Major -->
      <rect x="165" y="208" width="130" height="40" class="svg-entity"/>
      <text x="230" y="233" text-anchor="middle" class="svg-text-bold">Student</text>
      <line x1="165" y1="228" x2="118" y2="228" class="svg-line"/>
      <ellipse cx="72" cy="228" rx="46" ry="17" class="svg-attr"/>
      <text x="72" y="232" text-anchor="middle" class="svg-text-sm">Major</text>

      <!-- Teacher & Salary -->
      <rect x="425" y="208" width="130" height="40" class="svg-entity"/>
      <text x="490" y="233" text-anchor="middle" class="svg-text-bold">Teacher</text>
      <line x1="555" y1="228" x2="602" y2="228" class="svg-line"/>
      <ellipse cx="648" cy="228" rx="46" ry="17" class="svg-attr"/>
      <text x="648" y="232" text-anchor="middle" class="svg-text-sm">Salary</text>
    </svg>`
  },

  er_airline_flight: {
    title: "Lược đồ ER: Airline — operates (1:N) — Flight & 2 liên kết departs_from / lands_at (N:1) tới Airport",
    svg: `<svg viewBox="0 0 720 275" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Airline -->
      <rect x="35" y="66" width="130" height="44" class="svg-entity"/>
      <text x="100" y="93" text-anchor="middle" class="svg-text-bold">Airline</text>
      <line x1="72" y1="110" x2="58" y2="145" class="svg-line"/>
      <ellipse cx="55" cy="162" rx="46" ry="16" class="svg-attr"/>
      <text x="55" y="166" text-anchor="middle" text-decoration="underline" class="svg-text-bold">AirlineID</text>
      <line x1="128" y1="110" x2="148" y2="145" class="svg-line"/>
      <ellipse cx="155" cy="162" rx="42" ry="16" class="svg-attr"/>
      <text x="155" y="166" text-anchor="middle" class="svg-text-sm">Name</text>

      <!-- operates (1:N) -->
      <line x1="165" y1="88" x2="235" y2="88" class="svg-line"/>
      <text x="200" y="79" text-anchor="middle" class="svg-text-bold svg-accent-blue">1</text>
      <polygon points="295,60 355,88 295,116 235,88" class="svg-rel"/>
      <text x="295" y="92" text-anchor="middle" class="svg-text-sm">operates</text>
      <line x1="355" y1="85" x2="430" y2="85" class="svg-line"/>
      <line x1="355" y1="91" x2="430" y2="91" class="svg-line"/>
      <text x="392" y="77" text-anchor="middle" class="svg-text-bold svg-accent-blue">N</text>

      <!-- Flight + FlightID -->
      <ellipse cx="520" cy="28" rx="48" ry="16" class="svg-attr"/>
      <text x="520" y="32" text-anchor="middle" text-decoration="underline" class="svg-text-bold">FlightID</text>
      <line x1="520" y1="44" x2="520" y2="66" class="svg-line"/>
      <rect x="430" y="66" width="180" height="44" class="svg-entity"/>
      <text x="520" y="93" text-anchor="middle" class="svg-text-bold">Flight</text>

      <!-- departs_from (N:1) -->
      <line x1="470" y1="110" x2="470" y2="140" class="svg-line"/>
      <text x="458" y="130" class="svg-text-bold svg-accent-blue">N</text>
      <polygon points="470,140 522,164 470,188 418,164" class="svg-rel"/>
      <text x="470" y="168" text-anchor="middle" class="svg-text-xs">departs_from</text>
      <line x1="470" y1="188" x2="470" y2="216" class="svg-line"/>
      <text x="458" y="208" class="svg-text-bold svg-accent-blue">1</text>

      <!-- lands_at (N:1) -->
      <line x1="575" y1="110" x2="575" y2="140" class="svg-line"/>
      <text x="588" y="130" class="svg-text-bold svg-accent-blue">N</text>
      <polygon points="575,140 627,164 575,188 523,164" class="svg-rel"/>
      <text x="575" y="168" text-anchor="middle" class="svg-text-xs">lands_at</text>
      <line x1="575" y1="188" x2="575" y2="216" class="svg-line"/>
      <text x="588" y="208" class="svg-text-bold svg-accent-blue">1</text>

      <!-- Airport + AirportID & Name -->
      <rect x="440" y="216" width="160" height="44" class="svg-entity"/>
      <text x="520" y="243" text-anchor="middle" class="svg-text-bold">Airport</text>
      <line x1="440" y1="238" x2="395" y2="238" class="svg-line"/>
      <ellipse cx="348" cy="238" rx="48" ry="16" class="svg-attr"/>
      <text x="348" y="242" text-anchor="middle" text-decoration="underline" class="svg-text-bold">AirportID</text>
      <line x1="600" y1="238" x2="635" y2="238" class="svg-line"/>
      <ellipse cx="674" cy="238" rx="38" ry="16" class="svg-attr"/>
      <text x="674" y="242" text-anchor="middle" class="svg-text-sm">Name</text>
    </svg>`
  },

  er_farmer_supply: {
    title: "Lược đồ ER: Liên kết bậc 3 Supply(Price) giữa Farmer, Crop, Market & Thuộc tính đa trị phức hợp ContactPhone",
    svg: `<svg viewBox="0 0 720 285" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Farmer (Left) -->
      <rect x="40" y="95" width="120" height="44" class="svg-entity"/>
      <text x="100" y="122" text-anchor="middle" class="svg-text-bold">Farmer</text>
      <line x1="72" y1="95" x2="58" y2="56" class="svg-line"/>
      <ellipse cx="56" cy="38" rx="46" ry="16" class="svg-attr"/>
      <text x="56" y="42" text-anchor="middle" text-decoration="underline" class="svg-text-bold">FarmerID</text>
      <line x1="128" y1="95" x2="146" y2="56" class="svg-line"/>
      <ellipse cx="152" cy="38" rx="40" ry="16" class="svg-attr"/>
      <text x="152" y="42" text-anchor="middle" class="svg-text-sm">Name</text>

      <!-- Ternary Relationship Supply (Center) -->
      <line x1="160" y1="117" x2="265" y2="117" class="svg-line"/>
      <text x="212" y="108" text-anchor="middle" class="svg-text-bold svg-accent-blue">M</text>
      <polygon points="325,82 385,117 325,152 265,117" class="svg-rel"/>
      <text x="325" y="121" text-anchor="middle" class="svg-text-bold">Supply</text>
      <!-- Price attribute on Supply -->
      <line x1="325" y1="82" x2="325" y2="54" class="svg-line"/>
      <ellipse cx="325" cy="36" rx="42" ry="16" class="svg-attr"/>
      <text x="325" y="40" text-anchor="middle" class="svg-text-sm">Price</text>

      <!-- Crop (Bottom) -->
      <line x1="325" y1="152" x2="325" y2="194" class="svg-line"/>
      <text x="338" y="178" text-anchor="middle" class="svg-text-bold svg-accent-blue">P</text>
      <rect x="265" y="194" width="120" height="44" class="svg-entity"/>
      <text x="325" y="221" text-anchor="middle" class="svg-text-bold">Crop</text>
      <line x1="265" y1="216" x2="218" y2="236" class="svg-line"/>
      <ellipse cx="174" cy="248" rx="44" ry="16" class="svg-attr"/>
      <text x="174" y="252" text-anchor="middle" text-decoration="underline" class="svg-text-bold">CropID</text>
      <line x1="385" y1="216" x2="424" y2="236" class="svg-line"/>
      <ellipse cx="462" cy="248" rx="38" ry="16" class="svg-attr"/>
      <text x="462" y="252" text-anchor="middle" class="svg-text-sm">Name</text>

      <!-- Market (Right) -->
      <line x1="385" y1="117" x2="495" y2="117" class="svg-line"/>
      <text x="440" y="108" text-anchor="middle" class="svg-text-bold svg-accent-blue">N</text>
      <rect x="495" y="95" width="130" height="44" class="svg-entity"/>
      <text x="560" y="122" text-anchor="middle" class="svg-text-bold">Market</text>
      <line x1="530" y1="95" x2="512" y2="56" class="svg-line"/>
      <ellipse cx="508" cy="38" rx="48" ry="16" class="svg-attr"/>
      <text x="508" y="42" text-anchor="middle" text-decoration="underline" class="svg-text-bold">MarketID</text>
      <line x1="590" y1="95" x2="612" y2="56" class="svg-line"/>
      <ellipse cx="622" cy="38" rx="40" ry="16" class="svg-attr"/>
      <text x="622" y="42" text-anchor="middle" class="svg-text-sm">Name</text>

      <!-- Multivalued Composite ContactPhone on Market -->
      <line x1="560" y1="139" x2="560" y2="168" class="svg-line"/>
      <ellipse cx="560" cy="188" rx="68" ry="20" class="svg-attr"/>
      <ellipse cx="560" cy="188" rx="62" ry="15" fill="none" class="svg-attr"/>
      <text x="560" y="192" text-anchor="middle" class="svg-text-bold svg-accent-amber">ContactPhone</text>
      <line x1="530" y1="206" x2="518" y2="236" class="svg-line"/>
      <ellipse cx="520" cy="254" rx="50" ry="15" class="svg-attr"/>
      <text x="520" y="258" text-anchor="middle" class="svg-text-xs">PhoneType</text>
      <line x1="595" y1="206" x2="628" y2="236" class="svg-line"/>
      <ellipse cx="645" cy="254" rx="58" ry="15" class="svg-attr"/>
      <text x="645" y="258" text-anchor="middle" class="svg-text-xs">PhoneNumber</text>
    </svg>`
  },

  er_clinic_doctor: {
    title: "Lược đồ ER: Clinic — works_at (M:N, thuộc tính phức hợp Schedule) — Doctor",
    svg: `<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg" class="csdl-svg">
      <!-- Clinic -->
      <rect x="45" y="70" width="130" height="44" class="svg-entity"/>
      <text x="110" y="97" text-anchor="middle" class="svg-text-bold">Clinic</text>
      <line x1="80" y1="70" x2="64" y2="38" class="svg-line"/>
      <ellipse cx="62" cy="24" rx="46" ry="15" class="svg-attr"/>
      <text x="62" y="28" text-anchor="middle" text-decoration="underline" class="svg-text-bold">ClinicID</text>
      <line x1="140" y1="70" x2="158" y2="38" class="svg-line"/>
      <ellipse cx="164" cy="24" rx="40" ry="15" class="svg-attr"/>
      <text x="164" y="28" text-anchor="middle" class="svg-text-sm">Name</text>

      <!-- works_at (M:N, Doctor total participation) -->
      <line x1="175" y1="92" x2="290" y2="92" class="svg-line"/>
      <text x="232" y="82" text-anchor="middle" class="svg-text-bold svg-accent-blue">M</text>
      <polygon points="360,58 430,92 360,126 290,92" class="svg-rel"/>
      <text x="360" y="96" text-anchor="middle" class="svg-text-bold">works_at</text>
      <line x1="430" y1="89" x2="545" y2="89" class="svg-line"/>
      <line x1="430" y1="95" x2="545" y2="95" class="svg-line"/>
      <text x="488" y="81" text-anchor="middle" class="svg-text-bold svg-accent-blue">N</text>

      <!-- Doctor -->
      <rect x="545" y="70" width="130" height="44" class="svg-entity"/>
      <text x="610" y="97" text-anchor="middle" class="svg-text-bold">Doctor</text>
      <line x1="580" y1="70" x2="564" y2="38" class="svg-line"/>
      <ellipse cx="562" cy="24" rx="38" ry="15" class="svg-attr"/>
      <text x="562" y="28" text-anchor="middle" text-decoration="underline" class="svg-text-bold">DID</text>
      <line x1="640" y1="70" x2="658" y2="38" class="svg-line"/>
      <ellipse cx="664" cy="24" rx="40" ry="15" class="svg-attr"/>
      <text x="664" y="28" text-anchor="middle" class="svg-text-sm">Name</text>

      <!-- Composite attribute Schedule on works_at -->
      <line x1="360" y1="126" x2="360" y2="152" class="svg-line"/>
      <ellipse cx="360" cy="170" rx="54" ry="17" class="svg-attr"/>
      <text x="360" y="174" text-anchor="middle" class="svg-text-bold svg-accent-amber">Schedule</text>

      <!-- Sub-attributes DayOfWeek, StartTime, EndTime -->
      <line x1="322" y1="182" x2="232" y2="210" class="svg-line"/>
      <ellipse cx="212" cy="224" rx="54" ry="15" class="svg-attr"/>
      <text x="212" y="228" text-anchor="middle" class="svg-text-xs">DayOfWeek</text>

      <line x1="360" y1="187" x2="360" y2="209" class="svg-line"/>
      <ellipse cx="360" cy="224" rx="50" ry="15" class="svg-attr"/>
      <text x="360" y="228" text-anchor="middle" class="svg-text-xs">StartTime</text>

      <line x1="398" y1="182" x2="488" y2="210" class="svg-line"/>
      <ellipse cx="508" cy="224" rx="48" ry="15" class="svg-attr"/>
      <text x="508" y="228" text-anchor="middle" class="svg-text-xs">EndTime</text>
    </svg>`
  }
};
