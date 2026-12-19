// ============================================================================
// KHO DỮ LIỆU LỘ TRÌNH 90 - 120 NGÀY (3 - 4 THÁNG) & BÀI HỌC SONG NGỮ ANH - VIỆT
// Thiết kế riêng cho phương pháp 60 phút/ngày (15p - 30p - 15p) & Chép tay S-V
// ============================================================================

const DETAILED_LESSONS = {
  1: {
    unitTitle: "Từ loại, Liên từ & Email Thông báo chuẩn ETS",
    focusPoint: "Nhận diện vị trí Danh/Tính/Trạng từ trong 10 giây & chép tay song ngữ Thông báo nội bộ + Email báo hết hàng.",
    part5: [
      {
        id: "d1q1",
        q: "All marketing staff are required to submit their travel ______ to the accounting department by Friday.",
        vi: "Tất cả nhân viên tiếp thị được yêu cầu nộp chi phí công tác của họ cho phòng kế toán trước Thứ Sáu.",
        options: ["(A) expensive (đắt đỏ)", "(B) expensively (một cách đắt đỏ)", "(C) expenses (chi phí)", "(D) expend (tiêu dùng)"],
        ans: 2,
        collocation: "submit travel expenses (nộp chi phí công tác)",
        explain: "Sau danh từ phụ 'travel' cần một Danh từ chính làm tân ngữ. Cụm tủ ETS: submit travel expenses."
      },
      {
        id: "d1q2",
        q: "Ms. Vance was promoted to regional director ______ her outstanding sales performance last quarter.",
        vi: "Bà Vance đã được thăng chức lên giám đốc khu vực nhờ vào thành tích bán hàng xuất sắc trong quý trước.",
        options: ["(A) although (mặc dù + mệnh đề)", "(B) because of (nhờ vào / bởi vì + cụm danh từ)", "(C) because (bởi vì + mệnh đề)", "(D) despite (mặc dù + cụm danh từ)"],
        ans: 1,
        collocation: "because of + Cụm danh từ (nhờ vào / bởi vì)",
        explain: "Phía sau là cụm danh từ 'her outstanding sales performance' (không có động từ chia thì) và mang nghĩa nguyên nhân tích cực -> chọn 'because of'."
      },
      {
        id: "d1q3",
        q: "The software update will ______ improve the processing speed of our warehouse inventory system.",
        vi: "Bản cập nhật phần mềm sẽ cải thiện đáng kể tốc độ xử lý của hệ thống kiểm kê kho hàng của chúng ta.",
        options: ["(A) significant (đáng kể - tính từ)", "(B) significance (tầm quan trọng)", "(C) significantly (một cách đáng kể)", "(D) signify (biểu thị)"],
        ans: 2,
        collocation: "significantly improve (cải thiện đáng kể)",
        explain: "Đứng giữa trợ động từ 'will' và động từ thường 'improve' bắt buộc dùng Trạng từ (-ly)."
      },
      {
        id: "d1q4",
        q: "Applicants who meet the minimum ______ will be contacted for an in-person interview next week.",
        vi: "Những ứng viên đáp ứng các tiêu chuẩn/bằng cấp tối thiểu sẽ được liên hệ để phỏng vấn trực tiếp vào tuần tới.",
        options: ["(A) qualify (đủ tư cách - động từ)", "(B) qualified (đủ năng lực - tính từ)", "(C) qualifying (vòng loại)", "(D) qualifications (tiêu chuẩn / bằng cấp)"],
        ans: 3,
        collocation: "meet the minimum qualifications (đáp ứng tiêu chuẩn tối thiểu)",
        explain: "Sau tính từ 'minimum' cần Danh từ chỉ tiêu chuẩn/bằng cấp (qualifications)."
      },
      {
        id: "d1q5",
        q: "Please review the attached safety guidelines ______ operating any heavy machinery on the factory floor.",
        vi: "Vui lòng xem kỹ hướng dẫn an toàn đính kèm trước khi vận hành bất kỳ máy móc hạng nặng nào tại xưởng.",
        options: ["(A) prior to (trước khi)", "(B) according to (theo như)", "(C) instead of (thay vì)", "(D) as soon as (ngay khi + mệnh đề)"],
        ans: 0,
        collocation: "prior to + V-ing / N (trước khi làm gì)",
        explain: "'prior to' = 'before' (giới từ, theo sau là V-ing hoặc Danh từ). Cụm này xuất hiện liên tục ở cả Part 5, 6, 7."
      },
      {
        id: "d1q6",
        q: "The annual shareholders' meeting has been postponed ______ the keynote speaker had an unexpected flight delay.",
        vi: "Cuộc họp cổ đông thường niên đã bị hoãn lại bởi vì diễn giả chính gặp sự cố trễ chuyến bay ngoài dự kiến.",
        options: ["(A) due to (do + cụm danh từ)", "(B) since (bởi vì + mệnh đề)", "(C) therefore (do đó)", "(D) except (ngoại trừ)"],
        ans: 1,
        collocation: "since + S + V (bởi vì = because)",
        explain: "Phía sau là mệnh đề đầy đủ S + V ('the keynote speaker had...'). Trong TOEIC, 'since' đứng giữa 2 mệnh đề thường mang nghĩa 'bởi vì'."
      },
      {
        id: "d1q7",
        q: "Customers may return any defective appliance within 30 days, ______ they present the original receipt.",
        vi: "Khách hàng có thể trả lại bất kỳ thiết bị lỗi nào trong vòng 30 ngày, miễn là họ xuất trình hóa đơn gốc.",
        options: ["(A) provided that (miễn là)", "(B) unless (trừ khi)", "(C) in case of (trong trường hợp + danh từ)", "(D) even though (mặc dù)"],
        ans: 0,
        collocation: "provided that + S + V (miễn là / với điều kiện là)",
        explain: "'provided that' = 'if' / 'as long as', nối mệnh đề điều kiện để được đổi trả hàng."
      },
      {
        id: "d1q8",
        q: "The board of directors expressed their deep ______ to Mr. Sato for twenty years of dedicated service.",
        vi: "Hội đồng quản trị đã bày tỏ sự trân trọng sâu sắc tới ông Sato vì hai mươi năm cống hiến tận tụy.",
        options: ["(A) appreciate (trân trọng - động từ)", "(B) appreciative (biết ơn - tính từ)", "(C) appreciation (sự trân trọng / biết ơn)", "(D) appreciatively (một cách trân trọng)"],
        ans: 2,
        collocation: "express appreciation to sb (bày tỏ sự trân trọng tới ai)",
        explain: "Sau tính từ 'deep' cần một Danh từ -> appreciation."
      },
      {
        id: "d1q9",
        q: "______ the renovation of the main lobby is complete, visitors must enter through the side entrance on Oak Street.",
        vi: "Cho đến khi việc cải tạo sảnh chính hoàn tất, khách tham quan phải đi vào qua lối cửa phụ trên phố Oak.",
        options: ["(A) During (trong suốt + danh từ)", "(B) Until (cho đến khi + mệnh đề)", "(C) While (trong khi)", "(D) Upon (ngay khi + V-ing/danh từ)"],
        ans: 1,
        collocation: "Until + S + V (Cho đến khi...)",
        explain: "Phía sau là mệnh đề ('the renovation... is complete'). 'During' và 'Upon' là giới từ không đi với mệnh đề; hợp nghĩa nhất là 'Until'."
      },
      {
        id: "d1q10",
        q: "Each department manager is responsible for ______ the quarterly budget proposal before Tuesday.",
        vi: "Mỗi trưởng phòng chịu trách nhiệm hoàn tất đề xuất ngân sách hàng quý trước Thứ Ba.",
        options: ["(A) finalize (hoàn tất - nguyên mẫu)", "(B) finalized (đã hoàn tất)", "(C) finalizing (việc hoàn tất - V-ing)", "(D) finality (tính dứt khoát)"],
        ans: 2,
        collocation: "be responsible for + V-ing (chịu trách nhiệm làm gì)",
        explain: "Sau giới từ 'for' và trước tân ngữ 'the quarterly budget proposal' ta cần dùng Danh động từ (V-ing)."
      }
    ],
    passages: [
      {
        badge: "Part 6 • Internal Memo (Song ngữ từng câu)",
        title: "Đoạn 1: Thông báo chuyển đổi phần mềm nội bộ",
        tip: "Mỗi câu tiếng Anh đều có dòng nghĩa tiếng Việt ngay bên dưới để chị vừa chép tay vừa thấm nghĩa và cấu trúc.",
        bilingualPairs: [
          {
            en: "Starting on January 4, / <sv>our department</sv> / <sv>will transition</sv> / to the CloudDesk 3.0 customer support platform.",
            vi: "Bắt đầu từ ngày 4 tháng 1, phòng ban của chúng ta sẽ chuyển đổi sang nền tảng hỗ trợ khách hàng CloudDesk 3.0."
          },
          {
            en: "<sv>This upgraded system</sv> / <sv>is designed</sv> / to merge phone calls, live chats, and e-mail inquiries / into a single screen, / allowing you to resolve client issues / <hl data-vi='hiệu quả hơn nhiều'>much more efficiently</hl>.",
            vi: "Hệ thống nâng cấp này được thiết kế để gộp các cuộc gọi điện thoại, trò chuyện trực tuyến và yêu cầu qua email vào một màn hình duy nhất, giúp bạn giải quyết vấn đề của khách hàng hiệu quả hơn nhiều."
          },
          {
            en: "To prepare for this change, / <sv>three training workshops</sv> / <sv>will be held</sv> / next week. / <sv>Attendance</sv> / <sv>is</sv> <hl data-vi='bắt buộc (= required)'>mandatory</hl> / for all full-time and part-time representatives.",
            vi: "Để chuẩn bị cho sự thay đổi này, ba buổi hội thảo tập huấn sẽ được tổ chức vào tuần tới. Việc tham dự là bắt buộc đối với tất cả nhân viên toàn thời gian và bán thời gian."
          },
          {
            en: "Please visit the internal portal / by December 20 / to select a time slot / that best fits your work schedule.",
            vi: "Vui lòng truy cập cổng thông tin nội bộ trước ngày 20 tháng 12 để chọn một khung giờ phù hợp nhất với lịch làm việc của bạn."
          },
          {
            en: "<hl data-vi='Nếu bạn không thể tham dự'>If you are unable to attend</hl> any of the sessions, / please contact your team supervisor immediately / so <hl data-vi='sự sắp xếp thay thế'>alternative arrangements</hl> can be made.",
            vi: "Nếu bạn không thể tham dự bất kỳ buổi nào, vui lòng liên hệ ngay với giám sát nhóm để các phương án sắp xếp thay thế được thực hiện."
          }
        ]
      },
      {
        badge: "Part 6 • Customer E-mail (Song ngữ từng câu)",
        title: "Đoạn 2: Email xử lý đơn hàng tạm hết hàng",
        tip: "Chú ý cặp chuyển ý 'However, if you prefer not to wait...' – vị trí đề thi Part 7 rất hay hỏi quyền lợi khách hàng.",
        bilingualPairs: [
          {
            en: "Thank you / for your recent purchase / from Verde Gardens. / <sv>We</sv> / <sv>regret to inform</sv> you / that the ceramic planter you ordered / is <hl data-vi='tạm thời hết hàng (= currently unavailable)'>temporarily out of stock</hl> / due to an <hl data-vi='nhu cầu dịp lễ tăng đột biến'>unexpected surge in holiday demand</hl>.",
            vi: "Cảm ơn bạn vì đơn hàng gần đây tại Verde Gardens. Chúng tôi rất tiếc phải thông báo với bạn rằng mẫu chậu gốm bạn đặt hiện tạm thời hết hàng do nhu cầu dịp lễ tăng vọt ngoài dự kiến."
          },
          {
            en: "<sv>We</sv> / <sv>expect</sv> a new shipment / to arrive at our warehouse / on December 23, / and <sv>your item</sv> / <sv>will be dispatched</sv> / via express delivery / <hl data-vi='hoàn toàn miễn phí phụ thu (= free of charge)'>at no additional cost</hl> to you.",
            vi: "Chúng tôi dự kiến một lô hàng mới sẽ về tới kho vào ngày 23 tháng 12, và sản phẩm của bạn sẽ được gửi đi qua chuyển phát nhanh mà không tính thêm bất kỳ chi phí nào cho bạn."
          },
          {
            en: "<hl data-vi='Tuy nhiên (từ nối đảo chiều)'>However</hl>, / if you prefer not to wait, / <sv>you</sv> / <sv>may cancel</sv> this item / for a <hl data-vi='hoàn tiền 100%'>full refund</hl> / or <sv>exchange</sv> it / for another planter <hl data-vi='có giá trị tương đương'>of equal value</hl> / on our website.",
            vi: "Tuy nhiên, nếu bạn không muốn chờ đợi, bạn có thể hủy sản phẩm này để được hoàn tiền toàn bộ hoặc đổi sang một mẫu chậu cây khác có giá trị tương đương trên trang web của chúng tôi."
          },
          {
            en: "Simply reply to this e-mail / with your preference / by December 19. / <sv>We</sv> / sincerely <sv>apologize</sv> / for any inconvenience / this delay may cause / and <sv>appreciate</sv> your patience.",
            vi: "Chỉ cần phản hồi lại email này kèm lựa chọn của bạn trước ngày 19 tháng 12. Chúng tôi chân thành xin lỗi vì bất kỳ sự bất tiện nào mà sự chậm trễ này có thể gây ra và trân trọng sự kiên nhẫn của bạn."
          }
        ]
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
    focusPoint: "Phân biệt Chủ động - Bị động & chép song ngữ thông báo thay đổi quy định làm việc từ xa + thư mời tiệc tri ân.",
    part5: [
      {
        id: "d2q1",
        q: "Over the past three years, Korva Tech ______ four regional branches across Southeast Asia.",
        vi: "Trong suốt ba năm qua, Korva Tech đã mở bốn chi nhánh khu vực trên khắp Đông Nam Á.",
        options: ["(A) opens (mở - hiện tại đơn)", "(B) opened (đã mở - quá khứ đơn)", "(C) has opened (đã mở - hiện tại hoàn thành)", "(D) will open (sẽ mở)"],
        ans: 2,
        collocation: "Over the past + khoảng thời gian -> Hiện tại hoàn thành",
        explain: "Dấu hiệu vàng: 'Over the past/last + số năm' luôn chia thì Hiện tại hoàn thành (has/have + V3/ed)."
      },
      {
        id: "d2q2",
        q: "Complimentary refreshments ______ in the main foyer fifteen minutes before the seminar begins.",
        vi: "Đồ ăn thức uống nhẹ miễn phí sẽ được phục vụ tại tiền sảnh chính mười lăm phút trước khi hội thảo bắt đầu.",
        options: ["(A) will serve (sẽ phục vụ - chủ động)", "(B) will be served (sẽ được phục vụ - bị động)", "(C) are serving (đang phục vụ)", "(D) have served (đã phục vụ)"],
        ans: 1,
        collocation: "complimentary refreshments (đồ ăn nhẹ miễn phí)",
        explain: "Chủ ngữ là vật ('refreshments') và phía sau không có tân ngữ mà là cụm giới từ 'in the main foyer' -> chia Bị động: will be served."
      },
      {
        id: "d2q3",
        q: "By the time the chief financial officer arrives tomorrow, the audit team ______ reviewing all tax records.",
        vi: "Trước thời điểm giám đốc tài chính đến vào ngày mai, đội kiểm toán sẽ đã hoàn tất việc rà soát toàn bộ hồ sơ thuế.",
        options: ["(A) finishes", "(B) finished", "(C) will have finished (sẽ đã hoàn tất)", "(D) had finished"],
        ans: 2,
        collocation: "By the time + Hiện tại đơn, S + will have V3/ed",
        explain: "Cấu trúc Tương lai hoàn thành kinh điển của ETS: 'By the time + S + V(hiện tại), S + will have + V3/ed'."
      },
      {
        id: "d2q4",
        q: "All confidential client contracts must be stored securely ______ the locked filing cabinets.",
        vi: "Tất cả các hợp đồng bảo mật của khách hàng phải được lưu trữ an toàn bên trong các tủ hồ sơ có khóa.",
        options: ["(A) inside (bên trong)", "(B) among (giữa nhiều cái)", "(C) onto (lên trên bề mặt)", "(D) throughout (xuyên suốt)"],
        ans: 0,
        collocation: "store securely inside... (lưu trữ an toàn bên trong...)",
        explain: "Hợp nghĩa không gian: cất giữ bên trong tủ hồ sơ có khóa (inside the locked filing cabinets)."
      },
      {
        id: "d2q5",
        q: "Reimbursements for business meals are processed promptly ______ itemized receipts are attached.",
        vi: "Các khoản hoàn tiền cho bữa ăn công tác được xử lý nhanh chóng ngay khi hóa đơn chi tiết được đính kèm.",
        options: ["(A) once (một khi / ngay khi)", "(B) whereas (trong khi đó)", "(C) despite (mặc dù + danh từ)", "(D) unless (trừ khi)"],
        ans: 0,
        collocation: "once + S + V (ngay khi / một khi hóa đơn chi tiết được đính kèm)",
        explain: "'once' làm liên từ nối mệnh đề mang nghĩa 'một khi / ngay sau khi'."
      },
      {
        id: "d2q6",
        q: "The newly renovated conference center can ______ up to 450 guests for corporate banquets.",
        vi: "Trung tâm hội nghị mới được tân trang có thể chứa tối đa 450 khách cho các buổi tiệc doanh nghiệp.",
        options: ["(A) accommodate (chứa được / đáp ứng)", "(B) accommodation (chỗ ở)", "(C) accommodating (sẵn lòng giúp đỡ)", "(D) accommodated (đã chứa)"],
        ans: 0,
        collocation: "accommodate up to... guests (có sức chứa lên tới... khách)",
        explain: "Sau động từ khuyết thiếu 'can' dùng động từ nguyên mẫu 'accommodate' (chứa được / đáp ứng được)."
      },
      {
        id: "d2q7",
        q: "Employees are reminded to turn off all office lighting and air-conditioning ______ leaving the building.",
        vi: "Nhân viên được nhắc nhở tắt toàn bộ đèn văn phòng và điều hòa khi rời khỏi tòa nhà.",
        options: ["(A) upon (ngay khi)", "(B) during (trong suốt)", "(C) within (trong vòng)", "(D) toward (hướng về)"],
        ans: 0,
        collocation: "upon + V-ing / N (ngay khi làm gì = on + V-ing)",
        explain: "'upon leaving' = 'when leaving' (khi rời khỏi tòa nhà)."
      },
      {
        id: "d2q8",
        q: "A revised project timeline ______ to all stakeholders yesterday afternoon.",
        vi: "Một bản tiến độ dự án đã chỉnh sửa đã được gửi tới tất cả các bên liên quan vào chiều hôm qua.",
        options: ["(A) distributed", "(B) was distributed (đã được phân phát)", "(C) is distributing", "(D) will distribute"],
        ans: 1,
        collocation: "distribute to all stakeholders (phân phát/gửi tới các bên liên quan)",
        explain: "Có 'yesterday afternoon' (quá khứ) + chủ ngữ 'timeline' không có tân ngữ -> bị động quá khứ đơn 'was distributed'."
      },
      {
        id: "d2q9",
        q: "Subscriptions to the trade magazine are renewed automatically ______ canceled at least seven days before billing.",
        vi: "Gói đăng ký tạp chí chuyên ngành được gia hạn tự động trừ khi bị hủy ít nhất bảy ngày trước kỳ thanh toán.",
        options: ["(A) unless (trừ khi)", "(B) whether (liệu rằng)", "(C) so that (để mà)", "(D) besides (ngoài ra)"],
        ans: 0,
        collocation: "unless + V3/ed (trừ khi được hủy...)",
        explain: "Mệnh đề rút gọn đồng chủ ngữ sau 'unless' (= unless they are canceled: trừ khi bị hủy)."
      },
      {
        id: "d2q10",
        q: "In ______ with city fire regulations, hallways must remain clear of storage boxes at all times.",
        vi: "Để tuân thủ quy định phòng cháy chữa cháy của thành phố, hành lang phải luôn thông thoáng, không để thùng hàng vào mọi lúc.",
        options: ["(A) comply (tuân thủ - động từ)", "(B) compliant (tuân theo - tính từ)", "(C) compliance (sự tuân thủ - danh từ)", "(D) complied"],
        ans: 2,
        collocation: "in compliance with (tuân thủ theo quy định)",
        explain: "Cụm giới từ cố định cực hay gặp: 'in compliance with' = 'in accordance with' (tuân theo)."
      }
    ],
    passages: [
      {
        badge: "Part 6 • Policy Update (Song ngữ từng câu)",
        title: "Đoạn 1: Thông báo cập nhật chính sách làm việc từ xa",
        tip: "Gạch chân các mốc thời gian có hiệu lực (Effective February 1) – đây luôn là đáp án cho câu hỏi 'When'.",
        bilingualPairs: [
          {
            en: "<hl data-vi='Có hiệu lực từ ngày 1/2'>Effective February 1</hl>, / <sv>Harborview Logistics</sv> / <sv>will implement</sv> / an updated remote-work policy / for administrative personnel.",
            vi: "Có hiệu lực từ ngày 1 tháng 2, Harborview Logistics sẽ áp dụng chính sách làm việc từ xa cập nhật dành cho nhân sự hành chính."
          },
          {
            en: "Under the new guidelines, / <sv>eligible staff members</sv> / <sv>may work</sv> from home / up to two days per week, / <hl data-vi='miễn là họ duy trì...'>provided that they maintain</hl> regular communication / with their team leads.",
            vi: "Theo các hướng dẫn mới, những nhân viên đủ điều kiện có thể làm việc tại nhà tối đa hai ngày mỗi tuần, miễn là họ duy trì liên lạc thường xuyên với trưởng nhóm của mình."
          },
          {
            en: "To apply for a hybrid schedule, / <sv>employees</sv> / <sv>must submit</sv> / a formal request form / through the HR portal / <hl data-vi='ít nhất hai tuần trước đó'>at least two weeks in advance</hl>.",
            vi: "Để đăng ký lịch làm việc kết hợp (vừa ở nhà vừa lên công ty), nhân viên phải nộp mẫu đơn yêu cầu chính thức qua cổng thông tin Nhân sự trước ít nhất hai tuần."
          },
          {
            en: "<hl data-vi='Xin lưu ý rằng'>Please note that</hl> / <sv>on-site presence</sv> / <sv>remains required</sv> / on Mondays / for departmental planning meetings.",
            vi: "Xin lưu ý rằng việc có mặt trực tiếp tại văn phòng vẫn là bắt buộc vào các ngày Thứ Hai để tham gia cuộc họp lập kế hoạch của phòng ban."
          }
        ]
      },
      {
        badge: "Part 6 • Event Invitation (Song ngữ từng câu)",
        title: "Đoạn 2: Thư mời Tiệc tối Tri ân Khách hàng thường niên",
        tip: "Chú ý cụm 'seating is limited' và hạn chót 'no later than...' để bắt bài câu hỏi hành động người nhận cần làm.",
        bilingualPairs: [
          {
            en: "<sv>You</sv> / <sv>are cordially invited</sv> / to attend the tenth annual Client Appreciation Banquet / hosted by Sterling Financial Group / on Thursday, March 18, / at the Grand Ballroom of the Sapphire Hotel.",
            vi: "Bạn được trân trọng kính mời tham dự Tiệc tối Tri ân Khách hàng thường niên lần thứ mười do Tập đoàn Tài chính Sterling tổ chức vào Thứ Năm, ngày 18 tháng 3, tại Phòng Khánh tiết Lớn của Khách sạn Sapphire."
          },
          {
            en: "<sv>The evening</sv> / <sv>will commence</sv> / at 6:30 P.M. / with a networking reception, / <hl data-vi='tiếp nối bởi...'>followed by</hl> dinner and a keynote address / on emerging market trends.",
            vi: "Buổi tối sẽ bắt đầu lúc 6:30 chiều với tiệc đón khách giao lưu, tiếp nối bởi bữa tối và bài diễn thuyết chính về các xu hướng thị trường mới nổi."
          },
          {
            en: "Because <hl data-vi='số lượng chỗ ngồi có hạn'>seating is limited</hl>, / <sv>we</sv> kindly <sv>ask</sv> / that you <hl data-vi='xác nhận tham dự'>confirm your attendance</hl> / no later than March 5.",
            vi: "Bởi vì số lượng chỗ ngồi có hạn, chúng tôi trân trọng đề nghị bạn xác nhận việc tham dự muộn nhất là ngày 5 tháng 3."
          },
          {
            en: "<sv>Complimentary valet parking</sv> / <sv>will be available</sv> / at the West Entrance / upon presentation of your printed invitation.",
            vi: "Dịch vụ đỗ xe hộ miễn phí sẽ có sẵn tại Cổng phía Tây khi bạn xuất trình tấm thiệp mời bản in của mình."
          }
        ]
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
    focusPoint: "Nhìn xuyên qua mệnh đề rút gọn V-ing / V-ed để tóm ngay Chủ ngữ - Động từ chính kèm nghĩa song ngữ.",
    part5: [
      {
        id: "d3q1",
        q: "The orientation packet ______ to new hires contains detailed instructions on health insurance enrollment.",
        vi: "Bộ tài liệu định hướng được phát cho các nhân viên mới có chứa hướng dẫn chi tiết về việc đăng ký bảo hiểm y tế.",
        options: ["(A) distribute (phân phát)", "(B) distributing (đang phát - chủ động)", "(C) distributed (được phát - rút gọn bị động)", "(D) distribution (sự phân phối)"],
        ans: 2,
        collocation: "Rút gọn MĐQH bị động (which was distributed -> distributed)",
        explain: "Động từ chính của câu là 'contains'. Chỗ trống cần phân từ rút gọn mệnh đề quan hệ: gói tài liệu 'được phát' cho nhân viên mới -> dùng V3/ed (distributed)."
      },
      {
        id: "d3q2",
        q: "Passengers ______ to board Flight 408 to Tokyo should proceed immediately to Gate B12.",
        vi: "Những hành khách đang chờ lên Chuyến bay 408 đi Tokyo nên di chuyển ngay lập tức ra Cổng B12.",
        options: ["(A) wait", "(B) waiting (đang chờ - rút gọn chủ động)", "(C) waited", "(D) are waiting"],
        ans: 1,
        collocation: "Rút gọn MĐQH chủ động (who are waiting -> waiting)",
        explain: "Động từ chính là 'should proceed'. Hành khách 'đang chờ' lên máy bay là chủ động -> dùng V-ing (waiting)."
      },
      {
        id: "d3q3",
        q: "Chef Marco Bellini, ______ cookbook won a national culinary award, will open a bistro in Portland.",
        vi: "Đầu bếp Marco Bellini, người mà cuốn sách dạy nấu ăn của ông đã giành giải thưởng ẩm thực quốc gia, sẽ mở một nhà hàng nhỏ tại Portland.",
        options: ["(A) who (người mà + động từ)", "(B) whom (người mà + S + V)", "(C) whose (của người mà + danh từ)", "(D) which (cái mà)"],
        ans: 2,
        collocation: "Danh từ chỉ người + whose + Danh từ (cuốn sách CỦA ông ấy)",
        explain: "Trước chỗ trống là tên người, ngay sau chỗ trống là danh từ không có mạo từ ('cookbook') -> luôn điền đại từ sở hữu quan hệ 'whose'."
      },
      {
        id: "d3q4",
        q: "All warranty claims must be accompanied ______ proof of purchase from an authorized retailer.",
        vi: "Tất cả các yêu cầu bảo hành phải đi kèm với bằng chứng mua hàng từ một đại lý bán lẻ ủy quyền.",
        options: ["(A) by (đi kèm với)", "(B) with", "(C) for", "(D) from"],
        ans: 0,
        collocation: "be accompanied by (đi kèm với / kèm theo bằng chứng mua hàng)",
        explain: "Trong văn viết trang trọng TOEIC: 'be accompanied by something' = được gửi kèm theo cái gì."
      },
      {
        id: "d3q5",
        q: "The municipal library offers free wireless Internet access to anyone ______ holds a valid resident card.",
        vi: "Thư viện thành phố cung cấp truy cập Internet không dây miễn phí cho bất kỳ ai sở hữu thẻ cư dân hợp lệ.",
        options: ["(A) who (người mà)", "(B) whom", "(C) which", "(D) what"],
        ans: 0,
        collocation: "anyone who + V số ít (bất kỳ ai người mà...)",
        explain: "Bổ nghĩa cho đại từ chỉ người 'anyone' và đóng vai trò chủ ngữ cho động từ 'holds' -> dùng 'who'."
      },
      {
        id: "d3q6",
        q: "______ from durable stainless steel, the insulated travel mug keeps beverages hot for twelve hours.",
        vi: "Được chế tác từ thép không gỉ bền bỉ, chiếc cốc du lịch giữ nhiệt giúp đồ uống nóng suốt mười hai tiếng.",
        options: ["(A) Craft", "(B) Crafting", "(C) Crafted (Được chế tác - V3/ed)", "(D) Crafts"],
        ans: 2,
        collocation: "Crafted from... (Được chế tác từ...)",
        explain: "Rút gọn mệnh đề trạng ngữ đồng chủ ngữ ('the insulated travel mug' là vật, 'được chế tác' -> V3/ed đứng đầu câu: Crafted)."
      },
      {
        id: "d3q7",
        q: "Tenants are asked not to leave bicycles in areas ______ they might block emergency exits.",
        vi: "Khách thuê nhà được yêu cầu không để xe đạp tại những khu vực nơi chúng có thể chắn lối thoát hiểm khẩn cấp.",
        options: ["(A) which", "(B) where (nơi mà + mệnh đề đầy đủ)", "(C) when", "(D) whose"],
        ans: 1,
        collocation: "areas where + S + V hoàn chỉnh (những khu vực nơi mà...)",
        explain: "Sau chỗ trống là mệnh đề đầy đủ S + V + O ('they might block emergency exits'), bổ nghĩa cho nơi chốn 'areas' -> dùng 'where'."
      },
      {
        id: "d3q8",
        q: "The marketing team selected a packaging design that appeals ______ environmentally conscious consumers.",
        vi: "Đội ngũ tiếp thị đã chọn một thiết kế bao bì thu hút những người tiêu dùng có ý thức bảo vệ môi trường.",
        options: ["(A) to (thu hút ai: appeal to)", "(B) at", "(C) on", "(D) with"],
        ans: 0,
        collocation: "appeal to consumers (thu hút / hấp dẫn người tiêu dùng)",
        explain: "Động từ 'appeal' luôn đi với giới từ 'to' khi mang nghĩa thu hút đối tượng nào đó."
      }
    ],
    passages: [
      {
        badge: "Part 7 • Store Advertisement (Song ngữ từng câu)",
        title: "Đoạn 1: Quảng cáo Khai trương Cửa hàng Nội thất",
        tip: "Đọc kỹ các điều kiện ngoại lệ (excluding clearance merchandise) – 90% câu hỏi NOT TRUE nằm ở đây!",
        bilingualPairs: [
          {
            en: "Celebrate the grand opening / of Oakridge Home Furnishings / at our newest showroom / on Elm Boulevard / this Saturday and Sunday!",
            vi: "Hãy cùng chào đón lễ khai trương của Nội thất Oakridge tại phòng trưng bày mới nhất của chúng tôi trên Đại lộ Elm vào Thứ Bảy và Chủ Nhật tuần này!"
          },
          {
            en: "<sv>Shoppers</sv> / <hl data-vi='Rút gọn MĐQH: những người ghé thăm'>visiting the store</hl> during opening weekend / <sv>will receive</sv> / an instant <hl data-vi='giảm giá 20%'>20 percent discount</hl> / on all regular-priced dining tables, sofas, and lighting fixtures.",
            vi: "Khách mua sắm ghé thăm cửa hàng trong dịp cuối tuần khai trương sẽ nhận được mức giảm giá ngay 20% cho tất cả bàn ăn, ghế sofa và thiết bị chiếu sáng bán đúng giá niêm yết."
          },
          {
            en: "<hl data-vi='Ngoài ra'>In addition</hl>, / <sv>the first fifty customers</sv> each morning / <sv>will be given</sv> / a complimentary $25 gift voucher / redeemable on future purchases.",
            vi: "Ngoài ra, năm mươi khách hàng đầu tiên mỗi buổi sáng sẽ được tặng một phiếu quà tặng miễn phí trị giá 25 đô la có thể dùng cho các lần mua sắm sau."
          },
          {
            en: "Please note that <sv>free home delivery</sv> / <sv>is offered</sv> / only on orders <hl data-vi='vượt quá / trên 500 đô'>exceeding $500</hl>, / <hl data-vi='không bao gồm hàng thanh lý'>excluding clearance merchandise</hl>.",
            vi: "Xin lưu ý rằng dịch vụ giao hàng tận nhà miễn phí chỉ được áp dụng cho các đơn hàng vượt quá 500 đô la, không bao gồm các mặt hàng xả kho thanh lý."
          }
        ]
      },
      {
        badge: "Part 7 • Building Notice (Song ngữ từng câu)",
        title: "Đoạn 2: Thông báo Bảo trì Thang máy Tòa nhà Văn phòng",
        tip: "Luyện tách cụm phân từ V-ed đứng sau danh từ: 'tenants located on floors two through five'.",
        bilingualPairs: [
          {
            en: "<sv>Routine maintenance</sv> / <sv>will be performed</sv> / on the freight and passenger elevators / in the North Tower / on Saturday, January 14, / between 7:00 A.M. and 3:00 P.M.",
            vi: "Công tác bảo trì định kỳ sẽ được tiến hành đối với thang tải hàng và thang chở khách tại Tháp Bắc vào Thứ Bảy, ngày 14 tháng 1, trong khung giờ từ 7:00 sáng đến 3:00 chiều."
          },
          {
            en: "During this period, / <sv>only one elevator</sv> / <sv>will remain operational</sv>, / so <sv>longer wait times</sv> / <sv>should be expected</sv>.",
            vi: "Trong khoảng thời gian này, sẽ chỉ có duy nhất một thang máy duy trì hoạt động, vì vậy thời gian chờ thang lâu hơn là điều khó tránh khỏi."
          },
          {
            en: "<sv>Tenants</sv> / <hl data-vi='có văn phòng đặt tại tầng 2 đến tầng 5'>located on floors two through five</hl> / <sv>are encouraged</sv> / to use the central stairwell / whenever possible.",
            vi: "Các khách thuê văn phòng tọa lạc từ tầng hai đến tầng năm được khuyến khích sử dụng cầu thang bộ trung tâm bất cứ khi nào có thể."
          },
          {
            en: "<sv>Companies</sv> / <hl data-vi='có lịch nhận hàng cồng kềnh'>scheduled to receive bulky deliveries</hl> on Saturday / <sv>must contact</sv> the security desk / by Thursday afternoon / to reserve access to the loading dock.",
            vi: "Các công ty có lịch nhận các kiện hàng cồng kềnh vào Thứ Bảy bắt buộc phải liên hệ với quầy an ninh trước chiều Thứ Năm để đặt trước quyền sử dụng khu vực bốc dỡ hàng."
          }
        ]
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
    focusPoint: "Nhận diện ngay đảo ngữ câu điều kiện (Should / Were / Had) ở đầu câu & đọc hiểu song ngữ Email dịch vụ khách hàng.",
    part5: [
      {
        id: "d4q1",
        q: "______ you have any further questions regarding your mortgage application, please call our toll-free hotline.",
        vi: "Nếu bạn có bất kỳ câu hỏi nào thêm liên quan đến hồ sơ vay thế chấp của mình, vui lòng gọi đến đường dây nóng miễn cước của chúng tôi.",
        options: ["(A) Should (Nếu - đảo ngữ ĐK loại 1)", "(B) Were (Đảo ngữ ĐK loại 2)", "(C) Had (Đảo ngữ ĐK loại 3)", "(D) Unless (Trừ khi)"],
        ans: 0,
        collocation: "Should + S + V nguyên mẫu (= If you have...)",
        explain: "Đảo ngữ câu điều kiện loại 1 cực phổ biến ở cuối mọi Email TOEIC: 'Should you have / need...' = 'If you should have / need...'."
      },
      {
        id: "d4q2",
        q: "The upgraded laser printer operates ______ more quietly than the previous model in our copy room.",
        vi: "Chiếc máy in laser nâng cấp vận hành êm hơn nhiều so với mẫu máy trước đây trong phòng in ấn của chúng ta.",
        options: ["(A) many", "(B) very (không đi trước so sánh hơn)", "(C) much (nhấn mạnh so sánh hơn: hơn nhiều)", "(D) as"],
        ans: 2,
        collocation: "much / far / even / significantly + so sánh hơn",
        explain: "Để nhấn mạnh trước so sánh hơn ('more quietly'), ta dùng 'much / far / even' (không bao giờ dùng 'very' trước so sánh hơn)."
      },
      {
        id: "d4q3",
        q: "______ the supplier notified us of the raw material shortage earlier, we would have adjusted our production schedule.",
        vi: "Giá như nhà cung cấp thông báo cho chúng ta về tình trạng thiếu hụt nguyên liệu thô sớm hơn, chúng ta đã điều chỉnh lịch trình sản xuất rồi.",
        options: ["(A) Should", "(B) Had (Giá như đã - đảo ngữ ĐK loại 3)", "(C) Were", "(D) If"],
        ans: 1,
        collocation: "Had + S + V3/ed, S + would have V3/ed (Đảo ngữ ĐK loại 3)",
        explain: "Vế sau có 'would have adjusted' + vế đầu có V3/ed 'notified' mà không có 'if' -> Đảo ngữ điều kiện loại 3 dùng 'Had'."
      },
      {
        id: "d4q4",
        q: "Of all the proposals submitted for the waterfront park, Studio Arclight's blueprint was the ______ innovative.",
        vi: "Trong tất cả các đề xuất được nộp cho dự án công viên ven sông, bản thiết kế của Studio Arclight là sáng tạo nhất.",
        options: ["(A) more (hơn)", "(B) most (nhất: the most innovative)", "(C) much", "(D) mostly (chủ yếu)"],
        ans: 1,
        collocation: "Of all the + N số nhiều -> the most + adj (So sánh nhất)",
        explain: "Dấu hiệu 'Of all the proposals' (trong tất cả các đề xuất) + mạo từ 'the' -> dùng so sánh nhất 'the most innovative'."
      },
      {
        id: "d4q5",
        q: "To ensure timely delivery during peak season, orders must be placed ______ noon on Wednesday.",
        vi: "Để đảm bảo giao hàng đúng hạn trong mùa cao điểm, các đơn hàng phải được đặt trước 12 giờ trưa Thứ Tư.",
        options: ["(A) by (trước / muộn nhất là)", "(B) until (kéo dài cho đến)", "(C) since (kể từ khi)", "(D) while (trong khi)"],
        ans: 0,
        collocation: "by + mốc thời gian (trước / muộn nhất là...)",
        explain: "'by noon' = hoàn thành động tác đặt hàng trước 12h trưa ('until' dùng cho hành động kéo dài liên tục)."
      },
      {
        id: "d4q6",
        q: "Our technician will inspect the malfunctioning air-conditioning unit ______ twenty-four hours of your service request.",
        vi: "Kỹ thuật viên của chúng tôi sẽ kiểm tra chiếc điều hòa bị trục trặc trong vòng hai mươi bốn giờ kể từ lúc bạn gửi yêu cầu dịch vụ.",
        options: ["(A) within (trong vòng)", "(B) between (giữa hai mốc)", "(C) among (trong số)", "(D) along (dọc theo)"],
        ans: 0,
        collocation: "within + khoảng thời gian (trong vòng 24 giờ)",
        explain: "'within twenty-four hours' = trong vòng 24 tiếng kể từ khi yêu cầu."
      }
    ],
    passages: [
      {
        badge: "Part 7 • Service Complaint E-mail (Song ngữ từng câu)",
        title: "Đoạn 1: Email phản ánh lỗi hóa đơn đặt phòng hội nghị",
        tip: "Bố cục vàng của Email TOEIC: Câu 1 nêu mục đích viết thư -> Đoạn giữa nêu sự sai lệch số liệu -> Đoạn cuối nêu yêu cầu cụ thể.",
        bilingualPairs: [
          {
            en: "<sv>I</sv> / <sv>am writing</sv> / regarding the final invoice (#HB-904) / for the corporate leadership retreat / that <sv>our company</sv> / <sv>held</sv> at Bayside Resort / on November 12.",
            vi: "Tôi viết thư này liên quan đến hóa đơn thanh toán cuối cùng (mã #HB-904) cho kỳ họp mặt lãnh đạo doanh nghiệp mà công ty chúng tôi đã tổ chức tại Khu nghỉ dưỡng Bayside vào ngày 12 tháng 11."
          },
          {
            en: "While <sv>our attendees</sv> / <sv>were thoroughly impressed</sv> / with the conference facilities and catering quality, / <sv>I</sv> / <sv>noticed</sv> a <hl data-vi='sự sai lệch / không khớp số liệu'>billing discrepancy</hl> / on the statement sent yesterday.",
            vi: "Mặc dù những người tham dự của chúng tôi hết sức ấn tượng với cơ sở vật chất phòng hội nghị và chất lượng tiệc phục vụ, tôi nhận thấy một khoản sai lệch thanh toán trên bảng kê gửi ngày hôm qua."
          },
          {
            en: "Specifically, / <sv>we</sv> / <sv>were charged</sv> $350 / for audiovisual equipment rental, / even though <hl data-vi='hợp đồng đã ký của chúng tôi quy định rõ'>our signed contract clearly states</hl> / that projector and microphone use / would be included in the corporate package.",
            vi: "Cụ thể là chúng tôi đã bị tính phí 350 đô la cho việc thuê thiết bị nghe nhìn, mặc dù hợp đồng đã ký của chúng tôi quy định rất rõ rằng việc sử dụng máy chiếu và micro đã bao gồm sẵn trong gói doanh nghiệp."
          },
          {
            en: "<hl data-vi='Nếu bạn cần (= If you need)'>Should you require</hl> a copy of the original agreement, / <sv>I</sv> / <sv>have attached</sv> it / to this message. / Please issue an <hl data-vi='hóa đơn đã điều chỉnh'>adjusted statement</hl> / at your earliest convenience.",
            vi: "Nếu bạn cần một bản sao của thỏa thuận gốc, tôi đã đính kèm nó vào email này. Vui lòng xuất lại bảng kê hóa đơn đã điều chỉnh trong thời gian sớm nhất thuận tiện cho bạn."
          }
        ]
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
    focusPoint: "Cách chép tay tách cụm đồng vị ngữ (Appositives) nằm giữa hai dấu phẩy kèm bản dịch song ngữ chuẩn xác.",
    part5: [
      {
        id: "d5q1",
        q: "Following the merger with Solis Energy, Windstream Corp. expects to double its manufacturing ______ within two years.",
        vi: "Sau thương vụ sáp nhập với Solis Energy, Tập đoàn Windstream dự kiến sẽ tăng gấp đôi công suất sản xuất trong vòng hai năm.",
        options: ["(A) capable (có khả năng)", "(B) capacity (công suất / sức chứa)", "(C) capacious (rộng rãi)", "(D) capably (một cách năng lực)"],
        ans: 1,
        collocation: "manufacturing capacity (công suất / năng lực sản xuất)",
        explain: "Cụm danh từ kinh tế cốt lõi trong bài báo TOEIC: 'manufacturing / production capacity' (công suất sản xuất)."
      },
      {
        id: "d5q2",
        q: "The city council unanimously ______ the proposal to expand the downtown pedestrian zone.",
        vi: "Hội đồng thành phố đã nhất trí thông qua đề xuất mở rộng khu phố đi bộ ở trung tâm.",
        options: ["(A) approved (đã thông qua - động từ)", "(B) approval (sự phê duyệt - danh từ)", "(C) approving", "(D) approvingly"],
        ans: 0,
        collocation: "unanimously approve (nhất trí thông qua)",
        explain: "Câu chưa có động từ chính chia thì (sau chủ ngữ 'The city council' và trạng từ 'unanimously') -> điền động từ quá khứ 'approved'."
      },
      {
        id: "d5q3",
        q: "______ rising shipping costs, Velvet Roasters has decided not to increase its retail coffee prices this year.",
        vi: "Bất chấp chi phí vận chuyển đang leo thang, Velvet Roasters đã quyết định không tăng giá bán lẻ cà phê trong năm nay.",
        options: ["(A) Even though (+ mệnh đề)", "(B) Notwithstanding (Bất chấp + cụm danh từ)", "(C) Whereas (+ mệnh đề)", "(D) So that (+ mệnh đề)"],
        ans: 1,
        collocation: "Notwithstanding + Cụm danh từ (= Despite: Bất chấp...)",
        explain: "'Notwithstanding' là giới từ nâng cao (mức 800+) bằng hệt 'Despite / In spite of', đi với cụm danh từ 'rising shipping costs'."
      },
      {
        id: "d5q4",
        q: "Ms. Alverez was hired ______ to oversee the company's transition to sustainable packaging.",
        vi: "Bà Alverez đã được tuyển dụng chuyên biệt để giám sát quá trình chuyển đổi sang bao bì bền vững của công ty.",
        options: ["(A) specific", "(B) specifics", "(C) specifically (một cách chuyên biệt / cụ thể)", "(D) specification"],
        ans: 2,
        collocation: "hired specifically to V (được tuyển dụng chuyên biệt để làm gì)",
        explain: "Trạng từ 'specifically' bổ nghĩa cho mục đích 'to oversee...'."
      },
      {
        id: "d5q5",
        q: "Revenue from international markets accounted ______ nearly forty percent of total earnings last fiscal year.",
        vi: "Doanh thu từ các thị trường quốc tế đã chiếm gần bốn mươi phần trăm tổng thu nhập trong năm tài chính vừa qua.",
        options: ["(A) for (account for: chiếm tỷ lệ)", "(B) to", "(C) with", "(D) in"],
        ans: 0,
        collocation: "account for + % (chiếm bao nhiêu phần trăm)",
        explain: "Cụm động từ thống kê tài chính: 'account for' = chiếm tỷ trọng (ngoài ra còn nghĩa là giải thích cho)."
      },
      {
        id: "d5q6",
        q: "The prototype underwent ______ testing under extreme weather conditions before entering mass production.",
        vi: "Nguyên mẫu thử nghiệm đã trải qua quá trình kiểm định khắt khe dưới các điều kiện thời tiết khắc nghiệt trước khi đưa vào sản xuất hàng loạt.",
        options: ["(A) rigor", "(B) rigorous (khắt khe / nghiêm ngặt)", "(C) rigorously", "(D) rigors"],
        ans: 1,
        collocation: "undergo rigorous testing (trải qua thử nghiệm khắt khe/nghiêm ngặt)",
        explain: "Trước danh từ 'testing' cần tính từ 'rigorous' (nghiêm ngặt, khắt khe)."
      }
    ],
    passages: [
      {
        badge: "Part 7 • Business News Article (Song ngữ từng câu)",
        title: "Bài báo: Hãng Dệt may Bền vững Mở rộng Nhà máy tại Osaka",
        tip: "Khi gặp cụm nằm giữa 2 dấu phẩy giải thích cho danh từ đứng trước, hãy gạch '/' hai đầu để không bị đứt mạch Chủ ngữ - Động từ!",
        bilingualPairs: [
          {
            en: "OSAKA (May 4) — <sv>Kuroda Textiles</sv>, / <hl data-vi='Cụm đồng vị ngữ giải thích cho Kuroda Textiles'>a leading manufacturer of recycled performance fabrics</hl>, / <sv>announced</sv> yesterday / that <sv>it</sv> / <sv>will invest</sv> $18 million / to modernize its primary production facility / on the outskirts of Osaka.",
            vi: "OSAKA (4/5) — Kuroda Textiles, một nhà sản xuất hàng đầu về các loại vải hiệu năng cao tái chế, ngày hôm qua đã công bố rằng hãng sẽ đầu tư 18 triệu đô la để hiện đại hóa cơ sở sản xuất chính ở vùng ngoại ô Osaka."
          },
          {
            en: "<sv>The expansion project</sv>, / <hl data-vi='dự kiến hoàn thành vào quý 3 năm sau'>slated for completion in the third quarter of next year</hl>, / <sv>is expected</sv> / to create approximately 120 full-time engineering and technical jobs.",
            vi: "Dự án mở rộng này, theo lịch trình dự kiến hoàn tất vào quý ba năm sau, được kỳ vọng sẽ tạo ra khoảng 120 việc làm kỹ sư và kỹ thuật viên toàn thời gian."
          },
          {
            en: "According to Chief Executive Officer Kenji Kuroda, / <sv>the upgrade</sv> / <sv>was prompted by</sv> / growing demand from European sportswear brands / seeking eco-friendly materials.",
            vi: "Theo Tổng giám đốc điều hành Kenji Kuroda, đợt nâng cấp này được thúc đẩy bởi nhu cầu ngày càng tăng từ các thương hiệu trang phục thể thao châu Âu đang tìm kiếm nguồn vật liệu thân thiện với môi trường."
          },
          {
            en: "By installing automated dyeing equipment, / <sv>the plant</sv> / <sv>will reduce</sv> its water consumption / by nearly 35 percent / while boosting annual output.",
            vi: "Bằng việc lắp đặt hệ thống thiết bị nhuộm tự động, nhà máy sẽ cắt giảm lượng nước tiêu thụ gần 35% đồng thời thúc đẩy sản lượng hàng năm."
          }
        ]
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
    focusPoint: "Đọc hiểu song ngữ các câu giao tiếp tự nhiên nơi công sở để xử lý gọn câu hỏi trích dẫn 'What does Ms. X mean...'.",
    part5: [
      {
        id: "d6q1",
        q: "Could you please look ______ the shipping figures on page 4 before we send the deck to the client?",
        vi: "Bạn có thể vui lòng xem duyệt lại các số liệu vận chuyển ở trang 4 trước khi chúng ta gửi bản thuyết trình cho khách hàng không?",
        options: ["(A) over (look over: xem duyệt lại)", "(B) into (look into: điều tra)", "(C) after (look after: chăm sóc)", "(D) away"],
        ans: 0,
        collocation: "look over (= review / check quickly: xem duyệt lại)",
        explain: "'look over' = kiểm tra/rà soát lại tài liệu; ('look into' = điều tra nguyên nhân vấn đề)."
      },
      {
        id: "d6q2",
        q: "The graphic designer submitted three logo concepts, ______ of which impressed the branding committee.",
        vi: "Nhà thiết kế đồ họa đã nộp ba ý tưởng logo, tất cả trong số đó đều gây ấn tượng với hội đồng thương hiệu.",
        options: ["(A) all (tất cả >= 3)", "(B) every (không đi trực tiếp với of)", "(C) both (chỉ dùng cho 2)", "(D) either (1 trong 2)"],
        ans: 0,
        collocation: "three concepts, all of which... (cả 3 phương án đều...)",
        explain: "Có 3 phương án ('three logo concepts') -> loại 'both' và 'either' (chỉ dùng cho 2). 'every' không đi trực tiếp với 'of which' -> chọn 'all'."
      },
      {
        id: "d6q3",
        q: "Due to road construction on Highway 9, commuters are advised to take an ______ route this morning.",
        vi: "Do công trình thi công đường bộ trên Quốc lộ 9, người đi làm được khuyên nên đi một lộ trình thay thế vào sáng nay.",
        options: ["(A) alternate (thay thế - tính từ)", "(B) alternately", "(C) alternation", "(D) alternating"],
        ans: 0,
        collocation: "take an alternate route (đi lộ trình thay thế)",
        explain: "Tính từ 'alternate' = 'alternative' đứng trước danh từ 'route' (tuyến đường thay thế)."
      },
      {
        id: "d6q4",
        q: "Mr. Choi has agreed to fill ______ for the receptionist while she attends the dental appointment.",
        vi: "Anh Choi đã đồng ý trực thay cho nhân viên lễ tân trong lúc cô ấy đi khám nha khoa theo lịch hẹn.",
        options: ["(A) in (fill in for: làm thay ca)", "(B) up (đổ đầy)", "(C) out (điền vào biểu mẫu)", "(D) off"],
        ans: 0,
        collocation: "fill in for someone (làm thay ca / trực thay cho ai)",
        explain: "Cụm động từ cực hay gặp trong chuỗi chat công sở: 'fill in for somebody' = làm thay công việc tạm thời cho ai ('fill out a form' = điền đơn)."
      },
      {
        id: "d6q5",
        q: "The catering deposit is nonrefundable ______ cancellations are made less than 48 hours prior to the event.",
        vi: "Khoản tiền đặt cọc tiệc sẽ không được hoàn lại nếu việc hủy đặt chỗ được thực hiện ít hơn 48 giờ trước sự kiện.",
        options: ["(A) if (nếu)", "(B) unless (trừ khi)", "(C) whether (liệu)", "(D) although (mặc dù)"],
        ans: 0,
        collocation: "nonrefundable if... (không hoàn lại tiền cọc nếu hủy sát giờ)",
        explain: "Đọc kỹ nghĩa để tránh bẫy: Tiền cọc KHÔNG hoàn lại NẾU báo hủy ít hơn 48 tiếng trước sự kiện -> điền 'if'."
      },
      {
        id: "d6q6",
        q: "We are pleased to offer a complimentary one-year ______ warranty on all commercial espresso machines.",
        vi: "Chúng tôi hân hạnh tặng kèm gói bảo hành mở rộng một năm miễn phí cho tất cả các máy pha cà phê espresso thương mại.",
        options: ["(A) extend", "(B) extended (mở rộng / gia hạn)", "(C) extension", "(D) extensively"],
        ans: 1,
        collocation: "extended warranty (gói bảo hành mở rộng/kéo dài)",
        explain: "Cụm danh từ thương mại cố định: 'extended warranty' (bảo hành gia hạn thêm)."
      }
    ],
    passages: [
      {
        badge: "Part 7 • Text-Message Chain (Song ngữ từng tin nhắn)",
        title: "Chuỗi Chat: Xử lý gấp sự cố in tài liệu trước giờ họp khách hàng",
        tip: "Mỗi tin nhắn đều có lời dịch tự nhiên sát bên dưới để chị nắm ngay ẩn ý của câu thoại ngắn!",
        bilingualPairs: [
          {
            en: "[9:15 A.M.] Clara: Hi Devon, <sv>I</sv>'m still stuck in traffic near the tunnel. / Could you <hl data-vi='trực/làm thay việc đón khách giúp tôi'>cover the client greeting</hl> at 9:30 / if I don't make it on time?",
            vi: "[9:15 sáng] Clara: Chào Devon, mình vẫn đang bị kẹt xe gần hầm chui. Bạn có thể đảm nhận giúp phần đón tiếp khách hàng lúc 9:30 nếu mình không tới kịp giờ được không?"
          },
          {
            en: "[9:17 A.M.] Devon: <hl data-vi='Ngụ ý: Đồng ý giúp ngay (= I would be happy to help)'>No problem, I've got you covered.</hl> / By the way, / <sv>did you already print</sv> the twenty copies of the product catalog / for the presentation?",
            vi: "[9:17 sáng] Devon: Không vấn đề gì đâu, cứ để đó mình lo cho. Nhân tiện, bạn đã in sẵn hai mươi bản cuốn danh mục sản phẩm cho buổi thuyết trình chưa?"
          },
          {
            en: "[9:18 A.M.] Clara: <sv>I</sv> / <sv>sent</sv> the file to the fourth-floor copy center / yesterday afternoon, / so <sv>they</sv> / <sv>should be ready for pickup</sv> / under my name. / Ask Samira at the front counter — <hl data-vi='Cô ấy nắm rõ yêu cầu đóng gáy xoắn của đơn này'>she handled the spiral-binding request</hl>.",
            vi: "[9:18 sáng] Clara: Chiều hôm qua mình đã gửi file xuống trung tâm in ấn ở tầng 4 rồi, nên chắc là tài liệu đã sẵn sàng để ghé lấy dưới tên của mình đấy. Bạn cứ hỏi Samira ở quầy lễ tân nhé, cô ấy là người trực tiếp xử lý yêu cầu đóng gáy lò xo cho tập tài liệu này."
          }
        ]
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
    focusPoint: "Chép song ngữ 'Cặp câu Cầu nối' giữa Văn bản 1 và Văn bản 2 để giải quyết gọn câu hỏi suy luận 400+.",
    part5: [
      {
        id: "d7q1",
        q: "Participants who register before May 10 are ______ for the discounted early-bird conference rate.",
        vi: "Những người tham gia đăng ký trước ngày 10 tháng 5 đều đủ điều kiện hưởng mức giá hội nghị ưu đãi đăng ký sớm.",
        options: ["(A) eligible (đủ điều kiện)", "(B) available (có sẵn)", "(C) capable (có năng lực + of)", "(D) probable (có khả năng xảy ra)"],
        ans: 0,
        collocation: "be eligible for + N / to V (đủ điều kiện hưởng ưu đãi)",
        explain: "'eligible for' luôn dùng cho người đủ tiêu chuẩn nhận quyền lợi/giảm giá/vị trí."
      },
      {
        id: "d7q2",
        q: "______ of the three warehouse locations has passed the annual occupational safety inspection.",
        vi: "Mỗi địa điểm trong số ba kho hàng đều đã vượt qua đợt kiểm tra an toàn lao động thường niên.",
        options: ["(A) Each (Mỗi + of + N số nhiều + V số ít)", "(B) Every (không đi với of)", "(C) All (+ V số nhiều)", "(D) Both (chỉ dùng cho 2)"],
        ans: 0,
        collocation: "Each of the + N số nhiều + V số ít (has passed)",
        explain: "Động từ chia số ít 'has passed' + có giới từ 'of' -> chỉ có 'Each of the...' thỏa mãn."
      },
      {
        id: "d7q3",
        q: "Please retain your boarding pass and baggage claim tag until you have exited the terminal ______.",
        vi: "Vui lòng giữ lại thẻ lên máy bay và cuống vé hành lý cho đến khi bạn đã rời khỏi nhà ga hoàn toàn.",
        options: ["(A) complete", "(B) completely (một cách hoàn toàn)", "(C) completion", "(D) completed"],
        ans: 1,
        collocation: "exit the terminal completely (rời khỏi nhà ga hoàn toàn)",
        explain: "Câu đã đủ Chủ ngữ + Động từ + Tân ngữ ('you have exited the terminal'), cuối câu cần Trạng từ bổ nghĩa cho động từ 'exited'."
      },
      {
        id: "d7q4",
        q: "The board postponed a decision on the acquisition, ______ the release of the third-quarter financial audit.",
        vi: "Hội đồng quản trị đã hoãn đưa ra quyết định về thương vụ mua lại, trong lúc chờ đợi công bố kết quả kiểm toán tài chính quý ba.",
        options: ["(A) pending (trong khi chờ đợi)", "(B) during (trong suốt)", "(C) except (ngoại trừ)", "(D) aboard (trên tàu/máy bay)"],
        ans: 0,
        collocation: "pending + Cụm danh từ (trong khi chờ đợi cái gì được công bố)",
        explain: "Giới từ mức 850+: 'pending + N' = trong lúc chờ đợi kết quả kiểm toán tài chính quý 3."
      },
      {
        id: "d7q5",
        q: "Customer satisfaction ratings have risen steadily ______ the introduction of our 24-hour live chat support.",
        vi: "Chỉ số hài lòng của khách hàng đã tăng đều đặn kể từ sau sự ra mắt của dịch vụ hỗ trợ trò chuyện trực tuyến 24 giờ của chúng tôi.",
        options: ["(A) following (sau khi = after)", "(B) afterward (trạng từ, không đứng trước cụm danh từ)", "(C) next to (bên cạnh)", "(D) whereas (trong khi)"],
        ans: 0,
        collocation: "following + Cụm danh từ (= after: sau sự ra mắt của...)",
        explain: "Trong TOEIC, 'following + Cụm danh từ' đóng vai trò giới từ bằng nghĩa với 'after' (sau khi)."
      },
      {
        id: "d7q6",
        q: "All reimbursement forms must bear the ______ of both the employee and the division director.",
        vi: "Tất cả các biểu mẫu đề nghị hoàn tiền phải có chữ ký của cả nhân viên lẫn giám đốc bộ phận.",
        options: ["(A) sign (biển báo / ký tên)", "(B) signed", "(C) signatures (chữ ký)", "(D) significantly"],
        ans: 2,
        collocation: "bear the signatures of... (có chữ ký của...)",
        explain: "Sau mạo từ 'the' và trước 'of' cần Danh từ. Lưu ý 'sign' là biển báo/dấu hiệu, còn 'signature' mới là chữ ký!"
      }
    ],
    passages: [
      {
        badge: "Part 7 • Double Passage (Song ngữ Cặp câu Móc nối)",
        title: "Móc nối Bảng giá Hội thảo (VB1) + Email Đăng ký (VB2)",
        tip: "Ở bài Đoạn đôi, chị đối chiếu câu song ngữ VB1 với VB2 để thấy cách đề thi giấu đáp án suy luận!",
        bilingualPairs: [
          {
            en: "[Văn bản 1 - Bảng vé]: <hl data-vi='Gói Tiêu chuẩn ($180): Chỉ gồm các phiên hội thảo sáng'>Standard Pass ($180): Morning keynote sessions only</hl> | <hl data-vi='Gói Toàn diện ($260): Gồm hội thảo + tiệc trưa + Workshop chiều'>Full-Access Pass ($260): Includes morning sessions, networking luncheon, and afternoon hands-on workshops</hl>.",
            vi: "[Văn bản 1 - Bảng vé]: Vé Tiêu chuẩn (180 đô): Chỉ tham dự các phiên diễn thuyết buổi sáng | Vé Toàn diện (260 đô): Bao gồm các phiên buổi sáng, tiệc trưa giao lưu và các buổi workshop thực hành buổi chiều."
          },
          {
            en: "Note: <sv>Members</sv> of the National Retailers Association (NRA) / <sv>receive</sv> a <hl data-vi='giảm $30 cho mọi loại vé'>$30 deduction on any pass</hl>.",
            vi: "Lưu ý: Hội viên của Hiệp hội Các nhà Bán lẻ Quốc gia (NRA) được giảm trừ 30 đô la cho bất kỳ hạng vé nào."
          },
          {
            en: "[Văn bản 2 - Email của Ông Lim]: Dear Organizers, / <sv>Thank you</sv> / for processing my registration / and applying my <hl data-vi='Móc nối 1: Ông Lim là hội viên NRA -> được trừ $30'>NRA membership discount</hl>.",
            vi: "[Văn bản 2 - Email của Ông Lim]: Kính gửi Ban tổ chức, cảm ơn quý vị đã xử lý đơn đăng ký của tôi và áp dụng mức chiết khấu hội viên NRA cho tôi."
          },
          {
            en: "<sv>My credit card</sv> / <sv>was billed</sv> <hl data-vi='Móc nối 2: $230 + $30 ưu đãi = Gốc $260 -> Ông Lim mua gói Full-Access Pass!'>$230</hl> this morning. / <sv>I</sv> / <sv>look forward to</sv> / attending the afternoon workshop on Digital Storefronts.",
            vi: "Thẻ tín dụng của tôi đã được thanh toán mức phí 230 đô la vào sáng nay (260 đô trừ 30 đô ưu đãi = 230 đô -> Suy ra ông Lim mua Vé Toàn diện và được dự cả tiệc trưa giao lưu!). Tôi rất mong chờ được tham dự buổi thực hành chiều về Cửa hàng Kỹ thuật số."
          }
        ]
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
    handwritingRule: "Chép tay song ngữ các đoạn ngắn Part 6 & đầu Part 7 (80–120 từ). Gạch chân S–V và đánh dấu '/' trước mọi giới từ/liên từ."
  },
  {
    phase: 2,
    name: "Giai đoạn 2: Săn Paraphrase & Tăng Tốc Bài Dài",
    targetScore: "325 → 395+ Reading",
    dayRange: [31, 60],
    color: "#0EA5E9",
    handwritingRule: "Ngừng chép cả bài dài! Chỉ chép các câu phức > 2 dòng kèm nghĩa tiếng Việt + Kẻ sổ 2 cột đối chiếu 'Câu gốc <-> Đáp án Paraphrase'."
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
    handwritingRule: "Chép tay song ngữ câu sai Part 5 + trọn vẹn 2 đoạn Part 6 mỗi ngày. Tập phản xạ nhìn đuôi từ loại trong 10 giây."
  },
  {
    phase: 2,
    name: "Giai đoạn 2: Phẫu Thuật Đoạn Đơn Part 7 (Email, Báo, Chat)",
    targetScore: "305 → 365+ Reading",
    dayRange: [31, 60],
    color: "#7C3AED",
    handwritingRule: "Chép ngắt cụm '/' song ngữ các dạng Email, Quảng cáo, Bài báo, Chuỗi chat. Tách nhanh mệnh đề rút gọn V-ing/V-ed."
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
  { p5: "Từ loại: Vị trí Danh từ & Cụm danh từ ghép", p67: "Part 6: Thông báo nội bộ & Email báo hết hàng", ets: "ETS Test 1 • Q101–110 & Q131–138" },
  { p5: "Chia thì Hiện tại hoàn thành, Tương lai hoàn thành & Bị động", p67: "Part 6: Chính sách làm việc từ xa & Thư mời sự kiện", ets: "ETS Test 1 • Q111–120 & Q139–146" },
  { p5: "Mệnh đề quan hệ & Rút gọn V-ing / V-ed", p67: "Part 7 Ngắn: Quảng cáo khai trương & Bảo trì tòa nhà", ets: "ETS Test 1 • Q121–130 & Q147–152" },
  { p5: "Câu điều kiện Đảo ngữ (Should / Were / Had) & So sánh", p67: "Part 7 Email: Phản ánh sai lệch hóa đơn dịch vụ", ets: "ETS Test 1 • Ôn P5 & Q153–157" },
  { p5: "Liên từ vs Giới từ nhầm lẫn (Despite / Although / Notwithstanding)", p67: "Part 7 Bài báo (Article): Mở rộng nhà máy sản xuất", ets: "ETS Test 1 • Q158–163" },
  { p5: "Cụm động từ công sở (fill in for, look over, account for)", p67: "Part 7 Chuỗi Chat (Text Chain) & Câu hỏi Ngụ ý", ets: "ETS Test 1 • Q164–171" },
  { p5: "Đại từ lượng từ (Each / All / None of which) & Giới từ nâng cao", p67: "Làm quen Đoạn đôi: Móc nối Bảng giá & Email đăng ký", ets: "ETS Test 1 • Q172–180" },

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

function getLessonForCurriculumDay(dayNumber, totalPlanDays = 90) {
  const phases = totalPlanDays === 120 ? CURRICULUM_PHASES_120 : CURRICULUM_PHASES_90;
  const currentPhase = phases.find(p => dayNumber >= p.dayRange[0] && dayNumber <= p.dayRange[1]) || phases[phases.length - 1];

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
