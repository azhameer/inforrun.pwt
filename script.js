document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. Scroll Progress Bar, Navbar State & Back-to-Top
     ======================================================================== */
  const scrollProgress = document.getElementById("scrollProgress");
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;

    if (scrollProgress) scrollProgress.style.transform = `scaleX(${progress})`;
    if (navbar) navbar.classList.toggle("is-scrolled", scrollTop > 24);
    if (backToTop) backToTop.classList.toggle("is-visible", scrollTop > 420);
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ========================================================================
     2. Mobile Navigation Drawer
     ======================================================================== */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    const toggleIcon = menuToggle.querySelector("i");
    const closeMenu = () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      if (toggleIcon) toggleIcon.className = "bx bx-menu";
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      if (toggleIcon) toggleIcon.className = isOpen ? "bx bx-x" : "bx bx-menu";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /* ========================================================================
     3. Live WIB Clock & Purwokerto Running Window Status
     ======================================================================== */
  const wibClockEl = document.getElementById("wibClock");
  const runWindowEl = document.getElementById("runWindowText");

  const updateWibClock = () => {
    const now = new Date();
    const timeFormatted = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(now);

    const wibHour = Number(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        hour12: false,
      }).format(now)
    );

    if (wibClockEl) {
      wibClockEl.textContent = `${timeFormatted.replace(/\./g, ":")} WIB`;
    }

    let windowMsg = "Waktu recovery & istirahat otot untuk lari besok pagi.";
    if (wibHour >= 5 && wibHour < 8) {
      windowMsg = "Jendela optimal lari pagi — udara Purwokerto sedang sejuk.";
    } else if (wibHour >= 8 && wibHour < 15) {
      windowMsg = "Matahari cukup terik — prioritaskan hidrasi atau latihan strength.";
    } else if (wibHour >= 15 && wibHour < 18) {
      windowMsg = "Golden hour sore — ideal untuk FatMax Easy Run di GOR Satria.";
    } else if (wibHour >= 18 && wibHour < 21) {
      windowMsg = "Jendela Night Run — pilih rute terang seperti Menara Teratai.";
    }

    if (runWindowEl) runWindowEl.textContent = windowMsg;
  };

  updateWibClock();
  setInterval(updateWibClock, 1000);

  /* ========================================================================
     4. Scroll Reveal Animation & Animated Stat Counters
     ======================================================================== */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
  );

  document.querySelectorAll("[data-reveal]").forEach((el, index) => {
    el.style.transitionDelay = `${(index % 4) * 60}ms`;
    revealObserver.observe(el);
  });

  const animateCounter = (el) => {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 900;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll("[data-count]").forEach((c) => counterObserver.observe(c));

  /* ========================================================================
     5. Event Filter
     ======================================================================== */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const eventCards = document.querySelectorAll(".event-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });

      eventCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.remove("is-pop");
          void card.offsetWidth;
          card.classList.add("is-pop");
        }
      });
    });
  });

  /* ========================================================================
     6. Purwokerto Route Explorer + Animated SVG Elevation Draw
     ======================================================================== */
  const routesData = {
    gor: {
      title: "GOR Satria Loop",
      level: "Ramah Pemula",
      desc: "Jalur favorit pelari Purwokerto dengan permukaan aspal mulus, minim persimpangan kendaraan pada pagi hari, serta akses mudah ke area parkir dan hidrasi.",
      dist: "5.0 KM",
      elev: "+18 m",
      peak: "Gain +18 m",
      surface: "Aspal & Track",
      bestTime: "05.15 – 07.00",
      mapUrl: "https://maps.google.com/?q=GOR+Satria+Purwokerto",
      path: "M 10 112 C 90 108, 170 104, 250 106 C 330 108, 410 102, 490 106",
      endPoint: { x: 490, y: 106 },
    },
    teratai: {
      title: "Alun-Alun – Menara Teratai",
      level: "Menengah",
      desc: "Menghubungkan pusat kota Alun-Alun Purwokerto hingga kawasan ikonik Menara Pandang Teratai melalui koridor Jl. Bung Karno yang lebar dan rapi.",
      dist: "7.2 KM",
      elev: "+42 m",
      peak: "Gain +42 m",
      surface: "Aspal Kota",
      bestTime: "05.30 / 18.30",
      mapUrl: "https://maps.google.com/?q=Menara+Teratai+Purwokerto",
      path: "M 10 114 C 100 102, 180 86, 260 92 C 340 98, 410 74, 490 80",
      endPoint: { x: 490, y: 80 },
    },
    unsoed: {
      title: "Unsoed – Karangwangkal",
      level: "Teduh & Tempo",
      desc: "Rute berkanopi pepohonan rindang di utara Purwokerto dengan kontur bergelombang ringan, cocok untuk menjaga ritme aerobic run maupun tempo.",
      dist: "8.5 KM",
      elev: "+78 m",
      peak: "Gain +78 m",
      surface: "Aspal Teduh",
      bestTime: "05.30 – 07.30",
      mapUrl: "https://maps.google.com/?q=Universitas+Jenderal+Soedirman+Purwokerto",
      path: "M 10 118 C 95 104, 170 76, 255 82 C 335 88, 415 56, 490 62",
      endPoint: { x: 490, y: 62 },
    },
    sudirman: {
      title: "Jl. Sudirman – Andhang Pangrenan",
      level: "Fast Boulevard",
      desc: "Jalur lurus dan datar membelah jalan protokol Jenderal Sudirman menuju Taman Andhang Pangrenan, ideal untuk simulasi pace 10K.",
      dist: "10.0 KM",
      elev: "+26 m",
      peak: "Gain +26 m",
      surface: "Aspal Lebar",
      bestTime: "05.00 – 06.30",
      mapUrl: "https://maps.google.com/?q=Taman+Andhang+Pangrenan+Purwokerto",
      path: "M 10 110 C 110 106, 210 100, 310 104 C 390 106, 440 96, 490 98",
      endPoint: { x: 490, y: 98 },
    },
    baturraden: {
      title: "Baturraden Hill Climb",
      level: "Tantangan Elevasi",
      desc: "Rute menanjak konsisten ke arah lereng selatan Gunung Slamet dengan udara pegunungan segar. Favorit persiapan long run dan maraton berbukit.",
      dist: "15.0 KM",
      elev: "+340 m",
      peak: "Gain +340 m",
      surface: "Aspal Menanjak",
      bestTime: "05.15 – 08.00",
      mapUrl: "https://maps.google.com/?q=Lokawisata+Baturraden+Purwokerto",
      path: "M 10 124 C 110 114, 210 88, 300 62 C 380 42, 435 26, 490 18",
      endPoint: { x: 490, y: 18 },
    },
  };

  const routeTabs = document.querySelectorAll(".route-tab");
  const elevLine = document.getElementById("elevLine");
  const elevArea = document.getElementById("elevArea");
  const elevDot = document.getElementById("elevDot");

  const renderRoute = (key) => {
    const data = routesData[key];
    if (!data) return;

    document.getElementById("routeTitle").textContent = data.title;
    document.getElementById("routeLevel").textContent = data.level;
    document.getElementById("routeDesc").textContent = data.desc;
    document.getElementById("routeDist").textContent = data.dist;
    document.getElementById("routeElev").textContent = data.elev;
    document.getElementById("routeElevationPeak").textContent = data.peak;
    document.getElementById("routeSurface").textContent = data.surface;
    document.getElementById("routeBestTime").textContent = data.bestTime;
    document.getElementById("routeMapLink").href = data.mapUrl;

    if (elevLine && elevArea && elevDot) {
      elevLine.setAttribute("d", data.path);
      elevArea.setAttribute("d", `${data.path} L 490 138 L 10 138 Z`);
      elevDot.setAttribute("cx", data.endPoint.x);
      elevDot.setAttribute("cy", data.endPoint.y);

      const length = elevLine.getTotalLength();
      elevLine.style.transition = "none";
      elevLine.style.strokeDasharray = `${length}`;
      elevLine.style.strokeDashoffset = `${length}`;
      elevArea.style.opacity = "0";
      elevLine.getBoundingClientRect();

      elevLine.style.transition = "stroke-dashoffset 0.85s cubic-bezier(0.22, 1, 0.36, 1)";
      elevLine.style.strokeDashoffset = "0";
      elevArea.style.opacity = "1";
    }
  };

  routeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      routeTabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      renderRoute(tab.dataset.route);
    });
  });

  renderRoute("gor");

  /* ========================================================================
     7. FatMax Calculator (Distance-Integrated + LocalStorage Cache)
     ======================================================================== */
  const CACHE_KEY_STATE = "inforrun_fatmax_state_v1";
  const CACHE_KEY_HISTORY = "inforrun_fatmax_history_v1";

  const DEFAULT_FM_STATE = {
    age: 26,
    rhr: 58,
    weight: 65,
    distance: 5,
    pace: 7,
    level: "intermediate",
  };

  const LEVEL_CONFIG = {
    beginner: { label: "Pemula", lowHrr: 0.48, highHrr: 0.58, fatShare: 0.45 },
    intermediate: { label: "Menengah", lowHrr: 0.55, highHrr: 0.65, fatShare: 0.55 },
    advanced: { label: "Terlatih", lowHrr: 0.60, highHrr: 0.70, fatShare: 0.65 },
  };

  const fmAge = document.getElementById("fmAge");
  const fmRhr = document.getElementById("fmRhr");
  const fmWeight = document.getElementById("fmWeight");
  const fmDistance = document.getElementById("fmDistance");
  const fmPace = document.getElementById("fmPace");
  const fmPaceDisplay = document.getElementById("fmPaceDisplay");
  const fmLevelBtns = document.querySelectorAll("#fmLevelGroup .level-btn");
  const fmPresetChips = document.querySelectorAll("#fmPresetChips .preset-chip");
  const fmCacheStatus = document.getElementById("fmCacheStatus");
  const fmHistoryList = document.getElementById("fmHistoryList");

  const safeStorage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore if storage unavailable
      }
    },
  };

  let fmState = { ...DEFAULT_FM_STATE, ...safeStorage.get(CACHE_KEY_STATE, {}) };
  let fmHistory = safeStorage.get(CACHE_KEY_HISTORY, []);

  const formatPace = (decimalMin) => {
    const mins = Math.floor(decimalMin);
    const secs = Math.round((decimalMin - mins) * 60);
    return `${mins}:${String(secs).padStart(2, "0")} min/km`;
  };

  const formatDuration = (totalMinutes) => {
    const rounded = Math.round(totalMinutes);
    if (rounded < 60) return `${rounded} mnt`;
    const h = Math.floor(rounded / 60);
    const m = rounded % 60;
    return `${h}j ${m}m`;
  };

  const getRecommendedPwtRoute = (dist) => {
    if (dist <= 6) {
      return {
        text: "GOR Satria Loop (5.0 KM) — Datar untuk jaga detak jantung stabil",
        url: "https://maps.google.com/?q=GOR+Satria+Purwokerto",
      };
    }
    if (dist <= 8) {
      return {
        text: "Alun-Alun – Menara Teratai (7.2 KM) — Koridor lebar & ritmis",
        url: "https://maps.google.com/?q=Menara+Teratai+Purwokerto",
      };
    }
    if (dist <= 9.5) {
      return {
        text: "Unsoed – Karangwangkal (8.5 KM) — Rindang & nyaman untuk aerobic",
        url: "https://maps.google.com/?q=Universitas+Jenderal+Soedirman+Purwokerto",
      };
    }
    if (dist <= 12.5) {
      return {
        text: "Jl. Sudirman – Andhang Pangrenan (10.0 KM) — Stabil untuk long easy",
        url: "https://maps.google.com/?q=Taman+Andhang+Pangrenan+Purwokerto",
      };
    }
    return {
      text: "Baturraden Hill Climb (15.0 KM) — Jaga pace agar HR tetap di zona FatMax",
      url: "https://maps.google.com/?q=Lokawisata+Baturraden+Purwokerto",
    };
  };

  const syncPresetChips = (dist) => {
    fmPresetChips.forEach((chip) => {
      const chipDist = Number(chip.dataset.dist);
      chip.classList.toggle("is-active", Math.abs(chipDist - dist) < 0.05);
    });
  };

  const updateCacheBadge = (msg) => {
    if (!fmCacheStatus) return;
    fmCacheStatus.innerHTML = `<i class="bx bx-hdd"></i><span>${msg}</span>`;
  };

  const calculateFatMax = (shouldPersist = true) => {
    const age = Math.min(80, Math.max(15, Number(fmState.age) || 26));
    const rhr = Math.min(100, Math.max(38, Number(fmState.rhr) || 58));
    const weight = Math.min(150, Math.max(35, Number(fmState.weight) || 65));
    const distance = Math.min(50, Math.max(1, Number(fmState.distance) || 5));
    const pace = Math.min(10, Math.max(4.5, Number(fmState.pace) || 7));
    const cfg = LEVEL_CONFIG[fmState.level] || LEVEL_CONFIG.intermediate;

    // 1. HRmax (Tanaka) & Heart Rate Reserve (Karvonen)
    const hrMax = Math.round(208 - 0.7 * age);
    const hrr = Math.max(40, hrMax - rhr);

    // 2. FatMax BPM Range
    const bpmLow = Math.round(rhr + hrr * cfg.lowHrr);
    const bpmHigh = Math.round(rhr + hrr * cfg.highHrr);
    const bpmPeak = Math.round((bpmLow + bpmHigh) / 2);
    const peakPctMax = Math.round((bpmPeak / hrMax) * 100);

    // 3. Distance-based Energy & Fat Oxidation
    const totalKcal = Math.round(weight * distance * 1.036);
    const fatPct = Math.round(cfg.fatShare * 100);
    const carbPct = 100 - fatPct;
    const fatKcal = totalKcal * cfg.fatShare;
    const fatGrams = fatKcal / 9; // ~9 kcal per gram lemak
    const durationMin = distance * pace;
    const fatRate = fatGrams / durationMin;

    // Render Outputs
    document.getElementById("fmHrmaxLabel").textContent = `HRmax ~${hrMax} bpm`;
    document.getElementById("fmBpmRange").innerHTML = `${bpmLow} &ndash; ${bpmHigh} <span>BPM</span>`;
    document.getElementById("fmPeakBpm").textContent = `Titik puncak oksidasi lemak di ~${bpmPeak} BPM (${peakPctMax}% HRmax)`;

    document.getElementById("fmFatPctLabel").textContent = `${fatPct}%`;
    document.getElementById("fmCarbPctLabel").textContent = `${carbPct}%`;
    document.getElementById("fmFatBar").style.width = `${fatPct}%`;
    document.getElementById("fmCarbBar").style.width = `${carbPct}%`;

    document.getElementById("fmFatGrams").textContent = `${fatGrams.toFixed(1)} g`;
    document.getElementById("fmTotalKcal").textContent = `${totalKcal} kkal`;
    document.getElementById("fmDuration").textContent = formatDuration(durationMin);
    document.getElementById("fmFatRate").textContent = `${fatRate.toFixed(2)} g/mnt`;

    const routeAdvice = getRecommendedPwtRoute(distance);
    document.getElementById("fmRouteAdvice").textContent = routeAdvice.text;
    document.getElementById("fmRouteLink").href = routeAdvice.url;

    if (fmPaceDisplay) fmPaceDisplay.textContent = formatPace(pace);
    syncPresetChips(distance);

    if (shouldPersist) {
      const saved = safeStorage.set(CACHE_KEY_STATE, fmState);
      if (saved) {
        const nowStr = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
        updateCacheBadge(`Tersimpan di Cache (${nowStr})`);
      }
    }

    return { bpmLow, bpmHigh, fatGrams: fatGrams.toFixed(1), totalKcal, distance, levelLabel: cfg.label };
  };

  const hydrateFatMaxInputs = () => {
    if (fmAge) fmAge.value = fmState.age;
    if (fmRhr) fmRhr.value = fmState.rhr;
    if (fmWeight) fmWeight.value = fmState.weight;
    if (fmDistance) fmDistance.value = fmState.distance;
    if (fmPace) fmPace.value = fmState.pace;

    fmLevelBtns.forEach((btn) => {
      const active = btn.dataset.level === fmState.level;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
    });
  };

  const renderHistory = () => {
    if (!fmHistoryList) return;
    if (!fmHistory.length) {
      fmHistoryList.innerHTML = `<p class="fm-history-empty">Belum ada riwayat tersimpan. Klik "Simpan ke Riwayat Cache" untuk mencatat sesi.</p>`;
      return;
    }

    fmHistoryList.innerHTML = "";
    fmHistory.forEach((entry, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fm-history-item";
      btn.title = "Klik untuk memuat ulang angka ini";
      btn.innerHTML = `
        <div>
          <strong>${entry.distance} KM &bull; ${entry.bpmLow}&ndash;${entry.bpmHigh} BPM</strong>
          <div><span>${entry.fatGrams}g lemak &bull; ${entry.totalKcal} kkal (${entry.levelLabel})</span></div>
        </div>
        <span>${entry.savedAt}</span>
      `;
      btn.addEventListener("click", () => {
        fmState = { ...entry.snapshot };
        hydrateFatMaxInputs();
        calculateFatMax(true);
      });
      fmHistoryList.appendChild(btn);
    });
  };

  // Bind Form Events
  const bindInput = (el, key) => {
    if (!el) return;
    el.addEventListener("input", () => {
      fmState[key] = Number(el.value);
      calculateFatMax(true);
    });
  };

  bindInput(fmAge, "age");
  bindInput(fmRhr, "rhr");
  bindInput(fmWeight, "weight");
  bindInput(fmDistance, "distance");
  bindInput(fmPace, "pace");

  fmLevelBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      fmState.level = btn.dataset.level;
      hydrateFatMaxInputs();
      calculateFatMax(true);
    });
  });

  fmPresetChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      fmState.distance = Number(chip.dataset.dist);
      if (fmDistance) fmDistance.value = fmState.distance;
      calculateFatMax(true);
    });
  });

  const fmSaveHistoryBtn = document.getElementById("fmSaveHistory");
  if (fmSaveHistoryBtn) {
    fmSaveHistoryBtn.addEventListener("click", () => {
      const res = calculateFatMax(true);
      const savedAt = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

      fmHistory.unshift({
        ...res,
        savedAt,
        snapshot: { ...fmState },
      });
      fmHistory = fmHistory.slice(0, 4); // Maksimal 4 riwayat di cache
      safeStorage.set(CACHE_KEY_HISTORY, fmHistory);
      renderHistory();
      updateCacheBadge("Riwayat Disimpan di Cache");
    });
  }

  const fmResetCacheBtn = document.getElementById("fmResetCache");
  if (fmResetCacheBtn) {
    fmResetCacheBtn.addEventListener("click", () => {
      safeStorage.remove(CACHE_KEY_STATE);
      safeStorage.remove(CACHE_KEY_HISTORY);
      fmState = { ...DEFAULT_FM_STATE };
      fmHistory = [];
      hydrateFatMaxInputs();
      calculateFatMax(false);
      renderHistory();
      updateCacheBadge("Cache Direset ke Default");
    });
  }

  const fmClearHistoryBtn = document.getElementById("fmClearHistory");
  if (fmClearHistoryBtn) {
    fmClearHistoryBtn.addEventListener("click", () => {
      fmHistory = [];
      safeStorage.remove(CACHE_KEY_HISTORY);
      renderHistory();
    });
  }

  // Initialize FatMax from Browser Cache
  hydrateFatMaxInputs();
  calculateFatMax(false);
  renderHistory();

  /* ========================================================================
     8. Pace Zone Reference Tabs
     ======================================================================== */
  const zoneData = {
    z2: {
      label: "Zona 2 • Aerobic Base",
      title: "Easy & Recovery Run",
      desc: "Fondasi utama pelari jarak jauh. Kamu masih bisa berbicara kalimat penuh dengan nyaman saat berlari di intensitas ini.",
      hr: "65% – 75% Max HR",
      rpe: "3 – 4 / 10",
      route: "Unsoed / GOR Satria",
    },
    z3: {
      label: "Zona 3 • Aerobic Endurance",
      title: "Steady Tempo Run",
      desc: "Melatih efisiensi otot dan ketahanan ritme lari. Napas terasa lebih dalam namun tetap terkendali sepanjang sesi 6–10 KM.",
      hr: "75% – 82% Max HR",
      rpe: "5 – 6 / 10",
      route: "Alun-Alun – Teratai",
    },
    z4: {
      label: "Zona 4 • Lactate Threshold",
      title: "Threshold / Cruise Pace",
      desc: "Meningkatkan ambang laktat agar mampu mempertahankan pace cepat lebih lama saat 10K hingga Half Marathon.",
      hr: "82% – 89% Max HR",
      rpe: "7 – 8 / 10",
      route: "Jl. Sudirman Boulevard",
    },
    z5: {
      label: "Zona 5 • VO2 Max Speed",
      title: "Track Interval Session",
      desc: "Repetisi pendek berintensitas tinggi (400m–800m) dengan jeda jogging untuk mendongkrak kapasitas oksigen dan kecepatan maksimal.",
      hr: "90% – 96% Max HR",
      rpe: "9 / 10",
      route: "Lintasan GOR Satria",
    },
  };

  const zoneBtns = document.querySelectorAll(".zone-btn");
  const zonePanel = document.getElementById("zonePanel");

  zoneBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = zoneData[btn.dataset.zone];
      if (!data || !zonePanel) return;

      zoneBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });

      zonePanel.classList.add("is-switching");
      setTimeout(() => {
        document.getElementById("zoneLabel").textContent = data.label;
        document.getElementById("zoneTitle").textContent = data.title;
        document.getElementById("zoneDesc").textContent = data.desc;
        document.getElementById("zoneHr").textContent = data.hr;
        document.getElementById("zoneRpe").textContent = data.rpe;
        document.getElementById("zoneRoute").textContent = data.route;
        zonePanel.classList.remove("is-switching");
      }, 180);
    });
  });

  /* ========================================================================
     9. FAQ Smooth Accordion & Dynamic Footer Year
     ======================================================================== */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-trigger");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});