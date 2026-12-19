// ============================================================================
// KHO DỮ LIỆU LỘ TRÌNH 90 - 120 NGÀY (3 - 4 THÁNG) & BÀI HỌC MẪU TOEIC READING
// Thiết kế riêng cho phương pháp 60 phút/ngày (15p - 30p - 15p) & Chép tay S-V
// ============================================================================

const DETAILED_LESSONS = {
  1: {
    unitTitle: "Từ loại, Liên từ & Email Thông báo chuẩn ETS",
    focusPoint: "Nhận diện vị trí Danh/Tính/Trạng từ trong 10 giây & chép tay ngắt cụm Thông báo nội bộ + Email báo hết hàng.",
    part5: [
      {
        id: "d1q1",
        q: "All marketing staff are required to submit their travel ______ to the accounting department by Friday.",
        options: ["(A) expensive", "(B) expensively", "(C) expenses", "(D) expend"],
        ans: 2,
        collocation: "submit travel expenses (nộp chi phí công tác)",
        explain: "Sau danh từ phụ 'travel' cần một Danh từ chính làm tân ngữ. Cụm tủ ETS: submit travel expenses."
      },
      {
        id: "d1q2",
        q: "Ms. Vance was promoted to regional director ______ her outstanding sales performance last quarter.",
        options: ["(A) although", "(B) because of", "(C) because", "(D) despite"],
        ans: 1,
        collocation: "because of + Cụm danh từ (nhờ vào / bởi vì)",
        explain: "Phía sau là cụm danh từ 'her outstanding sales performance' (không có động từ chia thì) và mang nghĩa nguyên nhân tích cực -> chọn 'because of'."
      },
      {
        id: "d1q3",
        q: "The software update will ______ improve the processing speed of our warehouse inventory system.",
        options: ["(A) significant", "(B) significance", "(C) significantly", "(D) signify"],
        ans: 2,
        collocation: "significantly improve (cải thiện đáng kể)",
        explain: "Đứng giữa trợ động từ 'will' và động từ thường 'improve' bắt buộc dùng Trạng từ (-ly)."
      },
      {
        id: "d1q4",
        q: "Applicants who meet the minimum ______ will be contacted for an in-person interview next week.",
        options: ["(A) qualify", "(B) qualified", "(C) qualifying", "(D) qualifications"],
        ans: 3,
        collocation: "meet the minimum qualifications (đáp ứng tiêu chuẩn tối thiểu)",
        explain: "Sau tính từ 'minimum' cần Danh từ chỉ tiêu chuẩn/bằng cấp (qualifications)."
      },
      {
        id: "d1q5",
        q: "Please review the attached safety guidelines ______ operating any heavy machinery on the factory floor.",
        options: ["(A) prior to", "(B) according to", "(C) instead of", "(D) as soon as"],
        ans: 0,
        collocation: "prior to + V-ing / N (trước khi làm gì)",
        explain: "'prior to' = 'before' (giới từ, theo sau là V-ing hoặc Danh từ). Cụm này xuất hiện liên tục ở cả Part 5, 6, 7."
      },
      {
        id: "d1q6",
        q: "The annual shareholders' meeting has been postponed ______ the keynote speaker had an unexpected flight delay.",
        options: ["(A) due to", "(B) since", "(C) therefore", "(D) except"],
        ans: 1,
        collocation: "since + S + V (bởi vì = because)",
        explain: "Phía sau là mệnh đề đầy đủ S + V ('the keynote speaker had...'). Trong TOEIC, 'since' đứng giữa 2 mệnh đề thường mang nghĩa 'bởi vì'."
      },
      {
        id: "d1q7",
        q: "Customers may return any defective appliance within 30 days, ______ they present the original receipt.",
        options: ["(A) provided that", "(B) unless", "(C) in case of", "(D) even though"],
        ans: 0,
        collocation: "provided that + S + V (miễn là / với điều kiện là)",
        explain: "'provided that' = 'if' / 'as long as', nối mệnh đề điều kiện để được đổi trả hàng."
      },
      {
        id: "d1q8",
        q: "The board of directors expressed their deep ______ to Mr. Sato for twenty years of dedicated service.",
        options: ["(A) appreciate", "(B) appreciative", "(C) appreciation", "(D) appreciatively"],
        ans: 2,
        collocation: "express appreciation to sb (bày tỏ sự trân trọng tới ai)",
        explain: "Sau tính từ 'deep' cần một Danh từ -> appreciation."
      },
      {
        id: "d1q9",
        q: "______ the renovation of the main lobby is complete, visitors must enter through the side entrance on Oak Street.",
        options: ["(A) During", "(B) Until", "(C) While", "(D) Upon"],
        ans: 1,
        collocation: "Until + S + V (Cho đến khi...)",
        explain: "Phía sau là mệnh đề ('the renovation... is complete'). 'During' và 'Upon' là giới từ không đi với mệnh đề; hợp nghĩa nhất là 'Until'."
      },
      {
        id: "d1q10",
        q: "Each department manager is responsible for ______ the quarterly budget proposal before Tuesday.",
        options: ["(A) finalize", "(B) finalized", "(C) finalizing", "(D) finality"],
        ans: 2,
        collocation: "be responsible for + V-ing (chịu trách nhiệm làm gì)",
        explain: "Sau giới từ 'for' và trước tân ngữ 'the quarterly budget proposal' ta cần dùng Danh động từ (V-ing)."
      }
    ],
    passages: [
      {
        badge: "Part 6 • Internal Memo",
        title: "Đoạn 1: Thông báo chuyển đổi phần mềm nội bộ",
        tip: "Khi chép vào giữa sổ: gạch chân Chủ ngữ - Động từ chính (màu xanh) và viết đỏ các cụm từ ăn điểm.",
        segments: [
          "Starting on January 4, / <sv>our department</sv> / <sv>will transition</sv> / to the CloudDesk 3.0 customer support platform. / <sv>This upgraded system</sv> / <sv>is designed</sv> / to merge phone calls, live chats, and e-mail inquiries / into a single screen, / allowing you to resolve client issues / <hl data-vi='hiệu quả hơn nhiều'>much more efficiently</hl>.",
          "To prepare for this change, / <sv>three training workshops</sv> / <sv>will be held</sv> / next week. / <sv>Attendance</sv> / <sv>is</sv> <hl data-vi='bắt buộc (= required)'>mandatory</hl> / for all full-time and part-time representatives. / Please visit the internal portal / by December 20 / to select a time slot / that best fits your work schedule. / <hl data-vi='Nếu bạn không thể tham dự'>If you are unable to attend</hl> any of the sessions, / please contact your team supervisor immediately / so <hl data-vi='sự sắp xếp thay thế'>alternative arrangements</hl> can be made."
        ],
        translation: "Bắt đầu từ ngày 4/1, phòng ban của chúng ta sẽ chuyển sang nền tảng hỗ trợ khách hàng CloudDesk 3.0. Hệ thống nâng cấp này được thiết kế để gộp cuộc gọi, chat trực tuyến và email vào một màn hình duy nhất, giúp bạn giải quyết vấn đề khách hàng hiệu quả hơn nhiều. Để chuẩn bị cho thay đổi này, ba buổi tập huấn sẽ được tổ chức vào tuần tới. Việc tham dự là bắt buộc đối với toàn bộ nhân viên toàn thời gian và bán thời gian. Vui lòng truy cập cổng thông tin nội bộ trước ngày 20/12 để chọn khung giờ phù hợp nhất. Nếu bạn không thể tham dự bất kỳ buổi nào, hãy liên hệ ngay với quản lý nhóm để được sắp xếp phương án thay thế."
      },
      {
        badge: "Part 6 • Customer E-mail",
        title: "Đoạn 2: Email xử lý đơn hàng tạm hết hàng",
        tip: "Chú ý cặp chuyển ý 'However, if you prefer not to wait...' – đây là vị trí đề thi Part 7 rất hay hỏi quyền lợi khách hàng.",
        segments: [
          "Thank you / for your recent purchase / from Verde Gardens. / <sv>We</sv> / <sv>regret to inform</sv> you / that the ceramic planter you ordered / is <hl data-vi='tạm thời hết hàng (= currently unavailable)'>temporarily out of stock</hl> / due to an <hl data-vi='nhu cầu dịp lễ tăng đột biến'>unexpected surge in holiday demand</hl>. / <sv>We</sv> / <sv>expect</sv> a new shipment / to arrive at our warehouse / on December 23, / and <sv>your item</sv> / <sv>will be dispatched</sv> / via express delivery / <hl data-vi='hoàn toàn miễn phí phụ thu (= free of charge)'>at no additional cost</hl> to you.",
          "<hl data-vi='Tuy nhiên (từ nối đảo chiều)'>However</hl>, / if you prefer not to wait, / <sv>you</sv> / <sv>may cancel</sv> this item / for a <hl data-vi='hoàn tiền 100%'>full refund</hl> / or <sv>exchange</sv> it / for another planter <hl data-vi='có giá trị tương đương'>of equal value</hl> / on our website. / Simply reply to this e-mail / with your preference / by December 19. / <sv>We</sv> / sincerely <sv>apologize</sv> / for any inconvenience / this delay may cause / and <sv>appreciate</sv> your patience."
        ],
        translation: "Cảm ơn bạn đã mua hàng gần đây tại Verde Gardens. Chúng tôi rất tiếc phải thông báo rằng chậu gốm bạn đặt hiện tạm hết hàng do nhu cầu dịp lễ tăng đột biến ngoài dự kiến. Chúng tôi dự kiến lô hàng mới sẽ về kho vào ngày 23/12, và sản phẩm của bạn sẽ được gửi chuyển phát nhanh mà không tính thêm bất kỳ chi phí nào. Tuy nhiên, nếu không muốn chờ đợi, bạn có thể hủy món hàng này để được hoàn tiền toàn bộ hoặc đổi sang một chậu cây khác có giá trị tương đương trên website. Chỉ cần phản hồi email này lựa chọn của bạn trước ngày 19/12."
      }
    ],
    paraphrases: [
      { src: "prior to (+ V-ing / N)", target: "before / ahead of", vi: "Trước khi" },
      { src: "provided that", target: "if / as long as / on condition that", vi: "Miễn là / Với điều kiện là" },
      { src: "postpone", target: "delay / put off / reschedule", vi: "Trì hoãn / Dời lịch" },
      { src: "defective appliance", target: "faulty / malfunctioning product", vi: "Thiết bị / sản phẩm bị lỗi" },
      { src: "Attendance is mandatory", target: "Employees are required to attend", vi: "Bắt buộc phải tham dự" },
      { src: "alternative arrangements", target: "other options / different schedules", vi: "Phương án sắp xếp thay thế" },
      { src: "temporarily out of stock", target: "currently unavailable", vi: "Tạm thời hết hàng" },
      { src: "a surge in demand", target: "a sharp increase in orders", vi: "Nhu cầu đơn hàng tăng vọt" },
      { src: "dispatch an item", target: "ship / send out an order", vi: "Gửi hàng đi" },
      { src: "at no additional cost", target: "free of charge / complimentary", vi: "Miễn phí (không phụ thu)" }
    ]
  },

  2: {
    unitTitle: "Chia Thì, Bị động & Thư mời sự kiện / Chính sách công ty",
    focusPoint: "Phân biệt Chủ động - Bị động không cần dịch cả câu & nắm cấu trúc thông báo thay đổi quy định văn phòng.",
    part5: [
      {
        id: "d2q1",
        q: "Over the past three years, Korva Tech ______ four regional branches across Southeast Asia.",
        options: ["(A) opens", "(B) opened", "(C) has opened", "(D) will open"],
        ans: 2,
        collocation: "Over the past + khoảng thời gian -> Hiện tại hoàn thành",
        explain: "Dấu hiệu vàng: 'Over the past/last + số năm' luôn chia thì Hiện tại hoàn thành (has/have + V3/ed)."
      },
      {
        id: "d2q2",
        q: "Complimentary refreshments ______ in the main foyer fifteen minutes before the seminar begins.",
        options: ["(A) will serve", "(B) will be served", "(C) are serving", "(D) have served"],
        ans: 1,
        collocation: "complimentary refreshments (đồ ăn nhẹ miễn phí)",
        explain: "Chủ ngữ là vật ('refreshments') và phía sau không có tân ngữ mà là cụm giới từ 'in the main foyer' -> chia Bị động: will be served."
      },
      {
        id: "d2q3",
        q: "By the time the chief financial officer arrives tomorrow, the audit team ______ reviewing all tax records.",
        options: ["(A) finishes", "(B) finished", "(C) will have finished", "(D) had finished"],
        ans: 2,
        collocation: "By the time + Hiện tại đơn, S + will have V3/ed",
        explain: "Cấu trúc Tương lai hoàn thành kinh điển của ETS: 'By the time + S + V(hiện tại), S + will have + V3/ed'."
      },
      {
        id: "d2q4",
        q: "All confidential client contracts must be stored securely ______ the locked filing cabinets.",
        options: ["(A) inside", "(B) among", "(C) onto", "(D) throughout"],
        ans: 0,
        collocation: "store securely inside... (lưu trữ an toàn bên trong...)",
        explain: "Hợp nghĩa không gian: cất giữ bên trong tủ hồ sơ có khóa (inside the locked filing cabinets)."
      },
      {
        id: "d2q5",
        q: "Reimbursements for business meals are processed promptly ______ itemized receipts are attached.",
        options: ["(A) once", "(B) whereas", "(C) despite", "(D) unless"],
        ans: 0,
        collocation: "once + S + V (ngay khi / một khi hóa đơn chi tiết được đính kèm)",
        explain: "'once' làm liên từ nối mệnh đề mang nghĩa 'một khi / ngay sau khi'."
      },
      {
        id: "d2q6",
        q: "The newly renovated conference center can ______ up to 450 guests for corporate banquets.",
        options: ["(A) accommodate", "(B) accommodation", "(C) accommodating", "(D) accommodated"],
        ans: 0,
        collocation: "accommodate up to... guests (có sức chứa lên tới... khách)",
        explain: "Sau động từ khuyết thiếu 'can' dùng động từ nguyên mẫu 'accommodate' (chứa được / đáp ứng được)."
      },
      {
        id: "d2q7",
        q: "Employees are reminded to turn off all office lighting and air-conditioning ______ leaving the building.",
        options: ["(A) upon", "(B) during", "(C) within", "(D) toward"],
        ans: 0,
        collocation: "upon + V-ing / N (ngay khi làm gì = on + V-ing)",
        explain: "'upon leaving' = 'when leaving' (khi rời khỏi tòa nhà)."
      },
      {
        id: "d2q8",
        q: "A revised project timeline ______ to all stakeholders yesterday afternoon.",
        options: ["(A) distributed", "(B) was distributed", "(C) is distributing", "(D) will distribute"],
        ans: 1,
        collocation: "distribute to all stakeholders (phân phát/gửi tới các bên liên quan)",
        explain: "Có 'yesterday afternoon' (quá khứ) + chủ ngữ 'timeline' không có tân ngữ -> bị động quá khứ đơn 'was distributed'."
      },
      {
        id: "d2q9",
        q: "Subscriptions to the trade magazine are renewed automatically ______ canceled at least seven days before billing.",
        options: ["(A) unless", "(B) whether", "(C) so that", "(D) besides"],
        ans: 0,
        collocation: "unless + V3/ed (trừ khi được hủy...)",
        explain: "Mệnh đề rút gọn đồng chủ ngữ sau 'unless' (= unless they are canceled: trừ khi bị hủy)."
      },
      {
        id: "d2q10",
        q: "In ______ with city fire regulations, hallways must remain clear of storage boxes at all times.",
        options: ["(A) comply", "(B) compliant", "(C) compliance", "(D) complied"],
        ans: 2,
        collocation: "in compliance with (tuân thủ theo quy định)",
        explain: "Cụm giới từ cố định cực hay gặp: 'in compliance with' = 'in accordance with' (tuân theo)."
      }
    ],
    passages: [
      {
        badge: "Part 6 • Policy Update",
        title: "Đoạn 1: Thông báo cập nhật chính sách làm việc từ xa",
        tip: "Gạch chân các mốc thời gian có hiệu lực (Effective February 1) – đây luôn là đáp án cho câu hỏi 'When'.",
        segments: [
          "<hl data-vi='Có hiệu lực từ ngày 1/2'>Effective February 1</hl>, / <sv>Harborview Logistics</sv> / <sv>will implement</sv> / an updated remote-work policy / for administrative personnel. / Under the new guidelines, / <sv>eligible staff members</sv> / <sv>may work</sv> from home / up to two days per week, / <hl data-vi='miễn là họ duy trì...'>provided that they maintain</hl> regular communication / with their team leads.",
          "To apply for a hybrid schedule, / <sv>employees</sv> / <sv>must submit</sv> / a formal request form / through the HR portal / <hl data-vi='ít nhất hai tuần trước đó'>at least two weeks in advance</hl>. / <hl data-vi='Xin lưu ý rằng'>Please note that</hl> / <sv>on-site presence</sv> / <sv>remains required</sv> / on Mondays / for departmental planning meetings."
        ],
        translation: "Có hiệu lực từ ngày 1/2, Harborview Logistics sẽ áp dụng chính sách làm việc từ xa cập nhật dành cho nhân sự hành chính. Theo hướng dẫn mới, nhân viên đủ điều kiện có thể làm việc tại nhà tối đa 2 ngày mỗi tuần, miễn là duy trì liên lạc thường xuyên với trưởng nhóm. Để đăng ký lịch làm việc kết hợp (hybrid), nhân viên phải nộp đơn chính thức qua cổng Nhân sự trước ít nhất 2 tuần. Xin lưu ý rằng việc có mặt tại văn phòng vẫn là bắt buộc vào các ngày Thứ Hai để họp kế hoạch phòng ban."
      },
      {
        badge: "Part 6 • Event Invitation",
        title: "Đoạn 2: Thư mời Tiệc tối Tri ân Khách hàng thường niên",
        tip: "Chú ý cụm 'space is limited' và hạn chót 'RSVP by...' để bắt bài câu hỏi hành động người nhận cần làm.",
        segments: [
          "<sv>You</sv> / <sv>are cordially invited</sv> / to attend the tenth annual Client Appreciation Banquet / hosted by Sterling Financial Group / on Thursday, March 18, / at the Grand Ballroom of the Sapphire Hotel. / <sv>The evening</sv> / <sv>will commence</sv> / at 6:30 P.M. / with a networking reception, / <hl data-vi='tiếp nối bởi...'>followed by</hl> dinner and a keynote address / on emerging market trends.",
          "Because <hl data-vi='số lượng chỗ ngồi có hạn'>seating is limited</hl>, / <sv>we</sv> kindly <sv>ask</sv> / that you <hl data-vi='xác nhận tham dự'>confirm your attendance</hl> / no later than March 5. / <sv>Complimentary valet parking</sv> / <sv>will be available</sv> / at the West Entrance / upon presentation of your printed invitation."
        ],
        translation: "Trân trọng kính mời Quý khách tham dự Tiệc tối Tri ân Khách hàng thường niên lần thứ 10 do Tập đoàn Tài chính Sterling tổ chức vào Thứ Năm, ngày 18/3 tại Phòng Khánh tiết Lớn của Khách sạn Sapphire. Buổi tối sẽ bắt đầu lúc 18h30 với tiệc giao lưu, tiếp nối bởi bữa tối và bài diễn thuyết chính về xu hướng thị trường mới nổi. Do chỗ ngồi có hạn, chúng tôi mong Quý khách xác nhận tham dự muộn nhất vào ngày 5/3. Dịch vụ đỗ xe miễn phí sẽ có sẵn tại Cổng Tây khi xuất trình thiệp mời bản in."
      }
    ],
    paraphrases: [
      { src: "in compliance with", target: "in accordance with / following rules", vi: "Tuân thủ theo quy định" },
      { src: "complimentary refreshments", target: "free snacks and drinks", vi: "Đồ ăn thức uống nhẹ miễn phí" },
      { src: "accommodate up to 450 guests", target: "hold a maximum of 450 people", vi: "Chứa tối đa 450 khách" },
      { src: "in advance", target: "ahead of time / beforehand", vi: "Trước (về mặt thời gian)" },
      { src: "Effective February 1", target: "Starting on / Beginning February 1", vi: "Có hiệu lực / Bắt đầu từ 1/2" },
      { src: "commence", target: "begin / start", vi: "Bắt đầu / Khai mạc" },
      { src: "confirm your attendance", target: "RSVP / let the host know if you can come", vi: "Xác nhận tham dự" },
      { src: "no later than March 5", target: "by March 5 / on or before March 5", vi: "Muộn nhất là ngày 5/3" }
    ]
  },

  3: {
    unitTitle: "Mệnh đề quan hệ, Phân từ rút gọn & Quảng cáo / Thông báo tòa nhà",
    focusPoint: "Nhìn xuyên qua mệnh đề rút gọn V-ing / V-ed để tóm ngay Chủ ngữ - Động từ chính trong Part 7.",
    part5: [
      {
        id: "d3q1",
        q: "The orientation packet ______ to new hires contains detailed instructions on health insurance enrollment.",
        options: ["(A) distribute", "(B) distributing", "(C) distributed", "(D) distribution"],
        ans: 2,
        collocation: "Rút gọn MĐQH bị động (which was distributed -> distributed)",
        explain: "Động từ chính của câu là 'contains'. Chỗ trống cần phân từ rút gọn mệnh đề quan hệ: gói tài liệu 'được phát' cho nhân viên mới -> dùng V3/ed (distributed)."
      },
      {
        id: "d3q2",
        q: "Passengers ______ to board Flight 408 to Tokyo should proceed immediately to Gate B12.",
        options: ["(A) wait", "(B) waiting", "(C) waited", "(D) are waiting"],
        ans: 1,
        collocation: "Rút gọn MĐQH chủ động (who are waiting -> waiting)",
        explain: "Động từ chính là 'should proceed'. Hành khách 'đang chờ' lên máy bay là chủ động -> dùng V-ing (waiting)."
      },
      {
        id: "d3q3",
        q: " chef Marco Bellini, ______ cookbook won a national culinary award, will open a bistro in Portland.",
        options: ["(A) who", "(B) whom", "(C) whose", "(D) which"],
        ans: 2,
        collocation: "Danh từ chỉ người + whose + Danh từ (cuốn sách dạy nấu ăn CỦA ông ấy)",
        explain: "Trước chỗ trống là tên người, ngay sau chỗ trống là danh từ không có mạo từ ('cookbook') -> luôn điền đại từ sở hữu quan hệ 'whose'."
      },
      {
        id: "d3q4",
        q: "All warranty claims must be accompanied ______ proof of purchase from an authorized retailer.",
        options: ["(A) by", "(B) with", "(C) for", "(D) from"],
        ans: 0,
        collocation: "be accompanied by (đi kèm với / kèm theo bằng chứng mua hàng)",
        explain: "Trong văn viết trang trọng TOEIC: 'be accompanied by something' = được gửi kèm theo cái gì."
      },
      {
        id: "d3q5",
        q: "The municipal library offers free wireless Internet access to anyone ______ holds a valid resident card.",
        options: ["(A) who", "(B) whom", "(C) which", "(D) what"],
        ans: 0,
        collocation: "anyone who + V số ít (bất kỳ ai người mà...)",
        explain: "Bổ nghĩa cho đại từ chỉ người 'anyone' và đóng vai trò chủ ngữ cho động từ 'holds' -> dùng 'who'."
      },
      {
        id: "d3q6",
        q: "______ from durable stainless steel, the insulated travel mug keeps beverages hot for twelve hours.",
        options: ["(A) Craft", "(B) Crafting", "(C) Crafted", "(D) Crafts"],
        ans: 2,
        collocation: "Crafted from... (Được chế tác từ...)",
        explain: "Rút gọn mệnh đề trạng ngữ đồng chủ ngữ ('the insulated travel mug' là vật, 'được chế tác' -> V3/ed đứng đầu câu: Crafted)."
      },
      {
        id: "d3q7",
        q: "Tenants are asked not to leave bicycles in areas ______ they might block emergency exits.",
        options: ["(A) which", "(B) where", "(C) when", "(D) whose"],
        ans: 1,
        collocation: "areas where + S + V hoàn chỉnh (những khu vực nơi mà...)",
        explain: "Sau chỗ trống là mệnh đề đầy đủ S + V + O ('they might block emergency exits'), bổ nghĩa cho nơi chốn 'areas' -> dùng 'where'."
      },
      {
        id: "d3q8",
        q: "The marketing team selected a packaging design that appeals ______ environmentally conscious consumers.",
        options: ["(A) to", "(B) at", "(C) on", "(D) with"],
        ans: 0,
        collocation: "appeal to consumers (thu hút / hấp dẫn người tiêu dùng)",
        explain: "Động từ 'appeal' luôn đi với giới từ 'to' khi mang nghĩa thu hút đối tượng nào đó."
      }
    ],
    passages: [
      {
        badge: "Part 7 • Store Advertisement",
        title: "Đoạn 1: Quảng cáo Khai trương Cửa hàng Nội thất",
        tip: "Đọc kỹ các điều kiện ngoại lệ (excluding clearance items) – 90% câu hỏi NOT TRUE nằm ở đây!",
        segments: [
          "Celebrate the grand opening / of Oakridge Home Furnishings / at our newest showroom / on Elm Boulevard / this Saturday and Sunday! / <sv>Shoppers</sv> / <hl data-vi='Rút gọn MĐQH: những người ghé thăm'>visiting the store</hl> during opening weekend / <sv>will receive</sv> / an instant <hl data-vi='giảm giá 20%'>20 percent discount</hl> / on all regular-priced dining tables, sofas, and lighting fixtures.",
          "<hl data-vi='Ngoài ra'>In addition</hl>, / <sv>the first fifty customers</sv> each morning / <sv>will be given</sv> / a complimentary $25 gift voucher / redeemable on future purchases. / Please note that <sv>free home delivery</sv> / <sv>is offered</sv> / only on orders <hl data-vi='vượt quá / trên 500 đô'>exceeding $500</hl>, / <hl data-vi='không bao gồm hàng thanh lý'>excluding clearance merchandise</hl>."
        ],
        translation: "Chào mừng lễ khai trương Oakridge Home Furnishings tại showroom mới nhất trên Đại lộ Elm vào Thứ Bảy và Chủ Nhật tuần này! Khách mua sắm ghé cửa hàng trong dịp cuối tuần khai trương sẽ được giảm ngay 20% cho tất cả bàn ăn, ghế sofa và đèn trang trí nguyên giá. Ngoài ra, 50 khách hàng đầu tiên mỗi buổi sáng sẽ được tặng phiếu quà tặng 25 đô áp dụng cho lần mua sau. Xin lưu ý rằng giao hàng tận nhà miễn phí chỉ áp dụng cho đơn hàng trên 500 đô, không bao gồm hàng thanh lý."
      },
      {
        badge: "Part 7 • Building Notice",
        title: "Đoạn 2: Thông báo Bảo trì Thang máy Tòa nhà Văn phòng",
        tip: "Luyện tách cụm phân từ V-ed đứng sau danh từ: 'tenants located on floors two through five'.",
        segments: [
          "<sv>Routine maintenance</sv> / <sv>will be performed</sv> / on the freight and passenger elevators / in the North Tower / on Saturday, January 14, / between 7:00 A.M. and 3:00 P.M. / During this period, / <sv>only one elevator</sv> / <sv>will remain operational</sv>, / so <sv>longer wait times</sv> / <sv>should be expected</sv>.",
          "<sv>Tenants</sv> / <hl data-vi='có văn phòng đặt tại tầng 2 đến tầng 5'>located on floors two through five</hl> / <sv>are encouraged</sv> / to use the central stairwell / whenever possible. / <sv>Companies</sv> / <hl data-vi='có lịch nhận hàng cồng kềnh'>scheduled to receive bulky deliveries</hl> on Saturday / <sv>must contact</sv> the security desk / by Thursday afternoon / to reserve access to the loading dock."
        ],
        translation: "Việc bảo trì định kỳ sẽ được thực hiện đối với thang tải hàng và thang khách tại Tháp Bắc vào Thứ Bảy, ngày 14/1, từ 7h00 sáng đến 15h00 chiều. Trong khoảng thời gian này, chỉ một thang máy duy trì hoạt động, do đó thời gian chờ có thể lâu hơn. Khách thuê văn phòng từ tầng 2 đến tầng 5 được khuyến khích sử dụng cầu thang bộ trung tâm bất cứ khi nào có thể. Các công ty có lịch nhận hàng cồng kềnh vào Thứ Bảy phải liên hệ quầy an ninh trước chiều Thứ Năm để đặt quyền sử dụng khu bốc dỡ hàng."
      }
    ],
    paraphrases: [
      { src: "orders exceeding $500", target: "purchases over / more than $500", vi: "Đơn hàng trên 500 đô" },
      { src: "excluding clearance merchandise", target: "sale items are not eligible", vi: "Không áp dụng cho hàng thanh lý" },
      { src: "redeemable on future purchases", target: "can be used the next time you shop", vi: "Có thể quy đổi ở lần mua sau" },
      { src: "routine maintenance", target: "regular inspection and servicing", vi: "Bảo trì định kỳ" },
      { src: "remain operational", target: "continue working / stay in service", vi: "Vẫn tiếp tục hoạt động" },
      { src: "bulky deliveries", target: "large or heavy packages", vi: "Hàng giao cồng kềnh / kích thước lớn" },
      { src: "proof of purchase", target: "a sales receipt / invoice", vi: "Bằng chứng mua hàng (hóa đơn)" },
      { src: "environmentally conscious", target: "eco-friendly / green-minded", vi: "Có ý thức bảo vệ môi trường" }
    ]
  },

  4: {
    unitTitle: "So sánh, Điều kiện đảo ngữ & Cặp Email Phàn nàn – Giải quyết",
    focusPoint: "Nhận diện ngay đảo ngữ câu điều kiện (Should / Were / Had) ở đầu câu & nắm cấu trúc Email dịch vụ khách hàng.",
    part5: [
      {
        id: "d4q1",
        q: "______ you have any further questions regarding your mortgage application, please call our toll-free hotline.",
        options: ["(A) Should", "(B) Were", "(C) Had", "(D) Unless"],
        ans: 0,
        collocation: "Should + S + V nguyên mẫu (= If you have...)",
        explain: "Đảo ngữ câu điều kiện loại 1 cực phổ biến ở cuối mọi Email TOEIC: 'Should you have / need...' = 'If you should have / need...'."
      },
      {
        id: "d4q2",
        q: "The upgraded laser printer operates ______ more quietly than the previous model in our copy room.",
        options: ["(A) many", "(B) very", "(C) much", "(D) as"],
        ans: 2,
        collocation: "much / far / even / significantly + so sánh hơn",
        explain: "Để nhấn mạnh trước so sánh hơn ('more quietly'), ta dùng 'much / far / even' (không bao giờ dùng 'very' trước so sánh hơn)."
      },
      {
        id: "d4q3",
        q: "______ the supplier notified us of the raw material shortage earlier, we would have adjusted our production schedule.",
        options: ["(A) Should", "(B) Had", "(C) Were", "(D) If"],
        ans: 1,
        collocation: "Had + S + V3/ed, S + would have V3/ed (Đảo ngữ ĐK loại 3)",
        explain: "Vế sau có 'would have adjusted' + vế đầu có V3/ed 'notified' mà không có 'if' -> Đảo ngữ điều kiện loại 3 dùng 'Had'."
      },
      {
        id: "d4q4",
        q: "Of all the proposals submitted for the waterfront park, Studio Arclight's blueprint was the ______ innovative.",
        options: ["(A) more", "(B) most", "(C) much", "(D) mostly"],
        ans: 1,
        collocation: "Of all the + N số nhiều -> the most + adj (So sánh nhất)",
        explain: "Dấu hiệu 'Of all the proposals' (trong tất cả các đề xuất) + mạo từ 'the' -> dùng so sánh nhất 'the most innovative'."
      },
      {
        id: "d4q5",
        q: "To ensure timely delivery during peak season, orders must be placed ______ noon on Wednesday.",
        options: ["(A) by", "(B) until", "(C) since", "(D) while"],
        ans: 0,
        collocation: "by + mốc thời gian (trước / muộn nhất là...)",
        explain: "'by noon' = hoàn thành động tác đặt hàng trước 12h trưa ('until' dùng cho hành động kéo dài liên tục)."
      },
      {
        id: "d4q6",
        q: "Our technician will inspect the malfunctioning air-conditioning unit ______ twenty-four hours of your service request.",
        options: ["(A) within", "(B) between", "(C) among", "(D) along"],
        ans: 0,
        collocation: "within + khoảng thời gian (trong vòng 24 giờ)",
        explain: "'within twenty-four hours' = trong vòng 24 tiếng kể từ khi yêu cầu."
      }
    ],
    passages: [
      {
        badge: "Part 7 • Service Complaint E-mail",
        title: "Đoạn 1: Email phản ánh lỗi hóa đơn đặt phòng hội nghị",
        tip: "Bố cục vàng của Email TOEIC: Câu 1 nêu mục đích viết thư -> Đoạn giữa nêu sự sai lệch số liệu -> Đoạn cuối nêu yêu cầu cụ thể.",
        segments: [
          "<sv>I</sv> / <sv>am writing</sv> / regarding the final invoice (#HB-904) / for the corporate leadership retreat / that <sv>our company</sv> / <sv>held</sv> at Bayside Resort / on November 12. / While <sv>our attendees</sv> / <sv>were thoroughly impressed</sv> / with the conference facilities and catering quality, / <sv>I</sv> / <sv>noticed</sv> a <hl data-vi='sự sai lệch / không khớp số liệu'>billing discrepancy</hl> / on the statement sent yesterday.",
          "Specifically, / <sv>we</sv> / <sv>were charged</sv> $350 / for audiovisual equipment rental, / even though <hl data-vi='hợp đồng đã ký của chúng tôi quy định rõ'>our signed contract clearly states</hl> / that projector and microphone use / would be included in the corporate package. / <hl data-vi='Nếu bạn cần (= If you need)'>Should you require</hl> a copy of the original agreement, / <sv>I</sv> / <sv>have attached</sv> it / to this message. / Please issue an <hl data-vi='hóa đơn đã điều chỉnh'>adjusted statement</hl> / at your earliest convenience."
        ],
        translation: "Tôi viết thư này liên quan đến hóa đơn cuối cùng (#HB-904) cho kỳ họp mặt lãnh đạo doanh nghiệp mà công ty chúng tôi tổ chức tại Khu nghỉ dưỡng Bayside vào ngày 12/11. Mặc dù những người tham dự rất ấn tượng với cơ sở vật chất phòng họp và chất lượng tiệc, tôi nhận thấy một khoản sai lệch trên bảng kê gửi hôm qua. Cụ thể, chúng tôi bị tính phí 350 đô thuê thiết bị nghe nhìn, dù hợp đồng đã ký ghi rõ việc sử dụng máy chiếu và micro đã nằm sẵn trong gói doanh nghiệp. Nếu bạn cần bản sao thỏa thuận gốc, tôi đã đính kèm trong thư này. Vui lòng xuất lại bảng kê đã điều chỉnh sớm nhất có thể."
      }
    ],
    paraphrases: [
      { src: "billing discrepancy", target: "an error / mistake on an invoice", vi: "Sai lệch / nhầm lẫn trên hóa đơn" },
      { src: "Should you require...", target: "If you need...", vi: "Nếu bạn cần..." },
      { src: "at your earliest convenience", target: "as soon as possible", vi: "Sớm nhất có thể (cách nói lịch sự)" },
      { src: "issue an adjusted statement", target: "send a corrected bill", vi: "Xuất lại hóa đơn đã chỉnh sửa" },
      { src: "thoroughly impressed", target: "very satisfied / pleased", vi: "Hết sức hài lòng / ấn tượng" },
      { src: "malfunctioning unit", target: "broken / defective machine", vi: "Thiết bị trục trặc" }
    ]
  },

  5: {
    unitTitle: "Phẫu thuật Bài báo kinh tế (Article) – Xử lý câu dài 3 dòng",
    focusPoint: "Cách chép tay tách cụm đồng vị ngữ (Appositives) nằm giữa hai dấu phẩy trong các bài báo tin tức doanh nghiệp.",
    part5: [
      {
        id: "d5q1",
        q: "Following the merger with Solis Energy, Windstream Corp. expects to double its manufacturing ______ within two years.",
        options: ["(A) capable", "(B) capacity", "(C) capacious", "(D) capably"],
        ans: 1,
        collocation: "manufacturing capacity (công suất / năng lực sản xuất)",
        explain: "Cụm danh từ kinh tế cốt lõi trong bài báo TOEIC: 'manufacturing / production capacity' (công suất sản xuất)."
      },
      {
        id: "d5q2",
        q: "The city council unanimously ______ the proposal to expand the downtown pedestrian zone.",
        options: ["(A) approved", "(B) approval", "(C) approving", "(D) approvingly"],
        ans: 0,
        collocation: "unanimously approve (nhất trí thông qua)",
        explain: "Câu chưa có động từ chính chia thì (sau chủ ngữ 'The city council' và trạng từ 'unanimously') -> điền động từ quá khứ 'approved'."
      },
      {
        id: "d5q3",
        q: "______ rising shipping costs, Velvet Roasters has decided not to increase its retail coffee prices this year.",
        options: ["(A) Even though", "(B) Notwithstanding", "(C) Whereas", "(D) So that"],
        ans: 1,
        collocation: "Notwithstanding + Cụm danh từ (= Despite: Bất chấp...)",
        explain: "'Notwithstanding' là giới từ nâng cao (mức 800+) bằng hệt 'Despite / In spite of', đi với cụm danh từ 'rising shipping costs'."
      },
      {
        id: "d5q4",
        q: "Ms. Alverez was hired ______ to oversee the company's transition to sustainable packaging.",
        options: ["(A) specific", "(B) specifics", "(C) specifically", "(D) specification"],
        ans: 2,
        collocation: "hired specifically to V (được tuyển dụng chuyên biệt để làm gì)",
        explain: "Trạng từ 'specifically' bổ nghĩa cho mục đích 'to oversee...'."
      },
      {
        id: "d5q5",
        q: "Revenue from international markets accounted ______ nearly forty percent of total earnings last fiscal year.",
        options: ["(A) for", "(B) to", "(C) with", "(D) in"],
        ans: 0,
        collocation: "account for + % (chiếm bao nhiêu phần trăm)",
        explain: "Cụm động từ thống kê tài chính: 'account for' = chiếm tỷ trọng (ngoài ra còn nghĩa là giải thích cho)."
      },
      {
        id: "d5q6",
        q: "The prototype underwent ______ testing under extreme weather conditions before entering mass production.",
        options: ["(A) rigor", "(B) rigorous", "(C) rigorously", "(D) rigors"],
        ans: 1,
        collocation: "undergo rigorous testing (trải qua thử nghiệm khắt khe/nghiêm ngặt)",
        explain: "Trước danh từ 'testing' cần tính từ 'rigorous' (nghiêm ngặt, khắt khe)."
      }
    ],
    passages: [
      {
        badge: "Part 7 • Business News Article",
        title: "Bài báo: Hãng Dệt may Bền vững Mở rộng Nhà máy tại Osaka",
        tip: "Khi gặp cụm nằm giữa 2 dấu phẩy giải thích cho danh từ đứng trước, hãy đóng ngoặc hoặc gạch '/' hai đầu để không bị đứt mạch Chủ ngữ - Động từ!",
        segments: [
          "OSAKA (May 4) — <sv>Kuroda Textiles</sv>, / <hl data-vi='Cụm đồng vị ngữ giải thích cho Kuroda Textiles'>a leading manufacturer of recycled performance fabrics</hl>, / <sv>announced</sv> yesterday / that <sv>it</sv> / <sv>will invest</sv> $18 million / to modernize its primary production facility / on the outskirts of Osaka. / <sv>The expansion project</sv>, / <hl data-vi='dự kiến hoàn thành vào quý 3 năm sau'>slated for completion in the third quarter of next year</hl>, / <sv>is expected</sv> / to create approximately 120 full-time engineering and technical jobs.",
          "According to Chief Executive Officer Kenji Kuroda, / <sv>the upgrade</sv> / <sv>was prompted by</sv> / growing demand from European sportswear brands / seeking eco-friendly materials. / By installing automated dyeing equipment, / <sv>the plant</sv> / <sv>will reduce</sv> its water consumption / by nearly 35 percent / while boosting annual output."
        ],
        translation: "OSAKA (4/5) — Kuroda Textiles, nhà sản xuất hàng đầu về các loại vải hiệu năng tái chế, hôm qua đã công bố sẽ đầu tư 18 triệu đô để hiện đại hóa nhà máy sản xuất chính ở ngoại ô Osaka. Dự án mở rộng này, dự kiến hoàn tất vào quý 3 năm sau, được kỳ vọng sẽ tạo ra khoảng 120 việc làm kỹ thuật và kỹ sư toàn thời gian. Theo Tổng giám đốc Kenji Kuroda, đợt nâng cấp này được thúc đẩy bởi nhu cầu ngày càng tăng từ các thương hiệu đồ thể thao châu Âu đang tìm kiếm vật liệu thân thiện môi trường. Nhờ lắp đặt thiết bị nhuộm tự động, nhà máy sẽ giảm gần 35% lượng nước tiêu thụ đồng thời gia tăng sản lượng hàng năm."
      }
    ],
    paraphrases: [
      { src: "slated for completion", target: "scheduled to be finished", vi: "Dự kiến hoàn thành theo lịch" },
      { src: "on the outskirts of Osaka", target: "in a suburban area near Osaka", vi: "Ở vùng ngoại ô Osaka" },
      { src: "was prompted by", target: "was motivated / caused by", vi: "Được thúc đẩy bởi..." },
      { src: "account for 40%", target: "make up / represent 40%", vi: "Chiếm tỷ lệ 40%" },
      { src: "notwithstanding", target: "despite / in spite of", vi: "Bất chấp / Mặc dù" },
      { src: "rigorous testing", target: "strict / thorough evaluation", vi: "Kiểm định nghiêm ngặt" }
    ]
  },

  6: {
    unitTitle: "Chuỗi Tin nhắn Công sở (Text Chain) & Câu hỏi Ngụ ý",
    focusPoint: "Cách xử lý câu hỏi trích dẫn 'What does Ms. X mean when she writes...' bằng cách đọc câu ngay trước và ngay sau.",
    part5: [
      {
        id: "d6q1",
        q: "Could you please look ______ the shipping figures on page 4 before we send the deck to the client?",
        options: ["(A) over", "(B) into", "(C) after", "(D) away"],
        ans: 0,
        collocation: "look over (= review / check quickly: xem duyệt lại)",
        explain: "'look over' = kiểm tra/rà soát lại tài liệu; ('look into' = điều tra nguyên nhân vấn đề)."
      },
      {
        id: "d6q2",
        q: "The graphic designer submitted three logo concepts, ______ of which impressed the branding committee.",
        options: ["(A) all", "(B) every", "(C) both", "(D) either"],
        ans: 0,
        collocation: "three concepts, all of which... (cả 3 phương án đều...)",
        explain: "Có 3 phương án ('three logo concepts') -> loại 'both' và 'either' (chỉ dùng cho 2). 'every' không đi trực tiếp với 'of which' -> chọn 'all'."
      },
      {
        id: "d6q3",
        q: "Due to road construction on Highway 9, commuters are advised to take an ______ route this morning.",
        options: ["(A) alternate", "(B) alternately", "(C) alternation", "(D) alternating"],
        ans: 0,
        collocation: "take an alternate route (đi lộ trình thay thế)",
        explain: "Tính từ 'alternate' = 'alternative' đứng trước danh từ 'route' (tuyến đường thay thế)."
      },
      {
        id: "d6q4",
        q: "Mr. Choi has agreed to fill ______ for the receptionist while she attends the dental appointment.",
        options: ["(A) in", "(B) up", "(C) out", "(D) off"],
        ans: 0,
        collocation: "fill in for someone (làm thay ca / trực thay cho ai)",
        explain: "Cụm động từ cực hay gặp trong chuỗi chat công sở: 'fill in for somebody' = làm thay công việc tạm thời cho ai ('fill out a form' = điền đơn)."
      },
      {
        id: "d6q5",
        q: "The catering deposit is nonrefundable ______ cancellations are made less than 48 hours prior to the event.",
        options: ["(A) if", "(B) unless", "(C) whether", "(D) although"],
        ans: 0,
        collocation: "nonrefundable if... (không hoàn lại tiền cọc nếu hủy sát giờ)",
        explain: "Đọc kỹ nghĩa để tránh bẫy: Tiền cọc KHÔNG hoàn lại NẾU báo hủy ít hơn 48 tiếng trước sự kiện -> điền 'if'."
      },
      {
        id: "d6q6",
        q: "We are pleased to offer a complimentary one-year ______ warranty on all commercial espresso machines.",
        options: ["(A) extend", "(B) extended", "(C) extension", "(D) extensively"],
        ans: 1,
        collocation: "extended warranty (gói bảo hành mở rộng/kéo dài)",
        explain: "Cụm danh từ thương mại cố định: 'extended warranty' (bảo hành gia hạn thêm)."
      }
    ],
    passages: [
      {
        badge: "Part 7 • Text-Message Chain",
        title: "Chuỗi Chat: Xử lý gấp sự cố in tài liệu trước giờ họp khách hàng",
        tip: "Khi chép chuỗi chat, chỉ chép các câu chứa yêu cầu nhờ vả và câu phản hồi ngắn mang hàm ý đồng ý/từ chối!",
        segments: [
          "[9:15 A.M.] Clara: Hi Devon, <sv>I</sv>'m still stuck in traffic near the tunnel. / Could you <hl data-vi='trực/làm thay việc đón khách giúp tôi'>cover the client greeting</hl> at 9:30 / if I don't make it on time?",
          "[9:17 A.M.] Devon: <hl data-vi='Ngụ ý: Đồng ý giúp ngay (= I would be happy to help)'>No problem, I've got you covered.</hl> / By the way, / <sv>did you already print</sv> the twenty copies of the product catalog / for the presentation?",
          "[9:18 A.M.] Clara: <sv>I</sv> / <sv>sent</sv> the file to the fourth-floor copy center / yesterday afternoon, / so <sv>they</sv> / <sv>should be ready for pickup</sv> / under my name. / Ask Samira at the front counter — <hl data-vi='Cô ấy nắm rõ yêu cầu đóng gáy xoắn của đơn này'>she handled the spiral-binding request</hl>."
        ],
        translation: "[9:15] Clara: Chào Devon, tôi vẫn đang kẹt xe gần hầm chui. Bạn có thể đón khách giúp tôi lúc 9:30 nếu tôi không tới kịp không? | [9:17] Devon: Không vấn đề gì, để đó tôi lo cho. Nhân tiện, bạn đã in 20 bản danh mục sản phẩm cho buổi thuyết trình chưa? | [9:18] Clara: Chiều qua tôi đã gửi file xuống phòng in tầng 4 rồi, nên chắc tài liệu đã sẵn sàng để lấy dưới tên tôi. Bạn hỏi Samira ở quầy lễ tân nhé, cô ấy là người phụ trách yêu cầu đóng gáy xoắn đấy."
      }
    ],
    paraphrases: [
      { src: "I've got you covered / Fill in for sb", target: "Agree to handle a coworker's task", vi: "Đồng ý gánh/làm thay phần việc của đồng nghiệp" },
      { src: "look over a document", target: "review / proofread a file", vi: "Xem duyệt / rà soát lại tài liệu" },
      { src: "take an alternate route", target: "use a different road / detour", vi: "Đi tuyến đường thay thế" },
      { src: "ready for pickup", target: "available to be collected", vi: "Đã sẵn sàng để đến nhận" },
      { src: "nonrefundable deposit", target: "up-front payment that cannot be returned", vi: "Tiền đặt cọc không hoàn lại" },
      { src: "extended warranty", target: "longer repair coverage period", vi: "Gói bảo hành gia hạn" }
    ]
  },

  7: {
    unitTitle: "Đoạn đôi (Double Passage) – Kỹ năng Móc nối Thông tin Chéo",
    focusPoint: "Không chép cả bài dài! Chỉ chép 'Cặp câu Cầu nối' giữa Văn bản 1 và Văn bản 2 để giải quyết câu hỏi suy luận 400+.",
    part5: [
      {
        id: "d7q1",
        q: "Participants who register before May 10 are ______ for the discounted early-bird conference rate.",
        options: ["(A) eligible", "(B) available", "(C) capable", "(D) probable"],
        ans: 0,
        collocation: "be eligible for + N / to V (đủ điều kiện hưởng ưu đãi)",
        explain: "'eligible for' luôn dùng cho người đủ tiêu chuẩn nhận quyền lợi/giảm giá/vị trí."
      },
      {
        id: "d7q2",
        q: "______ of the three warehouse locations has passed the annual occupational safety inspection.",
        options: ["(A) Each", "(B) Every", "(C) All", "(D) Both"],
        ans: 0,
        collocation: "Each of the + N số nhiều + V số ít (has passed)",
        explain: "Động từ chia số ít 'has passed' + có giới từ 'of' -> chỉ có 'Each of the...' thỏa mãn ('Every' không đi trực tiếp với 'of'; 'All' đi với V số nhiều; 'Both' chỉ dùng cho 2)."
      },
      {
        id: "d7q3",
        q: "Please retain your boarding pass and baggage claim tag until you have exited the terminal ______.",
        options: ["(A) complete", "(B) completely", "(C) completion", "(D) completed"],
        ans: 1,
        collocation: "exit the terminal completely (rời khỏi nhà ga hoàn toàn)",
        explain: "Câu đã đủ Chủ ngữ + Động từ + Tân ngữ ('you have exited the terminal'), cuối câu cần Trạng từ bổ nghĩa cho động từ 'exited'."
      },
      {
        id: "d7q4",
        q: "The board postponed a decision on the acquisition, ______ the release of the third-quarter financial audit.",
        options: ["(A) pending", "(B) during", "(C) except", "(D) aboard"],
        ans: 0,
        collocation: "pending + Cụm danh từ (trong khi chờ đợi cái gì được công bố)",
        explain: "Giới từ mức 850+: 'pending + N' = trong lúc chờ đợi kết quả kiểm toán tài chính quý 3."
      },
      {
        id: "d7q5",
        q: "Customer satisfaction ratings have risen steadily ______ the introduction of our 24-hour live chat support.",
        options: ["(A) following", "(B) afterward", "(C) next to", "(D) whereas"],
        ans: 0,
        collocation: "following + Cụm danh từ (= after: sau sự ra mắt của...)",
        explain: "Trong TOEIC, 'following + Cụm danh từ' đóng vai trò giới từ bằng nghĩa với 'after' (sau khi)."
      },
      {
        id: "d7q6",
        q: "All reimbursement forms must bear the ______ of both the employee and the division director.",
        options: ["(A) sign", "(B) signed", "(C) signatures", "(D) significantly"],
        ans: 2,
        collocation: "bear the signatures of... (có chữ ký của...)",
        explain: "Sau mạo từ 'the' và trước 'of' cần Danh từ. Lưu ý 'sign' là biển báo/dấu hiệu, còn 'signature' mới là chữ ký!"
      }
    ],
    passages: [
      {
        badge: "Part 7 • Double Passage (Cặp câu Móc nối)",
        title: "Móc nối Bảng giá Hội thảo (VB1) + Email Đăng ký (VB2)",
        tip: "Ở bài Đoạn đôi, chị kẻ 1 mũi tên nối thông tin VB1 với VB2 trong sổ như mẫu dưới đây để rèn tư duy suy luận!",
        segments: [
          "[Văn bản 1 - Bảng quy định gói Hội thảo]: <hl data-vi='Gói Tiêu chuẩn ($180): Chỉ gồm các phiên hội thảo sáng'>Standard Pass ($180): Morning keynote sessions only</hl> | <hl data-vi='Gói Toàn diện ($260): Gồm hội thảo + tiệc trưa + Workshop chiều'>Full-Access Pass ($260): Includes morning sessions, networking luncheon, and afternoon hands-on workshops</hl>. / Note: <sv>Members</sv> of the National Retailers Association (NRA) / <sv>receive</sv> a <hl data-vi='giảm $30 cho mọi loại vé'>$30 deduction on any pass</hl>.",
          "[Văn bản 2 - Email xác nhận của Ông Lim]: Dear Organizers, / <sv>Thank you</sv> / for processing my registration / and applying my <hl data-vi='Móc nối 1: Ông Lim là hội viên NRA -> được trừ $30'>NRA membership discount</hl>. / <sv>My credit card</sv> / <sv>was billed</sv> <hl data-vi='Móc nối 2: $230 + $30 ưu đãi = Gốc $260 -> Suy ra ông Lim mua gói Full-Access Pass!'>$230</hl> this morning. / <sv>I</sv> / <sv>look forward to</sv> / attending the afternoon workshop on Digital Storefronts."
        ],
        translation: "[VB1 - Bảng vé]: Vé Tiêu chuẩn ($180): Chỉ dự phiên sáng | Vé Toàn diện ($260): Gồm phiên sáng, tiệc trưa giao lưu và workshop thực hành buổi chiều. Lưu ý: Hội viên Hiệp hội Bán lẻ Quốc gia (NRA) được giảm $30 cho bất kỳ hạng vé nào. -> [VB2 - Email Ông Lim]: Cảm ơn ban tổ chức đã xử lý đăng ký và áp dụng ưu đãi hội viên NRA cho tôi. Thẻ tín dụng của tôi đã bị trừ $230 sáng nay ($260 - $30 = $230 => Đáp án câu suy luận: Ông Lim được phép ăn tiệc trưa giao lưu!)."
      }
    ],
    paraphrases: [
      { src: "be eligible for a deduction", target: "qualify for a price discount", vi: "Đủ điều kiện được giảm giá" },
      { src: "pending the release of...", target: "waiting until ... is published", vi: "Trong khi chờ đợi ... được công bố" },
      { src: "following the introduction of...", target: "after ... was launched", vi: "Sau khi ... được ra mắt" },
      { src: "bear the signature of", target: "be signed by", vi: "Có chữ ký của ai" },
      { src: "retain your boarding pass", target: "keep your ticket", vi: "Giữ lại thẻ lên máy bay" },
      { src: "hands-on workshop", target: "practical / interactive training session", vi: "Buổi thực hành trực tiếp" }
    ]
  }
};

// ============================================================================
// NGÂN HÀNG CHỦ ĐỀ 120 NGÀY (3 THÁNG = 90 NGÀY | 4 THÁNG = 120 NGÀY)
// ============================================================================

const CURRICULUM_PHASES_90 = [
  {
    phase: 1,
    name: "Giai đoạn 1: Xây Khung Ngữ Pháp & Ngắt Cụm S-V",
    targetScore: "240 → 325+ Reading",
    dayRange: [1, 30],
    color: "#4F46E5",
    handwritingRule: "Chép tay trọn vẹn các đoạn ngắn Part 6 & đầu Part 7 (80–120 từ). Gạch chân S–V và đánh dấu '/' trước mọi giới từ/liên từ."
  },
  {
    phase: 2,
    name: "Giai đoạn 2: Săn Paraphrase & Tăng Tốc Bài Dài",
    targetScore: "325 → 395+ Reading",
    dayRange: [31, 60],
    color: "#0EA5E9",
    handwritingRule: "Ngừng chép cả bài dài! Chỉ chép các câu phức > 2 dòng + Kẻ sổ 2 cột đối chiếu 'Câu gốc trong bài <-> Đáp án Paraphrase'."
  },
  {
    phase: 3,
    name: "Giai đoạn 3: Đột Phá Đoạn Ghép & Ép Giờ 450+",
    targetScore: "395 → 450+ Reading",
    dayRange: [61, 90],
    color: "#10B981",
    handwritingRule: "Chép 'Cặp câu Cầu nối' giữa 2–3 văn bản cuối Part 7 + Bấm giờ ép Part 5 dưới 10 phút, Part 6 dưới 8 phút."
  }
];

const CURRICULUM_PHASES_120 = [
  {
    phase: 1,
    name: "Giai đoạn 1: Chuẩn Hóa 12 Chuyên Đề Ngữ Pháp & Part 6",
    targetScore: "240 → 305+ Reading",
    dayRange: [1, 30],
    color: "#4F46E5",
    handwritingRule: "Chép tay câu sai Part 5 + trọn vẹn 2 đoạn Part 6 mỗi ngày. Tập phản xạ nhìn đuôi từ loại trong 10 giây."
  },
  {
    phase: 2,
    name: "Giai đoạn 2: Phẫu Thuật Đoạn Đơn Part 7 (Email, Báo, Chat)",
    targetScore: "305 → 365+ Reading",
    dayRange: [31, 60],
    color: "#7C3AED",
    handwritingRule: "Chép ngắt cụm '/' các dạng Email, Quảng cáo, Bài báo, Chuỗi chat. Tách nhanh mệnh đề rút gọn V-ing/V-ed."
  },
  {
    phase: 3,
    name: "Giai đoạn 3: Kho Báu Paraphrase & Bẫy Ngoại Lệ ETS",
    targetScore: "365 → 415+ Reading",
    dayRange: [61, 90],
    color: "#0EA5E9",
    handwritingRule: "Lập sổ Mapping 2 cột (Câu trong bài <-> Đáp án đổi từ) cho các câu hỏi NOT TRUE, Infer, Imply và Điền câu vào ô trống [1][2][3][4]."
  },
  {
    phase: 4,
    name: "Giai đoạn 4: Làm Chủ Đoạn Đôi/Ba & Thực Chiến 450+",
    targetScore: "415 → 465+ Reading",
    dayRange: [91, 120],
    color: "#10B981",
    handwritingRule: "Vẽ sơ đồ móc nối thông tin chéo câu 176–200 (ETS 2023–2024) và luyện tốc độ nước rút 75 phút không bỏ trống câu nào."
  }
];

const DAILY_SYLLABUS_TOPICS = [
  // Tuần 1-2: Ngữ pháp cốt lõi & Part 6
  { p5: "Từ loại: Vị trí Danh từ & Cụm danh từ ghép", p67: "Part 6: Thông báo nội bộ & Email báo hết hàng", ets: "ETS Test 1 • Q101–110 & Q131–138" },
  { p5: "Chia thì Hiện tại hoàn thành, Tương lai hoàn thành & Bị động", p67: "Part 6: Chính sách làm việc từ xa & Thư mời sự kiện", ets: "ETS Test 1 • Q111–120 & Q139–146" },
  { p5: "Mệnh đề quan hệ & Rút gọn V-ing / V-ed", p67: "Part 7 Ngắn: Quảng cáo khai trương & Bảo trì tòa nhà", ets: "ETS Test 1 • Q121–130 & Q147–152" },
  { p5: "Câu điều kiện Đảo ngữ (Should / Were / Had) & So sánh", p67: "Part 7 Email: Phản ánh sai lệch hóa đơn dịch vụ", ets: "ETS Test 1 • Ôn P5 & Q153–157" },
  { p5: "Liên từ vs Giới từ nhầm lẫn (Despite / Although / Notwithstanding)", p67: "Part 7 Bài báo (Article): Mở rộng nhà máy sản xuất", ets: "ETS Test 1 • Q158–163" },
  { p5: "Cụm động từ công sở (fill in for, look over, account for)", p67: "Part 7 Chuỗi Chat (Text Chain) & Câu hỏi Ngụ ý", ets: "ETS Test 1 • Q164–171" },
  { p5: "Đại từ lượng từ (Each / All / None of which) & Giới từ nâng cao", p67: "Làm quen Đoạn đôi: Móc nối Bảng giá & Email đăng ký", ets: "ETS Test 1 • Q172–180" },

  // Các chủ đề xoay vòng nâng cấp dần theo đề ETS Test 2 -> Test 15
  { p5: "Tính từ đuôi -able / -ible & Trạng từ chỉ mức độ", p67: "Part 6: Thông báo nâng cấp hệ thống bảo mật IT", ets: "ETS Test 2 • Q101–115 & Q131–138" },
  { p5: "Động từ nguyên mẫu To-V chỉ mục đích vs Danh động từ V-ing", p67: "Part 6: Thư chào mừng hội viên mới & Ưu đãi gia hạn", ets: "ETS Test 2 • Q116–130 & Q139–146" },
  { p5: "Giới từ chỉ thời hạn (by vs until, within vs during)", p67: "Part 7: Vé điện tử, Lịch trình bay & Quy định hành lý", ets: "ETS Test 2 • Q147–154" },
  { p5: "Đại từ phản thân (by oneself) & Tính từ sở hữu", p67: "Part 7: Thông báo tuyển dụng & Yêu cầu ứng viên", ets: "ETS Test 2 • Q155–160" },
  { p5: "Từ vựng Chủ đề Nhân sự (recruit, appraisal, payroll, benefits)", p67: "Part 7: Biên bản họp phòng ban & Phân công dự án", ets: "ETS Test 2 • Q161–167" },
  { p5: "Từ vựng Chủ đề Mua hàng & Kho vận (inventory, shipment, invoice)", p67: "Part 7: Điền câu vào ô trống [1] [2] [3] [4] trong đoạn đơn", ets: "ETS Test 2 • Q168–175" },
  { p5: "Tổng ôn Collocations Tuần 2 & Phản xạ 15 câu/5 phút", p67: "Part 7 Đoạn đôi: Đối chiếu Hóa đơn mua hàng & Chính sách đổi trả", ets: "ETS Test 2 • Q176–185" },

  { p5: "Phân từ đứng đầu câu rút gọn đồng chủ ngữ", p67: "Part 6: Thông cáo báo chí ra mắt dòng sản phẩm xanh", ets: "ETS Test 3 • Q101–115 & Q131–138" },
  { p5: "Cấu trúc giả định (suggest / require / insist that S + V nguyên mẫu)", p67: "Part 6: Hướng dẫn an toàn lao động tại nhà xưởng", ets: "ETS Test 3 • Q116–130 & Q139–146" },
  { p5: "Từ vựng Tài chính – Kế toán (budget, audit, reimburse, deficit)", p67: "Part 7: Báo cáo doanh thu quý & Thư gửi cổ đông", ets: "ETS Test 3 • Q147–155" },
  { p5: "Từ nối chỉ kết quả & nhượng bộ (Consequently, Nevertheless, Whereas)", p67: "Part 7: Chuỗi chat 3 người điều phối sự kiện triển lãm", ets: "ETS Test 3 • Q156–163" },
  { p5: "Phân biệt cặp tính từ dễ nhầm (economic/economical, reliable/reliant)", p67: "Part 7: Bài đánh giá nhà hàng / khách sạn (Customer Review)", ets: "ETS Test 3 • Q164–171" },
  { p5: "Giới từ đi kèm Tính từ (eligible for, subject to, adjacent to)", p67: "Part 7: Trang web Hỏi – Đáp (FAQ) dịch vụ phần mềm", ets: "ETS Test 3 • Q172–180" },
  { p5: "Bấm giờ 30 câu Part 5 chuẩn 10 phút (Đề ETS 3)", p67: "Part 7 Đoạn ba (Triple Passage): Quảng cáo + Email + Biểu mẫu", ets: "ETS Test 3 • Q181–190" }
];

// Hàm sinh bài học đầy đủ cho bất kỳ ngày nào từ Ngày 1 -> Ngày 120
function getLessonForCurriculumDay(dayNumber, totalPlanDays = 90) {
  const phases = totalPlanDays === 120 ? CURRICULUM_PHASES_120 : CURRICULUM_PHASES_90;
  const currentPhase = phases.find(p => dayNumber >= p.dayRange[0] && dayNumber <= p.dayRange[1]) || phases[phases.length - 1];

  // Nếu là Ngày 1-7 đã biên soạn full chi tiết từng câu + đoạn chép mẫu
  if (DETAILED_LESSONS[dayNumber]) {
    const base = DETAILED_LESSONS[dayNumber];
    return {
      dayNumber,
      isDetailedTemplate: true,
      phase: currentPhase,
      etsRef: DAILY_SYLLABUS_TOPICS[(dayNumber - 1) % DAILY_SYLLABUS_TOPICS.length].ets,
      ...base
    };
  }

  // Từ ngày 8 trở đi: Kết hợp chủ đề lộ trình ETS Test 2 -> Test 15 + Bộ đề xoay vòng ôn tập sâu (Spaced Repetition)
  // đồng thời cho phép chị dán bất kỳ đoạn văn ETS nào vào khung "Tự dán bài ETS để ngắt cụm" ngay trong ngày đó
  const topicIndex = (dayNumber - 1) % DAILY_SYLLABUS_TOPICS.length;
  const etsTestNum = Math.min(15, Math.floor((dayNumber - 1) / 7) + 1);
  const dayInTest = ((dayNumber - 1) % 7) + 1;
  const topic = DAILY_SYLLABUS_TOPICS[topicIndex];
  const templateIdx = ((dayNumber - 1) % 7) + 1;
  const fallbackData = DETAILED_LESSONS[templateIdx];

  const etsRangeMap = {
    1: `ETS Test ${etsTestNum} • Part 5 (101–115) & Part 6 (131–138)`,
    2: `ETS Test ${etsTestNum} • Part 5 (116–130) & Part 6 (139–146)`,
    3: `ETS Test ${etsTestNum} • Part 7 Đoạn ngắn (147–154)`,
    4: `ETS Test ${etsTestNum} • Part 7 Email & Thư tín (155–163)`,
    5: `ETS Test ${etsTestNum} • Part 7 Bài báo & Chuỗi chat (164–175)`,
    6: `ETS Test ${etsTestNum} • Part 7 Đoạn đôi (176–185)`,
    7: `ETS Test ${etsTestNum} • Part 7 Đoạn ba (186–200) & Tổng kết sổ`
  };

  return {
    dayNumber,
    isDetailedTemplate: false,
    phase: currentPhase,
    etsRef: etsRangeMap[dayInTest],
    unitTitle: `${topic.p5} • ${topic.p67}`,
    focusPoint: `${currentPhase.handwritingRule} (Nhiệm vụ ETS hôm nay: ${etsRangeMap[dayInTest]})`,
    part5: fallbackData.part5,
    passages: fallbackData.passages,
    paraphrases: fallbackData.paraphrases
  };
}
