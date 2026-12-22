/* Sổ tay và ghi chú nội bộ, chia theo mục để tìm kiếm và để chatbot tra cứu: [nhóm, tên, nội dung, nguồn] */
const KB=[
[
"Giới thiệu",
"Giới thiệu Pháp ngữ Troong",
"Pháp Ngữ Troong là trung tâm đào tạo tiếng Pháp với định hướng xây dựng môi trường học tập hiện đại, thân thiện và thực tiễn. Trung tâm tập trung phát triển các khóa học từ cơ bản đến nâng cao dành cho nhiều đối tượng học viên như :\n- Người mới bắt đầu học tiếng Pháp\n- Học sinh/sinh viên\n- Người chuẩn bị du học\n- Người học TCF/TEF/DELF\n- Người đi làm\n- Người học giao tiếp\nMục tiêu của trung tâm không chỉ là giảng dạy ngôn ngữ mà còn xây dựng một cộng đồng học tập tích cực, giúp học viên tự tin sử dụng tiếng Pháp trong học tập, công việc và cuộc sống thông qua các hoạt động và chương trình giảng dạy được phát triển độc quyền bởi chính đội ngũ đào tạo tại Pháp ngữ Troong.\nPháp ngữ Troong định hướng thương hiệu :\n- Chuyên luyên thi chứng chỉ TCF và TEF\n- Đơn vị tiên phong đưa hoạt động “Brise-glace” vào các khóa học tiếng Pháp\n- Đơn vị tiên phong phát triển khóa phát âm và ngữ âm tiếng Pháp chuyên sâu",
"Sổ tay Sales"
],
[
"Giới thiệu",
"Sứ mệnh của đội Sales",
"Team Sales không chỉ có nhiệm vụ bán khóa học mà còn đóng vai trò:\n- Tư vấn định hướng học tập phù hợp cho học viên\n- Giúp khách hàng hiểu rõ lộ trình học\n- Đồng hành cùng học viên trong quá trình đăng ký và học tập\n- Xây dựng trải nghiệm tích cực với thương hiệu Pháp Ngữ Troong Mỗi nhân sự Sales là cầu nối đầu tiên giữa khách hàng và trung tâm.",
"Sổ tay Sales"
],
[
"Giới thiệu",
"Giá trị cốt lõi khi tư vấn",
"- Minh bạch :\n- Không tư vấn sai thông tin\n- Không cam kết vượt quá khả năng thực tế\n- Tận tâm :\n- Chủ động hỗ trợ khách hàng\n- Follow-up đầy đủ\n- Chuyên nghiệp :\n- Giao tiếp rõ ràng\n- Đúng deadline\n- Đúng quy trình\n- Đồng hành :\n- Không chỉ bán khóa học mà còn hỗ trợ học viên xuyên suốt quá trình học",
"Sổ tay Sales"
],
[
"Khách hàng",
"Hiểu khóa học trước khi tư vấn",
"Mỗi nhân sự Sales cần nắm rõ :\n- Tên khóa học\n- Đối tượng phù hợp (Học sinh/sinh viên, người đang sinh sống tại Pháp,...)\n- Trình độ đầu vào (A0 - A1.1 - A2.2 -, …)\n- Thời lượng khóa học (xem số buổi ở mục Các khóa học)\n- Lộ trình học\n- Học phí\n- Giá trị nổi bật của khóa học (giáo viên, học liệu, chất lượng,...) Không được tư vấn khi chưa hiểu rõ sản phẩm",
"Sổ tay Sales"
],
[
"Khách hàng",
"Chân dung nhóm 1: học sinh cấp 1, 2 và phụ huynh",
"Nội dung Thông tin\nĐộ tuổi 6-14 tuổi\nMục tiêu học  Học thêm ngoại ngữ\n- Tăng khả năng ngôn ngữ từ sớm\n- Định hướng song ngữ hoặc du học tương lai\n- Tạo môi trường học tập quốc tế\nPain Point  Phụ huynh sợ con mất gốc ngoại ngữ\n- Không có môi trường học thú vị\n- Sợ con học chán hoặc áp lực\n- Khó tìm trung tâm có phương pháp phù hợp trẻ em Điều khách hàng quan tâm  Giáo viên\n- Môi trường học\n- Độ tương tác\n- Sự tự tin của con\n- Tiến bộ sau khóa học\nCách Sales phù hợp  Tư vấn nhẹ nhàng, thân thiện\n- Nhấn mạnh trải nghiệm học tập\n- Nhấn mạnh phương pháp\n“Brise-glace” giúp trẻ giao tiếp tự nhiên\n- Chia sẻ feedback/phản hồi phụ huynh khác\n- Tránh quá tập trung vào học thuật nặng",
"Sổ tay Sales"
],
[
"Khách hàng",
"Chân dung nhóm 2: học sinh cấp 3, sinh viên",
"Nội dung Thông tin\nĐộ tuổi 15 - 22 tuổi\nMục tiêu học  Học thêm ngoại ngữ\n- Chuẩn bị du học Pháp/Canada\n- Thi chứng chỉ tiếng Pháp\n- Tăng cơ hội học tập và học bổng\nPain Point  Không biết bắt đầu từ đâu\n- Thiếu định hướng lộ trình\n- Sợ không theo kịp\n- Thiếu môi trường luyện nói\n- Áp lực thời gian học\nĐiều khách hàng quan tâm  Lộ trình rõ ràng\n- Chứng chỉ\n- Kết quả đầu ra\n- Học phí\n- Độ hiệu quả\nCách Sales phù hợp:  Tư vấn rõ roadmap\n- Chia nhỏ lộ trình học\n- Giải thích cụ thể từng giai đoạn\n- Nhấn mạnh môi trường học tương tác\n- Nhấn mạnh khóa phát âm/ngữ âm giúp cải thiện nền tảng\n- Sử dụng case study học viên thật",
"Sổ tay Sales"
],
[
"Khách hàng",
"Chân dung nhóm 3: du học sinh, định cư Pháp - Canada",
"Nội dung Thông tin\nĐộ tuổi 18 - 35 tuổi\nMục tiêu học  Thi TCF/TEF\n- Hoàn thiện hồ sơ du học\n- Định cư\n- Xin quốc tịch\n- Đáp ứng điều kiện visa\nPain Point  Áp lực deadline hồ sơ\n- Cần chứng chỉ nhanh\n- Thiếu chiến lược ôn thi\n- Sợ thi không đạt target\n- Không biết format bài thi\n- Thiếu môi trường luyện speaking\nĐiều khách hàng quan tâm  Kết quả đầu ra\n- Điểm số\n- Giáo viên luyện thi\n- Chiến lược làm bài\n- Tỷ lệ đậu\n- Review học viên cũ\nCách Sales phù hợp:  Tư vấn chuyên nghiệp, logic\n- Thể hiện rõ chuyên môn luyện thi\n- Nhấn mạnh positioning : Chuyên luyện thi TCF & TEF\n- Giải thích chiến lược học và timeline\n- Tư vấn theo mục tiêu điểm cụ thể\n- Chủ động hỏi mục tiêu học tiếng\nPháp\n- Không tư vấn lan man",
"Sổ tay Sales"
],
[
"Khách hàng",
"Chân dung nhóm 4: người đi làm",
"Nội dung Thông tin\nĐộ tuổi Trên 24 tuổi\nMục tiêu học  Phát triển bản thân\n- Công việc\n- Định cư\n- Giao tiếp\n- Học thêm kỹ năng\nPain Point  Thiếu thời gian\n- Dễ bỏ cuộc\n- Không duy trì được việc học\n- Sợ học quá học thuật\nĐiều khách hàng quan tâm  Lịch học linh hoạt\n- Tính thực tế\n- Khả năng giao tiếp\n- Sự tiện lợi\nCách Sales phù hợp:  Tư vấn ngắn gọn\n- Tập trung vào tính ứng dụng\n- Nhấn mạnh môi trường thực hành\n- Đưa giải pháp học phù hợp lịch bận\n- Không overload thông tin",
"Sổ tay Sales"
],
[
"Bài thi",
"Bài thi TCF Canada",
"- Tổng thời gian thi: Khoảng 2 giờ 47 phút.\n- Hình thức: Thi cả 4 kỹ năng trong cùng một ngày.\n- Quy đổi: Kết quả được tính theo thang đo NCLC (Niveaux de compétence linguistique canadiens) để tính điểm định cư.\n- Quy tắc chấm: KHÔNG BỊ TRỪ ĐIỂM CÂU SAI (Được khoanh bừa câu khó).\n- Cấu trúc chi tiết từng phần:\n- 1. Nghe hiểu (Compréhension Orale): 39 câu trắc nghiệm (MCQ) / 35 phút. Mỗi câu hỏi chỉ được nghe duy nhất 1 lần.\n- 2. Đọc hiểu (Compréhension Écrite): 39 câu trắc nghiệm (MCQ) / 60 phút.\nCác đoạn văn bản trải dài từ đơn giản (biển báo, tin nhắn, quảng cáo) đến phức tạp (bài báo, bài phân tích chuyên sâu) nhằm kiểm tra khả năng nắm bắt ý chính, chi tiết cụ thể và tính logic.\n- 3. Viết (Expression Écrite): 3 bài (Tâches) / 60 phút.\n- Bài 1: Viết một thông điệp/mô tả để kể lại một trải nghiệm hoặc mô tả một vật dụng, sự kiện (tối thiểu 60 từ).\n- Bài 2: Viết một bài báo, thư từ hoặc báo cáo để kể lại một câu chuyện, trình bày quan điểm cá nhân (tối thiểu 120 từ).\n- Bài 3: Viết một văn bản so sánh và đối chiếu hai quan điểm khác nhau về một chủ đề xã hội, sau đó đưa ra lập luận cá nhân (tối thiểu 120 từ).\n- 4. Nói (Expression Orale): 3 bài (Tâches) / 12 phút (Đối thoại trực tiếp với giám khảo và có ghi âm).\n- Bài 1 (Giới thiệu bản thân): Trình bày về tên, tuổi, công việc, sở thích... (2 phút - không chuẩn bị trước).\n- Bài 2 (Tương tác): Thí sinh đóng vai trong một tình huống cụ thể để tìm kiếm thông tin hoặc đặt câu hỏi cho giám khảo (ví dụ: hỏi thông tin về một khóa học hoặc một chuyến du lịch) (3 phút 30 giây - có 2 phút chuẩn bị).\n- Bài 3 (Bày tỏ quan điểm): Giám khảo đưa ra một chủ đề hoặc một câu châm ngôn, thí sinh phải trình bày lập luận và bảo vệ quan điểm của mình một cách mạch lạc (4 phút 30 giây - không chuẩn bị trước).",
"Sổ tay Sales"
],
[
"Bài thi",
"Bài thi TCF IRN",
"- Tổng thời gian thi: Khoảng 1 giờ 40 phút.\n- Hình thức: Thi cả 4 kỹ năng bắt buộc.\n- Mục đích: Dành riêng cho người xin Thẻ cư trú dài hạn (yêu cầu trình độ A2) hoặc xin Nhập quốc tịch Pháp (yêu cầu trình độ B1).\n- Đặc điểm: Bài thi ngắn, nội dung thiết kế xoay quanh các tình huống sinh hoạt, văn hóa và xã hội thực tế tại Pháp để đánh giá khả năng hòa nhập.\n- Cấu trúc chi tiết từng phần:\n- 1. Nghe hiểu: 20 câu trắc nghiệm / 15 phút. (Mỗi câu nghe 1 lần, nội dung là các đoạn hội thoại ngắn thường gặp trong đời sống).\n- 2. Đọc hiểu: 20 câu trắc nghiệm / 45 phút. (Đọc hiểu các văn bản đơn giản, biển báo, hướng dẫn hành chính, tin nhắn).\n- 3. Viết: 3 bài viết ngắn / 30 phút. (Yêu cầu viết các thông điệp đơn giản như: viết email xin lỗi, viết tin nhắn hẹn gặp, hoặc viết một đoạn văn ngắn kể về sở thích, công việc).\n- 4. Nói: 3 bài nói / 10 phút (Đối thoại trực tiếp với giám khảo).\n- Bài 1: Giới thiệu bản thân cơ bản.\n- Bài 2: Đóng vai xử lý một tình huống thực tế (ví dụ: đi mua hàng, hỏi đường, đặt lịch hẹn bác sĩ).\n- Bài 3: Trả lời một câu hỏi ngắn để bày tỏ ý kiến về một chủ đề quen thuộc.",
"Sổ tay Sales"
],
[
"Bài thi",
"Bài thi TCF Tout Public",
"- Tổng thời gian thi: Dao động từ 1 giờ 30 phút (nếu chỉ thi phần bắt buộc) đến gần 3 giờ (nếu thi đầy đủ cả phần tự chọn).\n- Mục đích: Khách hàng thi để làm hồ sơ Du học Pháp (bậc Cử nhân, Thạc sĩ, Tiến sĩ) hoặc chứng minh năng lực để đi làm.\n- Quy định thi: Chia làm 2 phần rõ rệt (Bắt buộc và Tự chọn). Lưu ý cho Sales: Để du học Pháp, hầu hết các trường đều bắt buộc học viên phải đăng ký thi cả phần tự chọn để có đủ điểm 4 kỹ năng.\n- Cấu trúc chi tiết từng phần:\n- Phần bắt buộc (Trắc nghiệm - 76 câu / 90 phút): Thi trên máy tính hoặc giấy.\n- Nghe hiểu: 29 câu (Kiểm tra từ hội thoại ngắn đến bài phát biểu phức tạp).\n- Ngữ pháp & Từ vựng (Maîtrise các cấu trúc ngôn ngữ): 18 câu (Kiểm tra khả năng tìm lỗi sai, chia động từ, chọn từ nối).\n- Đọc hiểu: 29 câu (Đọc hiểu các văn bản hành chính, văn học, học thuật).\n- Phần tự chọn (Thi viết & Nói):\n- Viết: 3 bài viết / 60 phút (Cấu trúc tương tự TCF Canada nhưng chủ đề mang tính học thuật, nghị luận xã hội cao hơn).\n- Nói: 3 bài nói / 12 phút (Phỏng vấn trực tiếp với giám khảo theo lộ trình: Giới thiệu bản thân → Đóng vai tương tác → Trình bày quan điểm học thuật).",
"Sổ tay Sales"
],
[
"Bài thi",
"Bài thi TEF Canada",
"- Tổng thời gian thi: Khoảng 2 giờ 55 phút.\n- Điểm đặc biệt: Phần Nghe và Đọc của TEF có số lượng câu hỏi nhiều hơn TCF, đòi hỏi sức bền và khả năng tập trung dài hơi hơn.\n- Quy tắc chấm: CÓ ÁP DỤNG ĐIỂM PHẠT (TRỪ ĐIỂM CÂU SAI). Câu nào học viên không chắc chắn thì thà bỏ trống (0 điểm) còn hơn khoanh sai sẽ bị hệ thống trừ điểm phạt.\n- Cấu trúc chi tiết từng phần:\n- 1. Nghe hiểu (Compréhension Orale): 60 câu trắc nghiệm / 40 phút.\n- Đặc điểm: Một số câu hỏi (thường là các đoạn hội thoại ngắn) được nghe 2 lần. Đây là \"điểm cộng\" lớn nhất của TEF so với TCF.\nCác đoạn hội thoại dài hoặc bài phát biểu trên radio thường chỉ nghe 1 lần.\n- 2. Đọc hiểu (Compréhension Écrite): 50 câu trắc nghiệm / 60 phút.\n- Đặc điểm: Chia làm nhiều phần: Đọc biển báo, đọc hiểu văn bản ngắn và các bài báo dài. Đặc biệt có phần sắp xếp câu logic là đặc trưng của TEF, đòi hỏi học viên phải hiểu rõ các từ nối và cấu trúc ngữ pháp để ghép các câu rời rạc thành đoạn văn hoàn chỉnh.\n- 3. Viết (Expression Écrite): 2 bài (Section A và Section B) / 60 phút.\n- Section A (Kể chuyện): Viết tiếp phần còn lại của một mẩu tin ngắn (fait divers). Thí sinh phải sử dụng linh hoạt các thì quá khứ (Passé composé, Imparfait...) để kể lại sự việc một cách logic (ít nhất 80 từ).\n- Section B (Thuyết phục): Viết một lá thư gửi cho biên tập viên báo chí hoặc một tổ chức để bày tỏ quan điểm và thuyết phục họ về một vấn đề xã hội (ít nhất 200 từ).\n- 4. Nói (Expression Orale): 2 phần (Section A và Section B) / 15 phút. (Thi trực tiếp với giám khảo hoặc qua phần mềm máy tính tùy hội đồng thi).\n- Section A (Thu thập thông tin): Giám khảo đưa cho thí sinh một tờ quảng cáo (việc làm, thuê nhà, khóa học...). Thí sinh phải đóng vai người quan tâm và đặt ít nhất 10 câu hỏi để tìm hiểu thêm thông tin.\n- Section B (Thuyết phục): Đây là phần \"khó nhằn\" nhất. Giám khảo đóng vai một người bạn đang lưỡng lự về một chủ đề nào đó (ví dụ: không muốn đi tập gym, không muốn đi du lịch...). Thí sinh phải liên tục đưa ra hàng loạt lý lẽ, lập luận sắc bén để chèo kéo và thuyết phục người đó tham gia cùng mình.",
"Sổ tay Sales"
],
[
"Bài thi",
"Bài thi TEF IRN",
"- Tổng thời gian thi: Khoảng 1 giờ 20 phút.\n- Hình thức: Thi 4 kỹ năng bắt buộc trên máy tính.\n- Mục đích: Hoàn toàn tương đương với TCF IRN (Dùng xin thẻ cư trú hoặc nhập quốc tịch Pháp).\n- Quy tắc chấm: Điểm số được chấm theo khung tham chiếu châu Âu (CEFR).\n- Cấu trúc chi tiết từng phần:\n- 1. Nghe hiểu: 20 câu trắc nghiệm / 10 phút. (Nội dung nghe rất ngắn, tập trung vào thông báo công cộng, chỉ dẫn đời sống).\n- 2. Đọc hiểu: 20 câu trắc nghiệm / 30 phút. (Đọc hiểu thông tin thiết yếu trong các tài liệu thường nhật).\n- 3. Viết: 2 bài viết / 30 phút.\n- Bài 1: Kể lại một sự việc ngắn hoặc viết một bưu thiếp, lời mời (trình độ A2).\n- Bài 2: Viết thư hoặc bài viết ngắn trình bày ý kiến, đưa ra lý do giải thích cho một lựa chọn cá nhân (trình độ B1).\n- 4. Nói: 2 phần / 10 phút.\n- Phần 1: Đặt câu hỏi để thu thập thông tin dựa trên một tình huống giao tiếp thực tế.\n- Phần 2: Trình bày quan điểm và thuyết phục một người quen về một quyết định đơn giản trong đời sống.",
"Sổ tay Sales"
],
[
"Bài thi",
"Bằng DELF: quy định chung, nghe, đọc",
"Française)\nLà bằng tiếng Pháp chính thức do Bộ Giáo dục Quốc gia Pháp cấp nhằm đánh giá năng lực tiếng Pháp của người nước ngoài.\n- Thời hạn bằng: Có giá trị VÔ THỜI HẠN (Trọn đời).\n- Tổng thời gian thi: Tùy theo từng trình độ:\nDELF A1: 1 giờ 20 phút\nDELF A2: 1 giờ 40 phút\nDELF B1: 1 giờ 55 phút\nDELF B2: 2 giờ 30 phút\n- Hình thức: Thi cả 4 kỹ năng độc lập theo từng trình độ đăng ký (A1, A2, B1, B2).\n- Mục đích: Dùng để đi du học cử nhân/thạc sĩ tại Pháp (yêu cầu DELF B2), xin việc làm hoặc định cư.\n- Quy tắc chấm: Tổng điểm 100 (mỗi kỹ năng 25 điểm). Đạt từ 50/100 điểm trở lên và không có kỹ năng nào dưới 5 điểm (điểm liệt) là ĐỖ.\nCấu trúc chi tiết từng phần:\n1. Nghe hiểu (Compréhension Orale): 25 điểm. Học viên nghe các đoạn hội thoại ngắn, thông báo công cộng hoặc bài phát thanh để trả lời câu hỏi.\n- DELF A1: Nghe các thông báo rất đơn giản trong đời sống hàng ngày (Thời gian:\n20 phút).\n- DELF A2: Nghe các đoạn hội thoại ngắn về những chủ đề quen thuộc (Thời gian: 25 phút).\n- DELF B1: Nghe các bài ghi âm về các chủ đề công việc, trường học hoặc đời sống (Thời gian: 25 phút).\n- DELF B2: Nghe các bài phỏng vấn, bài giảng, tin tức với tốc độ nói tự nhiên (Thời gian: 30 phút).\n2. Đọc hiểu (Compréhension Écrite): 25 điểm. Đọc các văn bản, bài báo, tài liệu thực tế đời sống để phân tích thông tin và trả lời câu hỏi.\n- DELF A1: Đọc các biển báo, bưu thiếp hoặc văn bản cực ngắn (Thời gian: 30 phút).\n- DELF A2: Đọc các tài liệu thường nhật như thực đơn, quảng cáo, thư ngắn (Thời gian: 35 phút).\n- DELF B1: Đọc và tìm kiếm thông tin hữu ích trong các văn bản chính thức hoặc bài báo ngắn (Thời gian: 45 phút).\n- DELF B2: Đọc hiểu sâu các bài luận, bài báo có tính chất tranh luận, bảo vệ quan điểm (Thời gian: 1 giờ).",
"Sổ tay Sales"
],
[
"Bài thi",
"Bằng DELF: phần viết và nói",
"- DELF A2: Viết thư tay, bưu thiếp kể về một sự kiện cá nhân hoặc lời mời (khoảng 60 - 80 từ).\n- DELF B1: Viết bài luận bày tỏ quan điểm cá nhân về một chủ đề xã hội quen thuộc (khoảng 160 - 180 từ).\n- DELF B2: Viết thư chính thức (gửi thị trưởng, giám đốc...) để tranh luận, kiến nghị hoặc bảo vệ một lập trường (khoảng 250 từ).\n4. Nói (Production Orale): 25 điểm. Thi trực tiếp 1-1 với giám khảo bản xứ/giám khảo người Việt.\n- DELF A2: Thời gian thi khoảng 6 - 8 phút (chuẩn bị 10 phút). Gồm 3 phần:\nPhỏng vấn ngắn (giới thiệu bản thân) → Độc thoại ngắn (nói về một chủ đề cá nhân có sẵn) → Đóng vai xử lý tình huống thực tế thường ngày cùng giám khảo.\n- DELF B1: Thời gian thi khoảng 10 - 15 phút (chuẩn bị 10 phút). Gồm 3 phần:\nPhỏng vấn có định hướng→ Đóng vai xử lý tình huống bất ngờ để giải quyết một vấn đề trong đời sống → Trình bày quan điểm cá nhân dựa trên một tài liệu gợi ý ngắn.\n- DELF B2: Thời gian thi khoảng 20 phút (chuẩn bị 30 phút). Học viên bắt buộc phải bốc thăm một bài báo/tài liệu ngắn để chuẩn bị bài thuyết trình, sau đó tiến hành độc thoại bảo vệ lập trường và trực tiếp tranh luận phản biện (Débat) sâu với giám khảo hội đồng.",
"Sổ tay Sales"
],
[
"Khóa học",
"Quyền lợi chung của mọi khóa học",
"Quyền lợi chung của tất cả khóa học: Thời lượng 90 phút/buổi. Giáo trình độc quyền chuẩn Pháp, lớp học siêu nhỏ (4–10 học viên cho lớp nhóm), hỗ trợ test trình độ/học thử miễn phí và lộ trình được cá nhân hóa.\nTài liệu khóa học tại Troong: thông tin khoá học Hệ thống khóa học tại Troong được chia làm 3 mục chính:",
"Sổ tay Sales"
],
[
"Khóa học",
"Nhóm khóa nền tảng",
"Học đều 4 kỹ năng, nhấn mạnh áp dụng vào đời sống, giao tiếp hằng ngày và sửa bài chi tiết. Mỗi buổi 90 phút, có 2 bài kiểm tra giữa khóa và cuối khóa.\n- Khóa Sơ cấp A0 - A2: 45 buổi, gồm 5 buổi phát âm - ngữ âm, A0-A1.1 20 buổi, A1.2-A2.1 20 buổi, có thêm 2 bài ôn tập. 9 chủ đề đời sống (giới thiệu, mua sắm, du lịch...). Đầu ra dự kiến: cuối A1, chớm đầu A2.\n- Khóa Trung cấp A2 - B1: 36 buổi, gồm A2.1-A2.2 18 buổi, A2.2-B1.1 18 buổi. 12 chủ đề (nhà ở, y tế, môi trường...), luyện viết luận và sửa phát âm chi tiết. Đầu ra dự kiến: cuối A2, chớm đầu B1.\n- Khóa Nâng cao B1 - B2: 44 buổi, gồm B1.1-B1.2 22 buổi, B1.2-B2.1 22 buổi. Ngữ pháp phức tạp, chủ đề tư duy sâu (nghệ thuật, xã hội, ô nhiễm...). Đầu ra dự kiến: cuối B1, chớm đầu B2.\n- Khóa Làm chủ B2 - C1: 30 buổi, gồm B2.1-B2.2 15 buổi, B2.2-C1.1 15 buổi. Viết báo cáo, thuyết trình, thảo luận chủ đề tranh luận cao (AI, công nghệ, đô thị...). Đầu ra dự kiến: cuối B2, chớm đầu C1.",
"Website, đọc ngày 22/12/2026"
],
[
"Khóa học",
"Khóa phát âm",
"Bản chất: Dành cho học viên muốn cải thiện phát âm, sửa ngọng và tăng phản xạ tự nhiên.\n- Lộ trình: 15 buổi học trực tiếp với giáo viên + 10 video bài giảng độc quyền đi kèm để tự luyện tập. Có lớp nhóm, 1-1, 1-2, 1-3\n- Đầu ra: Nắm vững quy tắc phát âm/ghép âm; biết nhấn trọng âm và sửa các lỗi phát âm cá nhân để bổ trợ trực tiếp cho kỹ năng Nghe - Viết - Đọc hiểu.",
"Sổ tay Sales"
],
[
"Khóa học",
"Nhóm khóa ôn thi TCF, TEF, DELF",
"Vẫn học đủ 4 kỹ năng nhưng thiên về luyện thi: cấu trúc đề thực tế, mẹo làm bài và 2 bài thi thử như thi thật. Mỗi buổi 90 phút. TCF Tout Public, TCF Canada, TCF IRN, TEF và DELF có cùng số buổi:\n- A0 - A2: 65 buổi = 45 buổi nền tảng + 20 buổi ôn thi A2.\n- A0 - B1: 101 buổi = 45 + 36 buổi nền tảng + 20 buổi ôn thi B1.\n- A0 - B2: 145 buổi = 45 + 36 + 44 buổi nền tảng + 20 buổi ôn thi B2.\nTEF có bài thi dài hơn, có phần sắp xếp câu logic. Chứng chỉ TCF, TEF có giá trị 2 năm, DELF có giá trị vĩnh viễn.",
"Website, đọc ngày 22/12/2026"
],
[
"Khóa học",
"Công thức tính số buổi ôn thi",
"Tổng số buổi = các chặng nền tảng cần học + 20 buổi ôn thi cuối khóa. Khách bắt đầu từ chặng nào cũng cộng 20 buổi ôn thi.\n- A0 - A2: 45 buổi (nửa đầu 25 buổi, đã gồm 5 buổi phát âm; nửa sau 20 buổi)\n- A2 - B1: 36 buổi (mỗi nửa 18 buổi)\n- B1 - B2: 44 buổi (mỗi nửa 22 buổi)\nVí dụ 1, từ đầu A2 đến B1: 36 + 20 = 56 buổi.\nVí dụ 2, từ giữa A2 (A2.2) đến B1: 18 + 20 = 38 buổi.\nVí dụ 3, từ giữa A2 (A2.2) đến B2: 18 + 44 + 20 = 82 buổi.\nVí dụ 4, từ đầu A2 đến B2: 36 + 44 + 20 = 100 buổi.",
"Website, đọc ngày 22/12/2026"
],
[
"Khóa học",
"Lớp 1-1 theo yêu cầu",
"Bên cạnh các lớp nhóm cố định, trung tâm có thiết kế Lớp học 1 kèm 1 dành riêng cho những học viên có nhu cầu đặc biệt:\n- Đặc điểm nổi bật: Lộ trình và thời gian học hoàn toàn phụ thuộc vào lịch trình cá nhân của khách hàng.\n- Trọng tâm giảng dạy: Học viên được chủ động lựa chọn chú trọng vào kỹ năng mình còn yếu hoặc cần học gấp theo mục đích cá nhân:\n- Ví dụ: Khách chỉ muốn tập trung học 2 kỹ năng Nghe - Nói cấp tốc để phục vụ phỏng vấn, đi làm, hoặc định cư; hoặc chỉ cần luyện sâu kỹ năng Viết nghị luận để chuẩn bị cho kỳ thi học thuật... giáo viên sẽ điều chỉnh toàn bộ giáo trình để tập trung đẩy mạnh riêng kỹ năng đó theo yêu cầu của khách.",
"Sổ tay Sales"
],
[
"Quy trình",
"Tiếp nhận khách mới (lead)",
"Nguồn lead :\n- Facebook\n- TikTok\n- Instagram\n- Website\n- Zalo\nQuy định :\n- Tin nhắn phải được phản hồi trong vòng tối đa 10 phút trong giờ làm việc\n- Không bỏ sót tin nhắn/lead\n- Mỗi lead phải được cập nhật trạng thái trong bảng data\n- Theo dõi tin nhắn liên tục trong ca làm việc được phân công",
"Sổ tay Sales"
],
[
"Quy trình",
"Khai thác nhu cầu, câu hỏi cần hỏi",
"Các câu hỏi cần khai thác :\n- Bạn học tiếng Pháp để làm gì?\n- Bạn đã từng học chưa? Trình độ hiện tại và đầu ra mong muốn là gì ?\n- Mục tiêu/ Dự định của bạn là gì (Du học/ Định cư/ Tốt nghiệp/ Xin việc, …) ?\n- Bạn có thể học vào thời gian nào?\n- Bạn mong muốn kết quả như thế nào?\nMục tiêu :\n- Hiểu khách hàng\n- Tạo sự kết nối\n- Xác định khóa học phù hợp\n- Cần sự cam kết từ phía khách hàng (cam kết từ 2 phía)",
"Sổ tay Sales"
],
[
"Quy trình",
"Tư vấn khóa học, cấu trúc tư vấn",
"a. Khi tư vấn cần đảm bảo:\n- Giải thích rõ lộ trình\n- Giải thích rõ giá trị khóa học\n- Không spam thông tin\n- Không tạo áp lực quá mức b. Cấu trúc tư vấn:\n- Hiểu nhu cầu\n- Đưa giải pháp\n- Giải thích lợi ích\n- Xử lý băn khoăn\n- CTA rõ ràng\n- Nếu khách đưa tín hiệu mơ hồ hoặc hứa sẽ trả lời sau => chủ động đề xuất lịch hẹn tư vấn lại, không quá sát, để cho khách hàng thời gian suy nghĩ",
"Sổ tay Sales"
],
[
"Quy trình",
"Quy chuẩn học thử và test trình độ",
"Bài test trình độ: test\n- Trường hợp miễn phí (Free): Trung tâm hỗ trợ học thử miễn phí trong vòng 40 phút kết hợp test trình độ.\n- Trường hợp học thử full buổi (1h30): Khách hàng bắt buộc phải đóng phí 1 buổi. Sales gửi mã QR của trung tâm để khách thanh toán và phải gửi lại biên lai thu tiền cho khách trước khi lên lịch học.\n- Quy định lập group học thử: Khi lập nhóm học thử, Sales phải tuân thủ đúng cú pháp tên nhóm: [Troong] Học thử [Tên trình độ/Khóa học] (Ví dụ: [Troong] Học thử A2B1 hoặc [Troong] Học thử LT TCF A2B1). Đồng thời, bắt buộc phải add Giám đốc Ngô Quỳnh Trang, Quản lý Nguyễn Trà My và Gia Linh vào nhóm.",
"Sổ tay Sales"
],
[
"Quy trình",
"Hạn chế nhận học viên cấp tốc",
"- Hạn chế tối đa việc nhận các ca học viên muốn ôn thi cấp tốc dưới 3 tháng khi khoảng cách trình độ hiện tại và mục tiêu đầu ra quá xa. (Ví dụ: Đầu A2 muốn thi đỗ TCF B1 trong 1 tháng; giữa A2 muốn đạt TCF/DELF B2 trong 3 tháng).\n- Lưu ý quan trọng khi tư vấn học thử / Test trình độ:\n- Sales cần chủ động thông báo trước cho khách hàng về vai trò của giáo viên:\n\"Giáo viên phụ trách buổi dạy thử/test trình độ sẽ tập trung đánh giá năng lực hiện tại và tư vấn phương pháp học phù hợp nhất cho bạn. Giáo viên này sẽ không phụ trách dạy chính thức. Sau khi có kết quả test, trung tâm sẽ sắp xếp giáo viên có chuyên môn phù hợp nhất để giảng dạy.\"\n- Mục đích: Tránh hiểu lầm hoặc khiếu nại của học viên về sau liên quan đến nhân sự giảng dạy.",
"Sổ tay Sales"
],
[
"Quy trình",
"Follow-up khách hàng, tần suất",
"a. Nguyên tắc:\n- Không follow-up spam\n- Follow-up có mục tiêu\n- Luôn tạo giá trị b. Tần suất gợi ý:\nNgày 1 → tư vấn | Ngày 2 → follow-up nhẹ hoặc cho học thử/ làm bài test trình độ | Ngày 3 → bổ sung thông tin chi tiết nếu khách hàng băn khoăn | Ngày 4 → CTA đăng ký",
"Sổ tay Sales"
],
[
"Chăm sóc",
"Chăm sóc theo vòng đời học viên",
"Học viên tại Pháp ngữ Troong cần được đồng hành và chăm sóc sát sao qua từng cột mốc thời gian để đảm bảo trải nghiệm học tập tốt nhất, tăng tỷ lệ gia hạn khóa học (Renew) và thu hoạch tư liệu truyền thông.\nSales phụ trách lớp bắt buộc phải tuân thủ việc tương tác, nhắn tin và gửi Form khảo sát theo đúng quy trình dưới đây thông qua Link Google Form khảo sát tại đây:",
"Sổ tay Sales"
],
[
"Chăm sóc",
"Chăm sóc trước và sau học thử",
"Theo sát nhắc lịch học thử cho khách. Ngay sau khi kết thúc buổi học, Sales chủ động liên hệ Quản lý Nguyễn Trà My để lấy feedback (từ cả giáo viên và học viên) để làm căn cứ chốt đơn. Tuyệt đối không \"bỏ rơi\" khách sau khi gửi link.",
"Sổ tay Sales"
],
[
"Chăm sóc",
"Chăm sóc buổi học đầu tiên",
"Sales phải nhắn tin đồng hành, hỏi thăm trải nghiệm lớp học của học viên, đồng thời gửi link khảo sát để kiểm tra ấn tượng ban đầu về tốc độ giảng dạy để điều chỉnh kịp thời.\nKịch bản mẫu gửi học viên:\n\"Dạ [Tên Học Viên] ơi, buổi học đầu tiên của mình tại Pháp ngữ Troong vừa rồi thế nào ạ? Để trung tâm hỗ trợ mình tốt nhất ngay từ đầu, bạn dành ra 1 phút điền giúp [Tên Sales] một vài khảo sát nhanh ở đây nhé: Link Google Form khảo sát tại đây. Nếu có chỗ nào chưa quen hay cần hỗ trợ kỹ gì, bạn cứ nhắn để bên mình xử lý kịp thời cho mình nha!\"",
"Sổ tay Sales"
],
[
"Chăm sóc",
"Chăm sóc giữa khóa",
"Xin phản hồi về trải nghiệm sản phẩm để trung tâm điều chỉnh kịp thời. Đo lường độ hiệu quả sau một chặng đường học tập (học viên đã nắm chắc kiến thức chưa, khả năng phản xạ ra sao). Đây là thời điểm vàng để Sales giữ nhiệt, tăng độ gắn kết với khách.\nKịch bản mẫu gửi học viên:\n\"Dạ [Tên Học Viên] ơi, vậy là tụi mình đã đi được một nửa chặng đường (hoặc vừa hoàn thành chương trình trình độ [A2/B1...]) cùng nhau rồi đó ạ! Nhìn lại hành trình vừa qua, bạn có cảm thấy phản xạ tiếng Pháp của mình tiến bộ hơn không? Bạn điền giúp trung tâm phiếu đánh giá chặng này để các thầy cô nắm được tình hình và tối ưu chiến thuật cho chặng tiếp theo tốt hơn nữa nhé: Link Google Form khảo sát tại đây. Cố lên nha bạn ơi! \"",
"Sổ tay Sales"
],
[
"Chăm sóc",
"Kết thúc khóa và tư vấn học tiếp",
"Hành động:\n- Gửi Form cuối khóa: Thu thập đánh giá tổng thể về toàn bộ lộ trình, sự đồng hành của giáo viên và lấy kết quả đầu ra thực tế của học viên để làm tư liệu Marketing (Testimonials).\n- Tư vấn Tái tục (Upsell): Trước khi khóa học kết thúc từ 2 - 3 buổi, Sales phải chủ động tư vấn lộ trình tiếp nối dựa trên kết quả học tập thực tế của học viên.\n- Chăm sóc dài hạn: Kết bạn lâu dài (Zalo/Facebook) để duy trì tương tác, biến học viên cũ thành người giới thiệu khách hàng mới cho trung tâm.\nKịch bản mẫu gửi học viên:\n\"Dạ [Tên Học Viên] ơi, hành trình chinh phục tiếng Pháp chặng này của mình cùng Pháp ngữ Troong đã chính thức khép lại rồi ạ. Để trung tâm có thể không ngừng cải thiện và hỗ trợ các bạn khóa sau tốt hơn nữa, bạn dành ra 2 phút điền giúp tụi mình đánh giá cuối khóa vào Form này nhé ạ: Link Google Form khảo sát tại đây. Những lời chia sẻ dễ thương của bạn chính là động lực lớn nhất của Troong đó ạ. Cảm ơn bạn rất nhiều và chúc bạn luôn giữ vững phong độ với tiếng Pháp nha! \"",
"Sổ tay Sales"
],
[
"Chăm sóc",
"Hỏi thăm học viên giữa tuần, xử lý phản hồi",
"KHÔNG nhắn tin hỏi thăm suông, rập khuôn (\"Tuần này học tốt không?\"). Hãy chủ động nhắn tin hỏi thăm một cách tâm lý để nắm bắt tình hình học tập và kịp thời hỗ trợ giải pháp cho học viên.\nQuy định xử lý dữ liệu khảo sát dành cho bộ phận Sales:\n- Đối với Feedback Tích cực (4 - 5 sao): Chụp màn hình phần câu chữ chia sẻ của học viên (che tên/ảnh đại diện nếu cần bảo mật), gửi vào nhóm nội bộ để làm tư liệu truyền thông.\n- Đối với Feedback Tiêu cực (Dưới 4 sao hoặc có lời phàn nàn): Sales phải chủ động nhắn tin/gọi điện hỏi thăm ngay trong vòng 12 giờ để tìm hiểu lý do (do giáo viên dạy nhanh, do bài tập quá nặng, hay do bận việc cá nhân...) để phối hợp với trung tâm đưa ra giải pháp xử lý, tuyệt đối không lờ đi làm giảm trải nghiệm của khách.",
"Sổ tay Sales"
],
[
"Từ chối khéo",
"Khách đang suy nghĩ, phân vân",
"- Đối với những trường hợp khách hàng đã nghe tư vấn nhưng còn đang do dự, hẹn suy nghĩ thêm hoặc ngắt kết nối tạm thời, Sales tuyệt đối không chỉ nhắn tin hỏi thăm suông.\n- Hành động bắt buộc: Hãy chủ động gửi và đề xuất khách hàng xem Video giới thiệu về khóa học/lớp học trực quan của Pháp ngữ Troong.\n- Mục đích: Giúp trực quan hóa giá trị lớp học, tạo thêm điểm chạm cảm xúc và kích thích mong muốn đăng ký để thúc đẩy quá trình chốt đơn diễn ra nhanh hơn.",
"Sổ tay Sales"
],
[
"Quy trình",
"Chốt sale: checklist và thông tin hợp đồng",
"a. Checklist trước khi chốt :\n- Khách hiểu rõ giá trị của khóa học (thay vì lợi ích và khuyến mại)\n- Khách hiểu học phí\n- Khách hiểu lịch học\n- Khách không còn objection lớn b. Sau khi chốt : i, Yêu cầu khách hàng cung cấp thông tin để làm hợp đồng Cám ơn bạn đã tin tưởng lựa chọn khóa học tiếng Pháp tại Pháp ngữ Troong để đồng hành ! Dưới đây là một số thông tin cần có để làm hợp đồng giảng dạy. Trong hợp đồng có ghi phương thức và số tài khoản công ty để thanh toán học phí :\nHọ và tên :\nNgày tháng năm sinh :\nSĐT :\nĐịa chỉ :\nEmail :\nSố căn cước công dân : (xuất hoá đơn điện tử)”\nPS : Trung tâm cam kết các thông tin của khách hàng cung cấp đều được bảo mật theo điều 91/2025/QH15 của Quốc hội.",
"Sổ tay Sales"
],
[
"Quy trình",
"Cú pháp chuyển khoản học phí",
"Cú pháp chuyển khoản bắt buộc: [Họ tên học viên] + [Tên lớp] + [Mã lớp] + [Số buổi đóng] Ví dụ: NGUYEN VAN A A0A2.100.15/30",
"Sổ tay Sales"
],
[
"Quy trình",
"Bàn giao nội bộ: hợp đồng, kế toán, vận hành",
"- Giai đoạn 1: Bàn giao lên Hợp đồng giảng dạy\n- Ngay sau khi nhận đủ form thông tin cá nhân từ khách hàng, Sales gửi toàn bộ thông tin qua nhóm bàn giao nội bộ cho Giám đốc Ngô Quỳnh Trang để chị tiến hành lập và gửi Hợp đồng điện tử cho khách hàng.\n- Giai đoạn 2: Bàn giao đối soát thanh toán (Xác nhận thanh toán)\n- Khi khách hàng nhận hợp đồng, thực hiện chuyển khoản và gửi ảnh chụp màn hình (Bill chuyển khoản) vào đoạn chat, Sales chuyển tiếp ảnh bill này cho bộ phận Kế toán.\n- Kế toán sẽ kiểm tra hệ thống, đối soát dòng tiền dựa trên đúng cú pháp đóng học phí và xác nhận trạng thái thanh toán của học viên.\n- Giai đoạn 3: Bàn giao vận hành (Xác nhận lớp học)\n- Sau khi Kế toán xác nhận đã nhận đủ học phí, Sales tiến hành bàn giao đầy đủ thông tin học viên và yêu cầu khóa học cho bộ phận Vận hành để hoàn tất thủ tục và tiến hành xếp lớp chính thức cho học viên.",
"Sổ tay Sales"
],
[
"Quy chuẩn",
"Quy chuẩn giao tiếp",
"1. Quy chuẩn giao tiếp\nPhải :\n- Chuyên nghiệp\n- Thân thiện\n- Ngắn gọn\n- Rõ ràng\n- Nắm vững các sản phẩm của khóa học và nhu cầu của khách hàng\n- Ngôn từ phù hợp\nKhông được :\n- Trả lời cụt, thiếu lịch sự, hời hợt, gây mất thiện cảm\n- Trả lời quá cảm tính, đưa thông tin không chính xác hoặc thiếu thông tin (gây ảnh hưởng đến hình ảnh và uy tín của Trung tâm)\n- Dùng ngôn ngữ thiếu chuyên nghiệp và để khách hàng thấy mình thiếu kiến thức khi tư vấn",
"Sổ tay Sales"
],
[
"Quy chuẩn",
"Quy chuẩn nhắn tin, báo giá",
"Tin nhắn cần :\n- Có chào hỏi\n- Có nội dung rõ ràng\n- Có CTA\n- Sales chỉ được phép báo đúng mức giá của khóa học cụ thể mà khách hàng đang quan tâm, có nhu cầu và yêu cầu tư vấn Không :\n- Spam quá nhiều tin\n- Viết quá dài\n- Dùng quá nhiều emoji\n- Gửi nguyên cả bảng/tờ học phí tổng hợp tất cả các khóa học của trung tâm cho khách hàng.\n- Tự ý xé lẻ hoặc bán các gói/khóa học dưới 15 buổi",
"Sổ tay Sales"
],
[
"Quy chuẩn",
"Quy chuẩn gọi điện",
"Trước khi gọi :\n- Chuẩn bị thông tin khách hàng\n- Xác định mục tiêu cuộc gọi\nTrong cuộc gọi :\n- Giọng nói rõ ràng\n- Không ngắt lời khách\n- Không nói quá nhanh\nSau cuộc gọi :\n- Update ghi chú CRM\n- Follow-up nếu cần",
"Sổ tay Sales"
],
[
"Quy chuẩn",
"Thời gian phản hồi khách",
"Thời gian phản hồi:\n- Trong ca làm việc : ≤ 10 phút\n- Ngoài ca làm việc : ≤ 6 tiếng",
"Sổ tay Sales"
],
[
"Quy chuẩn",
"Cam kết chất lượng và đầu ra",
"- Nội dung được phép cam kết: Pháp ngữ Troong cam kết đảm bảo tuyệt đối về chất lượng giảng dạy, trình độ chuyên môn của giáo viên, cung cấp đầy đủ tài liệu và thiết kế lộ trình học tập sát nhất với mục tiêu cá nhân của từng học viên.\n- Nội dung KHÔNG ĐƯỢC PHÉP cam kết: Tuyệt đối KHÔNG cam kết bao đỗ/cam kết đầu ra bằng văn bản cho các khóa học thông thường (trừ các lớp đặc biệt có hợp đồng cam kết riêng từ Giám đốc).\n- Kịch bản giải thích chuẩn cho Sales khi khách hỏi về cam kết đầu ra:\n\"Dạ bên mình cam kết đảm bảo chất lượng giảng dạy và lộ trình học tập sát nhất với mục tiêu của bạn ạ. Tuy nhiên, trung tâm không cam kết về đầu ra bằng mọi giá, vì kết quả thi cuối cùng còn phụ thuộc rất lớn vào sự nỗ lực tự luyện tập, tính tự giác làm bài tập về nhà cũng như khả năng tiếp thu của mỗi học viên nữa ạ.\nTrung tâm sẽ luôn đồng hành và hỗ trợ bạn hết sức trong suốt quá trình học!\"",
"Sổ tay Sales"
],
[
"Quy chuẩn",
"Quy trình hoàn tiền",
"Nguyên tắc cốt lõi: Khi phát sinh trường hợp học viên muốn rút học phí hoặc thuộc diện được hoàn tiền theo chính sách, Sales phụ trách tuyệt đối không tự ý hứa hẹn mốc thời gian linh tinh với khách mà phải thực hiện đúng chuẩn các bước pháp lý dưới đây.\nA. Các bước thực hiện dành cho Sales:\n- Bước 1 - Gửi mẫu đơn: Sales tải mẫu đơn được ghim trong nhóm nội bộ hoặc lấy tại đây:Đơn đề nghị hoàn tiền.pdf. Gửi file này cho học viên và hướng dẫn họ điền đầy đủ thông tin.\n- Bước 2 - Yêu cầu ký xác nhận: Nhắc nhở học viên bắt buộc phải ký và ghi rõ họ tên vào đơn (chấp nhận chữ ký số hoặc in ra ký rồi chụp nét lại).\n- Bước 3 - Gửi Email phê duyệt: Hướng dẫn học viên gửi trực tiếp bản đơn đã điền đầy đủ và có chữ ký vào địa chỉ EMAIL chính thức: Troong.vn@gmail.com B. Thời gian xử lý quy định:\n- Yêu cầu hoàn tiền của học viên sẽ được bộ phận Kế toán/Ban giám đốc xử lý và giải ngân trong vòng từ 3 đến 5 ngày.\n- Lưu ý mốc tính thời gian: Thời gian 3-5 ngày này chỉ bắt đầu được tính kể từ khi trung tâm nhận được Email chứa Đơn đề nghị có đầy đủ chữ ký hợp lệ của học viên.",
"Sổ tay Sales"
],
[
"Từ chối khéo",
"Khách nói học phí cao",
"1 HỌC PHÍ CAO”\nNguyên nhân :\n- Khách chưa thấy đủ giá trị\n- Khách đang so sánh\nCách xử lý :\n- Giải thích giá trị khóa học\n- Giải thích lộ trình\n- Đưa ví dụ thực tế\nKhông nên :\n- Giảm giá ngay lập tức\n- Tranh cãi với khách hàng",
"Sổ tay Sales"
],
[
"Từ chối khéo",
"Khách nói để em suy nghĩ thêm",
"Mục tiêu :\n- Tìm lý do thật\nCách phản hồi :\n- “Dạ mình đang băn khoăn nhất ở phần nào để em hỗ trợ thêm cho mình ạ?”",
"Sổ tay Sales"
],
[
"Từ chối khéo",
"Khách sợ không theo kịp, khách hỏi khóa giao tiếp",
"Cách xử lý :\n- Trấn an\n- Giải thích lộ trình\n- Chia sẻ feedback học viên\nMình muốn học giao tiếp và cải thiện kỹ năng nói. Bên bạn có khoá giao tiếp không ?\n=> Chào bạn , khoá học bên mình là khoá nền tảng, sẽ không tập trung 100% kỹ năng Nói mà trải đều cho 4 kỹ năng. Học viên được học đủ 4 kỹ năng Nghe - Nói - Đọc - Viết.\nNên nếu bạn chủ yếu tìm khoá thuần giao tiếp, thì bên mình chưa có ạ. Còn nếu muốn phát triển đồng đều 4 kỹ năng thì giáo trình và khoá học của bên mình đáp ứng tốt ạ.",
"Sổ tay Sales"
],
[
"Vận hành",
"KPI và đánh giá hiệu suất",
"1. KPI DOANH THU\nKPI TARGET\nDoanh thu tuần …\nDoanh thu tháng …\n2. KPI hoạt động\nKPI Target\nSố lead liên hệ\nSố follow-up\nSố cuộc gọi\nSố khách tư vấn\n3. KPI chăm sóc khách hàng\nKPI Target\nFeedback học viên\nTỷ lệ phản hồi\n4. Quy định đánh giá hiệu suất\nHiệu suất được đánh giá dựa trên :\n- KPI doanh thu\n- KPI hoạt động\n- Chuyên cần\n- Chất lượng tư vấn\n- Tinh thần teamwork",
"Sổ tay Sales"
],
[
"Vận hành",
"Trạng thái khách, cập nhật data, ghi chú",
"1. Trạng thái khách hàng\nTrạng thái Ý nghĩa\nLead mới Chưa tư vấn\nĐang theo dõi Đã tư vấn\nTiềm năng Có khả năng đăng ký\nĐang xử lý Đang chốt\nĐã đăng ký Đã thanh toán\nKhông phù hợp Không tiếp tục\n2. Quy định update bảng Data\n- Update hằng ngày\n- Không để lead không trạng thái\n- Ghi chú đầy đủ\n3. Quy định ghi chú khách hàng\nMỗi lead cần có :\n- Nhu cầu\n- Mối quan tâm\n- Objection\n- Lịch sử follow-up",
"Sổ tay Sales"
],
[
"Vận hành",
"Báo cáo tuần và họp nhóm",
"1. Báo cáo tuần\nBao gồm :\n- KPI\n- Tiến độ\n- Công việc tồn đọng\n- Đề xuất\n2. Họp team\n- Weekly meeting",
"Sổ tay Sales"
],
[
"Lương thưởng",
"Thuế, lương trả ngày nào, bảo hiểm",
"Lương thanh toán ngày 15 hằng tháng. Thù lao từ 2.310.000 đ bị trích 10% để đóng thuế thu nhập cá nhân. Nếu cả năm không quá 186 triệu thì đầu năm sau xin hoàn thuế bằng chứng từ công ty cấp, kế toán hướng dẫn nộp đơn.\nBảo hiểm xã hội có hai loại: tự nguyện và công ty đóng (trích từ lương). Lương cứng từ 5.320.000 đ mới được công ty đóng.",
"Ghi chú đào tạo"
],
[
"Lương thưởng",
"Bảng lương part-time từ 01/4/2026",
"Mức 1: doanh thu 25 triệu, lương cứng 1.100.000 đ, hoa hồng 5%. Mức 2: 35 triệu, 1.300.000 đ, 6%. Mức 3: 45 triệu, 1.500.000 đ, 7%. Mức 4: 65 triệu, 2.000.000 đ, 8%. Mức 5: 80 triệu, 2.500.000 đ, 9%. Mức 6: 100 triệu, 2.800.000 đ, 10%. Mức 7: 150 triệu, 3.000.000 đ, 10,5%.\nDoanh thu nằm giữa hai mức thì hưởng mức dưới. Từ 20 triệu nhận đủ mức 1; 18-20 triệu nhận 70% tổng lương; dưới 7,5 triệu nhận 200.000 đ. Bậc 7,5-18 triệu bảng ghi mâu thuẫn, web tạm tính 15-18 triệu 50% và 7,5-15 triệu 30%, cần hỏi lại.\nThưởng thêm theo doanh thu: từ 40 triệu 400.000 đ, 80 triệu 800.000 đ, 100 triệu 1.000.000 đ, 150 triệu 1.500.000 đ, 200 triệu 2.000.000 đ.",
"Bảng lương"
],
[
"Lương thưởng",
"KPI nhóm, thử việc, trực page",
"Đội kinh doanh có KPI hằng tháng, vượt KPI thì có thưởng. Ví dụ KPI 200 triệu thì mỗi đội 50 triệu. Lương tính theo doanh thu từng tháng, không theo cấp bậc. Sau 1 tháng thử việc, nếu tạo ra doanh thu thì được thêm vào Pancake và trực page.",
"Ghi chú đào tạo"
],
[
"Khóa học",
"Khóa tiếng Pháp trẻ em Junior 1, Junior 2",
"Junior 1 dành cho trẻ 5-9 tuổi (mầm non đến lớp 3), mỗi buổi 45 phút, học qua trò chơi và tình huống gần gũi, mỗi khóa 2 bài kiểm tra.\n- Lous 1, A0-A1.1: 30 buổi.\n- Lous 2, A1.2: 30 buổi.\n- Lous 3, A2.1: 20 buổi.\nJunior 2 dành cho 10-14 tuổi, mỗi buổi 90 phút, mỗi khóa 30 buổi: Adou 1 (A0-A1.1), Adou 2 (A1.2-A2.1), Adou 3 (A2.1), Adou 4 (B1.1).\nĐề xuất 2 buổi mỗi tuần. Phụ huynh cần dành thời gian ôn cùng con ở nhà.",
"Website và bảng giá, 22/12/2026"
],
[
"Khóa học",
"Nội dung một buổi học",
"Mở đầu 5-10 phút Brise-glace, trò chơi khởi động. Sau đó ngữ pháp, từ vựng, nghe hiểu, đọc hiểu, nói (giáo viên hướng dẫn dàn bài), viết (làm ở nhà, giáo viên chữa vào buổi sau). Không cố định đủ 5 kỹ năng mỗi buổi.",
"Ghi chú đào tạo"
],
[
"Khóa học",
"Khóa B2-C1, DALF C1, DELF và khóa giao tiếp",
"Tạm thời chưa bán khóa Làm chủ B2-C1 và DALF C1 vì chưa có giáo trình tự soạn và chưa đủ giáo viên. Khách vẫn muốn học thì hướng sang lớp 1-1, 1-2 theo sách riêng.\nKhách muốn DELF: giới thiệu thêm TCF, TEF để có nhiều lựa chọn; nếu kiên quyết thì học theo yêu cầu.\nKhông gọi khóa nền tảng là khóa giao tiếp. Khách chỉ muốn giao tiếp thì mở lớp theo yêu cầu 1-1, 1-2, 1-3.",
"Tài liệu trưởng nhóm"
],
[
"Học phí",
"Ưu đãi, giảm giá, chia đợt đóng, bảo lưu",
"- Từ 30 buổi giảm 300.000 đ, từ 50 buổi giảm 5%. Chỉ chọn 1 trong 2, áp dụng ngay khóa hiện tại.\n- Đóng theo đợt vẫn được giảm 300.000 đ nếu có đợt từ 30 buổi, giảm 1 lần cho cả khóa chứ không phải mỗi đợt. Mức 5% thường dành cho khách đóng 1 lần.\n- Voucher 100.000 đ khi đánh giá Page Pháp ngữ Troong: trừ vào đợt đóng kế tiếp, học hết khóa rồi thì trừ vào khóa sau.\n- Giảm thêm 5% cho khóa tiếp theo khi rủ thành công thêm học viên đăng ký.\n- Mức lên đến 15% trên website chỉ khi khách đủ điều kiện, không tự hứa với khách.\n- Thường chia 2 đợt (bảng giá cho phép 2-3 đợt), mỗi đợt cách nhau không quá 2 tháng.\n- Lớp 1-1: bảo lưu 2 tháng khi đóng đủ khóa từ 30 buổi, đổi giáo viên 1 lần duy nhất, hơn 200 ebook miễn phí.\n- Lớp nhóm: bảo lưu 1 tháng khi đóng đủ khóa từ 30 buổi, 150 ebook miễn phí.\n- Khi báo giá: nói khách có thể đóng theo đợt, đóng 1 lần thì có ưu đãi, rồi tính số buổi để áp mức giảm.\n- Không bán lẻ dưới 15 buổi (theo sổ tay).",
"Bảng giá và trung tâm trả lời, 22/12/2026"
],
[
"Quy trình",
"Mẫu nhắn chị My xếp giáo viên học thử",
"@My Nguyen Chị My ơi chị sắp xếp GV cho ca học thử 40' cho [khách hàng] ạ. [Nêu nguyện vọng, mục tiêu, tình trạng]. Lịch rảnh của [khách hàng] là [giờ, ngày trong tuần]. Em cảm ơn ạ.",
"Ghi chú đào tạo"
],
[
"Quy trình",
"Ai phụ trách việc gì",
"Chị Ngô Quỳnh Trang là giám đốc: nhận thông tin khách để lập hợp đồng. Chị Nguyễn Trà My là quản lý: xếp giáo viên học thử, cho nhận xét sau học thử. Gia Linh có mặt trong mọi nhóm học thử. Kế toán đối soát bill, Vận hành xếp lớp.",
"Sổ tay Sales"
],
[
"Quy trình",
"Dữ liệu lịch Vọng",
"Minigame lịch Vọng chạy từ 1/12 đến 24/12/2026. Khách trong bảng này không phải khách mình tự kiếm nên không tính hoa hồng, trừ khi trung tâm nói khác.",
"Ghi chú đào tạo"
],
[
"Quy trình",
"Tiếp cận lại khách cũ",
"Có lý do để quay lại: tri ân dịp lễ bằng học thử 40 phút, học liệu mới, chờ khóa lớp nhóm mới rẻ hơn. Chia khách theo nhóm: sinh viên, người đi làm, người thu nhập cao, người ở nước ngoài, khách đã tư vấn lâu.",
"Tài liệu trưởng nhóm"
],
[
"Giới thiệu",
"Website ghi gì về cam kết và học thử",
"FAQ trên website: khóa học thường kéo dài 3-4 tháng; có cam kết đầu ra bằng văn bản cho học viên học đủ và làm đủ bài; có 1 buổi học thử miễn phí. Phần cam kết và học thử lệch với sổ tay (không cam kết đầu ra, học thử 40 phút). Khi tư vấn nên theo sổ tay và hỏi lại chị Trang.",
"Website, đọc ngày 22/12/2026"
],
[
"Giới thiệu",
"Dịch vụ du học Pháp",
"Trung tâm hỗ trợ chọn trường, chọn ngành, hồ sơ Campus France, CV và thư động lực, luyện phỏng vấn, visa, trước và sau khi bay. Lộ trình 5 bước: nền tảng tiếng Pháp, hoạch định học thuật, hồ sơ Campus France, visa, hòa nhập tại Pháp.",
"Website, đọc ngày 22/12/2026"
],
[
"Học phí",
"Khóa tiếng Việt cho người Pháp",
"5 khóa, mỗi khóa 30 buổi: A0-A1, A1-A2, A2-B1, B1-B2, B2-C1. Đề xuất 2 buổi mỗi tuần. Học phí đang cập nhật, mới có lớp 1-1 sơ cấp A0-A1 là 12-18 euro mỗi giờ. Hỏi trung tâm trước khi báo khách.",
"Bảng giá, nhận ngày 22/12/2026"
],
[
"Học phí",
"Nhịp học trung tâm đề xuất",
"Khóa nền tảng: 2 buổi mỗi tuần. Khóa luyện thi: 3 buổi mỗi tuần. Khóa trẻ em và khóa tiếng Việt cho người Pháp: 2 buổi mỗi tuần.",
"Bảng giá, nhận ngày 22/12/2026"
],
[
"Quy trình",
"Tự tìm khách trong hội nhóm",
"Thời gian đầu tự kiếm khách. Trong hội nhóm có nhiều người hỏi chỗ học. Nếu họ không dùng nick clone đăng bài thì nhắn tin trực tiếp cho họ.",
"Trung tâm dặn, 22/12/2026"
]
];
