// ============================================================================
// APP LOGIC: LỘ TRÌNH 3-4 THÁNG TỰ ĐỘNG LÙI LỊCH + SỔ CHÉP TAY THÔNG MINH
// ============================================================================

const STORAGE_KEY = "toeic_reading_450_state_v1";

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDaysISO(isoDate, days) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, "0");
  const nd = String(dt.getDate()).padStart(2, "0");
  return `${ny}-${nm}-${nd}`;
}

function formatVNDate(isoDate) {
  if (!isoDate) return "--/--";
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const weekdays = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  return `${weekdays[dt.getDay()]}, ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
}

function getWeekdayFromISO(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d).getDay();
}

// Khởi tạo State mặc định
function loadState() {
  const today = getTodayISO();
  const defaultState = {
    planDays: 90,               // 90 ngày (3 tháng) hoặc 120 ngày (4 tháng)
    startDate: today,           // Ngày bắt đầu lộ trình
    restWeekdays: [],           // Mảng các thứ nghỉ cố định (0=CN, 1=T2...)
    busyDates: [],              // Các ngày chị bấm "Hôm nay bận"
    pinnedDates: {},            // { lessonNumber: "YYYY-MM-DD" } khi chị tự chọn ngày cho bài cụ thể
    completedLessons: {},       // { lessonNumber: "YYYY-MM-DD" } lưu ngày thực tế hoàn thành
    part5Answers: {},           // { "1_d1q1": chosenIndex }
    bookmarks: [],              // Danh sách câu/cụm từ đã lưu riêng
    customPassages: [],         // Các đoạn văn ETS chị tự dán vào
    activeLessonDay: 1,         // Bài đang mở ở Tab Hôm nay
    selectedPhaseFilter: "all"
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    return { ...defaultState, ...JSON.parse(raw) };
  } catch (e) {
    return defaultState;
  }
}

let state = loadState();
let scheduleMap = {}; // { lessonDay: "YYYY-MM-DD" }
let autoShiftedDaysCount = 0;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ============================================================================
// THUẬT TOÁN PHÂN BỔ LỊCH & TỰ ĐỘNG LÙI NGÀY KHI CHỊ BẬN
// ============================================================================
function computeDynamicSchedule() {
  const today = getTodayISO();
  const total = state.planDays;
  const result = {};

  // Bước 1: Tính lịch lý thuyết ban đầu (chỉ tính restWeekdays từ startDate) để đo xem đã tự lùi bao nhiêu ngày
  let baseCursor = state.startDate;
  const firstUnfinished = getFirstUnfinishedLesson();

  // Bước 2: Phân bổ thực tế cho từng bài từ 1 -> total
  // Những bài ĐÃ hoàn thành: giữ nguyên ngày hoàn thành.
  // Bài CHƯA hoàn thành đầu tiên: Nếu ngày dự kiến < hôm nay (tức là hôm trước chị bận quên mở app),
  // hệ thống TỰ ĐỘNG đẩy nó về HÔM NAY (hoặc ngày rảnh kế tiếp nếu hôm nay chị cũng bấm Bận!).
  let cursor = state.startDate;
  autoShiftedDaysCount = 0;

  for (let dayNum = 1; dayNum <= total; dayNum++) {
    if (state.completedLessons[dayNum]) {
      result[dayNum] = state.completedLessons[dayNum];
      if (result[dayNum] >= cursor) {
        cursor = addDaysISO(result[dayNum], 1);
      }
      continue;
    }

    // Nếu chị có ghim ngày cụ thể cho bài này (sắp xếp lại lịch từ bài này trở đi)
    if (state.pinnedDates[dayNum] && state.pinnedDates[dayNum] > cursor) {
      cursor = state.pinnedDates[dayNum];
    }

    // TỰ ĐỘNG LÙI LỊCH: Mọi bài chưa học không bao giờ bị nằm ở quá khứ!
    if (cursor < today) {
      const diffMs = new Date(today) - new Date(cursor);
      const diffDays = Math.round(diffMs / 86400000);
      if (diffDays > autoShiftedDaysCount) autoShiftedDaysCount = diffDays;
      cursor = today;
    }

    // Né các Thứ nghỉ cố định hàng tuần & các ngày chị đánh dấu Bận (busyDates)
    let safetyCounter = 0;
    while (
      (state.restWeekdays.includes(getWeekdayFromISO(cursor)) ||
        state.busyDates.includes(cursor)) &&
      safetyCounter < 365
    ) {
      cursor = addDaysISO(cursor, 1);
      safetyCounter++;
    }

    result[dayNum] = cursor;
    cursor = addDaysISO(cursor, 1);
  }

  scheduleMap = result;
  return firstUnfinished;
}

function getFirstUnfinishedLesson() {
  for (let i = 1; i <= state.planDays; i++) {
    if (!state.completedLessons[i]) return i;
  }
  return state.planDays;
}

// ============================================================================
// RENDER HEADER & TIẾN ĐỘ TỔNG
// ============================================================================
function renderHeader() {
  const total = state.planDays;
  const doneCount = Object.keys(state.completedLessons).filter(
    k => Number(k) <= total
  ).length;
  const pct = Math.min(100, Math.round((doneCount / total) * 100));

  // Ước tính điểm Reading tăng dần từ nền 245 lên 465
  const estimatedScore = Math.min(475, Math.round(245 + (doneCount / total) * 220));
  const finishISO = scheduleMap[total];

  document.getElementById("headerPlanBadge").textContent =
    total === 90 ? "LỘ TRÌNH 3 THÁNG (90 BÀI)" : "LỘ TRÌNH 4 THÁNG (120 BÀI)";
  document.getElementById("completedCountText").textContent = `${doneCount}/${total}`;
  document.getElementById("overallProgressFill").style.width = `${pct}%`;
  document.getElementById("estimatedScoreText").textContent =
    `Ước tính Reading: ~${estimatedScore}/495`;
  document.getElementById("finishDateText").textContent =
    `Về đích: ${formatVNDate(finishISO)}`;
}

// ============================================================================
// RENDER TAB 1: BÀI HỌC ĐANG CHỌN (HÔM NAY)
// ============================================================================
let fcIndex = 0;
let fcFlipped = false;

function renderTodayTab() {
  if (state.activeLessonDay > state.planDays) {
    state.activeLessonDay = state.planDays;
  }
  const dayNum = state.activeLessonDay;
  const lesson = getLessonForCurriculumDay(dayNum, state.planDays);
  const assignedDate = scheduleMap[dayNum];
  const today = getTodayISO();
  const isCompleted = Boolean(state.completedLessons[dayNum]);
  const isTodayBusy = state.busyDates.includes(today);

  // Banner thông báo tự động lùi lịch
  const banner = document.getElementById("autoShiftNotice");
  if (isTodayBusy) {
    banner.classList.remove("hidden");
    banner.innerHTML = `<span>⏸</span><div><strong>Hôm nay (${formatVNDate(today)}) chị đã bật chế độ Bận nghỉ ngơi.</strong> Lịch học đã tự động lùi sang <strong>${formatVNDate(scheduleMap[getFirstUnfinishedLesson()])}</strong>! <button id="undoBusyInlineBtn" style="margin-left:6px;border:none;background:#4F46E5;color:#fff;border-radius:6px;padding:2px 8px;font-weight:700;cursor:pointer;">Học lại hôm nay</button></div>`;
    document.getElementById("undoBusyInlineBtn").onclick = () => {
      state.busyDates = state.busyDates.filter(d => d !== today);
      refreshAll();
    };
  } else if (autoShiftedDaysCount > 0) {
    banner.classList.remove("hidden");
    banner.innerHTML = `<span>🔄</span><div><strong>Tự động bảo toàn bài học:</strong> Có ngày trước chị bận chưa tích xong nên App đã tự động dời bài tiếp theo về <strong>Hôm nay (${formatVNDate(today)})</strong>. Chị cứ yên tâm học tiếp nhé!</div>`;
  } else {
    banner.classList.add("hidden");
  }

  document.getElementById("todayPhaseChip").textContent =
    `Giai đoạn ${lesson.phase.phase} • ${lesson.phase.targetScore}`;
  document.getElementById("todayRealDateChip").textContent =
    assignedDate === today
      ? `Hôm nay • ${formatVNDate(assignedDate)}`
      : `Lịch học: ${formatVNDate(assignedDate)}`;

  document.getElementById("todayLessonLabel").textContent = `BÀI NGÀY ${dayNum} / ${state.planDays}`;
  document.getElementById("todayEtsRef").textContent = lesson.etsRef;
  document.getElementById("todayUnitTitle").textContent = lesson.unitTitle;
  document.getElementById("todayUnitFocus").textContent = lesson.focusPoint;

  const completeBtn = document.getElementById("toggleDayCompleteBtn");
  if (isCompleted) {
    completeBtn.classList.add("completed");
    completeBtn.textContent = "✓ Đã hoàn thành (Bấm để bỏ)";
  } else {
    completeBtn.classList.remove("completed");
    completeBtn.textContent = "✓ Hoàn thành Bài này";
  }

  const busyBtn = document.getElementById("markBusyTodayBtn");
  busyBtn.textContent = isTodayBusy
    ? "▶ Bỏ báo bận hôm nay"
    : "⏸ Hôm nay chị bận (Lùi 1 ngày)";

  renderPart5Section(dayNum, lesson.part5);
  renderPassagesSection(lesson);
  renderParaphraseSection(lesson.paraphrases);
}

// Render Nhịp 1: Part 5
function renderPart5Section(dayNum, questions) {
  const container = document.getElementById("part5ListContainer");
  container.innerHTML = "";

  questions.forEach((item, idx) => {
    const answerKey = `${dayNum}_${item.id}`;
    const userChoice = state.part5Answers[answerKey];
    const hasAnswered = userChoice !== undefined;
    const isSaved = state.bookmarks.some(b => b.id === answerKey);

    const card = document.createElement("div");
    card.className = "q-card";

    const optionsHTML = item.options
      .map((optText, optIdx) => {
        let cls = "opt-btn";
        if (hasAnswered) {
          if (optIdx === item.ans) cls += " correct";
          else if (optIdx === userChoice) cls += " wrong";
        }
        return `<button class="${cls}" data-qidx="${idx}" data-opt="${optIdx}">${optText}</button>`;
      })
      .join("");

    const explainHTML = hasAnswered
      ? `<div class="q-explain">
           <div class="q-collocation-tag">📌 Cụm chép sổ: ${item.collocation}</div>
           <div>${item.explain}</div>
         </div>`
      : "";

    const viHTML = item.vi
      ? `<div class="q-vi-box">🇻🇳 <strong>Dịch câu:</strong> ${item.vi}</div>`
      : "";

    card.innerHTML = `
      <div class="q-header">
        <span class="q-num">Câu ${idx + 1}/${questions.length}</span>
        <button class="bookmark-btn ${isSaved ? "saved" : ""}" data-save-qidx="${idx}">
          ${isSaved ? "★ Đã lưu sổ" : "☆ Lưu vào sổ"}
        </button>
      </div>
      <p class="q-stem">${item.q}</p>
      ${viHTML}
      <div class="q-options">${optionsHTML}</div>
      ${explainHTML}
    `;

    container.appendChild(card);
  });

  applyPart5ViToggle();

  // Sự kiện chọn đáp án
  container.querySelectorAll(".opt-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const qIdx = Number(btn.dataset.qidx);
      const optIdx = Number(btn.dataset.opt);
      const item = questions[qIdx];
      const answerKey = `${dayNum}_${item.id}`;
      state.part5Answers[answerKey] = optIdx;
      saveState();
      renderPart5Section(dayNum, questions);
    });
  });

  // Sự kiện lưu câu hỏi vào sổ tay
  container.querySelectorAll("[data-save-qidx]").forEach(btn => {
    btn.addEventListener("click", () => {
      const qIdx = Number(btn.dataset.saveQidx);
      const item = questions[qIdx];
      const answerKey = `${dayNum}_${item.id}`;
      const existingIdx = state.bookmarks.findIndex(b => b.id === answerKey);

      if (existingIdx >= 0) {
        state.bookmarks.splice(existingIdx, 1);
      } else {
        const cleanAns = item.options[item.ans]
          .replace(/^\([A-D]\)\s*/, "")
          .replace(/\s*\(.*?\)\s*$/, "");
        const fullSentence = item.q.replace("______", `<strong>${cleanAns}</strong>`);
        state.bookmarks.unshift({
          id: answerKey,
          dayNum,
          collocation: item.collocation,
          sentence: fullSentence,
          vi: item.vi || ""
        });
      }
      saveState();
      renderPart5Section(dayNum, questions);
      renderNotebookVault();
    });
  });

  renderWrongPart5Summary(dayNum, questions);
}

function applyPart5ViToggle() {
  const showVi = document.getElementById("togglePart5Vi")?.checked ?? true;
  document
    .getElementById("part5ListContainer")
    ?.classList.toggle("hide-p5-vi", !showVi);
}

function renderWrongPart5Summary(dayNum, questions) {
  const wrongBox = document.getElementById("wrongPart5Content");
  const badge = document.getElementById("wrongCountBadge");

  const toCopy = questions.filter(item => {
    const key = `${dayNum}_${item.id}`;
    const choice = state.part5Answers[key];
    const bookmarked = state.bookmarks.some(b => b.id === key);
    return (choice !== undefined && choice !== item.ans) || bookmarked;
  });

  badge.textContent = `${toCopy.length} câu`;
  if (toCopy.length === 0) {
    wrongBox.innerHTML =
      "Chị hãy chạm chọn đáp án ở trên — những câu chị làm sai (hoặc bấm <em>Lưu vào sổ</em>) sẽ tự động điền sẵn từ đúng kèm <strong>dịch song ngữ tiếng Việt</strong> ở đây để chị chép vào <strong>Đầu sổ</strong>!";
    return;
  }

  wrongBox.innerHTML = toCopy
    .map(item => {
      const cleanAns = item.options[item.ans]
        .replace(/^\([A-D]\)\s*/, "")
        .replace(/\s*\(.*?\)\s*$/, "");
      const completedSentence = item.q.replace(
        "______",
        `<strong style="color:#059669;text-decoration:underline;">${cleanAns}</strong>`
      );
      const viLine = item.vi
        ? `<div style="font-size:13px;color:#065F46;background:#F0FDF4;padding:5px 8px;border-radius:6px;margin-top:5px;">🇻🇳 ${item.vi}</div>`
        : "";
      return `<div class="notebook-item-copy">
        <div>${completedSentence}</div>
        ${viLine}
        <div style="font-size:12.5px;color:#C2410C;font-weight:700;margin-top:5px;">→ Cụm cần nhớ: ${item.collocation}</div>
      </div>`;
    })
    .join("");
}

// Render Nhịp 2: Chế độ Sổ Chép Tay Thông Minh
function formatSegmentHTML(rawSeg) {
  return rawSeg
    .replace(/\s*\/\s*/g, ' <span class="slash-mark">/</span> ')
    .replace(/<sv>(.*?)<\/sv>/g, '<span class="sv-mark">$1</span>')
    .replace(
      /<hl data-vi='(.*?)'>(.*?)<\/hl>/g,
      '<span class="hl-mark" data-meaning="$1">$2</span>'
    );
}

function renderPassagesSection(lesson) {
  const container = document.getElementById("passagesContainer");
  container.innerHTML = "";

  if (!lesson.isDetailedTemplate) {
    const note = document.createElement("div");
    note.className = "panel-guide-box";
    note.innerHTML = `<strong>🎯 Nhiệm vụ ETS hôm nay (${lesson.etsRef}):</strong> Chị có thể luyện chép lại bài mẫu ôn tập cốt lõi dưới đây, hoặc mở tab <strong>✂️ Tự ngắt cụm</strong> ở thanh dưới cùng để dán đoạn văn trong file PDF <em>${lesson.etsRef}</em> cho App tự ngắt cụm '/' nhé!`;
    container.appendChild(note);
  }

  lesson.passages.forEach(p => {
    const card = document.createElement("div");
    card.className = "passage-card";

    let bodyHTML = "";
    if (p.bilingualPairs && p.bilingualPairs.length) {
      bodyHTML = p.bilingualPairs
        .map(
          pair => `
          <div class="bilingual-pair-block">
            <div class="bilingual-en-line">${formatSegmentHTML(pair.en)}</div>
            <div class="bilingual-vi-line">🇻🇳 ${pair.vi}</div>
          </div>`
        )
        .join("");
    } else if (p.segments) {
      bodyHTML = p.segments
        .map(seg => `<p>${formatSegmentHTML(seg)}</p>`)
        .join("");
    }

    card.innerHTML = `
      <span class="passage-badge">${p.badge}</span>
      <h3 class="passage-title">${p.title}</h3>
      <div class="passage-tip">✍️ ${p.tip}</div>
      <div class="passage-reading-box">${bodyHTML}</div>
    `;
    container.appendChild(card);
  });

  applyHandwritingToggles();

  // Bắt sự kiện chạm vào cụm từ cam/đỏ để hiện nghĩa ngay tại chỗ
  container.querySelectorAll(".hl-mark").forEach(el => {
    el.addEventListener("click", () => {
      const toast = document.getElementById("tooltipPopup");
      toast.classList.remove("hidden");
      toast.innerHTML = `💡 <strong>${el.textContent}:</strong> ${el.dataset.meaning}`;
    });
  });
}

function applyHandwritingToggles() {
  const showBilingual = document.getElementById("toggleBilingual")?.checked ?? true;
  const showSlash = document.getElementById("toggleSlash").checked;
  const showSV = document.getElementById("toggleSV").checked;
  const showHL = document.getElementById("toggleHighlight").checked;

  document.querySelectorAll(".passage-reading-box").forEach(box => {
    box.classList.toggle("hide-bilingual", !showBilingual);
    box.classList.toggle("hide-slashes", !showSlash);
    box.classList.toggle("hide-sv", !showSV);
    box.classList.toggle("hide-hl", !showHL);
  });
}

// Render Nhịp 3: Bảng kẻ đôi Paraphrase & Flashcard
function renderParaphraseSection(list) {
  const wrap = document.getElementById("paraphraseTableWrap");
  const rows = list
    .map(
      row => `
      <tr>
        <td>
          <span class="para-src">${row.src}</span>
          <span class="para-vi">${row.vi}</span>
        </td>
        <td><span class="para-target">${row.target}</span></td>
      </tr>`
    )
    .join("");

  wrap.innerHTML = `
    <table class="para-table">
      <thead>
        <tr>
          <th>Cột Trái: Cụm gốc trong bài</th>
          <th>Cột Phải: Đáp án Paraphrase</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;

  fcIndex = 0;
  fcFlipped = false;
  updateFlashcardView(list);
}

function updateFlashcardView(list) {
  if (!list || !list.length) return;
  const item = list[fcIndex];
  const label = document.getElementById("fcSideLabel");
  const main = document.getElementById("fcMainText");
  const sub = document.getElementById("fcSubText");
  const counter = document.getElementById("fcCounterText");

  if (!fcFlipped) {
    label.textContent = "CỤM GỐC TRONG BÀI ĐỌC (Chạm để lật)";
    main.textContent = item.src;
    main.style.color = "#0F172A";
    sub.textContent = "Chạm vào thẻ để xem từ đồng nghĩa & nghĩa tiếng Việt";
  } else {
    label.textContent = "ĐÁP ÁN PARAPHRASE TRONG ĐỀ THI";
    main.textContent = item.target;
    main.style.color = "#059669";
    sub.textContent = `Nghĩa: ${item.vi}`;
  }
  counter.textContent = `${fcIndex + 1} / ${list.length}`;
}

// ============================================================================
// RENDER TAB 2: LỘ TRÌNH 3-4 THÁNG & TÙY CHỈNH LỊCH HỌC
// ============================================================================
let modalTargetLesson = null;

function renderScheduleTab() {
  // Cập nhật nút 90 / 120 ngày
  document.querySelectorAll(".plan-opt-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.plan) === state.planDays);
  });

  // Cập nhật ngày bắt đầu
  document.getElementById("startDateInput").value = state.startDate;

  // Cập nhật các thứ nghỉ cố định
  document.querySelectorAll(".wd-btn").forEach(btn => {
    const wd = Number(btn.dataset.day);
    btn.classList.toggle("rest-active", state.restWeekdays.includes(wd));
  });

  // Thanh lọc theo giai đoạn
  const phases =
    state.planDays === 120 ? CURRICULUM_PHASES_120 : CURRICULUM_PHASES_90;
  const filterBar = document.getElementById("phaseFilterBar");
  filterBar.innerHTML = `<button class="phase-filter-chip ${
    state.selectedPhaseFilter === "all" ? "active" : ""
  }" data-pf="all">Tất cả (${state.planDays} ngày)</button>`;

  phases.forEach(p => {
    filterBar.innerHTML += `<button class="phase-filter-chip ${
      String(state.selectedPhaseFilter) === String(p.phase) ? "active" : ""
    }" data-pf="${p.phase}">GĐ ${p.phase} (Ngày ${p.dayRange[0]}–${p.dayRange[1]})</button>`;
  });

  filterBar.querySelectorAll(".phase-filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      state.selectedPhaseFilter = chip.dataset.pf;
      saveState();
      renderScheduleTab();
    });
  });

  // Danh sách ngày học
  const listEl = document.getElementById("scheduleTimelineList");
  listEl.innerHTML = "";
  const today = getTodayISO();
  const firstUnfinished = getFirstUnfinishedLesson();

  for (let d = 1; d <= state.planDays; d++) {
    const lesson = getLessonForCurriculumDay(d, state.planDays);
    if (
      state.selectedPhaseFilter !== "all" &&
      String(lesson.phase.phase) !== String(state.selectedPhaseFilter)
    ) {
      continue;
    }

    const dateISO = scheduleMap[d];
    const isDone = Boolean(state.completedLessons[d]);
    const isCurrentTarget = d === firstUnfinished;

    const row = document.createElement("div");
    row.className = `timeline-item ${isDone ? "is-done" : ""} ${
      isCurrentTarget ? "is-today" : ""
    }`;

    row.innerHTML = `
      <div class="tl-left" data-open-day="${d}">
        <div class="tl-meta">
          <span class="tl-day-badge">${isDone ? "✓ " : ""}Bài ${d}</span>
          <span class="tl-date">${
            dateISO === today ? "🔥 Hôm nay (" + formatVNDate(dateISO) + ")" : formatVNDate(dateISO)
          }</span>
        </div>
        <div class="tl-title">${lesson.unitTitle}</div>
        <div class="tl-ets">${lesson.etsRef} • ${lesson.phase.targetScore}</div>
      </div>
      <div class="tl-actions">
        <button class="btn-pick-date" data-resched-day="${d}">📅 Đổi ngày</button>
      </div>
    `;

    listEl.appendChild(row);
  }

  // Bấm vào bài bất kỳ để mở học ngay
  listEl.querySelectorAll("[data-open-day]").forEach(el => {
    el.addEventListener("click", () => {
      state.activeLessonDay = Number(el.dataset.openDay);
      saveState();
      switchMainTab("today");
      renderTodayTab();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Bấm Đổi ngày cho bài cụ thể
  listEl.querySelectorAll("[data-resched-day]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetDay = Number(btn.dataset.reschedDay);
      openRescheduleModal(targetDay);
    });
  });
}

function openRescheduleModal(lessonDay) {
  modalTargetLesson = lessonDay;
  const currentAssigned = scheduleMap[lessonDay] || getTodayISO();
  document.getElementById("modalTitle").textContent =
    `Đổi lịch học cho Bài ngày ${lessonDay}`;
  document.getElementById("modalDesc").textContent =
    `Khi chị chọn ngày mới cho Bài ${lessonDay}, tất cả các bài từ Bài ${lessonDay + 1} trở về sau cũng sẽ tự động tịnh tiến theo rất gọn gàng!`;
  document.getElementById("modalDatePicker").value = currentAssigned;
  document.getElementById("rescheduleModal").classList.remove("hidden");
}

// ============================================================================
// TAB 3: MÁY TỰ ĐỘNG NGẮT CỤM '/' KHI CHỊ DÁN BÀI ĐỌC ETS BẤT KỲ
// ============================================================================
function autoChunkEnglishPassage(rawText, rawViText = "") {
  if (!rawText.trim()) return "";
  const paragraphs = rawText
    .trim()
    .split(/\n+/)
    .map(p => p.trim())
    .filter(Boolean);

  const viParagraphs = rawViText
    .trim()
    .split(/\n+/)
    .map(p => p.trim())
    .filter(Boolean);

  const breakWords =
    /\b(who|whom|whose|which|that|where|when|while|although|though|even though|because|since|unless|provided that|as long as|so that|in order to|prior to|according to|in accordance with|in compliance with|due to|because of|despite|in spite of|notwithstanding|during|until|before|after|following|upon|within|throughout|between|among|regarding|concerning|including|excluding)\b/gi;

  return paragraphs
    .map((para, idx) => {
      let processed = para
        .replace(/([,;:])\s+/g, "$1 / ")
        .replace(/([.!?])\s+(?=[A-Z0-9"'])/g, "$1 / ")
        .replace(breakWords, (match, _p1, offset, str) => {
          const prevSlice = str.slice(Math.max(0, offset - 4), offset);
          if (offset === 0 || prevSlice.includes("/")) return match;
          return `/ ${match}`;
        })
        .replace(/\s+(to\s+[a-z]{4,}\b)/g, " / $1")
        .replace(/\/\s*\//g, "/");

      const enHTML = processed.replace(/\s*\/\s*/g, ' <span class="slash-mark">/</span> ');
      const viMatch = viParagraphs[idx]
        ? `<div class="bilingual-vi-line">🇻🇳 ${viParagraphs[idx]}</div>`
        : "";

      return `<div class="bilingual-pair-block">
        <div class="bilingual-en-line">${enHTML}</div>
        ${viMatch}
      </div>`;
    })
    .join("");
}

function renderSavedCustomPassages() {
  const container = document.getElementById("savedPassagesList");
  if (!state.customPassages.length) {
    container.innerHTML =
      `<div style="color:#64748B;font-size:13.5px;background:#fff;padding:14px;border-radius:14px;border:1px solid #E2E8F0;">Chưa có đoạn văn tự dán nào. Chị có thể dán bất kỳ đoạn Email/Bài báo ETS nào lên khung trên để App tự ngắt cụm '/' cho chị chép sổ nhé!</div>`;
    return;
  }

  container.innerHTML = state.customPassages
    .map(
      (item, idx) => `
      <div class="passage-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="passage-badge">${item.date}</span>
          <button data-del-custom="${idx}" style="border:none;background:transparent;color:#DC2626;font-size:12.5px;font-weight:700;cursor:pointer;">Xóa</button>
        </div>
        <h4 class="passage-title">${item.title}</h4>
        <div class="passage-reading-box">${item.html}</div>
      </div>`
    )
    .join("");

  container.querySelectorAll("[data-del-custom]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.customPassages.splice(Number(btn.dataset.delCustom), 1);
      saveState();
      renderSavedCustomPassages();
    });
  });
}

// ============================================================================
// TAB 4: KHO SỔ TAY CÁ NHÂN
// ============================================================================
function renderNotebookVault() {
  const list = document.getElementById("bookmarkedItemsList");
  if (!state.bookmarks.length) {
    list.innerHTML =
      `<div style="color:#64748B;font-size:13.5px;">Khi làm Part 5 ở Nhịp 1, chị bấm nút <strong>"☆ Lưu vào sổ"</strong> ở những câu có cụm từ hay, tất cả sẽ gom về đây để chị ôn tập trước ngày thi!</div>`;
    return;
  }

  list.innerHTML = state.bookmarks
    .map(
      (b, idx) => `
      <div class="notebook-item-copy" style="background:#F8FAFC;">
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#4F46E5;font-weight:700;margin-bottom:4px;">
          <span>Bài ngày ${b.dayNum}</span>
          <button data-del-bm="${idx}" style="border:none;background:none;color:#DC2626;cursor:pointer;font-weight:700;">Bỏ lưu</button>
        </div>
        <div>${b.sentence}</div>
        ${b.vi ? `<div style="font-size:13px;color:#065F46;margin-top:4px;">🇻🇳 ${b.vi}</div>` : ""}
        <div style="font-size:12.5px;color:#C2410C;font-weight:700;margin-top:4px;">📌 ${b.collocation}</div>
      </div>`
    )
    .join("");

  list.querySelectorAll("[data-del-bm]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.bookmarks.splice(Number(btn.dataset.delBm), 1);
      saveState();
      renderNotebookVault();
      renderTodayTab();
    });
  });
}

// ============================================================================
// ĐỒNG HỒ BẤM GIỜ 15 - 30 - 15
// ============================================================================
let timerTotalSec = 15 * 60;
let timerRemainingSec = 15 * 60;
let timerInterval = null;

function updateTimerDisplay() {
  const m = String(Math.floor(timerRemainingSec / 60)).padStart(2, "0");
  const s = String(timerRemainingSec % 60).padStart(2, "0");
  document.getElementById("timerClockDisplay").textContent = `${m}:${s}`;
}

function setTimerMinutes(mins) {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    document.getElementById("timerStartPauseBtn").textContent = "▶ Bắt đầu";
  }
  timerTotalSec = mins * 60;
  timerRemainingSec = timerTotalSec;
  updateTimerDisplay();
}

// ============================================================================
// KẾT NỐI SỰ KIỆN & KHỞI CHẠY
// ============================================================================
function switchMainTab(tabName) {
  document.querySelectorAll(".tab-view").forEach(v => v.classList.remove("active"));
  document.getElementById(`tab-${tabName}`).classList.add("active");

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
}

function refreshAll(jumpToFirstUnfinished = false) {
  const firstUnfinished = computeDynamicSchedule();
  if (jumpToFirstUnfinished) {
    state.activeLessonDay = firstUnfinished;
  }
  saveState();
  renderHeader();
  renderTodayTab();
  renderScheduleTab();
  renderSavedCustomPassages();
  renderNotebookVault();
}

document.addEventListener("DOMContentLoaded", () => {
  // Đăng ký Service Worker cho PWA iPhone Offline
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // Mở đúng bài chưa hoàn thành đầu tiên khi khởi động App
  refreshAll(true);

  // Chuyển Tab dưới đáy
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => switchMainTab(btn.dataset.tab));
  });

  // Chuyển bài trước / sau ở Tab Hôm nay
  document.getElementById("prevLessonBtn").addEventListener("click", () => {
    if (state.activeLessonDay > 1) {
      state.activeLessonDay--;
      saveState();
      renderTodayTab();
    }
  });

  document.getElementById("nextLessonBtn").addEventListener("click", () => {
    if (state.activeLessonDay < state.planDays) {
      state.activeLessonDay++;
      saveState();
      renderTodayTab();
    }
  });

  // Nút Hoàn thành bài học
  document.getElementById("toggleDayCompleteBtn").addEventListener("click", () => {
    const d = state.activeLessonDay;
    if (state.completedLessons[d]) {
      delete state.completedLessons[d];
    } else {
      state.completedLessons[d] = getTodayISO();
      // Tự chuyển sang xem bài kế tiếp nếu chưa phải bài cuối
      if (d < state.planDays && !state.completedLessons[d + 1]) {
        setTimeout(() => {
          state.activeLessonDay = d + 1;
          refreshAll();
        }, 350);
      }
    }
    refreshAll();
  });

  // Nút "Hôm nay chị bận (Lùi 1 ngày)"
  document.getElementById("markBusyTodayBtn").addEventListener("click", () => {
    const today = getTodayISO();
    if (state.busyDates.includes(today)) {
      state.busyDates = state.busyDates.filter(d => d !== today);
    } else {
      state.busyDates.push(today);
    }
    refreshAll();
  });

  // Sub-tabs 3 nhịp học
  document.querySelectorAll(".substep-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".substep-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".subtab-panel").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`subtab-${tab.dataset.subtab}`).classList.add("active");
    });
  });

  // Đồng hồ bấm giờ
  document.querySelectorAll(".preset-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      setTimerMinutes(Number(btn.dataset.minutes));
      // Tự chuyển subtab tương ứng với nhịp
      const stepNum = btn.dataset.step;
      document.querySelector(`.substep-tab[data-subtab="step${stepNum}"]`).click();
    });
  });

  document.getElementById("timerStartPauseBtn").addEventListener("click", e => {
    const btn = e.currentTarget;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      btn.textContent = "▶ Tiếp tục";
    } else {
      btn.textContent = "⏸ Tạm dừng";
      timerInterval = setInterval(() => {
        if (timerRemainingSec > 0) {
          timerRemainingSec--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          btn.textContent = "✓ Hết giờ";
        }
      }, 1000);
    }
  });

  document.getElementById("timerResetBtn").addEventListener("click", () => {
    setTimerMinutes(timerTotalSec / 60);
  });

  // Công tắc bật/tắt Song ngữ Part 5 & vạch ngắt cụm, S-V, Cụm ăn điểm, Song ngữ bài đọc
  document.getElementById("togglePart5Vi").addEventListener("change", applyPart5ViToggle);
  ["toggleBilingual", "toggleSlash", "toggleSV", "toggleHighlight"].forEach(id => {
    document.getElementById(id).addEventListener("change", applyHandwritingToggles);
  });

  // Chuyển chế độ Bảng 2 cột <-> Flashcard ở Nhịp 3
  document.getElementById("modeTableBtn").addEventListener("click", () => {
    document.getElementById("modeTableBtn").classList.add("active");
    document.getElementById("modeFlashcardBtn").classList.remove("active");
    document.getElementById("paraphraseTableWrap").classList.remove("hidden");
    document.getElementById("flashcardWrap").classList.add("hidden");
  });

  document.getElementById("modeFlashcardBtn").addEventListener("click", () => {
    document.getElementById("modeFlashcardBtn").classList.add("active");
    document.getElementById("modeTableBtn").classList.remove("active");
    document.getElementById("flashcardWrap").classList.remove("hidden");
    document.getElementById("paraphraseTableWrap").classList.add("hidden");
  });

  document.getElementById("flashcardBox").addEventListener("click", () => {
    const lesson = getLessonForCurriculumDay(state.activeLessonDay, state.planDays);
    fcFlipped = !fcFlipped;
    updateFlashcardView(lesson.paraphrases);
  });

  document.getElementById("fcPrevBtn").addEventListener("click", () => {
    const lesson = getLessonForCurriculumDay(state.activeLessonDay, state.planDays);
    fcIndex = (fcIndex - 1 + lesson.paraphrases.length) % lesson.paraphrases.length;
    fcFlipped = false;
    updateFlashcardView(lesson.paraphrases);
  });

  document.getElementById("fcNextBtn").addEventListener("click", () => {
    const lesson = getLessonForCurriculumDay(state.activeLessonDay, state.planDays);
    fcIndex = (fcIndex + 1) % lesson.paraphrases.length;
    fcFlipped = false;
    updateFlashcardView(lesson.paraphrases);
  });

  // Cấu hình Lộ trình 3 tháng (90 ngày) / 4 tháng (120 ngày)
  document.querySelectorAll(".plan-opt-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.planDays = Number(btn.dataset.plan);
      state.selectedPhaseFilter = "all";
      refreshAll();
    });
  });

  document.getElementById("startDateInput").addEventListener("change", e => {
    if (e.target.value) {
      state.startDate = e.target.value;
      state.pinnedDates = {};
      refreshAll();
    }
  });

  // Chọn Thứ nghỉ cố định hàng tuần
  document.querySelectorAll(".wd-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const wd = Number(btn.dataset.day);
      if (state.restWeekdays.includes(wd)) {
        state.restWeekdays = state.restWeekdays.filter(d => d !== wd);
      } else if (state.restWeekdays.length < 6) {
        state.restWeekdays.push(wd);
      }
      refreshAll();
    });
  });

  // Nút Lùi toàn bộ lịch thêm 1 ngày
  document.getElementById("shiftOneDayBtn").addEventListener("click", () => {
    const firstUnfinished = getFirstUnfinishedLesson();
    const currentScheduled = scheduleMap[firstUnfinished];
    state.busyDates.push(currentScheduled);
    refreshAll();
  });

  // Nút Kéo bài đang học về Hôm nay & Xếp lại gọn gàng
  document.getElementById("realignTodayBtn").addEventListener("click", () => {
    const today = getTodayISO();
    state.busyDates = state.busyDates.filter(d => d < today);
    state.pinnedDates = {};
    const firstUnfinished = getFirstUnfinishedLesson();
    state.pinnedDates[firstUnfinished] = today;
    refreshAll(true);
  });

  // Modal đổi ngày cho bài cụ thể
  document.getElementById("closeModalBtn").addEventListener("click", () => {
    document.getElementById("rescheduleModal").classList.add("hidden");
  });

  document.getElementById("confirmModalDateBtn").addEventListener("click", () => {
    const picked = document.getElementById("modalDatePicker").value;
    if (modalTargetLesson && picked) {
      state.pinnedDates[modalTargetLesson] = picked;
      // Bỏ ngày đó khỏi danh sách busy nếu trước đó lỡ bấm bận
      state.busyDates = state.busyDates.filter(d => d !== picked);
      document.getElementById("rescheduleModal").classList.add("hidden");
      refreshAll();
    }
  });

  // Tab 3: Máy tự ngắt cụm '/' + Song ngữ
  document.getElementById("analyzeCustomBtn").addEventListener("click", () => {
    const raw = document.getElementById("customPassageInput").value;
    const rawVi = document.getElementById("customViInput").value;
    const html = autoChunkEnglishPassage(raw, rawVi);
    const preview = document.getElementById("customPreviewBox");
    if (!html) return;
    preview.classList.remove("hidden");
    document.getElementById("customChunkedOutput").innerHTML = html;
  });

  document.getElementById("saveCustomBtn").addEventListener("click", () => {
    const raw = document.getElementById("customPassageInput").value;
    const rawVi = document.getElementById("customViInput").value;
    const title =
      document.getElementById("customTitleInput").value.trim() ||
      `Đoạn luyện chép ngày ${formatVNDate(getTodayISO())}`;
    const html = autoChunkEnglishPassage(raw, rawVi);
    if (!html) return;

    state.customPassages.unshift({
      title,
      date: formatVNDate(getTodayISO()),
      html
    });
    document.getElementById("customTitleInput").value = "";
    document.getElementById("customPassageInput").value = "";
    document.getElementById("customViInput").value = "";
    document.getElementById("customPreviewBox").classList.add("hidden");
    saveState();
    renderSavedCustomPassages();
  });

  // Sao lưu tiến độ ra file JSON phòng khi đổi máy
  document.getElementById("exportBackupBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `so-tay-toeic-reading-backup-${getTodayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });
});
