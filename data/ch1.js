window.CSDL_DATA.chapters.push({
  id: "ch1",
  number: 1,
  title: "Tổng quan CSDL, DBMS & Kiến trúc 3 mức",
  shortTitle: "Tổng quan CSDL & DBMS",
  icon: "🏛️",
  color: "#2563eb",
  summary: "Nắm vững bản chất dữ liệu và thông tin, kiến trúc bên trong của DBMS, vai trò các tác nhân, lựa chọn triển khai On-Premise/Cloud và kiến trúc trừu tượng 3 mức đảm bảo độc lập dữ liệu.",
  theory: [
    {
      heading: "1. Dữ liệu thô, Thông tin & Dữ liệu dẫn xuất",
      points: [
        "<strong>Dữ liệu thô (Raw Data)</strong> là các sự kiện rời rạc chưa có ngữ cảnh (vd: số <code>38.5</code>). Khi gắn thêm <strong>ngữ cảnh và Siêu dữ liệu (Metadata)</strong>, dữ liệu trở thành <strong>Thông tin (Information)</strong> có giá trị ra quyết định.",
        "<strong>Dữ liệu lưu trữ (Stored/Physical Data)</strong> được ghi thực sự trên đĩa (vd: <code>NgaySinh</code>, các giao dịch thu/chi).",
        "<strong>Dữ liệu dẫn xuất (Derived Data)</strong> được tính toán từ dữ liệu lưu trữ theo 2 chiến lược: <strong>On-the-fly</strong> (tính khi truy vấn — tiết kiệm dung lượng, luôn mới, vd: <code>Tuổi</code>) hoặc <strong>Materialization</strong> (lưu sẵn kết quả và cập nhật khi có thay đổi — tăng tốc đọc, vd: <code>Số dư ngân hàng</code>, <code>GPA</code>)."
      ],
      example: "Trên thẻ sinh viên, ngày sinh '15/08/2004' là dữ liệu lưu trữ. Tuổi hiện tại được hệ thống tính động (On-the-fly) mỗi lần mở hồ sơ để không bao giờ lỗi thời, còn GPA tích lũy thường được lưu sẵn (Materialization) để in bảng điểm tức thì mà không phải cộng lại hàng chục môn học."
    },
    {
      heading: "2. Kiến trúc bên trong DBMS & Các nhóm thao tác",
      points: [
        "<strong>Lưu trữ vật lý & Siêu dữ liệu</strong>: Dữ liệu nằm trên HDD/SSD (bộ nhớ cấp 3). <strong>Data Dictionary</strong> lưu Metadata (tên bảng, kiểu dữ liệu, ràng buộc) đóng vai trò như 'bản đồ' của CSDL. <strong>Chỉ mục B-tree</strong> thấp và rộng giúp giảm tối đa số lần đọc/ghi đĩa (I/O).",
        "<strong>Storage Manager</strong> gồm <code>File Manager</code> và <code>Buffer Manager</code> quản lý vùng nhớ đệm <strong>Buffer Pool</strong> trên RAM, dùng thuật toán thay thế trang như <code>LRU</code> hoặc <code>Clock</code>; có thể chạy trên File System của HĐH hoặc ghi trực tiếp <strong>Raw Disk</strong>.",
        "<strong>Query Processor</strong> xử lý truy vấn qua 3 bước: <em>Parsing & Translation</em> → <em>Query Optimization</em> (chọn <strong>Execution Plan</strong> chi phí thấp nhất) → <em>Execution Engine</em>.",
        "<strong>Transaction Manager</strong> đảm bảo 4 tính chất <strong>ACID</strong>: <em>Atomicity</em> (nguyên tử), <em>Consistency</em> (nhất quán), <em>Isolation</em> (cô lập), <em>Durability</em> (bền vững).",
        "<strong>3 nhóm ngôn ngữ thao tác</strong>: <code>DDL</code> (định nghĩa cấu trúc: CREATE, ALTER, DROP), <code>DML</code> (thêm/sửa/xóa dữ liệu: INSERT, UPDATE, DELETE), <code>DQL</code> (truy vấn dữ liệu: SELECT)."
      ],
      example: "Khi bạn chuyển 500.000đ qua app ngân hàng, Transaction Manager đảm bảo tính Atomicity: nếu trừ tiền tài khoản bạn thành công nhưng cộng tiền người nhận bị lỗi mất điện, toàn bộ giao dịch sẽ hủy (rollback) để không ai bị mất oan tiền."
    },
    {
      heading: "3. Các tác nhân trong môi trường CSDL",
      points: [
        "<strong>DA (Data Administrator)</strong>: Quản trị dữ liệu ở tầm <em>nghiệp vụ và chiến lược</em> (mức khái niệm/logic), quyết định chính sách sở hữu, chuẩn hóa và ai được quyền xem dữ liệu gì.",
        "<strong>DBA (Database Administrator)</strong>: Quản trị kỹ thuật ở <em>mức vật lý</em> — cài đặt DBMS, phân quyền thực thi, sao lưu/phục hồi (backup/recovery), tinh chỉnh hiệu năng (tuning).",
        "<strong>Database Designers</strong>: Chia thành <em>Thiết kế Logic</em> (độc lập với DBMS cụ thể) và <em>Thiết kế Vật lý</em> (phụ thuộc DBMS và phần cứng SSD/HDD).",
        "<strong>Application Developers</strong>: Lập trình viên viết ứng dụng kết nối CSDL thực hiện các thao tác <code>CRUD</code>.",
        "<strong>End Users</strong>: Gồm <em>Naive Users</em> (người dùng phổ thông thao tác qua giao diện GUI/form có sẵn) và <em>Sophisticated/Power Users</em> (người dùng chuyên sâu tự viết truy vấn SQL/Ad-hoc)."
      ],
      example: "Trong thư viện khoa học: Ban giám đốc (DA) quy định sinh viên chỉ được mượn tối đa 5 cuốn; kỹ sư IT (DBA) cấu hình sao lưu lúc 2h sáng; thủ thư bấm nút quét mã vạch là Naive User; còn chuyên viên phân tích tự viết SQL thống kê đầu sách hot là Sophisticated User."
    },
    {
      heading: "4. Ưu điểm, Nhược điểm & Mô hình triển khai DBMS",
      points: [
        "<strong>Ưu điểm cốt lõi</strong>: Kiểm soát dư thừa dữ liệu (tiền đề tiên quyết), đảm bảo nhất quán, áp đặt ràng buộc toàn vẹn, hỗ trợ chia sẻ đồng thời, bảo mật chặt chẽ và phục hồi sau sự cố.",
        "<strong>Nhược điểm cần cân nhắc</strong>: Chi phí bản quyền/phần cứng/nhân sự cao, độ phức tạp quản trị lớn, nguy cơ lệ thuộc nhà cung cấp (<strong>Vendor Lock-in</strong>) và rủi ro tập trung điểm lỗi duy nhất (<strong>Single Point of Failure</strong>).",
        "<strong>On-Premise</strong>: Tự đầu tư máy chủ tại chỗ, chi phí đầu tư ban đầu (<code>CAPEX</code>) cao nhưng <em>kiểm soát dữ liệu tuyệt đối</em> — phù hợp ngân hàng nhà nước, quốc phòng, bệnh viện lớn.",
        "<strong>Cloud DBaaS</strong>: Thuê dịch vụ theo nhu cầu (<code>OPEX</code>, <em>pay-as-you-go</em>), co giãn linh hoạt (<em>Elasticity/Scalability</em>), rút ngắn thời gian ra thị trường (<em>time-to-market</em>) — phù hợp startup, ứng dụng giao đồ ăn."
      ],
      example: "Một startup giao đồ ăn chọn Cloud DBaaS để buổi trưa 11h–13h tự động tăng gấp 5 lần sức tải khi đơn nổ dồn dập rồi giảm lại vào chiều tối; ngược lại, Ngân hàng Nhà nước chọn On-Premise để đảm bảo dữ liệu tài chính quốc gia nằm hoàn toàn trong trung tâm dữ liệu nội bộ."
    },
    {
      heading: "5. Kiến trúc trừu tượng 3 mức (ANSI-SPARC)",
      points: [
        "<strong>Mức ngoài (External Level)</strong>: Gồm <em>nhiều</em> góc nhìn (External Views) tùy biến theo vai trò người dùng; hỗ trợ ẩn tàng dữ liệu nhạy cảm, định dạng hiển thị và tính dữ liệu dẫn xuất.",
        "<strong>Mức khái niệm (Conceptual Level)</strong>: Chỉ có <em>1 lược đồ duy nhất</em> mô tả toàn bộ thực thể, thuộc tính, liên kết và ràng buộc của tổ chức — tập trung vào <strong>What</strong> (lưu cái gì), không quan tâm <strong>How</strong> (lưu thế nào), hoàn toàn độc lập vật lý.",
        "<strong>Mức trong (Internal Level)</strong>: Chỉ có <em>1 lược đồ duy nhất</em> mô tả cấu trúc lưu trữ (<code>B-Trees</code>, <code>Hashing</code>, <code>Indexing</code>, nén dữ liệu) nhằm tối ưu thời gian truy xuất và không gian đĩa.",
        "<strong>Mức vật lý (Physical Level)</strong>: Dưới mức trong, do HĐH hoặc Raw Disk quản lý trực tiếp các khối <code>Sector</code>, <code>Cylinder</code>, <code>Cell</code> trên thiết bị phần cứng."
      ],
      example: "Cùng một CSDL đại học: sinh viên đăng nhập chỉ thấy điểm của chính mình (External View 1), phòng tài chính chỉ thấy tình trạng học phí (External View 2); cả hai đều lấy từ 1 lược đồ khái niệm chung, còn bên dưới DBA đánh chỉ mục B-tree trên mã sinh viên ở mức trong."
    },
    {
      heading: "6. Ánh xạ, Độc lập dữ liệu & Lược đồ vs Thể hiện",
      points: [
        "<strong>Độc lập dữ liệu logic (Logical Data Independence)</strong>: Nhờ ánh xạ <em>Ngoài / Khái niệm</em>, có thể sửa đổi lược đồ khái niệm (thêm cột, thêm bảng) mà không làm hỏng các ứng dụng hay khung nhìn mức ngoài.",
        "<strong>Độc lập dữ liệu vật lý (Physical Data Independence)</strong>: Nhờ ánh xạ <em>Khái niệm / Trong</em>, có thể thay đổi cấu trúc lưu trữ (đổi HDD sang SSD, thêm chỉ mục B-tree, đổi hàm băm) mà không cần sửa lược đồ khái niệm hay code ứng dụng.",
        "<strong>Lược đồ (Schema)</strong>: Là 'khung xương' cấu trúc của CSDL (định nghĩa bảng, cột, ràng buộc), được thiết kế cẩn thận và <em>rất ít thay đổi</em>.",
        "<strong>Thể hiện (Instance / Snapshot)</strong>: Là tập dữ liệu thực tế lưu trong CSDL tại một thời điểm cụ thể, <em>thay đổi liên tục</em> theo từng thao tác thêm, sửa, xóa."
      ],
      example: "Lược đồ giống như mẫu bảng điểm trống có sẵn các cột (MSSV, Họ tên, Điểm), còn Thể hiện giống như bức ảnh chụp bảng điểm có đầy đủ tên và điểm sinh viên vào đúng 9h00 sáng nay — chỉ 1 phút sau khi giảng viên nhập thêm điểm, Thể hiện đã đổi nhưng Lược đồ vẫn giữ nguyên."
    }
  ],
  questions: [
    {
      id: "ch1_q1",
      q: "Yếu tố nào biến đổi 'Dữ liệu thô' (Raw Data) thành 'Thông tin' (Information) có giá trị ra quyết định?",
      options: [
        "Ngữ cảnh và Siêu dữ liệu (Metadata)",
        "Tốc độ đọc ghi của ổ cứng SSD",
        "Dung lượng lớn của bộ nhớ RAM",
        "Số lượng bản sao lưu trên đám mây"
      ],
      answer: 0,
      explain: "Dữ liệu thô (như con số 38.5) chỉ trở thành thông tin có ý nghĩa khi được đặt trong ngữ cảnh cụ thể và đi kèm Metadata (vd: nhiệt độ cơ thể bệnh nhân A là 38.5°C)."
    },
    {
      id: "ch1_q2",
      q: "Trong DBMS, 'Data Dictionary' (Từ điển dữ liệu) dùng để lưu trữ thành phần nào sau đây?",
      options: [
        "Dữ liệu giao dịch của khách hàng",
        "Siêu dữ liệu (Metadata) mô tả cấu trúc và ràng buộc của CSDL",
        "Mã nguồn giao diện của ứng dụng người dùng",
        "Bản sao lưu vật lý của hệ điều hành"
      ],
      answer: 1,
      explain: "Data Dictionary lưu Metadata (tên bảng, kiểu dữ liệu, khóa, ràng buộc, phân quyền), đóng vai trò như 'bản đồ' giúp DBMS hiểu và quản lý CSDL."
    },
    {
      id: "ch1_q3",
      q: "Vì sao chỉ mục B-tree trong DBMS được thiết kế có cấu trúc 'thấp và rộng'?",
      options: [
        "Để chiếm nhiều dung lượng bộ nhớ RAM hơn",
        "Để giảm tối đa số lần truy xuất đọc/ghi đĩa (I/O)",
        "Để thay thế hoàn toàn chức năng của Transaction Manager",
        "Để mã hóa dữ liệu người dùng chống tin tặc"
      ],
      answer: 1,
      explain: "Truy xuất đĩa (I/O) rất chậm so với RAM. Cây B-tree thấp (ít tầng) và rộng (nhiều khóa mỗi nút) giúp tìm kiếm dữ liệu chỉ trong vài lần đọc trang đĩa."
    },
    {
      id: "ch1_q4",
      q: "Thành phần nào trong DBMS chịu trách nhiệm quản lý vùng nhớ đệm Buffer Pool và quyết định trang dữ liệu nào được giữ trên RAM?",
      options: [
        "Query Optimizer",
        "DDL Compiler",
        "Buffer Manager (thuộc Storage Manager)",
        "External View Mapper"
      ],
      answer: 2,
      explain: "Buffer Manager thuộc Storage Manager quản lý Buffer Pool trên RAM và dùng các thuật toán thay thế trang như LRU hoặc Clock khi bộ đệm đầy."
    },
    {
      id: "ch1_q5",
      q: "Thuật toán LRU (Least Recently Used) và Clock trong DBMS được sử dụng ở đâu?",
      options: [
        "Trong Query Parser để kiểm tra cú pháp SQL",
        "Trong Transaction Manager để kiểm tra quyền truy cập",
        "Trong Data Dictionary để tạo khóa ngoại",
        "Trong Buffer Manager để chọn trang thay thế khi Buffer Pool đầy"
      ],
      answer: 3,
      explain: "Khi Buffer Pool hết chỗ và cần nạp trang mới từ đĩa lên RAM, Buffer Manager dùng thuật toán thay thế trang như LRU hoặc Clock để chọn trang ít được dùng gần đây nhất đẩy ra."
    },
    {
      id: "ch1_q6",
      q: "Thứ tự đúng của các bước xử lý một câu truy vấn trong Query Processor là gì?",
      options: [
        "Parsing & Translation → Query Optimization → Execution Engine",
        "Execution Engine → Parsing & Translation → Query Optimization",
        "Query Optimization → Execution Engine → Parsing & Translation",
        "Parsing & Translation → Execution Engine → Query Optimization"
      ],
      answer: 0,
      explain: "Truy vấn trước hết được phân tích cú pháp & dịch (Parsing & Translation), sau đó tối ưu hóa chọn kế hoạch thực thi chi phí thấp nhất (Query Optimization), cuối cùng thực thi (Execution Engine)."
    },
    {
      id: "ch1_q7",
      q: "Nhiệm vụ cốt lõi của bộ tối ưu hóa truy vấn (Query Optimizer) là gì?",
      options: [
        "Tự động sửa lỗi chính tả trong câu lệnh SQL của lập trình viên",
        "Chọn ra Execution Plan (kế hoạch thực thi) có chi phí thấp nhất",
        "Nén toàn bộ dữ liệu trên ổ cứng HDD",
        "Sao lưu dữ liệu định kỳ sang máy chủ dự phòng"
      ],
      answer: 1,
      explain: "Một câu SQL có thể có nhiều cách thực thi khác nhau; Query Optimizer ước lượng chi phí (I/O, CPU) để chọn Execution Plan hiệu quả nhất."
    },
    {
      id: "ch1_q8",
      q: "Một giao dịch chuyển khoản ngân hàng bị lỗi mất điện giữa chừng sau khi đã trừ tiền người gửi nhưng chưa cộng tiền người nhận. Tính chất nào của ACID đảm bảo hệ thống phải hủy toàn bộ giao dịch để hoàn tiền?",
      options: [
        "Isolation (Cô lập)",
        "Durability (Bền vững)",
        "Atomicity (Nguyên tử)",
        "Scalability (Co giãn)"
      ],
      answer: 2,
      explain: "Atomicity (tính nguyên tử - 'tất cả hoặc không gì cả') đảm bảo mọi thao tác trong giao dịch phải hoàn thành trọn vẹn hoặc cùng hủy bỏ (rollback)."
    },
    {
      id: "ch1_q9",
      q: "Tính chất 'Durability' (Bền vững) trong ACID có ý nghĩa gì?",
      options: [
        "Dữ liệu không được phép có giá trị NULL",
        "Hai giao dịch chạy song song không nhìn thấy dữ liệu dở dang của nhau",
        "CSDL phải luôn thỏa mãn các ràng buộc khóa chính và khóa ngoại",
        "Khi giao dịch đã commit thành công, kết quả sẽ được lưu vĩnh viễn dù hệ thống gặp sự cố ngay sau đó"
      ],
      answer: 3,
      explain: "Durability đảm bảo rằng một khi giao dịch đã xác nhận (commit), thay đổi của nó được ghi nhận bền vững (nhờ nhật ký log) và không bị mất khi mất điện hay sập máy."
    },
    {
      id: "ch1_q10",
      q: "Khi hai người cùng đặt chiếc vé máy bay cuối cùng tại cùng một thời điểm, tính chất nào của ACID giúp tránh tình trạng bán trùng vé cho cả hai người?",
      options: [
        "Isolation (Cô lập)",
        "Atomicity (Nguyên tử)",
        "Durability (Bền vững)",
        "Materialization (Vật chất hóa)"
      ],
      answer: 0,
      explain: "Isolation (tính cô lập) đảm bảo các giao dịch thực thi đồng thời không can thiệp làm sai lệch trạng thái của nhau, tương đương với việc chạy tuần tự."
    },
    {
      id: "ch1_q11",
      q: "Tính chất 'Consistency' (Nhất quán) trong ACID đảm bảo điều gì?",
      options: [
        "Mọi truy vấn đều có thời gian phản hồi dưới 1 giây",
        "Giao dịch chuyển CSDL từ một trạng thái hợp lệ này sang một trạng thái hợp lệ khác theo đúng ràng buộc",
        "Dữ liệu được lưu trữ trùng lặp ở nhiều nơi để dễ tìm kiếm",
        "Người dùng nào cũng có quyền sửa đổi lược đồ bảng"
      ],
      answer: 1,
      explain: "Consistency đảm bảo giao dịch không vi phạm các ràng buộc toàn vẹn (như tổng tiền trước và sau chuyển khoản không đổi, khóa ngoại hợp lệ)."
    },
    {
      id: "ch1_q12",
      q: "Nhóm lệnh nào sau đây thuộc ngôn ngữ định nghĩa dữ liệu (DDL - Data Definition Language)?",
      options: [
        "SELECT, ORDER BY, GROUP BY",
        "INSERT, UPDATE, DELETE",
        "CREATE, ALTER, DROP",
        "COMMIT, ROLLBACK, SAVEPOINT"
      ],
      answer: 2,
      explain: "DDL (CREATE, ALTER, DROP) dùng để tạo, sửa đổi và xóa cấu trúc (lược đồ) của các đối tượng trong CSDL như bảng, khung nhìn, chỉ mục."
    },
    {
      id: "ch1_q13",
      q: "Thao tác thêm một sinh viên mới, cập nhật địa chỉ và xóa bản ghi cũ thuộc nhóm thao tác nào?",
      options: [
        "DDL (Data Definition Language)",
        "DQL (Data Query Language)",
        "DCL (Data Control Language)",
        "DML (Data Manipulation Language)"
      ],
      answer: 3,
      explain: "DML (INSERT, UPDATE, DELETE) chịu trách nhiệm thao tác, thay đổi dữ liệu thực tế bên trong các bảng."
    },
    {
      id: "ch1_q14",
      q: "Câu lệnh `SELECT` để tìm kiếm và lọc danh sách sản phẩm thuộc nhóm ngôn ngữ nào?",
      options: [
        "DQL (Data Query Language)",
        "DDL (Data Definition Language)",
        "DCL (Data Control Language)",
        "Physical Storage Language"
      ],
      answer: 0,
      explain: "DQL (Data Query Language) chuyên dùng để truy vấn, trích xuất dữ liệu từ CSDL mà không làm thay đổi dữ liệu gốc, đại diện là lệnh SELECT."
    },
    {
      id: "ch1_q15",
      q: "Thuộc tính 'Tuổi' của nhân viên không được lưu cố định trên đĩa mà tính bằng `Năm hiện tại - Năm sinh` mỗi khi xem hồ sơ. Đây là chiến lược xử lý dữ liệu dẫn xuất nào?",
      options: [
        "Materialization (Vật chất hóa)",
        "On-the-fly (Tính toán trực tiếp khi truy vấn)",
        "Denormalization (Phi chuẩn hóa)",
        "Hashing (Băm dữ liệu)"
      ],
      answer: 1,
      explain: "Chiến lược On-the-fly tính toán dữ liệu dẫn xuất ngay lúc truy vấn, giúp tiết kiệm dung lượng và đảm bảo giá trị như Tuổi luôn chính xác theo thời gian thực."
    },
    {
      id: "ch1_q16",
      q: "Vì sao 'Số dư tài khoản ngân hàng' thường được lưu sẵn theo chiến lược Materialization thay vì tính On-the-fly từ toàn bộ lịch sử giao dịch?",
      options: [
        "Vì DBMS không thể thực hiện phép cộng trên dữ liệu số",
        "Vì chiến lược Materialization không cần cập nhật khi có giao dịch mới",
        "Vì tính lại từ hàng nghìn giao dịch cũ mỗi lần kiểm tra số dư sẽ quá chậm",
        "Vì số dư tài khoản là siêu dữ liệu (Metadata)"
      ],
      answer: 2,
      explain: "Materialization lưu sẵn kết quả tính toán để truy vấn đọc cực nhanh; với hệ thống ngân hàng có hàng triệu giao dịch, cộng dồn lại từ đầu mỗi lần xem số dư là bất khả thi về hiệu năng."
    },
    {
      id: "ch1_q17",
      q: "So sánh vai trò của DA (Data Administrator) và DBA (Database Administrator), phát biểu nào sau đây ĐÚNG?",
      options: [
        "DA chịu trách nhiệm kỹ thuật mức vật lý; DBA quản lý chính sách nghiệp vụ",
        "DA và DBA là hai tên gọi hoàn toàn giống nhau cho cùng một vị trí",
        "DBA chỉ làm việc với dữ liệu thô, không đụng tới sao lưu hay bảo mật",
        "DA quản trị dữ liệu ở tầm nghiệp vụ/chiến lược (mức khái niệm); DBA quản trị kỹ thuật (mức vật lý, bảo mật, backup, tuning)"
      ],
      answer: 3,
      explain: "DA tập trung vào quản trị dữ liệu như tài sản chiến lược ở mức nghiệp vụ/logic, còn DBA phụ trách triển khai kỹ thuật, bảo mật, sao lưu phục hồi và tối ưu hiệu năng DBMS."
    },
    {
      id: "ch1_q18",
      q: "Trong quá trình thiết kế CSDL, sự khác biệt chính giữa Thiết kế Logic và Thiết kế Vật lý là gì?",
      options: [
        "Thiết kế Logic độc lập với DBMS cụ thể; Thiết kế Vật lý phụ thuộc vào DBMS và phần cứng (SSD/HDD)",
        "Thiết kế Logic phụ thuộc hoàn toàn vào hệ điều hành; Thiết kế Vật lý thì không",
        "Thiết kế Vật lý được làm trước khi thu thập yêu cầu người dùng",
        "Thiết kế Logic chỉ do Naive Users thực hiện"
      ],
      answer: 0,
      explain: "Thiết kế Logic tập trung vào cấu trúc dữ liệu chuẩn độc lập với sản phẩm DBMS; Thiết kế Vật lý chọn chỉ mục, phân vùng, lưu trữ tối ưu riêng cho DBMS và phần cứng cụ thể."
    },
    {
      id: "ch1_q19",
      q: "Trong hệ thống thư viện khoa học, một sinh viên dùng giao diện web gõ tên sách vào ô tìm kiếm để xem còn sách hay không. Sinh viên này thuộc nhóm tác nhân nào?",
      options: [
        "DBA (Database Administrator)",
        "Naive User (Người dùng phổ thông)",
        "Sophisticated User (Người dùng chuyên sâu)",
        "Database Designer"
      ],
      answer: 1,
      explain: "Naive Users tương tác với CSDL thông qua các giao diện đồ họa (GUI), biểu mẫu hoặc chức năng lập trình sẵn mà không cần biết SQL hay cấu trúc bên dưới."
    },
    {
      id: "ch1_q20",
      q: "Một nhà phân tích dữ liệu (Data Analyst) tự viết các câu lệnh SQL phức tạp (Ad-hoc queries) trực tiếp vào CSDL để lập báo cáo xu hướng mượn sách. Họ thuộc nhóm nào?",
      options: [
        "Naive Users",
        "Application Developers",
        "Sophisticated / Power Users",
        "Data Administrators"
      ],
      answer: 2,
      explain: "Sophisticated / Power Users hiểu rõ cấu trúc dữ liệu và tự viết truy vấn SQL tùy biến (ad-hoc) hoặc dùng công cụ phân tích chuyên sâu."
    },
    {
      id: "ch1_q21",
      q: "Nhiệm vụ chính của Application Developers (Lập trình viên ứng dụng) trong môi trường CSDL là gì?",
      options: [
        "Quy định chính sách sở hữu dữ liệu toàn doanh nghiệp",
        "Thay thế ổ cứng HDD bị hỏng trong trung tâm dữ liệu",
        "Thiết kế thuật toán thay thế trang LRU cho nhân DBMS",
        "Xây dựng các phần mềm/ứng dụng giao tiếp với CSDL thực hiện thao tác CRUD cho người dùng cuối"
      ],
      answer: 3,
      explain: "Application Developers viết mã nguồn ứng dụng (web, mobile, desktop) kết nối DBMS để thực hiện Create, Read, Update, Delete phục vụ End Users."
    },
    {
      id: "ch1_q22",
      q: "Trong các ưu điểm của DBMS so với hệ thống tập tin truyền thống, ưu điểm nào được xem là 'tiền đề tiên quyết' giúp đạt được tính nhất quán dữ liệu?",
      options: [
        "Kiểm soát dư thừa dữ liệu (Control of Data Redundancy)",
        "Giao diện đồ họa đẹp mắt",
        "Giá thành triển khai rẻ hơn file Excel",
        "Không cần sao lưu định kỳ"
      ],
      answer: 0,
      explain: "Kiểm soát dư thừa dữ liệu là tiền đề tiên quyết: khi không lưu trùng lặp tràn lan ở nhiều file riêng lẻ, việc cập nhật sẽ đồng bộ và tránh mâu thuẫn (bất nhất quán)."
    },
    {
      id: "ch1_q23",
      q: "Thuật ngữ 'Vendor Lock-in' khi nói về nhược điểm của DBMS thương mại đề cập đến rủi ro nào?",
      options: [
        "Khóa bản ghi khi có hai người sửa cùng lúc",
        "Sự lệ thuộc chặt chẽ vào một nhà cung cấp DBMS khiến việc chuyển đổi sang hệ thống khác rất tốn kém và khó khăn",
        "Lỗi khóa tài khoản người dùng khi nhập sai mật khẩu quá 3 lần",
        "Việc ổ cứng bị khóa vật lý không thể đọc được"
      ],
      answer: 1,
      explain: "Vendor Lock-in xảy ra khi doanh nghiệp dùng nhiều tính năng độc quyền của một hãng DBMS (như Oracle, SQL Server) khiến chi phí di chuyển sang nền tảng khác cực cao."
    },
    {
      id: "ch1_q24",
      q: "Rủi ro 'Single Point of Failure' (Điểm lỗi duy nhất) trong kiến trúc CSDL tập trung có nghĩa là gì?",
      options: [
        "Chỉ có một lập trình viên duy nhất biết viết SQL",
        "Mỗi bảng chỉ được phép có một khóa chính duy nhất",
        "Vì dữ liệu tập trung tại một hệ thống, nếu máy chủ DBMS gặp sự cố mà không có dự phòng thì toàn bộ ứng dụng sẽ tê liệt",
        "Mỗi câu truy vấn chỉ trả về duy nhất một dòng kết quả"
      ],
      answer: 2,
      explain: "Tập trung dữ liệu giúp quản lý tốt nhưng kéo theo rủi ro tập trung: nếu điểm trung tâm sập (chưa có cụm dự phòng/replication), mọi dịch vụ phụ thuộc đều ngừng hoạt động."
    },
    {
      id: "ch1_q25",
      q: "So sánh cấu trúc chi phí giữa triển khai On-Premise và Cloud DBaaS, nhận định nào ĐÚNG?",
      options: [
        "On-Premise chủ yếu tốn chi phí vận hành OPEX; Cloud DBaaS tốn chi phí đầu tư CAPEX",
        "Cả hai đều hoàn toàn miễn phí về chi phí nhân sự và hạ tầng",
        "Cloud DBaaS bắt buộc mua đứt máy chủ vật lý đặt tại văn phòng công ty",
        "On-Premise đòi hỏi chi phí đầu tư ban đầu (CAPEX) cao; Cloud DBaaS linh hoạt theo chi phí vận hành (OPEX, pay-as-you-go)"
      ],
      answer: 3,
      explain: "On-Premise cần mua sắm server, phòng máy, bản quyền ngay từ đầu (CAPEX cao); Cloud DBaaS trả tiền theo mức sử dụng thực tế (OPEX, pay-as-you-go)."
    },
    {
      id: "ch1_q26",
      q: "Một startup phát triển ứng dụng giao đồ ăn có lượng truy cập tăng vọt vào giờ ăn trưa và giảm mạnh vào ban đêm. Mô hình triển khai nào phù hợp nhất và vì sao?",
      options: [
        "Cloud DBaaS, nhờ tính co giãn linh hoạt (Elasticity/Scalability) và tối ưu thời gian ra thị trường (time-to-market)",
        "On-Premise, để tự xây dựng phòng máy lạnh và mua sẵn 100 máy chủ dự phòng",
        "Lưu toàn bộ đơn hàng trong một tệp CSV trên máy tính cá nhân của giám đốc",
        "On-Premise với Raw Disk, vì startup có ngân sách CAPEX không giới hạn"
      ],
      answer: 0,
      explain: "Startup cần ra mắt nhanh (time-to-market), vốn ban đầu hạn chế và tải biến động mạnh theo giờ — Cloud DBaaS đáp ứng hoàn hảo nhờ co giãn tự động và trả phí theo mức dùng."
    },
    {
      id: "ch1_q27",
      q: "Ngân hàng Nhà nước hoặc hệ thống thông tin quân đội thường ưu tiên triển khai CSDL theo mô hình nào?",
      options: [
        "Public Cloud DBaaS đặt máy chủ ở nước ngoài",
        "On-Premise để đảm bảo kiểm soát vật lý, bảo mật và chủ quyền dữ liệu tuyệt đối",
        "Lưu trữ phân tán trên điện thoại của nhân viên",
        "Không sử dụng DBMS mà dùng file văn bản thuần"
      ],
      answer: 1,
      explain: "Các cơ quan an ninh, quốc phòng, ngân hàng trung ương đặt yêu cầu kiểm soát tuyệt đối và tuân thủ pháp lý về chủ quyền dữ liệu lên hàng đầu nên chọn On-Premise."
    },
    {
      id: "ch1_q28",
      q: "Trong kiến trúc trừu tượng 3 mức (ANSI-SPARC), mức nào có thể tồn tại NHIỀU lược đồ (Views) khác nhau cùng lúc?",
      options: [
        "Mức trong (Internal Level)",
        "Mức khái niệm (Conceptual Level)",
        "Mức ngoài (External Level)",
        "Mức vật lý (Physical Level)"
      ],
      answer: 2,
      explain: "Mức ngoài có nhiều External Views phục vụ các nhóm người dùng khác nhau; trong khi đó Mức khái niệm và Mức trong mỗi mức chỉ có DUY NHẤT 1 lược đồ."
    },
    {
      id: "ch1_q29",
      q: "Mức khái niệm (Conceptual Level) trong kiến trúc 3 mức tập trung mô tả điều gì?",
      options: [
        "Vị trí từng Sector và Cylinder trên đĩa cứng",
        "Màu sắc nút bấm và bố cục giao diện của từng người dùng",
        "Thuật toán nén tệp và cấu trúc cây B-tree",
        "Toàn bộ cấu trúc dữ liệu của tổ chức (thực thể, thuộc tính, liên kết, ràng buộc) — quan tâm 'What', không quan tâm 'How'"
      ],
      answer: 3,
      explain: "Mức khái niệm là cái nhìn logic toàn cục duy nhất của tổ chức, mô tả lưu trữ cái gì (What) và mối quan hệ giữa chúng, hoàn toàn che giấu cách lưu trữ vật lý (How)."
    },
    {
      id: "ch1_q30",
      q: "Cấu trúc chỉ mục B-Trees, kỹ thuật băm (Hashing) và phương pháp nén dữ liệu được định nghĩa ở mức nào của kiến trúc 3 mức?",
      options: [
        "Mức trong (Internal Level)",
        "Mức ngoài (External Level)",
        "Mức khái niệm (Conceptual Level)",
        "Mức ứng dụng (Application Level)"
      ],
      answer: 0,
      explain: "Mức trong (Internal Level) mô tả cấu trúc lưu trữ bên trong CSDL như chỉ mục B-tree, Hashing, tổ chức tệp nhằm tối ưu tốc độ truy xuất và không gian lưu trữ."
    },
    {
      id: "ch1_q31",
      q: "Lớp nằm dưới Mức trong, nơi hệ điều hành hoặc Raw Disk quản lý trực tiếp các Sector, Cylinder hay Cell nhớ được gọi là gì?",
      options: [
        "Mức khái niệm",
        "Mức vật lý (Physical Level)",
        "Mức khung nhìn ngoài",
        "Mức giao dịch"
      ],
      answer: 1,
      explain: "Mức vật lý (Physical Level) nằm dưới Mức trong, làm việc trực tiếp với thiết bị phần cứng (Sector, Cylinder trên HDD hoặc Cell nhớ trên SSD)."
    },
    {
      id: "ch1_q32",
      q: "Sự khác biệt giữa việc DBMS lưu trữ qua File System của hệ điều hành và dùng Raw Disk là gì?",
      options: [
        "Raw Disk chỉ chạy được trên Cloud, còn File System chỉ chạy On-Premise",
        "File System luôn nhanh hơn Raw Disk trong mọi trường hợp",
        "File System nhờ HĐH quản lý tệp (dễ quản trị); Raw Disk cho phép DBMS tự quản lý trực tiếp khối đĩa để tránh bộ đệm kép và tối ưu hiệu năng cao",
        "Raw Disk không thể lưu dữ liệu dạng bảng"
      ],
      answer: 2,
      explain: "Dùng File System tiện lợi nhưng có thể bị trùng lặp bộ đệm (OS cache + DBMS Buffer Pool); Raw Disk để DBMS toàn quyền kiểm soát I/O đĩa nhằm tối ưu hiệu năng cực cao."
    },
    {
      id: "ch1_q33",
      q: "Phòng Nhân sự chỉ thấy thông tin cá nhân và lương nhân viên, còn phòng Kinh doanh chỉ thấy doanh số mà không thấy cột lương. Tính năng này được hiện thực hóa ở mức nào?",
      options: [
        "Mức vật lý",
        "Mức trong",
        "Mức khái niệm",
        "Mức ngoài (External Level) thông qua các External Views"
      ],
      answer: 3,
      explain: "Mức ngoài cung cấp các khung nhìn (Views) riêng biệt giúp ẩn tàng dữ liệu nhạy cảm (như cột lương) đối với những nhóm người dùng không có quyền xem."
    },
    {
      id: "ch1_q34",
      q: "Khi DBA quyết định nâng cấp ổ cứng từ HDD sang SSD và thêm một chỉ mục B-tree mới để tăng tốc truy vấn mà không phải sửa bất kỳ dòng code ứng dụng hay lược đồ khái niệm nào, đó là minh chứng cho tính chất nào?",
      options: [
        "Độc lập dữ liệu vật lý (Physical Data Independence)",
        "Độc lập dữ liệu logic (Logical Data Independence)",
        "Tính nguyên tử (Atomicity)",
        "Tính dư thừa dữ liệu"
      ],
      answer: 0,
      explain: "Độc lập dữ liệu vật lý cho phép thay đổi cấu trúc lưu trữ ở Mức trong/Vật lý mà không ảnh hưởng đến Mức khái niệm và các ứng dụng phía trên."
    },
    {
      id: "ch1_q35",
      q: "Độc lập dữ liệu vật lý được đảm bảo nhờ cơ chế ánh xạ (Mapping) giữa hai mức nào?",
      options: [
        "Ánh xạ Ngoài / Khái niệm",
        "Ánh xạ Khái niệm / Trong",
        "Ánh xạ Ngoài / Vật lý",
        "Ánh xạ Người dùng / Phần cứng"
      ],
      answer: 1,
      explain: "Ánh xạ Khái niệm / Trong tách biệt mô tả logic toàn cục khỏi cách lưu trữ vật lý, tạo ra Độc lập dữ liệu vật lý."
    },
    {
      id: "ch1_q36",
      q: "Công ty bổ sung thêm cột `MaSoThue` vào bảng `KHACHHANG` ở Mức khái niệm, nhưng phần mềm bán hàng cũ (dùng External View không chứa cột này) vẫn chạy bình thường không cần viết lại. Đây là tính chất nào?",
      options: [
        "Độc lập dữ liệu vật lý",
        "Tính cô lập giao dịch",
        "Độc lập dữ liệu logic (Logical Data Independence)",
        "Chiến lược Materialization"
      ],
      answer: 2,
      explain: "Độc lập dữ liệu logic (nhờ ánh xạ Ngoài / Khái niệm) cho phép thay đổi lược đồ khái niệm mà không làm ảnh hưởng đến các External Views và ứng dụng hiện có."
    },
    {
      id: "ch1_q37",
      q: "Giữa Độc lập dữ liệu logic và Độc lập dữ liệu vật lý, tính chất nào thường KHÓ đạt được hơn trong thực tế?",
      options: [
        "Độc lập dữ liệu vật lý khó hơn vì phải mua ổ cứng mới",
        "Cả hai đều không thể thực hiện được trong DBMS hiện đại",
        "Cả hai có độ khó hoàn toàn như nhau",
        "Độc lập dữ liệu logic khó hơn vì các ứng dụng phụ thuộc chặt chẽ vào cấu trúc logic của dữ liệu mà chúng truy xuất"
      ],
      answer: 3,
      explain: "Thay đổi ở mức khái niệm (như tách bảng, xóa cột, đổi quan hệ) dễ tác động trực tiếp đến logic ứng dụng hơn là việc đổi chỉ mục hay ổ đĩa ở mức trong."
    },
    {
      id: "ch1_q38",
      q: "Phân biệt giữa 'Lược đồ' (Schema) và 'Thể hiện' (Instance/Snapshot) của một CSDL, phát biểu nào ĐÚNG?",
      options: [
        "Lược đồ là cấu trúc khung xương ít thay đổi; Thể hiện là dữ liệu thực tế tại một thời điểm và thay đổi liên tục",
        "Lược đồ thay đổi mỗi giây; Thể hiện luôn giữ cố định từ lúc tạo CSDL",
        "Lược đồ là dữ liệu trên RAM; Thể hiện là dữ liệu trên HDD",
        "Lược đồ chỉ tồn tại ở mức vật lý; Thể hiện chỉ tồn tại ở mức ngoài"
      ],
      answer: 0,
      explain: "Schema mô tả định nghĩa cấu trúc bảng/cột/ràng buộc (ổn định, ít đổi), còn Instance (Snapshot) là tập hợp các bản ghi hiện có tại một thời điểm cụ thể (biến đổi liên tục theo thao tác DML)."
    },
    {
      id: "ch1_q39",
      q: "Hành động nào sau đây làm thay đổi 'Lược đồ' (Schema) chứ không chỉ thay đổi 'Thể hiện' (Instance)?",
      options: [
        "Thêm 50 sinh viên mới vào bảng SINHVIEN bằng lệnh INSERT",
        "Thêm cột `Email` vào bảng SINHVIEN bằng lệnh ALTER TABLE",
        "Cập nhật điểm thi của một sinh viên bằng lệnh UPDATE",
        "Xóa một đơn hàng đã hủy bằng lệnh DELETE"
      ],
      answer: 1,
      explain: "ALTER TABLE là lệnh DDL làm thay đổi cấu trúc định nghĩa của bảng (Schema), còn INSERT/UPDATE/DELETE chỉ làm thay đổi dữ liệu (Instance)."
    },
    {
      id: "ch1_q40",
      q: "Trong hệ thống quản lý lưu trữ, vì sao DBMS phải có vùng nhớ đệm Buffer Pool trên RAM thay vì đọc/ghi trực tiếp mọi thứ trên ổ đĩa?",
      options: [
        "Vì ổ đĩa cứng không thể lưu trữ dữ liệu dạng văn bản",
        "Vì RAM có dung lượng lớn hơn ổ đĩa cứng rất nhiều",
        "Vì tốc độ truy xuất RAM nhanh hơn ổ đĩa hàng nghìn lần, giúp giảm nút cổ chai I/O",
        "Vì Buffer Pool giúp tự động sao lưu dữ liệu lên Cloud"
      ],
      answer: 2,
      explain: "Ổ đĩa (bộ nhớ cấp 3) chậm hơn RAM rất nhiều. Giữ các trang dữ liệu hay dùng trong Buffer Pool trên RAM giúp tăng tốc độ xử lý truy vấn vượt bậc."
    },
    {
      id: "ch1_q41",
      q: "Tình huống thực tế: Khi quản trị viên dùng lệnh `SELECT` để kiểm tra danh sách khách hàng nhưng hệ thống báo lỗi cột không tồn tại. Thành phần nào trong Query Processor đã phát hiện lỗi này đầu tiên?",
      options: [
        "Execution Engine",
        "Buffer Manager",
        "Transaction Manager",
        "Parsing & Translation (đối chiếu cú pháp với Data Dictionary)"
      ],
      answer: 3,
      explain: "Ở bước Parsing & Translation, DBMS kiểm tra cú pháp SQL và tra cứu Data Dictionary (Metadata) để xác nhận tên bảng, tên cột có tồn tại và hợp lệ hay không."
    },
    {
      id: "ch1_q42",
      q: "Trong một công ty bán lẻ, cùng một khách hàng tên 'Nguyễn Văn A' bị lưu ở file Excel của phòng Kế toán với địa chỉ cũ và file của phòng Giao hàng với địa chỉ mới. Vấn đề này minh họa cho hạn chế nào của hệ thống tập tin truyền thống?",
      options: [
        "Dư thừa dữ liệu dẫn đến bất nhất quán (Data Redundancy & Inconsistency)",
        "Thiếu thuật toán thay thế trang LRU",
        "Rủi ro Vendor Lock-in",
        "Thiếu khả năng Materialization"
      ],
      answer: 0,
      explain: "Lưu trữ trùng lặp ở nhiều tệp rời rạc khiến khi cập nhật một nơi mà quên nơi khác sẽ phát sinh mâu thuẫn, làm mất tính nhất quán của dữ liệu."
    },
    {
      id: "ch1_q43",
      q: "Hệ thống chấm điểm tự động tính điểm trung bình tích lũy (GPA) của sinh viên mỗi khi có điểm môn mới được nhập và lưu giá trị GPA đó vào một cột trong bảng SINHVIEN để tra cứu nhanh. Đây là kỹ thuật nào?",
      options: [
        "On-the-fly",
        "Materialization (Vật chất hóa dữ liệu dẫn xuất)",
        "External View Formatting",
        "Raw Disk Partitioning"
      ],
      answer: 1,
      explain: "Lưu trữ sẵn kết quả dữ liệu dẫn xuất (GPA) trên đĩa và cập nhật khi dữ liệu gốc thay đổi chính là chiến lược Materialization."
    },
    {
      id: "ch1_q44",
      q: "Tình huống thảo luận: Tại sao một cửa hàng tạp hóa gia đình nhỏ với vài chục mặt hàng KHÔNG nhất thiết phải đầu tư triển khai hệ thống DBMS doanh nghiệp phức tạp?",
      options: [
        "Vì DBMS không thể lưu được tên các mặt hàng tạp hóa",
        "Vì DBMS không hỗ trợ phép tính cộng trừ cơ bản",
        "Vì chi phí bản quyền, phần cứng, nhân sự quản trị và độ phức tạp vượt xa nhu cầu thực tế của cửa hàng",
        "Vì DBMS chỉ dành riêng cho các cơ quan nhà nước"
      ],
      answer: 2,
      explain: "Một trong những nhược điểm lớn của DBMS là chi phí đầu tư/vận hành cao và độ phức tạp kỹ thuật; với quy mô siêu nhỏ, chi phí này không tương xứng với lợi ích mang lại."
    },
    {
      id: "ch1_q45",
      q: "Trong hệ thống thư viện, ai là người quyết định chính sách 'độc giả làm mất sách phải đền gấp đôi giá bìa và lưu lịch sử vi phạm trong 5 năm'?",
      options: [
        "Naive User (Độc giả)",
        "Application Developer",
        "DBA (Database Administrator)",
        "DA (Data Administrator) / Lãnh đạo nghiệp vụ"
      ],
      answer: 3,
      explain: "Đây là quyết định mang tính chính sách nghiệp vụ và quản trị tài sản dữ liệu (mức khái niệm/logic), thuộc trách nhiệm của DA và lãnh đạo nghiệp vụ."
    },
    {
      id: "ch1_q46",
      q: "Khi một người dùng ở Mỹ xem ngày sinh hiển thị là `MM/DD/YYYY` còn người dùng ở Việt Nam xem cùng bản ghi đó hiển thị là `DD/MM/YYYY`, sự khác biệt định dạng hiển thị này được xử lý ở mức nào?",
      options: [
        "Mức ngoài (External Level)",
        "Mức khái niệm (Conceptual Level)",
        "Mức trong (Internal Level)",
        "Mức vật lý (Physical Level)"
      ],
      answer: 0,
      explain: "Mức ngoài không chỉ giúp ẩn dữ liệu nhạy cảm mà còn tùy biến định dạng hiển thị (ngày tháng, tiền tệ, đơn vị đo) phù hợp với từng nhóm người dùng."
    },
    {
      id: "ch1_q47",
      q: "Phát biểu nào sau đây là SAI về Hệ quản trị cơ sở dữ liệu (DBMS)?",
      options: [
        "DBMS cung cấp cơ chế kiểm soát truy cập đồng thời cho nhiều người dùng",
        "DBMS tự động loại bỏ hoàn toàn mọi rủi ro phần cứng mà không cần sao lưu dự phòng",
        "DBMS giúp áp đặt các ràng buộc toàn vẹn dữ liệu một cách tập trung",
        "DBMS cung cấp các công cụ phục hồi dữ liệu sau sự cố"
      ],
      answer: 1,
      explain: "DBMS hỗ trợ sao lưu và phục hồi nhưng không thể tự ngăn ổ cứng hỏng hay thiên tai; DBA vẫn phải thiết lập chiến lược backup và dự phòng (replication/failover)."
    },
    {
      id: "ch1_q48",
      q: "Bộ nhớ lưu trữ vật lý chính chứa toàn bộ dữ liệu lâu dài của DBMS (HDD/SSD) thuộc cấp bộ nhớ nào trong phân cấp bộ nhớ máy tính?",
      options: [
        "Cấp 1 (Thanh ghi CPU & Cache)",
        "Cấp 2 (Bộ nhớ chính RAM)",
        "Cấp 3 (Bộ nhớ phụ / Lưu trữ bền vững HDD, SSD)",
        "Cấp 0 (Bus hệ thống)"
      ],
      answer: 2,
      explain: "HDD/SSD là bộ nhớ lưu trữ bền vững (cấp 3 / bộ nhớ thứ cấp), không mất dữ liệu khi tắt nguồn, khác với Cache (cấp 1) và RAM (cấp 2)."
    },
    {
      id: "ch1_q49",
      q: "Điều gì sẽ xảy ra nếu một hệ thống DBMS cho phép sửa đổi trực tiếp tệp dữ liệu mà KHÔNG cập nhật Siêu dữ liệu (Data Dictionary)?",
      options: [
        "Tốc độ truy vấn sẽ tự động tăng gấp đôi",
        "Hệ thống sẽ tự động chuyển sang mô hình Cloud DBaaS",
        "Tính độc lập dữ liệu logic sẽ mạnh hơn",
        "DBMS sẽ không còn hiểu đúng cấu trúc dữ liệu, gây lỗi phân tích truy vấn hoặc sai lệch dữ liệu nghiêm trọng"
      ],
      answer: 3,
      explain: "Data Dictionary là bản đồ cấu trúc của toàn bộ CSDL; nếu nó không khớp với dữ liệu thực tế, Query Processor và Storage Manager sẽ đọc sai cấu trúc và gây lỗi."
    },
    {
      id: "ch1_q50",
      q: "Trong bối cảnh kiến trúc 3 mức, lý do cốt lõi khiến ANSI-SPARC tách biệt thành 3 lớp (Ngoài – Khái niệm – Trong) là gì?",
      options: [
        "Đạt được tính độc lập dữ liệu (logic & vật lý) và cung cấp nhiều góc nhìn bảo mật tùy biến cho người dùng",
        "Bắt buộc mỗi công ty phải thuê ít nhất 3 nhóm lập trình viên khác nhau",
        "Tăng dung lượng lưu trữ dữ liệu gấp 3 lần trên ổ cứng",
        "Loại bỏ hoàn toàn nhu cầu sử dụng ngôn ngữ SQL"
      ],
      answer: 0,
      explain: "Mục tiêu tối thượng của kiến trúc 3 mức là tách biệt góc nhìn người dùng, cấu trúc logic chung và lưu trữ vật lý để đạt độc lập dữ liệu và bảo mật linh hoạt."
    }
  ]
});
