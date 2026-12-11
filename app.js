// VidyaSetu — Online Tutor Booking System (India) Application Logic

(() => {
  const DATA = window.VIDYASETU_DATA;
  const STORAGE_KEYS = {
    BOOKINGS: "vidyasetu_bookings_v1",
    SAVED: "vidyasetu_saved_v1",
    CUSTOM_TUTORS: "vidyasetu_custom_tutors_v1"
  };

  const IST_SLOTS = [
    "08:00 AM IST",
    "10:30 AM IST",
    "04:00 PM IST",
    "05:30 PM IST",
    "07:00 PM IST",
    "08:30 PM IST"
  ];

  // Application State
  const state = {
    tutors: [...DATA.tutors],
    filters: {
      search: "",
      board: "all",
      classLevel: "all",
      language: "all",
      maxPrice: 2000,
      freeDemoOnly: false,
      todayOnly: false,
      topRatedOnly: false,
      savedOnly: false
    },
    sortBy: "recommended",
    savedIds: [],
    bookings: [],
    activeBookingsTab: "upcoming",
    bookingDraft: null
  };

  // DOM References
  const el = {
    categoriesGrid: document.getElementById("categoriesGrid"),
    tutorsGrid: document.getElementById("tutorsGrid"),
    emptyTutorsState: document.getElementById("emptyTutorsState"),
    resultsMeta: document.getElementById("resultsMeta"),
    activeFilterChips: document.getElementById("activeFilterChips"),
    testimonialsGrid: document.getElementById("testimonialsGrid"),
    faqList: document.getElementById("faqList"),

    heroSearchForm: document.getElementById("heroSearchForm"),
    heroSubjectInput: document.getElementById("heroSubjectInput"),
    heroBoardSelect: document.getElementById("heroBoardSelect"),
    heroLangSelect: document.getElementById("heroLangSelect"),

    filterSearch: document.getElementById("filterSearch"),
    filterBoard: document.getElementById("filterBoard"),
    filterClass: document.getElementById("filterClass"),
    filterLanguage: document.getElementById("filterLanguage"),
    filterMaxPrice: document.getElementById("filterMaxPrice"),
    maxPriceLabel: document.getElementById("maxPriceLabel"),
    filterFreeDemo: document.getElementById("filterFreeDemo"),
    filterTodaySlot: document.getElementById("filterTodaySlot"),
    filterTopRated: document.getElementById("filterTopRated"),
    sortSelect: document.getElementById("sortSelect"),
    btnResetFilters: document.getElementById("btnResetFilters"),
    btnEmptyReset: document.getElementById("btnEmptyReset"),
    btnShowSavedOnly: document.getElementById("btnShowSavedOnly"),

    savedCountBadge: document.getElementById("savedCountBadge"),
    bookingsCountBadge: document.getElementById("bookingsCountBadge"),

    profileModal: document.getElementById("profileModal"),
    profileModalBody: document.getElementById("profileModalBody"),
    bookingModal: document.getElementById("bookingModal"),
    bookingModalBody: document.getElementById("bookingModalBody"),
    myBookingsModal: document.getElementById("myBookingsModal"),
    myBookingsBody: document.getElementById("myBookingsBody"),
    becomeTutorModal: document.getElementById("becomeTutorModal"),
    becomeTutorForm: document.getElementById("becomeTutorForm"),

    upcomingTabCount: document.getElementById("upcomingTabCount"),
    savedTabCount: document.getElementById("savedTabCount"),
    cancelledTabCount: document.getElementById("cancelledTabCount"),

    btnOpenBookings: document.getElementById("btnOpenBookings"),
    btnMobileBookings: document.getElementById("btnMobileBookings"),
    btnOpenBecomeTutor: document.getElementById("btnOpenBecomeTutor"),
    btnMobileBecomeTutor: document.getElementById("btnMobileBecomeTutor"),
    btnMobileMenu: document.getElementById("btnMobileMenu"),
    mobileNav: document.getElementById("mobileNav"),
    toastContainer: document.getElementById("toastContainer")
  };

  // Utilities
  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  function getUpcomingDates(count = 7) {
    const days = [];
    const base = new Date();
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    for (let i = 0; i < count; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      const label = i === 0 ? "Today" : i === 1 ? "Tomorrow" : dayNames[d.getDay()];
      const sub = `${d.getDate()} ${monthNames[d.getMonth()]}`;
      days.push({ iso, label, sub });
    }
    return days;
  }

  // Persistence
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED) || "[]");
      if (Array.isArray(saved)) state.savedIds = saved;

      const bookings = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS) || "[]");
      if (Array.isArray(bookings)) state.bookings = bookings;

      const customTutors = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_TUTORS) || "[]");
      if (Array.isArray(customTutors) && customTutors.length > 0) {
        state.tutors = [...customTutors, ...DATA.tutors];
      }
    } catch {
      // Fallback safely if localStorage is restricted
    }
  }

  function saveBookings() {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(state.bookings));
    } catch { /* ignore */ }
    updateBadges();
  }

  function saveBookmarks() {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(state.savedIds));
    } catch { /* ignore */ }
    updateBadges();
  }

  function updateBadges() {
    const upcomingCount = state.bookings.filter((b) => b.status === "confirmed").length;
    const cancelledCount = state.bookings.filter((b) => b.status === "cancelled").length;
    el.bookingsCountBadge.textContent = upcomingCount;
    el.savedCountBadge.textContent = state.savedIds.length;
    el.upcomingTabCount.textContent = upcomingCount;
    el.savedTabCount.textContent = state.savedIds.length;
    el.cancelledTabCount.textContent = cancelledCount;
  }

  // Modal helpers
  function openModal(modalEl) {
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    const anyOpen = [el.profileModal, el.bookingModal, el.myBookingsModal, el.becomeTutorModal].some((m) => !m.hidden);
    if (!anyOpen) {
      document.body.style.overflow = "";
    }
  }

  // Render Categories
  function renderCategories() {
    el.categoriesGrid.innerHTML = DATA.categories
      .map(
        (cat) => `
      <button type="button" class="category-card ${state.filters.board === cat.id ? "active" : ""}" data-category-id="${escapeHTML(cat.id)}">
        <span class="cat-icon">${cat.icon}</span>
        <h3>${escapeHTML(cat.title)}</h3>
        <p>${escapeHTML(cat.desc)}</p>
        <span class="cat-meta">${escapeHTML(cat.tutorsLabel)} →</span>
      </button>
    `
      )
      .join("");
  }

  // Render Testimonials & FAQs
  function renderStaticSections() {
    el.testimonialsGrid.innerHTML = DATA.testimonials
      .map(
        (item) => `
      <article class="testimonial-card">
        <span class="testimonial-score">✓ ${escapeHTML(item.score)}</span>
        <p>“${escapeHTML(item.quote)}”</p>
        <div class="testimonial-author">
          <strong>${escapeHTML(item.author)}</strong>
          <span>${escapeHTML(item.location)}</span>
        </div>
      </article>
    `
      )
      .join("");

    el.faqList.innerHTML = DATA.faqs
      .map(
        (faq, idx) => `
      <div class="faq-item">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}" data-faq-idx="${idx}">
          <span>${escapeHTML(faq.q)}</span>
          <span>${idx === 0 ? "−" : "+"}</span>
        </button>
        <div class="faq-answer" ${idx === 0 ? "" : "hidden"}>${escapeHTML(faq.a)}</div>
      </div>
    `
      )
      .join("");
  }

  // Filtering & Sorting
  function getFilteredTutors() {
    const f = state.filters;
    const q = f.search.trim().toLowerCase();

    let list = state.tutors.filter((t) => {
      if (f.savedOnly && !state.savedIds.includes(t.id)) return false;
      if (f.board !== "all" && !t.boards.includes(f.board)) return false;
      if (f.classLevel !== "all" && !t.classes.includes(f.classLevel)) return false;
      if (f.language !== "all" && !t.languages.includes(f.language)) return false;
      if (t.hourlyRate > f.maxPrice) return false;
      if (f.freeDemoOnly && !t.freeDemo) return false;
      if (f.todayOnly && !t.availableToday) return false;
      if (f.topRatedOnly && t.rating < 4.8) return false;

      if (q) {
        const haystack = [
          t.name,
          t.city,
          t.credential,
          t.bio,
          ...t.subjects,
          ...t.boards,
          ...t.languages
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    switch (state.sortBy) {
      case "rating":
        list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case "price-asc":
        list.sort((a, b) => a.hourlyRate - b.hourlyRate);
        break;
      case "price-desc":
        list.sort((a, b) => b.hourlyRate - a.hourlyRate);
        break;
      case "experience":
        list.sort((a, b) => b.experience - a.experience);
        break;
      default:
        list.sort((a, b) => (b.availableToday ? 1 : 0) - (a.availableToday ? 1 : 0) || b.rating - a.rating);
    }

    return list;
  }

  function renderActiveFilterChips() {
    const f = state.filters;
    const chips = [];
    if (f.search.trim()) chips.push({ key: "search", label: `Search: "${f.search.trim()}"` });
    if (f.board !== "all") chips.push({ key: "board", label: `Board: ${f.board}` });
    if (f.classLevel !== "all") chips.push({ key: "classLevel", label: `Level: ${f.classLevel}` });
    if (f.language !== "all") chips.push({ key: "language", label: `Language: ${f.language}` });
    if (f.maxPrice < 2000) chips.push({ key: "maxPrice", label: `Max ${formatINR(f.maxPrice)}/hr` });
    if (f.freeDemoOnly) chips.push({ key: "freeDemoOnly", label: "Free Demo" });
    if (f.todayOnly) chips.push({ key: "todayOnly", label: "Available Today" });
    if (f.topRatedOnly) chips.push({ key: "topRatedOnly", label: "4.8★ & Above" });
    if (f.savedOnly) chips.push({ key: "savedOnly", label: "Saved Tutors" });

    el.activeFilterChips.innerHTML = chips
      .map(
        (c) => `
      <span class="filter-chip">
        ${escapeHTML(c.label)}
        <button type="button" data-clear-chip="${c.key}" aria-label="Remove ${escapeHTML(c.label)}">✕</button>
      </span>
    `
      )
      .join("");
  }

  function renderTutors() {
    const list = getFilteredTutors();
    renderCategories();
    renderActiveFilterChips();

    el.resultsMeta.innerHTML = `Showing <strong>${list.length}</strong> verified tutor${list.length === 1 ? "" : "s"} across India`;

    if (list.length === 0) {
      el.tutorsGrid.innerHTML = "";
      el.emptyTutorsState.hidden = false;
      return;
    }

    el.emptyTutorsState.hidden = true;
    el.tutorsGrid.innerHTML = list
      .map((t) => {
        const isSaved = state.savedIds.includes(t.id);
        return `
        <article class="tutor-card" data-tutor-id="${escapeHTML(t.id)}">
          <div class="tutor-card-head">
            <div class="tutor-identity">
              <div class="tutor-avatar" style="background: ${escapeHTML(t.avatarBg)};">
                ${escapeHTML(t.initials)}
                <span class="verified-dot" title="Aadhaar & Degree Verified">✓</span>
              </div>
              <div>
                <div class="tutor-name-row">
                  <h3>${escapeHTML(t.name)}</h3>
                </div>
                <p class="tutor-cred">${escapeHTML(t.credential)}</p>
                <div class="tutor-rating-line">
                  <span><span class="star-gold">★</span> ${t.rating.toFixed(2)} (${t.reviewCount})</span>
                  <span>·</span>
                  <span class="tutor-city">📍 ${escapeHTML(t.city)}</span>
                </div>
              </div>
            </div>
            <button type="button" class="save-btn ${isSaved ? "saved" : ""}" data-toggle-save="${escapeHTML(t.id)}" aria-label="${isSaved ? "Remove from saved" : "Save tutor"}">
              ${isSaved ? "♥" : "♡"}
            </button>
          </div>

          <div class="tutor-tags">
            ${t.boards.slice(0, 3).map((b) => `<span class="pill-board">${escapeHTML(b)}</span>`).join("")}
            ${t.subjects.slice(0, 2).map((s) => `<span class="pill-subject">${escapeHTML(s)}</span>`).join("")}
            ${t.freeDemo ? `<span class="pill-demo">₹0 Demo</span>` : ""}
          </div>

          <p class="tutor-bio-snippet">${escapeHTML(t.bio)}</p>

          <div class="tutor-meta-row">
            <span>🗣️ <strong>${escapeHTML(t.languages.join(", "))}</strong></span>
            <span>${t.availableToday ? "🟢 <strong>Slot Today</strong>" : "📅 Tomorrow IST"}</span>
          </div>

          <div class="tutor-card-foot">
            <div class="price-block">
              <strong>${formatINR(t.hourlyRate)}</strong><span>/hr</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-outline btn-sm" data-view-profile="${escapeHTML(t.id)}">View Profile</button>
              <button type="button" class="btn btn-primary btn-sm" data-book-tutor="${escapeHTML(t.id)}">Book Demo</button>
            </div>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function syncFilterInputsFromState() {
    el.filterSearch.value = state.filters.search;
    el.filterBoard.value = state.filters.board;
    el.filterClass.value = state.filters.classLevel;
    el.filterLanguage.value = state.filters.language;
    el.filterMaxPrice.value = state.filters.maxPrice;
    el.maxPriceLabel.textContent = `${formatINR(state.filters.maxPrice)}/hr`;
    el.filterFreeDemo.checked = state.filters.freeDemoOnly;
    el.filterTodaySlot.checked = state.filters.todayOnly;
    el.filterTopRated.checked = state.filters.topRatedOnly;
    el.btnShowSavedOnly.classList.toggle("active", state.filters.savedOnly);
    el.btnShowSavedOnly.setAttribute("aria-pressed", String(state.filters.savedOnly));
  }

  function resetAllFilters() {
    state.filters = {
      search: "",
      board: "all",
      classLevel: "all",
      language: "all",
      maxPrice: 2000,
      freeDemoOnly: false,
      todayOnly: false,
      topRatedOnly: false,
      savedOnly: false
    };
    syncFilterInputsFromState();
    renderTutors();
  }

  // Tutor Profile Modal
  function openProfileModal(tutorId) {
    const tutor = state.tutors.find((t) => t.id === tutorId);
    if (!tutor) return;

    el.profileModalBody.innerHTML = `
      <div class="profile-hero">
        <div class="tutor-avatar" style="width: 72px; height: 72px; font-size: 1.35rem; background: ${escapeHTML(tutor.avatarBg)};">
          ${escapeHTML(tutor.initials)}
          <span class="verified-dot">✓</span>
        </div>
        <div>
          <span class="section-kicker">${escapeHTML(tutor.boards.join(" · "))}</span>
          <h2 id="profileModalTitle" style="margin: 0 0 4px;">${escapeHTML(tutor.name)}</h2>
          <p style="margin: 0; color: var(--ink-soft); font-weight: 600;">${escapeHTML(tutor.credential)} · 📍 ${escapeHTML(tutor.city)}</p>
        </div>
      </div>

      <div class="profile-stats-grid">
        <div class="p-stat">
          <strong>★ ${tutor.rating.toFixed(2)}</strong>
          <span>${tutor.reviewCount} Verified Reviews</span>
        </div>
        <div class="p-stat">
          <strong>${tutor.experience} Years</strong>
          <span>Teaching Experience</span>
        </div>
        <div class="p-stat">
          <strong>${tutor.sessionsCompleted.toLocaleString("en-IN")}+</strong>
          <span>1-on-1 Sessions</span>
        </div>
        <div class="p-stat">
          <strong>${formatINR(tutor.hourlyRate)}/hr</strong>
          <span>${tutor.freeDemo ? "₹0 First Demo" : "Standard Rate"}</span>
        </div>
      </div>

      <div class="profile-section">
        <h4>About Mentor &amp; Teaching Methodology</h4>
        <p style="margin: 0; color: var(--ink-soft);">${escapeHTML(tutor.bio)}</p>
      </div>

      <div class="profile-section">
        <h4>Subjects &amp; Languages</h4>
        <div class="tutor-tags">
          ${tutor.subjects.map((s) => `<span class="pill-subject">${escapeHTML(s)}</span>`).join("")}
          ${tutor.languages.map((l) => `<span class="pill-board">🗣️ ${escapeHTML(l)}</span>`).join("")}
        </div>
      </div>

      <div class="profile-section">
        <h4>Verification &amp; Key Highlights</h4>
        <ul style="margin: 0; padding-left: 18px; color: var(--ink-soft);">
          ${tutor.highlights.map((h) => `<li style="margin-bottom: 4px;">${escapeHTML(h)}</li>`).join("")}
        </ul>
      </div>

      <div class="profile-section">
        <h4>Recent Indian Student &amp; Parent Reviews</h4>
        ${tutor.reviews
          .map(
            (r) => `
          <div class="review-mini">
            <div class="review-mini-head">
              <strong>${escapeHTML(r.student)}</strong>
              <span style="color: var(--emerald); font-weight: 700;">${escapeHTML(r.score)}</span>
            </div>
            <p style="margin: 0; font-size: 0.86rem; color: var(--ink-soft);">${escapeHTML(r.text)}</p>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="modal-actions-between">
        <div>
          <strong style="font-size: 1.15rem;">${formatINR(tutor.hourlyRate)}/hr</strong>
          <span style="font-size: 0.82rem; color: var(--ink-muted);"> · Responds in ~${escapeHTML(tutor.responseTime)}</span>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-outline" data-close-modal="profileModal">Close</button>
          <button type="button" class="btn btn-primary" data-book-from-profile="${escapeHTML(tutor.id)}">Book ₹0 Demo / Session</button>
        </div>
      </div>
    `;
    openModal(el.profileModal);
  }

  // Multi-Step Booking Modal
  function isSlotTaken(tutorId, dateISO, slotTime, ignoreBookingId = null) {
    return state.bookings.some(
      (b) =>
        b.status === "confirmed" &&
        b.id !== ignoreBookingId &&
        b.tutorId === tutorId &&
        b.dateISO === dateISO &&
        b.slotTime === slotTime
    );
  }

  function startBookingFlow(tutorId, rescheduleBookingId = null) {
    const tutor = state.tutors.find((t) => t.id === tutorId);
    if (!tutor) return;

    const existingBooking = rescheduleBookingId
      ? state.bookings.find((b) => b.id === rescheduleBookingId)
      : null;

    const dates = getUpcomingDates(7);
    const defaultDate = existingBooking ? existingBooking.dateISO : dates[0].iso;

    state.bookingDraft = {
      step: existingBooking ? 2 : 1,
      tutorId: tutor.id,
      rescheduleBookingId,
      planType: existingBooking ? existingBooking.planType : "demo", // demo | single | pack8
      studentName: existingBooking ? existingBooking.studentName : "",
      studentPhone: existingBooking ? existingBooking.studentPhone : "",
      studentBoard: existingBooking ? existingBooking.studentBoard : tutor.boards[0] || "CBSE",
      studentGoal: existingBooking ? existingBooking.studentGoal : "",
      dateISO: defaultDate,
      slotTime: "",
      paymentMethod: "UPI",
      upiId: "",
      promoCode: "",
      promoApplied: false,
      confirmedBooking: null
    };

    renderBookingStep();
    openModal(el.bookingModal);
  }

  function calculatePricing(tutor, draft) {
    if (draft.planType === "demo") {
      return { base: 0, packDiscount: 0, promoDiscount: 0, total: 0, label: "30-Min 1-on-1 Trial Demo" };
    }
    if (draft.planType === "single") {
      const base = tutor.hourlyRate;
      const promoDiscount = draft.promoApplied ? Math.round(base * 0.1) : 0;
      return { base, packDiscount: 0, promoDiscount, total: base - promoDiscount, label: "1-Hour 1-on-1 Session" };
    }
    // 8-session monthly pack (15% off built in)
    const raw = tutor.hourlyRate * 8;
    const packDiscount = Math.round(raw * 0.15);
    const afterPack = raw - packDiscount;
    const promoDiscount = draft.promoApplied ? Math.round(afterPack * 0.1) : 0;
    return {
      base: raw,
      packDiscount,
      promoDiscount,
      total: afterPack - promoDiscount,
      label: "8-Session Monthly Pack (15% Off)"
    };
  }

  function renderBookingStep() {
    const d = state.bookingDraft;
    const tutor = state.tutors.find((t) => t.id === d.tutorId);
    if (!tutor) return;

    const pricing = calculatePricing(tutor, d);
    const dates = getUpcomingDates(7);

    const stepDots = [1, 2, 3, 4]
      .map((num) => `<div class="step-dot ${d.step === num ? "active" : d.step > num ? "done" : ""}"></div>`)
      .join("");

    if (d.step === 1) {
      el.bookingModalBody.innerHTML = `
        <span class="section-kicker">STEP 1 OF 3 · SESSION &amp; STUDENT DETAILS</span>
        <h2 id="bookingModalTitle" style="margin: 0 0 6px;">Book ${escapeHTML(tutor.name)}</h2>
        <p style="margin: 0 0 12px; font-size: 0.88rem; color: var(--ink-soft);">${escapeHTML(tutor.credential)}</p>
        <div class="step-indicator">${stepDots}</div>

        <label style="font-size: 0.82rem; font-weight: 700; color: var(--ink-soft);">Select Session Package</label>
        <div class="plan-cards">
          <button type="button" class="plan-card ${d.planType === "demo" ? "selected" : ""}" data-select-plan="demo">
            <strong>30-Min Demo</strong>
            <div class="plan-price">₹0</div>
            <small>Free 1-on-1 trial first</small>
          </button>
          <button type="button" class="plan-card ${d.planType === "single" ? "selected" : ""}" data-select-plan="single">
            <strong>Single 1-Hr Class</strong>
            <div class="plan-price">${formatINR(tutor.hourlyRate)}</div>
            <small>Pay per session</small>
          </button>
          <button type="button" class="plan-card ${d.planType === "pack8" ? "selected" : ""}" data-select-plan="pack8">
            <strong>8-Class Monthly</strong>
            <div class="plan-price">${formatINR(Math.round(tutor.hourlyRate * 8 * 0.85))}</div>
            <small>Save 15% + notes</small>
          </button>
        </div>

        <div class="form-row-2">
          <div class="form-field">
            <label for="bkStudentName">Student Full Name *</label>
            <input type="text" id="bkStudentName" value="${escapeHTML(d.studentName)}" placeholder="e.g. Aarav Verma" />
          </div>
          <div class="form-field">
            <label for="bkStudentPhone">WhatsApp / Mobile (+91) *</label>
            <input type="tel" id="bkStudentPhone" value="${escapeHTML(d.studentPhone)}" placeholder="e.g. 98765 43210" />
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label for="bkStudentBoard">Board / Target Exam</label>
            <select id="bkStudentBoard">
              ${["CBSE", "ICSE", "JEE", "NEET", "CUET", "State Board", "Coding", "Languages"]
                .map((b) => `<option value="${b}" ${d.studentBoard === b ? "selected" : ""}>${b}</option>`)
                .join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="bkStudentGoal">Class &amp; Topic Focus</label>
            <input type="text" id="bkStudentGoal" value="${escapeHTML(d.studentGoal)}" placeholder="e.g. Class 12 Electrostatics" />
          </div>
        </div>

        <div class="modal-actions-between">
          <button type="button" class="btn btn-ghost" data-close-modal="bookingModal">Cancel</button>
          <button type="button" class="btn btn-primary" id="btnBookStep1Next">Choose IST Slot →</button>
        </div>
      `;
      return;
    }

    if (d.step === 2) {
      el.bookingModalBody.innerHTML = `
        <span class="section-kicker">${d.rescheduleBookingId ? "RESCHEDULE SESSION" : "STEP 2 OF 3"} · PICK DATE &amp; IST SLOT</span>
        <h2 id="bookingModalTitle" style="margin: 0 0 6px;">Select IST Timing with ${escapeHTML(tutor.name)}</h2>
        <p style="margin: 0 0 12px; font-size: 0.85rem; color: var(--ink-soft);">All timings are in Indian Standard Time (IST · GMT+5:30). Already-booked slots are locked automatically.</p>
        <div class="step-indicator">${stepDots}</div>

        <label style="font-size: 0.82rem; font-weight: 700; color: var(--ink-soft);">1. Choose Date</label>
        <div class="date-pills">
          ${dates
            .slice(0, 4)
            .map(
              (dt) => `
            <button type="button" class="date-pill ${d.dateISO === dt.iso ? "selected" : ""}" data-select-date="${dt.iso}">
              <div>${escapeHTML(dt.label)}</div>
              <small style="font-weight: 500; color: var(--ink-muted);">${escapeHTML(dt.sub)}</small>
            </button>
          `
            )
            .join("")}
        </div>

        <label style="font-size: 0.82rem; font-weight: 700; color: var(--ink-soft);">2. Choose Available Slot (IST)</label>
        <div class="slots-grid">
          ${IST_SLOTS.map((slot) => {
            const taken = isSlotTaken(tutor.id, d.dateISO, slot, d.rescheduleBookingId);
            return `
              <button type="button" class="slot-pill ${d.slotTime === slot ? "selected" : ""}" data-select-slot="${escapeHTML(slot)}" ${taken ? "disabled" : ""}>
                ${escapeHTML(slot)} ${taken ? "(Booked)" : ""}
              </button>
            `;
          }).join("")}
        </div>

        <div class="modal-actions-between">
          ${
            d.rescheduleBookingId
              ? `<button type="button" class="btn btn-ghost" data-close-modal="bookingModal">Cancel</button>
                 <button type="button" class="btn btn-primary" id="btnConfirmReschedule">Confirm New IST Slot</button>`
              : `<button type="button" class="btn btn-ghost" id="btnBookBackTo1">← Back</button>
                 <button type="button" class="btn btn-primary" id="btnBookStep2Next">Review &amp; Confirm →</button>`
          }
        </div>
      `;
      return;
    }

    if (d.step === 3) {
      const selectedDateObj = dates.find((dt) => dt.iso === d.dateISO) || { label: d.dateISO, sub: "" };
      el.bookingModalBody.innerHTML = `
        <span class="section-kicker">STEP 3 OF 3 · ${pricing.total === 0 ? "FREE DEMO CONFIRMATION" : "INDIAN CHECKOUT (UPI / CARDS)"}</span>
        <h2 id="bookingModalTitle" style="margin: 0 0 10px;">Confirm Your Booking</h2>
        <div class="step-indicator">${stepDots}</div>

        <div class="summary-box">
          <div class="summary-line"><span>Tutor</span><strong>${escapeHTML(tutor.name)}</strong></div>
          <div class="summary-line"><span>Student</span><strong>${escapeHTML(d.studentName)} (${escapeHTML(d.studentBoard)})</strong></div>
          <div class="summary-line"><span>Package</span><strong>${escapeHTML(pricing.label)}</strong></div>
          <div class="summary-line"><span>Schedule</span><strong>${escapeHTML(selectedDateObj.label)} (${escapeHTML(selectedDateObj.sub)}) · ${escapeHTML(d.slotTime)}</strong></div>
          ${pricing.packDiscount > 0 ? `<div class="summary-line" style="color: var(--emerald);"><span>Monthly Pack Discount (15%)</span><strong>−${formatINR(pricing.packDiscount)}</strong></div>` : ""}
          ${pricing.promoDiscount > 0 ? `<div class="summary-line" style="color: var(--emerald);"><span>Promo Code (VIDYA10)</span><strong>−${formatINR(pricing.promoDiscount)}</strong></div>` : ""}
          <div class="summary-line total"><span>Total Payable (INR)</span><span style="color: var(--accent);">${formatINR(pricing.total)}</span></div>
        </div>

        ${
          pricing.total > 0
            ? `
          <div class="promo-row">
            <input type="text" id="bkPromoInput" placeholder="Promo code (try VIDYA10)" value="${escapeHTML(d.promoCode)}" />
            <button type="button" class="btn btn-outline btn-sm" id="btnApplyPromo">${d.promoApplied ? "Applied ✓" : "Apply"}</button>
          </div>
          <label style="font-size: 0.82rem; font-weight: 700; color: var(--ink-soft);">Select Indian Payment Mode</label>
          <div class="payment-methods">
            <button type="button" class="pay-method-btn ${d.paymentMethod === "UPI" ? "selected" : ""}" data-pay-method="UPI">UPI (GPay / PhonePe)</button>
            <button type="button" class="pay-method-btn ${d.paymentMethod === "Card" ? "selected" : ""}" data-pay-method="Card">RuPay / Visa / MC</button>
            <button type="button" class="pay-method-btn ${d.paymentMethod === "NetBanking" ? "selected" : ""}" data-pay-method="NetBanking">NetBanking</button>
          </div>
          ${
            d.paymentMethod === "UPI"
              ? `<div class="form-field">
                   <label for="bkUpiId">Enter UPI ID (Optional for Instant Demo Flow)</label>
                   <input type="text" id="bkUpiId" value="${escapeHTML(d.upiId)}" placeholder="e.g. student@okicici or 9876543210@ybl" />
                 </div>`
              : ""
          }
        `
            : `<p style="font-size: 0.86rem; color: var(--emerald); font-weight: 700; margin: 0 0 14px;">✓ ₹0 due today. Instant booking confirmation + whiteboard link!</p>`
        }

        <div class="modal-actions-between">
          <button type="button" class="btn btn-ghost" id="btnBookBackTo2">← Change Slot</button>
          <button type="button" class="btn btn-primary" id="btnCompleteBooking">
            ${pricing.total === 0 ? "Confirm Free Demo ✓" : `Pay ${formatINR(pricing.total)} & Book ✓`}
          </button>
        </div>
      `;
      return;
    }

    // Step 4: Confirmed Ticket
    const b = d.confirmedBooking;
    el.bookingModalBody.innerHTML = `
      <div class="step-indicator">${stepDots}</div>
      <div class="ticket-box">
        <div style="font-size: 2.2rem;">🎉</div>
        <h2 id="bookingModalTitle" style="margin: 4px 0;">Class Confirmed!</h2>
        <div class="ticket-id">Booking ID: ${escapeHTML(b.id)}</div>
        <p style="margin: 0 0 14px; font-size: 0.88rem; color: var(--ink-soft);">WhatsApp &amp; calendar reminder ready for <strong>+91 ${escapeHTML(b.studentPhone)}</strong>.</p>
        <div class="ticket-details">
          <div><strong>Tutor:</strong> ${escapeHTML(b.tutorName)}</div>
          <div><strong>Student:</strong> ${escapeHTML(b.studentName)} (${escapeHTML(b.studentBoard)})</div>
          <div><strong>Package:</strong> ${escapeHTML(b.planLabel)} (${formatINR(b.amountPaid)})</div>
          <div><strong>Schedule:</strong> ${escapeHTML(b.dateLabel)} at ${escapeHTML(b.slotTime)}</div>
          <div><strong>Live Classroom:</strong> <span style="color: var(--accent); font-weight: 700;">${escapeHTML(b.meetLink)}</span></div>
        </div>
        <div class="modal-actions-between" style="justify-content: center;">
          <button type="button" class="btn btn-outline" id="btnViewMyBookingsAfterConfirm">View in My Bookings</button>
          <button type="button" class="btn btn-primary" data-close-modal="bookingModal">Done</button>
        </div>
      </div>
    `;
  }

  function completeBooking() {
    const d = state.bookingDraft;
    const tutor = state.tutors.find((t) => t.id === d.tutorId);
    if (!tutor) return;

    const pricing = calculatePricing(tutor, d);
    const dates = getUpcomingDates(7);
    const dateObj = dates.find((dt) => dt.iso === d.dateISO);
    const dateLabel = dateObj ? `${dateObj.label}, ${dateObj.sub}` : d.dateISO;

    const bookingId = "VS-2026-" + Math.floor(1000 + Math.random() * 9000);
    const newBooking = {
      id: bookingId,
      tutorId: tutor.id,
      tutorName: tutor.name,
      tutorCity: tutor.city,
      planType: d.planType,
      planLabel: pricing.label,
      amountPaid: pricing.total,
      paymentMethod: pricing.total === 0 ? "Free Trial" : d.paymentMethod,
      studentName: d.studentName,
      studentPhone: d.studentPhone,
      studentBoard: d.studentBoard,
      studentGoal: d.studentGoal,
      dateISO: d.dateISO,
      dateLabel,
      slotTime: d.slotTime,
      meetLink: `https://meet.vidyasetu.in/${bookingId.toLowerCase()}`,
      status: "confirmed",
      createdAt: new Date().toISOString()
    };

    state.bookings.unshift(newBooking);
    saveBookings();
    d.confirmedBooking = newBooking;
    d.step = 4;
    renderBookingStep();
    showToast(`Booking ${bookingId} confirmed with ${tutor.name}!`);
  }

  // My Bookings Modal
  function renderMyBookings() {
    updateBadges();
    const tab = state.activeBookingsTab;

    document.querySelectorAll("[data-bookings-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.bookingsTab === tab);
    });

    if (tab === "saved") {
      const savedTutors = state.tutors.filter((t) => state.savedIds.includes(t.id));
      if (savedTutors.length === 0) {
        el.myBookingsBody.innerHTML = `<p style="color: var(--ink-muted); text-align: center; padding: 28px 0;">You haven't saved any tutors yet. Click ♡ on any tutor card to shortlist them.</p>`;
        return;
      }
      el.myBookingsBody.innerHTML = savedTutors
        .map(
          (t) => `
        <div class="booking-item">
          <div>
            <strong>${escapeHTML(t.name)}</strong> · <span style="color: var(--ink-soft);">${escapeHTML(t.credential)}</span>
            <div style="font-size: 0.83rem; color: var(--ink-muted);">${escapeHTML(t.subjects.slice(0, 3).join(", "))} · ${formatINR(t.hourlyRate)}/hr</div>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-outline btn-sm" data-toggle-save="${escapeHTML(t.id)}">Remove</button>
            <button type="button" class="btn btn-primary btn-sm" data-book-from-dashboard="${escapeHTML(t.id)}">Book Demo</button>
          </div>
        </div>
      `
        )
        .join("");
      return;
    }

    const filterStatus = tab === "upcoming" ? "confirmed" : "cancelled";
    const items = state.bookings.filter((b) => b.status === filterStatus);

    if (items.length === 0) {
      el.myBookingsBody.innerHTML = `
        <div style="text-align: center; padding: 30px 12px;">
          <p style="color: var(--ink-muted); margin-bottom: 14px;">No ${tab} sessions yet.</p>
          ${tab === "upcoming" ? `<button type="button" class="btn btn-primary btn-sm" data-close-modal="myBookingsModal" onclick="document.getElementById('tutors').scrollIntoView()">Browse Tutors</button>` : ""}
        </div>
      `;
      return;
    }

    el.myBookingsBody.innerHTML = items
      .map(
        (b) => `
      <div class="booking-item">
        <div>
          <span class="booking-status ${b.status === "confirmed" ? "status-confirmed" : "status-cancelled"}">
            ${b.status === "confirmed" ? "✓ Confirmed" : "✕ Cancelled"} · ${escapeHTML(b.id)}
          </span>
          <div><strong>${escapeHTML(b.tutorName)}</strong> — ${escapeHTML(b.planLabel)}</div>
          <div style="font-size: 0.84rem; color: var(--ink-soft);">
            📅 ${escapeHTML(b.dateLabel)} at <strong>${escapeHTML(b.slotTime)}</strong> · Student: ${escapeHTML(b.studentName)} (${escapeHTML(b.studentBoard)})
          </div>
          <div style="font-size: 0.8rem; color: var(--ink-muted); margin-top: 2px;">
            Paid: <strong>${formatINR(b.amountPaid)}</strong> (${escapeHTML(b.paymentMethod)})
            ${b.status === "confirmed" ? ` · 🔗 <span style="color: var(--accent);">${escapeHTML(b.meetLink)}</span>` : ""}
          </div>
        </div>
        ${
          b.status === "confirmed"
            ? `
          <div class="card-actions">
            <button type="button" class="btn btn-outline btn-sm" data-copy-link="${escapeHTML(b.meetLink)}">Copy Link</button>
            <button type="button" class="btn btn-outline btn-sm" data-reschedule-id="${escapeHTML(b.id)}">Reschedule</button>
            <button type="button" class="btn btn-ghost btn-sm" style="color: #B91C1C;" data-cancel-id="${escapeHTML(b.id)}">Cancel</button>
          </div>
        `
            : ""
        }
      </div>
    `
      )
      .join("");
  }

  // Event Bindings
  function bindEvents() {
    // Mobile menu
    el.btnMobileMenu.addEventListener("click", () => {
      const isOpen = !el.mobileNav.hidden;
      el.mobileNav.hidden = isOpen;
      el.btnMobileMenu.setAttribute("aria-expanded", String(!isOpen));
    });

    el.mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        el.mobileNav.hidden = true;
        el.btnMobileMenu.setAttribute("aria-expanded", "false");
      });
    });

    // Hero Search
    el.heroSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.filters.search = el.heroSubjectInput.value;
      state.filters.board = el.heroBoardSelect.value;
      state.filters.language = el.heroLangSelect.value;
      state.filters.savedOnly = false;
      syncFilterInputsFromState();
      renderTutors();
      document.getElementById("tutors").scrollIntoView({ behavior: "smooth" });
    });

    // Popular tags
    document.querySelectorAll(".tag-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.filters.search = pill.dataset.query || "";
        state.filters.board = pill.dataset.board || "all";
        state.filters.savedOnly = false;
        el.heroSubjectInput.value = state.filters.search;
        el.heroBoardSelect.value = state.filters.board;
        syncFilterInputsFromState();
        renderTutors();
        document.getElementById("tutors").scrollIntoView({ behavior: "smooth" });
      });
    });

    // Categories click
    el.categoriesGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-category-id]");
      if (!card) return;
      const catId = card.dataset.categoryId;
      state.filters.board = state.filters.board === catId ? "all" : catId;
      state.filters.savedOnly = false;
      syncFilterInputsFromState();
      renderTutors();
      document.getElementById("tutors").scrollIntoView({ behavior: "smooth" });
    });

    // Footer board shortcuts
    document.querySelectorAll("[data-footer-board]").forEach((link) => {
      link.addEventListener("click", () => {
        state.filters.board = link.dataset.footerBoard;
        state.filters.savedOnly = false;
        syncFilterInputsFromState();
        renderTutors();
      });
    });

    // Sidebar Filters
    el.filterSearch.addEventListener("input", () => {
      state.filters.search = el.filterSearch.value;
      renderTutors();
    });
    el.filterBoard.addEventListener("change", () => {
      state.filters.board = el.filterBoard.value;
      renderTutors();
    });
    el.filterClass.addEventListener("change", () => {
      state.filters.classLevel = el.filterClass.value;
      renderTutors();
    });
    el.filterLanguage.addEventListener("change", () => {
      state.filters.language = el.filterLanguage.value;
      renderTutors();
    });
    el.filterMaxPrice.addEventListener("input", () => {
      state.filters.maxPrice = Number(el.filterMaxPrice.value);
      el.maxPriceLabel.textContent = `${formatINR(state.filters.maxPrice)}/hr`;
      renderTutors();
    });
    el.filterFreeDemo.addEventListener("change", () => {
      state.filters.freeDemoOnly = el.filterFreeDemo.checked;
      renderTutors();
    });
    el.filterTodaySlot.addEventListener("change", () => {
      state.filters.todayOnly = el.filterTodaySlot.checked;
      renderTutors();
    });
    el.filterTopRated.addEventListener("change", () => {
      state.filters.topRatedOnly = el.filterTopRated.checked;
      renderTutors();
    });
    el.sortSelect.addEventListener("change", () => {
      state.sortBy = el.sortSelect.value;
      renderTutors();
    });

    el.btnShowSavedOnly.addEventListener("click", () => {
      state.filters.savedOnly = !state.filters.savedOnly;
      syncFilterInputsFromState();
      renderTutors();
    });

    el.btnResetFilters.addEventListener("click", resetAllFilters);
    el.btnEmptyReset.addEventListener("click", resetAllFilters);

    // Clear individual chip
    el.activeFilterChips.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-clear-chip]");
      if (!btn) return;
      const key = btn.dataset.clearChip;
      if (key === "search") state.filters.search = "";
      if (key === "board") state.filters.board = "all";
      if (key === "classLevel") state.filters.classLevel = "all";
      if (key === "language") state.filters.language = "all";
      if (key === "maxPrice") state.filters.maxPrice = 2000;
      if (key === "freeDemoOnly") state.filters.freeDemoOnly = false;
      if (key === "todayOnly") state.filters.todayOnly = false;
      if (key === "topRatedOnly") state.filters.topRatedOnly = false;
      if (key === "savedOnly") state.filters.savedOnly = false;
      syncFilterInputsFromState();
      renderTutors();
    });

    // Tutor Card Actions (delegated)
    el.tutorsGrid.addEventListener("click", (e) => {
      const saveBtn = e.target.closest("[data-toggle-save]");
      if (saveBtn) {
        const id = saveBtn.dataset.toggleSave;
        if (state.savedIds.includes(id)) {
          state.savedIds = state.savedIds.filter((x) => x !== id);
          showToast("Removed tutor from Saved");
        } else {
          state.savedIds.push(id);
          showToast("Tutor saved to your shortlist");
        }
        saveBookmarks();
        renderTutors();
        return;
      }

      const viewBtn = e.target.closest("[data-view-profile]");
      if (viewBtn) {
        openProfileModal(viewBtn.dataset.viewProfile);
        return;
      }

      const bookBtn = e.target.closest("[data-book-tutor]");
      if (bookBtn) {
        startBookingFlow(bookBtn.dataset.bookTutor);
      }
    });

    // Profile Modal Actions
    el.profileModalBody.addEventListener("click", (e) => {
      const bookBtn = e.target.closest("[data-book-from-profile]");
      if (bookBtn) {
        const id = bookBtn.dataset.bookFromProfile;
        closeModal(el.profileModal);
        startBookingFlow(id);
      }
    });

    // Booking Modal Interactions
    el.bookingModalBody.addEventListener("click", (e) => {
      const d = state.bookingDraft;
      if (!d) return;

      const planBtn = e.target.closest("[data-select-plan]");
      if (planBtn) {
        d.planType = planBtn.dataset.selectPlan;
        renderBookingStep();
        return;
      }

      const dateBtn = e.target.closest("[data-select-date]");
      if (dateBtn) {
        d.dateISO = dateBtn.dataset.selectDate;
        d.slotTime = "";
        renderBookingStep();
        return;
      }

      const slotBtn = e.target.closest("[data-select-slot]");
      if (slotBtn && !slotBtn.disabled) {
        d.slotTime = slotBtn.dataset.selectSlot;
        renderBookingStep();
        return;
      }

      const payBtn = e.target.closest("[data-pay-method]");
      if (payBtn) {
        d.paymentMethod = payBtn.dataset.payMethod;
        renderBookingStep();
        return;
      }

      if (e.target.id === "btnBookStep1Next") {
        const name = document.getElementById("bkStudentName").value.trim();
        const phone = document.getElementById("bkStudentPhone").value.trim();
        if (!name || phone.replace(/\D/g, "").length < 10) {
          showToast("Please enter student name & valid 10-digit mobile number.");
          return;
        }
        d.studentName = name;
        d.studentPhone = phone;
        d.studentBoard = document.getElementById("bkStudentBoard").value;
        d.studentGoal = document.getElementById("bkStudentGoal").value.trim();
        d.step = 2;
        renderBookingStep();
        return;
      }

      if (e.target.id === "btnBookBackTo1") {
        d.step = 1;
        renderBookingStep();
        return;
      }

      if (e.target.id === "btnBookStep2Next") {
        if (!d.slotTime) {
          showToast("Please pick an available IST time slot.");
          return;
        }
        d.step = 3;
        renderBookingStep();
        return;
      }

      if (e.target.id === "btnConfirmReschedule") {
        if (!d.slotTime) {
          showToast("Please pick a new IST time slot.");
          return;
        }
        const booking = state.bookings.find((b) => b.id === d.rescheduleBookingId);
        if (booking) {
          const dates = getUpcomingDates(7);
          const dateObj = dates.find((dt) => dt.iso === d.dateISO);
          booking.dateISO = d.dateISO;
          booking.dateLabel = dateObj ? `${dateObj.label}, ${dateObj.sub}` : d.dateISO;
          booking.slotTime = d.slotTime;
          saveBookings();
          showToast(`Rescheduled ${booking.id} to ${booking.dateLabel}, ${booking.slotTime}`);
        }
        closeModal(el.bookingModal);
        renderMyBookings();
        openModal(el.myBookingsModal);
        return;
      }

      if (e.target.id === "btnBookBackTo2") {
        d.step = 2;
        renderBookingStep();
        return;
      }

      if (e.target.id === "btnApplyPromo") {
        const codeInput = document.getElementById("bkPromoInput");
        const code = (codeInput ? codeInput.value : "").trim().toUpperCase();
        d.promoCode = code;
        if (code === "VIDYA10") {
          d.promoApplied = true;
          showToast("Promo VIDYA10 applied — 10% off!");
        } else {
          d.promoApplied = false;
          showToast("Invalid code. Try VIDYA10 for 10% off!");
        }
        renderBookingStep();
        return;
      }

      if (e.target.id === "btnCompleteBooking") {
        const upiInput = document.getElementById("bkUpiId");
        if (upiInput) d.upiId = upiInput.value.trim();
        completeBooking();
        return;
      }

      if (e.target.id === "btnViewMyBookingsAfterConfirm") {
        closeModal(el.bookingModal);
        state.activeBookingsTab = "upcoming";
        renderMyBookings();
        openModal(el.myBookingsModal);
      }
    });

    // My Bookings Open & Tabs
    [el.btnOpenBookings, el.btnMobileBookings].forEach((btn) => {
      btn.addEventListener("click", () => {
        el.mobileNav.hidden = true;
        renderMyBookings();
        openModal(el.myBookingsModal);
      });
    });

    document.querySelectorAll("[data-bookings-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeBookingsTab = btn.dataset.bookingsTab;
        renderMyBookings();
      });
    });

    el.myBookingsBody.addEventListener("click", (e) => {
      const cancelBtn = e.target.closest("[data-cancel-id]");
      if (cancelBtn) {
        const id = cancelBtn.dataset.cancelId;
        const b = state.bookings.find((item) => item.id === id);
        if (b) {
          b.status = "cancelled";
          saveBookings();
          renderMyBookings();
          showToast(`Booking ${id} cancelled. Slot released.`);
        }
        return;
      }

      const reschedBtn = e.target.closest("[data-reschedule-id]");
      if (reschedBtn) {
        const id = reschedBtn.dataset.rescheduleId;
        const b = state.bookings.find((item) => item.id === id);
        if (b) {
          closeModal(el.myBookingsModal);
          startBookingFlow(b.tutorId, b.id);
        }
        return;
      }

      const copyBtn = e.target.closest("[data-copy-link]");
      if (copyBtn) {
        const link = copyBtn.dataset.copyLink;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(link).catch(() => {});
        }
        showToast("Classroom link copied!");
        return;
      }

      const toggleSaveBtn = e.target.closest("[data-toggle-save]");
      if (toggleSaveBtn) {
        const id = toggleSaveBtn.dataset.toggleSave;
        state.savedIds = state.savedIds.filter((x) => x !== id);
        saveBookmarks();
        renderMyBookings();
        renderTutors();
        return;
      }

      const bookDashBtn = e.target.closest("[data-book-from-dashboard]");
      if (bookDashBtn) {
        const id = bookDashBtn.dataset.bookFromDashboard;
        closeModal(el.myBookingsModal);
        startBookingFlow(id);
      }
    });

    // Become a Tutor Modal
    [el.btnOpenBecomeTutor, el.btnMobileBecomeTutor].forEach((btn) => {
      btn.addEventListener("click", () => {
        el.mobileNav.hidden = true;
        openModal(el.becomeTutorModal);
      });
    });

    el.becomeTutorForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("appTutorName").value.trim();
      const city = document.getElementById("appTutorCity").value.trim();
      const degree = document.getElementById("appTutorDegree").value.trim();
      const rate = Number(document.getElementById("appTutorRate").value) || 650;
      const subjects = document
        .getElementById("appTutorSubjects")
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const board = document.getElementById("appTutorBoard").value;
      const languages = document
        .getElementById("appTutorLanguages")
        .value.split(",")
        .map((l) => l.trim())
        .filter(Boolean);
      const exp = Number(document.getElementById("appTutorExp").value) || 3;
      const bio = document.getElementById("appTutorBio").value.trim();

      const initials = name
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() || "")
        .join("");

      const newTutor = {
        id: "custom-" + Date.now(),
        name,
        initials: initials || "VT",
        avatarBg: "linear-gradient(135deg, #E85D04, #F48C06)",
        city,
        credential: degree,
        experience: exp,
        rating: 5.0,
        reviewCount: 1,
        sessionsCompleted: 12,
        hourlyRate: rate,
        freeDemo: true,
        availableToday: true,
        boards: [board],
        classes: ["Class 6-8", "Class 9-10", "Class 11-12", "Competitive"],
        subjects: subjects.length ? subjects : ["General Mentoring"],
        languages: languages.length ? languages : ["English", "Hindi"],
        responseTime: "10 mins",
        bio,
        highlights: [
          "Newly onboarded Verified Applicant Preview",
          "Free 30-min trial demo enabled",
          "88% payout via UPI/IMPS"
        ],
        reviews: [
          {
            student: "VidyaSetu Onboarding Team",
            score: "Demo Verified",
            text: "Mock class evaluated for concept clarity and student engagement."
          }
        ]
      };

      state.tutors.unshift(newTutor);
      try {
        const existingCustom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_TUTORS) || "[]");
        localStorage.setItem(STORAGE_KEYS.CUSTOM_TUTORS, JSON.stringify([newTutor, ...existingCustom]));
      } catch { /* ignore */ }

      el.becomeTutorForm.reset();
      closeModal(el.becomeTutorModal);
      resetAllFilters();
      showToast(`Welcome ${name}! Your live tutor preview card is now published.`);
      document.getElementById("tutors").scrollIntoView({ behavior: "smooth" });
    });

    // FAQ Accordion
    el.faqList.addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-trigger");
      if (!btn) return;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      btn.lastElementChild.textContent = expanded ? "+" : "−";
      btn.nextElementSibling.hidden = expanded;
    });

    // Global Modal Close (buttons, backdrop, Escape)
    document.addEventListener("click", (e) => {
      const closeTarget = e.target.closest("[data-close-modal]");
      if (closeTarget) {
        const modal = document.getElementById(closeTarget.dataset.closeModal);
        if (modal) closeModal(modal);
        return;
      }
      if (e.target.classList.contains("modal-backdrop")) {
        closeModal(e.target);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        [el.profileModal, el.bookingModal, el.myBookingsModal, el.becomeTutorModal].forEach((m) => {
          if (!m.hidden) closeModal(m);
        });
      }
    });
  }

  // Init
  function init() {
    loadState();
    updateBadges();
    renderStaticSections();
    syncFilterInputsFromState();
    renderTutors();
    bindEvents();
  }

  init();
})();
