window.CSDL_DATA.finalRealExam = {
  "id": "final_real_exam",
  "number": 1,
  "title": "Đề Thi Thực Chiến Cuối Kỳ (Trích từ ảnh đề thật)",
  "subtitle": "Bộ 29 câu hỏi trắc nghiệm trích nguyên bản từ ảnh đề thi cuối kỳ CSDL (kèm 5 sơ đồ ER/EER vẽ lại sắc nét, đáp án và giải thích chi tiết).",
  "rangeLabel": "29 câu thực chiến",
  "durationMinutes": 40,
  "questions": [
    {
      "id": "final_real_q1",
      "origNum": 1,
      "q": "Cho R(A,B,C,D,E), F = {AB → C, A → C, C → D, D → E}. Phụ thuộc hàm nào dư thừa?",
      "options": [
        "A → C",
        "AB → C",
        "C → D",
        "D → E"
      ],
      "answer": 1,
      "explain": "Từ phụ thuộc hàm A → C, theo luật tăng trưởng suy ra được AB → C. Do đó AB → C là phụ thuộc hàm dư thừa vì (AB)⁺ trong F \\ {AB → C} vẫn chứa C."
    },
    {
      "id": "final_real_q2",
      "origNum": 2,
      "q": "STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.\nCOURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.\nENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy Name của sinh viên (đăng ký ít nhất một môn Dept='CS') HOẶC (GPA ≥ 3.8) (kể cả sinh viên không có bất kỳ bản ghi đăng ký nào trong ENROLL).",
      "options": [
        "πName(πSID(ENROLL ⋈ σDept='CS'(COURSE)) ∪ σGPA≥3.8(STUDENT))",
        "πName(σDept='CS' ∨ GPA≥3.8(STUDENT ⋈ ENROLL ⋈ COURSE))",
        "πName(STUDENT ⋈ (πSID(ENROLL ⋈ σDept='CS'(COURSE)) ∪ πSID(σGPA≥3.8(STUDENT))))",
        "πName(STUDENT ⋈ (πCID(ENROLL ⋈ σDept='CS'(COURSE)) ∪ πSID(σGPA≥3.8(STUDENT))))"
      ],
      "answer": 2,
      "explain": "Phương án C hợp hai tập SID khả hợp (sinh viên đăng ký môn Dept='CS' và sinh viên có GPA ≥ 3.8, kể cả chưa đăng ký môn nào), rồi kết nối tự nhiên với STUDENT để chiếu lấy Name. Phương án A và D không khả hợp phép hợp; B loại mất sinh viên không có bản ghi trong ENROLL."
    },
    {
      "id": "final_real_q3",
      "origNum": 3,
      "q": "Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.",
      "options": [
        "MARKET(MarketID PK, Name);\nMARKET_PHONE(MarketID FK→MARKET, PhoneType, PhoneNumber, PK(MarketID, PhoneNumber));\nFARMER(FarmerID PK, Name);\nCROP(CropID PK, Name);\nSUPPLY(FarmerID FK→FARMER, CropID FK→CROP, MarketID FK→MARKET, Price, PK(FarmerID, CropID, MarketID))",
        "MARKET(MarketID PK, Name);\nMARKET_PHONE(MarketID FK, PhoneType, PhoneNumber, PK(PhoneNumber));\nFARMER(FarmerID PK, Name); CROP(CropID PK, Name);\nCROP(CropID PK, Name);\nSUPPLY(FarmerID, CropID, MarketID, Price)",
        "MARKET(MarketID PK, Name);\nPHONE(PhoneType PK, PhoneNumber, MarketID FK);\nCROP(CropID PK, Name);\nSUPPLY(FarmerID FK, CropID FK, MarketID FK, Price, PK(MarketID,CropID))",
        "MARKET(MarketID PK, Name, Phones TEXT);\nFARMER(FarmerID PK);\nCROP(CropID PK);\nSUPPLY(FarmerID, CropID, MarketID, Price, PK(FarmerID))"
      ],
      "answer": 0,
      "explain": "Ba thực thể mạnh Farmer, Crop, Market tạo thành 3 bảng riêng; thuộc tính đa trị phức hợp ContactPhone tách thành bảng MARKET_PHONE với khóa chính (MarketID, PhoneNumber); mối quan hệ bậc 3 Supply ánh xạ thành bảng SUPPLY có khóa chính tổ hợp (FarmerID, CropID, MarketID) và thuộc tính Price.",
      "diagram": "er_farmer_supply"
    },
    {
      "id": "final_real_q4",
      "origNum": 4,
      "q": "Cho R(A,B,C,D,E), F = {A→B, B→C, CD→E}. Phân rã BCNF (lossless) đúng là:",
      "options": [
        "{R1(A,B,C), R2(C,D,E)}",
        "{R1(A,B), R2(B,C,D), R3(D,E)}",
        "{R1(A,D,E), R2(A,B,C)}",
        "{R1(C,D,E), R2(B,C), R3(A,B), R4(A,D)}"
      ],
      "answer": 3,
      "explain": "Khóa duy nhất của R là AD. Tách lần lượt các phụ thuộc hàm vi phạm BCNF: tách CD→E được R1(C,D,E) và (A,B,C,D); tách B→C được R2(B,C) và (A,B,D); tách A→B được R3(A,B) và R4(A,D). Mọi lược đồ con đều đạt BCNF và kết nối không mất thông tin."
    },
    {
      "id": "final_real_q5",
      "origNum": 5,
      "q": "STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.\nCOURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.\nENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy Name của sinh viên Major='IS' nhưng KHÔNG đăng ký bất kỳ môn nào thuộc Dept='IS'.",
      "options": [
        "πName(σMajor='IS' ∧ Dept≠'IS'(STUDENT ⋈ ENROLL ⋈ COURSE))",
        "πName(σMajor='IS'(STUDENT)) − πName(σMajor='IS' ∧ Dept='IS'(STUDENT ⋈ ENROLL ⋈ COURSE))",
        "πName(σDept='IS'(STUDENT ⋈ ENROLL ⋈ COURSE)) − πName(σMajor='IS'(STUDENT))",
        "πName(σMajor='IS'(STUDENT)) ∩ πName(σDept='IS'(STUDENT ⋈ ENROLL ⋈ COURSE))"
      ],
      "answer": 1,
      "explain": "Dùng phép hiệu (−) lấy tập Name sinh viên có Major='IS' trừ đi tập Name sinh viên có Major='IS' và đã đăng ký môn thuộc Dept='IS'. Phương án A sai vì bỏ sót sinh viên chưa đăng ký môn nào và vẫn giữ sinh viên đăng ký cả môn 'IS' lẫn môn khác."
    },
    {
      "id": "final_real_q6",
      "origNum": 6,
      "q": "Cho R(A,B,C,D,E), F = {AB→C, C→B, B→D, D→E}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:",
      "options": [
        "3NF",
        "2NF (nhưng không phải 3NF)",
        "chỉ 1NF",
        "BCNF"
      ],
      "answer": 2,
      "explain": "Các khóa ứng viên của R là AB và AC (thuộc tính khóa: A, B, C; không khóa: D, E). Vì B→D có vế trái B là tập con thực sự của khóa AB và D là thuộc tính không khóa, nên vi phạm 2NF; dạng chuẩn cao nhất chỉ là 1NF."
    },
    {
      "id": "final_real_q7",
      "origNum": 7,
      "q": "Cho R(A,B,C,D,E), F = {AB→C, C→B, B→D, D→E}. Phân rã BCNF (lossless) đúng là:",
      "options": [
        "{R1(A,B,C), R2(B,D,E)}",
        "{R1(B,C,D), R2(A,B,E)}",
        "{R1(A,B), R2(B,C), R3(C,D), R4(D,E)}",
        "{R1(D,E), R2(B,D), R3(B,C), R4(A,C)}"
      ],
      "answer": 3,
      "explain": "Phân rã lần lượt theo các phụ thuộc hàm vi phạm BCNF: tách D→E được R1(D,E) và (A,B,C,D); tách B→D được R2(B,D) và (A,B,C); tách C→B được R3(B,C) và R4(A,C). Tất cả quan hệ con đều đạt BCNF và bảo toàn thông tin (lossless)."
    },
    {
      "id": "final_real_q8",
      "origNum": 8,
      "q": "Cho R(StudentID, CourseID, Instructor, Office, Dept) với FD: (StudentID,CourseID)→Instructor; Instructor→Office; Instructor→Dept. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:",
      "options": [
        "chỉ 1NF",
        "2NF (nhưng không phải 3NF)",
        "BCNF",
        "3NF"
      ],
      "answer": 1,
      "explain": "Khóa ứng viên duy nhất là (StudentID, CourseID), không có phụ thuộc hàm bộ phận nên R đạt 2NF. Tuy nhiên có phụ thuộc bắc cầu (StudentID, CourseID)→Instructor→Office và Instructor→Dept nên R không đạt 3NF."
    },
    {
      "id": "final_real_q9",
      "origNum": 9,
      "q": "STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.\nCOURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.\nENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy SID của sinh viên đã đăng ký ít nhất một môn Dept='CS' và ít nhất một môn Dept='IS'.",
      "options": [
        "π_SID(ENROLL ⋈ σ_{Dept='CS'}(COURSE)) ∪ π_SID(ENROLL ⋈ σ_{Dept='IS'}(COURSE))",
        "π_SID(σ_{Dept='CS' ∧ Dept='IS'}(ENROLL ⋈ COURSE))",
        "π_SID(ENROLL ⋈ σ_{Dept='CS'}(COURSE)) ∩ π_SID(ENROLL ⋈ σ_{Dept='IS'}(COURSE))",
        "π_SID(ENROLL) − π_SID(ENROLL ⋈ σ_{Dept≠'IS'}(COURSE))"
      ],
      "answer": 2,
      "explain": "Cần lấy tập SID sinh viên đăng ký ít nhất một môn thuộc khoa 'CS' giao (∩) với tập SID sinh viên đăng ký ít nhất một môn thuộc khoa 'IS'. Phép chọn đồng thời Dept='CS' ∧ Dept='IS' trên cùng một bộ luôn cho tập rỗng."
    },
    {
      "id": "final_real_q10",
      "origNum": 10,
      "q": "Cho R(A,B,C,D,E), F = {A→C, C→A, BD→E}. Khóa ứng viên (khoá dự bị) của R là:",
      "options": [
        "BD",
        "ABE",
        "ABD",
        "ACD"
      ],
      "answer": 2,
      "explain": "B và D không xuất hiện ở vế phải nên mọi khóa phải chứa BD, nhưng BD+ = {B,D,E} chưa đủ thuộc tính. Thêm A ta được ABD+ = {A,B,C,D,E} và tối tiểu, nên ABD là khóa ứng viên (cùng với CBD)."
    },
    {
      "id": "final_real_q11",
      "origNum": 11,
      "q": "Cho R(A,B,C,D,E,F), F = {AB→D, D→E, E→F, AB→E}. Phụ thuộc hàm nào dư thừa?",
      "options": [
        "AB→E",
        "E→F",
        "D→E",
        "AB→D"
      ],
      "answer": 0,
      "explain": "Từ AB→D và D→E, theo luật bắc cầu suy ra được AB→E, do đó AB→E là phụ thuộc hàm dư thừa."
    },
    {
      "id": "final_real_q12",
      "origNum": 12,
      "q": "Cho R(A,B,C,D,E,F), F = {A→B, B→C, CD→E, E→F}. Khóa ứng viên (khoá dự bị) của R là:",
      "options": [
        "AD",
        "AC",
        "ABD",
        "BD"
      ],
      "answer": 0,
      "explain": "Hai thuộc tính A và D không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào nên mọi khóa đều phải chứa AD. Ta có (AD)+ = {A, D, B, C, E, F} = R nên AD là khóa ứng viên duy nhất."
    },
    {
      "id": "final_real_q13",
      "origNum": 13,
      "q": "Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.",
      "options": [
        "STUDENT(SID PK, Name); TRANSCRIPT(Term PK, SID FK, GPA); NOTE(NoteNo PK, Term FK, Text)",
        "STUDENT(SID PK, Name, Term, GPA); NOTE(SID FK, NoteNo, Text, PK(SID,NoteNo))",
        "STUDENT(SID PK, Name); TRANSCRIPT(SID FK→STUDENT, Term, GPA, PK(SID, Term)); TRANSCRIPT_NOTE(SID FK, Term FK, NoteNo, Text, PK(SID, Term, NoteNo))",
        "STUDENT(SID PK, Name); TRANSCRIPT(SID FK, Term, GPA, PK(Term)); NOTE(SID FK, Term FK, NoteNo, Text, PK(NoteNo))"
      ],
      "answer": 2,
      "explain": "Thực thể yếu Transcript kế thừa khóa chính SID từ thực thể chủ Student kết hợp với khóa bộ phận Term tạo thành PK(SID, Term). Thuộc tính đa trị phức hợp Note tách thành bảng riêng TRANSCRIPT_NOTE chứa khóa ngoại (SID, Term) cùng các thuộc tính con NoteNo, Text với khóa chính PK(SID, Term, NoteNo).",
      "diagram": "er_student_transcript"
    },
    {
      "id": "final_real_q14",
      "origNum": 14,
      "q": "Cho R(A,B,C,D), F = {A→B, B→A, C→D, D→C}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:",
      "options": [
        "3NF (nhưng không phải BCNF)",
        "chỉ 1NF",
        "BCNF",
        "2NF (nhưng không phải 3NF)"
      ],
      "answer": 0,
      "explain": "Các khóa ứng viên của R là AC, AD, BC, BD nên mọi thuộc tính đều là thuộc tính khóa, do đó R đạt 3NF. Tuy nhiên vế trái của các phụ thuộc hàm như A→B không phải siêu khóa nên R không đạt BCNF."
    },
    {
      "id": "final_real_q15",
      "origNum": 15,
      "q": "Cho R(A,B,C,D), F = {A→B, B→C, C→A}. Phân rã BCNF (lossless) với ít quan hệ nhất là:",
      "options": [
        "{R1(A,C), R2(B,C), R3(B,D)}",
        "{R1(A,B,C), R2(A,D)}",
        "{R1(A,B), R2(B,C), R3(C,A), R4(C,D)}",
        "{R1(A,D), R2(B,D), R3(C,D)}"
      ],
      "answer": 1,
      "explain": "Với phụ thuộc hàm vi phạm BCNF A→BC (vì A+ = ABC), phân rã R thành R1(A,B,C) và R2(A,D) vừa bảo toàn thông tin (R1 ∩ R2 = A → R1) vừa đạt BCNF trên cả hai quan hệ với số quan hệ ít nhất là 2."
    },
    {
      "id": "final_real_q16",
      "origNum": 16,
      "q": "Cho R(A,B,C,D,E), F = {BC→A, A→B, D→E}. Khóa ứng viên (khoá dự bị) của R là:",
      "options": [
        "ABD",
        "BD",
        "BCD",
        "ABC"
      ],
      "answer": 2,
      "explain": "Hai thuộc tính C và D không xuất hiện ở vế phải nên mọi khóa ứng viên phải chứa CD; (CD)+ = {C, D, E} ≠ R. Thêm B ta có (BCD)+ = {A, B, C, D, E} = R và tối tiểu nên BCD là khóa ứng viên (cùng với ACD)."
    },
    {
      "id": "final_real_q17",
      "origNum": 17,
      "q": "Cho R(A,B,C,D,E), F = {A→BC, A→B, B→D, D→E}. Phụ thuộc hàm nào dư thừa?",
      "options": [
        "A→BC",
        "A→B",
        "D→E",
        "B→D"
      ],
      "answer": 1,
      "explain": "Theo luật phân rã, từ A→BC suy ra trực tiếp A→B. Do đó khi loại bỏ A→B khỏi F, bao đóng của tập phụ thuộc hàm không đổi nên A→B là phụ thuộc hàm dư thừa."
    },
    {
      "id": "final_real_q18",
      "origNum": 18,
      "q": "Cho R(A,B,C,D), F = {A→B, AB→C, C→D}. Phủ tối thiểu (canonical cover) tương đương với F là:",
      "options": [
        "{A→BC, C→D}",
        "{A→B, A→C, C→D}",
        "{A→B, AB→C, C→D}",
        "{A→BC, A→D}"
      ],
      "answer": 0,
      "explain": "Vì A→B nên B thừa ở vế trái của AB→C, rút gọn thành A→C. Theo định nghĩa phủ tối thiểu (canonical cover), gộp các phụ thuộc hàm có cùng vế trái (A→B và A→C) thành A→BC, ta được {A→BC, C→D}."
    },
    {
      "id": "final_real_q19",
      "origNum": 19,
      "q": "COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học. (Giả sử Title là duy nhất).\nPREREQ(CID, PreCID): Chứa thông tin môn tiên quyết. CID khác PreCID, đều tham chiếu tới CID của COURSE. Lấy Title của các môn là tiên quyết của môn có Title='Database'.",
      "options": [
        "π_{C2.Title}(ρ_{C1}(σ_{Title='Database'}(COURSE)) ⋈_{C1.CID=PREREQ.CID} PREREQ ⋈_{PREREQ.PreCID=C2.CID} ρ_{C2}(COURSE))",
        "π_{Title}(σ_{Title='Database'}(COURSE) ⋈ PREREQ)",
        "π_{Title}(COURSE) − π_{Title}(σ_{Title='Database'}(COURSE))",
        "π_{Title}(σ_{Title='Database'}(COURSE) ⋈_{CID=PreCID} PREREQ ⋈ COURSE)"
      ],
      "answer": 0,
      "explain": "Lọc môn 'Database' (đổi tên C1), kết nối với PREREQ theo C1.CID = PREREQ.CID để lấy các mã môn tiên quyết PreCID, sau đó kết nối tiếp với COURSE (đổi tên C2) theo PREREQ.PreCID = C2.CID rồi chiếu lấy C2.Title."
    },
    {
      "id": "final_real_q20",
      "origNum": 20,
      "q": "STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên.\nCOURSE(CID, Title, Dept, Credits): Chứa thông tin môn học.\nENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. Lấy SID của sinh viên chỉ đăng ký các môn Dept='CS' (không đăng ký môn ngoài CS).",
      "options": [
        "π_{SID}(ENROLL ⋈ σ_{Dept<>'CS'}(COURSE)) − π_{SID}(ENROLL)",
        "π_{SID}(ENROLL) − π_{SID}(ENROLL ⋈ σ_{Dept<>'CS'}(COURSE))",
        "π_{SID}(ENROLL ⋈ σ_{Dept='CS'}(COURSE))",
        "π_{SID}(ENROLL) ∩ π_{SID}(ENROLL ⋈ σ_{Dept='CS'}(COURSE))"
      ],
      "answer": 1,
      "explain": "Lấy tập tất cả SID có đăng ký môn học trừ đi tập SID có đăng ký ít nhất một môn ngoài khoa CS (Dept <> 'CS') sẽ thu được các sinh viên chỉ đăng ký môn thuộc khoa CS."
    },
    {
      "id": "final_real_q21",
      "origNum": 21,
      "q": "Cho R(A,B,C,D,E), F = {A→BC, B→D, CE→A}. Giả sử R ở 1NF. Dạng chuẩn cao nhất là:",
      "options": [
        "3NF",
        "BCNF",
        "2NF (nhưng không phải 3NF)",
        "chỉ 1NF"
      ],
      "answer": 3,
      "explain": "Các khóa ứng viên của R là AE và CE (thuộc tính không khóa là B, D). Do có phụ thuộc bộ phận A→B (A là tập con thực sự của khóa AE và B là thuộc tính không khóa) nên R vi phạm 2NF, do đó chỉ đạt 1NF."
    },
    {
      "id": "final_real_q22",
      "origNum": 22,
      "q": "Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.",
      "options": [
        "DOCTOR(DID PK, Name); CLINIC(ClinicID PK, Name); WORKS_AT(DID FK, ClinicID FK, DayOfWeek, PK(DayOfWeek))",
        "DOCTOR(DID PK, Name); CLINIC(ClinicID PK, Name, DID FK); WORKS_AT(DID FK, ClinicID FK, Schedule TEXT, PK(DID,ClinicID))",
        "DOCTOR(DID PK, Name); CLINIC(ClinicID PK, Name); WORKS_AT(DID FK→DOCTOR, ClinicID FK→CLINIC, DayOfWeek, StartTime, EndTime, PK(DID, ClinicID, DayOfWeek, StartTime))",
        "DOCTOR(DID PK, Name, ClinicID FK); CLINIC(ClinicID PK, Name); SCHEDULE(DayOfWeek, StartTime, EndTime, DID FK)"
      ],
      "answer": 2,
      "explain": "Liên kết M:N works_at được ánh xạ thành một bảng riêng chứa khóa ngoại DID và ClinicID, đồng thời trải phẳng thuộc tính phức hợp Schedule thành các thuộc tính đơn DayOfWeek, StartTime, EndTime.",
      "diagram": "er_clinic_doctor"
    },
    {
      "id": "final_real_q23",
      "origNum": 23,
      "q": "Cho R(A,B,C,D,E,F), F = {AB→C, AC→D, D→E, E→F}. Khóa ứng viên (khoá dự bị) của R là:",
      "options": [
        "AD",
        "AB",
        "AC",
        "ABC"
      ],
      "answer": 1,
      "explain": "A và B không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào nên mọi khóa ứng viên đều phải chứa AB. Ta có (AB)+ = {A, B, C, D, E, F} = R nên AB là khóa ứng viên duy nhất."
    },
    {
      "id": "final_real_q24",
      "origNum": 24,
      "q": "Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho.",
      "options": [
        "AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK→AIRLINE NOT NULL, OriginAirportID FK→AIRPORT NOT NULL, DestAirportID FK→AIRPORT NOT NULL)",
        "AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK, AirportID FK)",
        "AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); FLIGHT(FlightID PK, AirlineID FK); ROUTE(FlightID FK, FromAirportID, ToAirportID, PK(FromAirportID,ToAirportID))",
        "AIRLINE(AirlineID PK, Name); AIRPORT(AirportID PK, Name); DEPARTS(FlightID FK, AirportID FK); LANDS(FlightID FK, AirportID FK)"
      ],
      "answer": 0,
      "explain": "Các quan hệ 1:N (operates, departs_from, lands_at) đều ánh xạ bằng cách đưa khóa ngoại về phía N (bảng FLIGHT). Vì có hai quan hệ riêng biệt giữa Flight và Airport nên FLIGHT cần hai khóa ngoại riêng (OriginAirportID, DestAirportID) cùng AirlineID NOT NULL do tham gia toàn phần.",
      "diagram": "er_airline_flight"
    },
    {
      "id": "final_real_q25",
      "origNum": 25,
      "q": "Cho lược đồ ER, ánh xạ nào dưới đây phù hợp với lược đồ đã cho. (Overlapping: một người có thể vừa Student vừa Teacher.)",
      "options": [
        "PERSON(PID PK, Name, DOB); STUDENT(PID PK/FK→PERSON, Major); TEACHER(PID PK/FK→PERSON, Salary); STUDENT_TEACHER(PID PK, FK(PID)→STUDENT, FK(PID)→TEACHER)",
        "PERSON(PID PK, Name, DOB); STUDENT(PID PK/FK→PERSON, Major); TEACHER(PID PK/FK→PERSON, Salary)",
        "PERSON(PID PK, Name, DOB); STUDENT(SID PK, PID FK, Major); TEACHER(TID PK, PID FK, Salary)",
        "PERSON(PID PK, Name, DOB, Major, Salary)"
      ],
      "answer": 1,
      "explain": "Theo quy tắc ánh xạ phân cấp ISA (kể cả Overlapping), tạo bảng cha PERSON(PID PK, Name, DOB) và các bảng con STUDENT, TEACHER dùng chung khóa chính PID đồng thời là khóa ngoại tham chiếu PERSON. Một PID có thể đồng thời xuất hiện ở cả hai bảng con nên không cần bảng trung gian STUDENT_TEACHER.",
      "diagram": "er_person_isa"
    },
    {
      "id": "final_real_q26",
      "origNum": 26,
      "q": "Cho R(A,B,C,D,E), F = {A→BC, A→B, B→D, D→E}. Phụ thuộc hàm nào dư thừa?",
      "options": [
        "B→D",
        "A→B",
        "A→BC",
        "D→E"
      ],
      "answer": 1,
      "explain": "Theo luật phân rã, từ A→BC suy ra ngay được A→B và A→C. Do đó nếu loại bỏ A→B khỏi F thì A→B vẫn suy dẫn được từ tập còn lại, nên A→B dư thừa."
    },
    {
      "id": "final_real_q27",
      "origNum": 27,
      "q": "STUDENT(SID, Name, Major, GPA): Chứa thông tin sinh viên. COURSE(CID, Title, Dept, Credits): Chứa thông tin môn học. ENROLL(SID, CID, Semester, Grade): Chứa thông tin đăng ký môn học của sinh viên. SID tham chiếu SID của STUDENT, CID tham chiếu tới CID của COURSE. (Giả sử Title duy nhất) Lấy SID của sinh viên đăng ký CHỈ MỘT TRONG HAI môn 'Database' hoặc 'AI' (đúng 1 trong 2). Với S_DB = π_SID(ENROLL ⋈ σ_{Title='Database'}(COURSE)), S_AI = π_SID(ENROLL ⋈ σ_{Title='AI'}(COURSE)). Biểu thức đúng là:",
      "options": [
        "(S_DB ∩ S_AI) − (S_DB ∪ S_AI)",
        "S_DB ∩ S_AI",
        "(S_DB ∪ S_AI) − (S_DB ∩ S_AI)",
        "(S_DB ∪ S_AI) ∩ (S_DB ∩ S_AI)"
      ],
      "answer": 2,
      "explain": "Sinh viên đăng ký chỉ một trong hai môn (hiệu đối xứng XOR) là tập các sinh viên đăng ký ít nhất một trong hai môn (S_DB ∪ S_AI) trừ đi tập sinh viên đăng ký cả hai môn (S_DB ∩ S_AI)."
    },
    {
      "id": "final_real_q28",
      "origNum": 28,
      "q": "Cho R(A,B,C,D). F1 = {A→B, B→C, C→D} và F2 = {A→BC, C→D}. Khẳng định đúng là:",
      "options": [
        "F2 ⇒ F1 nhưng F1 ⇏ F2",
        "F1 ⇒ F2 nhưng F2 ⇏ F1",
        "Không tập nào suy ra tập nào",
        "F1 ≡ F2"
      ],
      "answer": 1,
      "explain": "Từ F1 có A→B và B→C nên suy ra A→C, kết hợp với A→B được A→BC (còn C→D có sẵn), vậy F1 ⇒ F2. Ngược lại, trong F2 thì B⁺ = {B} không chứa C nên không suy ra được B→C, do đó F2 ⇏ F1."
    },
    {
      "id": "final_real_q29",
      "origNum": 29,
      "q": "Cho R(A,B,C,D,E), F = {ABD→C, AB→C, C→E}. Thuộc tính nào thừa ở vế trái của ABD→C?",
      "options": [
        "A",
        "D",
        "Không có thuộc tính thừa",
        "B"
      ],
      "answer": 1,
      "explain": "Khi bỏ D khỏi vế trái của ABD→C ta được AB→C; tính bao đóng (AB)⁺ dưới F bằng {A, B, C, E} chứa C (vì AB→C đã thuộc F). Do đó D là thuộc tính thừa ở vế trái của ABD→C."
    }
  ]
};
