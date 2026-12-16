(function () {
  if (!window.CSDL_DATA || !window.CSDL_DIAGRAMS) return;

  /* =========================================================
     1. GẮN SƠ ĐỒ CHO LÝ THUYẾT CỦA CẢ 8 CHƯƠNG
     ========================================================= */
  const THEORY_MAP = {
    ch1: {
      1: { key: "ch1_dbms_arch", caption: "Kiến trúc tổng quát của Hệ quản trị CSDL (DBMS)" },
      4: { key: "ch1_three_level", caption: "Kiến trúc trừu tượng 3 mức ANSI-SPARC & Độc lập dữ liệu" }
    },
    ch2: {
      0: { key: "er_symbols_legend", caption: "Bảng ký hiệu chuẩn Chen trong sơ đồ ER" },
      1: { key: "er_attributes_nv", caption: "Minh họa 5 loại thuộc tính của thực thể NHÂN_VIÊN" },
      2: { key: "er_cardinality_1n_mn", caption: "Bản số 1:N, M:N, tham gia toàn phần (nét đôi) & thuộc tính liên kết" },
      3: { key: "er_weak_entity", caption: "Thực thể yếu THÂN_NHÂN, liên kết định danh & khóa bộ phận" },
      4: { key: "eer_inheritance_do", caption: "Chuyên biệt hóa EER: Toàn phần Rời nhau (d) vs Bộ phận Gối nhau (o)" },
      5: { key: "eer_aggregation", caption: "Kết hợp (Aggregation) — Coi cụm liên kết như một tập thực thể" }
    },
    ch3: {
      3: { key: "ch3_fk_referential", caption: "Toàn vẹn tham chiếu & 3 hành động ON DELETE (RESTRICT / CASCADE / SET NULL)" },
      4: { key: "ch3_er_to_rel_mapping", caption: "Quy tắc ánh xạ ER → Quan hệ cho liên kết 1:N và M:N" }
    },
    ch4: {
      2: { key: "ch4_ra_operations", caption: "Minh họa trực quan 4 phép toán Đại số Quan hệ cốt lõi" },
      3: { key: "ch4_query_tree", caption: "Tối ưu hóa Cây Truy vấn: Đẩy phép chọn σ xuống sớm" }
    },
    ch5: {
      3: { key: "ch5_fd_graph", caption: "Đồ thị Phụ thuộc hàm & Thuật toán tìm khóa qua tập L - M - R" }
    },
    ch6: {
      1: { key: "ch6_partial_transitive", caption: "Phân biệt Phụ thuộc Bộ phận (vi phạm 2NF) và Phụ thuộc Bắc cầu (vi phạm 3NF)" },
      3: { key: "ch6_norm_roadmap", caption: "Lộ trình Chuẩn hóa CSDL từ 1NF → 2NF → 3NF → BCNF" }
    },
    ch7: {
      1: { key: "ch7_sql_exec_order", caption: "Thứ tự thực thi logic 7 bước của câu lệnh SELECT trong SQL" },
      4: { key: "ch7_sql_joins", caption: "Biểu đồ Venn 4 phép JOIN kinh điển trong SQL" }
    },
    ch8: {
      2: { key: "ch8_tx_states", caption: "Sơ đồ chuyển trạng thái của Giao dịch (Active → Committed / Aborted)" },
      3: { key: "ch8_concurrency_anomalies", caption: "Dòng thời gian hiện tượng Đọc bẩn (Dirty Read) giữa T1 & T2" }
    }
  };

  /* =========================================================
     2. GẮN SƠ ĐỒ TRỰC TIẾP CHO CHƯƠNG 2 (ER & EER — 32 CÂU)
     ========================================================= */
  const CH2_Q_MAP = {
    ch2_q5:  { key: "er_symbols_legend", caption: "Tham khảo bảng ký hiệu chuẩn Chen" },
    ch2_q7:  { key: "er_attributes_nv", caption: "Quan sát cách biểu diễn thuộc tính phức hợp (HoTen) trong sơ đồ ER" },
    ch2_q8:  { key: "er_attributes_nv", caption: "Quan sát thuộc tính đa trị (SoDT — hình oval nét đôi) trong sơ đồ ER" },
    ch2_q10: { key: "er_cardinality_1n_mn", caption: "Quan sát vị trí đặt thuộc tính SoGio trên liên kết M:N" },
    ch2_q11: { key: "er_ternary", caption: "Quan sát sơ đồ liên kết giữa 3 tập thực thể (NHÀ_CUNG_CẤP, LINH_KIỆN, DỰ_ÁN)" },
    ch2_q12: { key: "er_recursive", caption: "Quan sát sơ đồ liên kết đệ quy GIÁM_SÁT của NHÂN_VIÊN" },
    ch2_q13: { key: "er_cardinality_1n_mn", caption: "Quan sát nét đơn (tham gia bộ phận) và nét đôi (tham gia toàn phần)" },
    ch2_q14: { key: "er_minmax_notation", caption: "Quan sát ký hiệu bản số (min, max) trên sơ đồ ER" },
    ch2_q15: { key: "er_weak_entity", caption: "Quan sát thực thể yếu THÂN_NHÂN trong sơ đồ ER" },
    ch2_q16: { key: "er_weak_entity", caption: "Quan sát liên kết định danh hình thoi đôi CÓ_THÂN_NHÂN" },
    ch2_q17: { key: "er_quiz_clinic", caption: "Quan sát thực thể yếu HỒ_SƠ (LanKham) và thực thể chủ BỆNH_NHÂN (MaBN)" },
    ch2_q18: { key: "er_weak_entity", caption: "Ví dụ điển hình: Thực thể chủ NHÂN_VIÊN và Thực thể yếu THÂN_NHÂN" },
    ch2_q19: { key: "er_quiz_clinic", caption: "Quan sát ký hiệu gạch chân nét đứt trên thuộc tính LanKham" },
    ch2_q20: { key: "er_cardinality_1n_mn", caption: "Quan sát liên kết M:N giữa NHÂN_VIÊN và DỰ_ÁN" },
    ch2_q21: { key: "er_cardinality_1n_mn", caption: "Quan sát liên kết 1:N giữa PHÒNG_BAN và NHÂN_VIÊN" },
    ch2_q22: { key: "er_quiz_company_full", caption: "Quan sát liên kết 1:1 QUẢN_LÝ giữa PHÒNG_BAN và NHÂN_VIÊN" },
    ch2_q23: { key: "er_quiz_company_full", caption: "Quan sát liên kết 1:N LÀM_VIỆC giữa PHÒNG_BAN và NHÂN_VIÊN" },
    ch2_q24: { key: "er_quiz_clinic", caption: "Quan sát liên kết M:N KHÁM có thuộc tính NgayKham, ChanDoan" },
    ch2_q29: { key: "eer_inheritance_do", caption: "Quan sát cấu trúc phân lớp trong sơ đồ EER" },
    ch2_q33: { key: "er_quiz_school_eer", caption: "Quan sát ký hiệu vòng tròn (d) bên trái sơ đồ EER" },
    ch2_q35: { key: "er_quiz_school_eer", caption: "Quan sát nét đôi từ TÀI_KHOẢN xuống vòng tròn (d) trong sơ đồ EER" },
    ch2_q36: { key: "er_quiz_school_eer", caption: "Quan sát phân lớp TÀI_KHOẢN → TK_TIẾT_KIỆM / TK_THANH_TOÁN" },
    ch2_q37: { key: "eer_aggregation", caption: "Quan sát kỹ thuật Kết hợp (Aggregation) trong sơ đồ EER" },
    ch2_q38: { key: "eer_aggregation", caption: "Quan sát khung nét đứt Aggregation bao quanh NHÂN_VIÊN — THAM_GIA — DỰ_ÁN" },
    ch2_q39: { key: "er_ternary", caption: "Quan sát sơ đồ liên kết 3 ngôi CUNG_CẤP" },
    ch2_q40: { key: "er_vs_uml", caption: "Đối chiếu cách đặt bội số giữa ER truyền thống và Biểu đồ lớp UML" },
    ch2_q41: { key: "er_vs_uml", caption: "Quan sát cấu trúc biểu đồ lớp UML" },
    ch2_q44: { key: "er_quiz_library", caption: "Quan sát sơ đồ ER bài toán Thư viện: ĐẦU_SÁCH và BẢN_SAO" },
    ch2_q45: { key: "er_cardinality_1n_mn", caption: "Quan sát mô hình liên kết M:N có thuộc tính riêng" },
    ch2_q46: { key: "er_recursive", caption: "Quan sát mô hình liên kết đệ quy (tự thân) trong sơ đồ ER" },
    ch2_q47: { key: "er_minmax_notation", caption: "Quan sát cách đọc cặp bản số (min, max) đặt sát từng thực thể" },
    ch2_q49: { key: "er_quiz_school_eer", caption: "Quan sát phân lớp NGƯỜI → SINH_VIÊN, GIẢNG_VIÊN với ký hiệu (o)" },
    ch2_q50: { key: "er_vs_uml", caption: "Quan sát hộp biểu diễn lớp (Class) trong biểu đồ UML" }
  };

  /* =========================================================
     3. QUY TẮC GẮN SƠ ĐỒ THÔNG MINH CHO CÁC CHƯƠNG CÒN LẠI & 10 ĐỀ THI
     ========================================================= */
  const CHAPTER_RULES = {
    1: [
      { key: "ch1_three_level", re: /3 mức|ANSI-SPARC|mức ngoài|mức khái niệm|mức trong|độc lập dữ liệu/i, max: 10 },
      { key: "ch1_dbms_arch", re: /từ điển dữ liệu|metadata|system catalog|kiến trúc.*dbms|bộ xử lý truy vấn/i, max: 6 }
    ],
    2: [
      { key: "er_weak_entity", re: /thực thể yếu|weak entity|khóa bộ phận|partial key|discriminator|liên kết định danh/i, max: 8 },
      { key: "er_quiz_school_eer", re: /EER|chuyên biệt hóa|tổng quát hóa|rời nhau|disjoint|gối nhau|overlapping|toàn phần.*lớp con|kế thừa/i, max: 8 },
      { key: "eer_aggregation", re: /kết hợp|aggregation/i, max: 4 },
      { key: "er_recursive", re: /đệ quy|recursive|tự thân|vai trò|role/i, max: 4 },
      { key: "er_ternary", re: /3 ngôi|ba ngôi|ternary|bậc 3|bậc n/i, max: 4 },
      { key: "er_vs_uml", re: /UML/i, max: 4 },
      { key: "er_minmax_notation", re: /\(min,\s*max\)|\(0,\s*N\)|\(1,\s*1\)|\(0,\s*1\)/i, max: 6 },
      { key: "er_attributes_nv", re: /đa trị|dẫn xuất|phức hợp|oval|nét đứt/i, max: 6 },
      { key: "er_cardinality_1n_mn", re: /bản số|lực lượng|1:N|M:N|tham gia toàn phần|tham gia bộ phận|thuộc tính.*liên kết/i, max: 8 }
    ],
    3: [
      { key: "ch3_fk_referential", re: /toàn vẹn tham chiếu|ON DELETE|CASCADE|SET NULL|RESTRICT|vi phạm.*khóa ngoại/i, max: 8 },
      { key: "ch3_er_to_rel_mapping", re: /ánh xạ|bước \d|liên kết M:N|liên kết 1:N|liên kết nhiều-nhiều|bảng trung gian|thực thể yếu|đa trị/i, max: 12 }
    ],
    4: [
      { key: "ch4_query_tree", re: /cây truy vấn|cây biểu thức|tối ưu.*cây|đẩy phép chọn|đẩy phép chiếu/i, max: 6 },
      { key: "ch4_ra_operations", re: /phép chọn|phép chiếu|phép chia|kết nối tự nhiên|σ|π|⋈|÷/i, max: 10 }
    ],
    5: [
      { key: "ch5_fd_graph", re: /bao đóng|tìm khóa|tập nguồn|thuộc tính nguồn|siêu khóa.*R\(|F\s*=/i, max: 10 }
    ],
    6: [
      { key: "ch6_partial_transitive", re: /phụ thuộc bộ phận|phụ thuộc bắc cầu|vi phạm 2NF|vi phạm 3NF|tách bảng/i, max: 8 },
      { key: "ch6_norm_roadmap", re: /1NF|2NF|3NF|BCNF|dạng chuẩn/i, max: 10 }
    ],
    7: [
      { key: "ch7_sql_joins", re: /INNER JOIN|LEFT JOIN|RIGHT JOIN|FULL OUTER JOIN|OUTER JOIN|CROSS JOIN|phép nối|JOIN/i, max: 8 },
      { key: "ch7_sql_exec_order", re: /thứ tự thực thi|thứ tự xử lý|HAVING.*WHERE|alias.*WHERE|ORDER BY.*SELECT/i, max: 6 }
    ],
    8: [
      { key: "ch8_concurrency_anomalies", re: /Dirty Read|đọc bẩn|Lost Update|Unrepeatable Read|Phantom Read|mức cô lập|Read Uncommitted/i, max: 8 },
      { key: "ch8_tx_states", re: /trạng thái.*giao dịch|Partially Committed|Aborted|Committed|ROLLBACK|ACID/i, max: 8 }
    ]
  };

  // Áp dụng cho 8 chương
  window.CSDL_DATA.chapters.forEach((ch) => {
    const tMap = THEORY_MAP[ch.id] || {};
    Object.keys(tMap).forEach((idxStr) => {
      const sec = ch.theory[Number(idxStr)];
      if (sec) {
        sec.diagram = tMap[idxStr].key;
        sec.diagramCaption = tMap[idxStr].caption;
      }
    });

    if (ch.id === "ch2") {
      ch.questions.forEach((q) => {
        if (CH2_Q_MAP[q.id]) {
          q.diagram = CH2_Q_MAP[q.id].key;
          q.diagramCaption = CH2_Q_MAP[q.id].caption;
        }
      });
    } else {
      const rules = CHAPTER_RULES[ch.number] || [];
      const used = {};
      ch.questions.forEach((q) => {
        for (const r of rules) {
          const cnt = used[r.key] || 0;
          if (cnt < r.max && r.re.test(q.q)) {
            q.diagram = r.key;
            used[r.key] = cnt + 1;
            break;
          }
        }
      });
    }
  });

  // Áp dụng cho 10 đề thi tổng hợp
  window.CSDL_DATA.exams.forEach((ex) => {
    const usedPerExam = {};
    ex.questions.forEach((q) => {
      const rules = CHAPTER_RULES[q.chapter] || [];
      for (const r of rules) {
        const cnt = usedPerExam[r.key] || 0;
        // Mỗi đề không lặp lại cùng 1 sơ đồ quá 2 lần
        if (cnt < 2 && r.re.test(q.q)) {
          q.diagram = r.key;
          usedPerExam[r.key] = cnt + 1;
          break;
        }
      }
    });
  });
})();
