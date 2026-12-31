(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Mobile Menu ---------------- */
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.textContent = open ? "Close" : "Menu";
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "Menu";
      });
    });
  }

  /* ---------------- /SERVICE Accordion ---------------- */
  const serviceItems = Array.from(document.querySelectorAll(".service-item"));
  serviceItems.forEach(function (item) {
    const trigger = item.querySelector(".service-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", function () {
      const isActive = item.classList.contains("active");
      serviceItems.forEach(function (other) {
        other.classList.remove("active");
        const btn = other.querySelector(".service-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
      if (!isActive) {
        item.classList.add("active");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------------- /SELECTED WORK Filter & View All ---------------- */
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const workCards = Array.from(document.querySelectorAll("#work-grid .work-card"));
  const toggleAllBtn = document.getElementById("toggle-all-work");
  let showAll = false;
  let currentFilter = "all";

  function applyWorkFilter() {
    workCards.forEach(function (card) {
      const tags = (card.getAttribute("data-tags") || "").split(" ");
      const isFeatured = card.getAttribute("data-featured") === "true";
      const matchesFilter = currentFilter === "all" || tags.indexOf(currentFilter) !== -1;
      const shouldShow = currentFilter === "all" ? (showAll || isFeatured) : matchesFilter;
      card.hidden = !shouldShow;
    });
    if (toggleAllBtn) {
      toggleAllBtn.style.display = currentFilter === "all" ? "inline-flex" : "none";
      toggleAllBtn.setAttribute("aria-expanded", String(showAll));
      toggleAllBtn.innerHTML = showAll
        ? 'Show Featured <span class="arrow-glyph" aria-hidden="true">↗</span>'
        : 'View All Work <span class="arrow-glyph" aria-hidden="true">↗</span>';
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentFilter = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      applyWorkFilter();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", function () {
      showAll = !showAll;
      applyWorkFilter();
    });
  }

  /* ---------------- /CAREER JOURNEY (Interactive Winding Road) ---------------- */
  const stages = [
    {
      id: "school",
      short: "School",
      years: "1998–2009",
      title: "Lady Irwin Senior Secondary School",
      summary: "Completed Class I to XII at Lady Irwin Senior Secondary School in New Delhi in the CBSE science stream.",
      details: [
        "Science, non-medical: Physics, Chemistry, and Mathematics.",
        "School activities included a singing group, march past, drama, and racing."
      ],
      marks: "Class 10: 70.2% · Class 12: 72%",
      art: "crest",
      places: ["Lady Irwin Senior Secondary School"],
      yearsSince: 0,
      summer: 0
    },
    {
      id: "college",
      short: "B.Tech",
      years: "2009–2013",
      title: "B.Tech in Aerospace Engineering",
      summary: "Earned a B.Tech in Aerospace Engineering from IGNOU, graduating First Class with Honours.",
      details: [
        "Indira Gandhi National Open University, 2009–2013.",
        "Aerospace, aeronautical, and astronautical engineering."
      ],
      art: "degree",
      places: ["IGNOU"],
      yearsSince: 0,
      summer: 0
    },
    {
      id: "mtech",
      short: "M.Tech",
      years: "2013–2015",
      title: "M.Tech and DRDO trainee",
      summary: "At Sharda University she completed an M.Tech in Machine Design and received a Certificate of Merit for 1st position.",
      details: [
        "M.Tech, Mechanical Engineering (Machine Design), Sharda University, 2013–2015.",
        "Certificate of Merit, August 2015, for 1st position in M.Tech (Machine Design).",
        "Project trainee at INMAS DRDO, Escorts, and SSPL DRDO, June 2014 – June 2015."
      ],
      art: "medal",
      places: ["Sharda University", "INMAS DRDO", "Escorts", "SSPL DRDO"],
      yearsSince: 0,
      summer: 0
    },
    {
      id: "faculty",
      short: "Faculty (Mechanical Engineering)",
      years: "2015–2018",
      title: "Faculty (Mechanical Engineering)",
      summary: "From 2015 she taught mechanical engineering, CAD, 3D printing, and engineering design in university classrooms.",
      details: [
        "Assistant Professor, Axis Institute of Technology and Management, Kanpur, Aug 2015 – Jan 2017.",
        "Professor of Mechanical Engineering, Pratap University, Jaipur, Jan – June 2017.",
        "Assistant Professor, CMR University, Bengaluru, 2017–2018 — built the first project-based CAED course and exhibition."
      ],
      art: "faculty",
      places: ["Axis Institute", "Pratap University", "CMR University"],
      yearsSince: 3,
      summer: 0
    },
    {
      id: "msme",
      short: "Rapid Prototyping Instructor (MSME, Delhi)",
      years: "2018",
      title: "Rapid Prototyping Instructor (MSME, Delhi)",
      summary: "Guest faculty for AutoCAD and 3D printing at MSME-TC, New Delhi.",
      details: [
        "Guest faculty for AutoCAD and 3D printing at MSME-TC, New Delhi, June – July 2018."
      ],
      art: "msme",
      places: ["MSME-TC"],
      yearsSince: 3,
      summer: 0
    },
    {
      id: "makerspace",
      short: "CISCO thingQbator, Delhi (Makerspace)",
      years: "2018–2019",
      title: "CISCO thingQbator, Delhi (Makerspace)",
      summary: "Managed and consulted on makerspace operations with Cisco thingQbator and Project DEFY in New Delhi.",
      details: [
        "Makerspace Manager and Consultant, Cisco thingQbator and Project DEFY, New Delhi, 2018–2019.",
        "Community outreach, cohort mapping, IoT, CAD, quadcopters, demo days, and hackathons."
      ],
      art: "maker",
      places: ["Cisco thingQbator", "Project DEFY"],
      yearsSince: 4,
      summer: 0
    },
    {
      id: "aes",
      short: "AES",
      years: "2019–2023",
      title: "American Embassy School",
      summary: "As makerspace educator she taught CAD, rapid prototyping, carpentry, electronics, coding, and STEM to elementary and high school students.",
      details: [
        "Makerspace Educator, American Embassy School, New Delhi, 2019–2023.",
        "Managed the Turning Point Summer Camp for 100+ staff and 800+ student registrations, ages 3–18.",
        "Mentor of Change, Atal Tinkering Labs, NITI Aayog, 2019–2025. Online coding instructor, WhiteHat Jr, 2020–2022.",
        "Harvard Graduate School of Education: Thinking and Learning in the Maker-Centered Classroom, May 2020."
      ],
      art: "aes",
      places: ["American Embassy School", "Atal Tinkering Labs", "WhiteHat Jr", "Harvard GSE"],
      yearsSince: 8,
      summer: 800
    },
    {
      id: "asylum",
      short: "Drone and VR/AR Instructor (Maker’s Asylum)",
      years: "2022–2026",
      title: "Drone and VR/AR Instructor (Maker’s Asylum)",
      summary: "At Maker’s Asylum she taught a drone and AR/VR curriculum for Grades 6–12.",
      details: [
        "Maker’s Asylum, 2022–2026.",
        "Drone and AR/VR curriculum for Grades 6–12."
      ],
      art: "asylum",
      places: ["Maker’s Asylum"],
      yearsSince: 11,
      summer: 800
    },
    {
      id: "inventure",
      short: "Inventure",
      years: "2023–2026",
      title: "Inventure Academy and IIT Gandhinagar",
      summary: "Sole Design and Technology lead at Inventure Academy, building the Cambridge AS Level curriculum from the ground up.",
      details: [
        "Grade 5–12 makerspace serving 250+ students weekly: woodwork, CAD, plastics, 3D printing, and metalwork.",
        "Led and co-curated a hybrid D&T internship with IIT Gandhinagar Maker Bhavan for Grades 11–12 (Nov 2024 – Aug 2025).",
        "Harvard Graduate School of Education: Teachers Mentoring Teachers, May 2023."
      ],
      award: "Mentored a student to a Cambridge High Achievement Award in Design &amp; Technology (2026).",
      art: "inventure",
      places: ["Inventure Academy", "IIT Gandhinagar", "XSEED Education", "EISB"],
      yearsSince: 11,
      summer: 800
    },
    {
      id: "pgdie",
      short: "PGDIE",
      years: "2024–2025",
      title: "PGDIE in IB education",
      summary: "Completed the Post Graduate Diploma in International Education (IB) at Christ University with distinction.",
      details: [
        "Christ University, Bengaluru, July 2024 – June 2025.",
        "Post Graduate Diploma in International Education (IB), with distinction."
      ],
      art: "diploma",
      places: ["Christ University"],
      yearsSince: 11,
      summer: 800
    },
    {
      id: "author",
      short: "Author",
      years: "2025–2026",
      title: "Author and national mentor",
      summary: "Co-authored a Routledge book chapter and became a Teacher Mentor with the National Council for Teacher Education.",
      details: [
        "Book chapter co-author, Routledge: Learning to Teach Design and Technology in the Secondary School (eds. Alison Hardy & Sarah Davies).",
        "Teacher Mentor, National Council for Teacher Education, February 2026 – present.",
        "IISc Product Design workshop (Sep 2025) & Pearson PD Academy A Level D&T grids (Dec 2025)."
      ],
      art: "book",
      places: ["Routledge", "NCTE", "IISc", "Pearson PD Academy"],
      yearsSince: 11,
      summer: 800
    }
  ];

  const jEls = {
    play: document.getElementById("journey-play"),
    replay: document.getElementById("journey-replay"),
    skip: document.getElementById("journey-skip"),
    prev: document.getElementById("journey-prev"),
    next: document.getElementById("journey-next"),
    viewport: document.getElementById("road-viewport"),
    track: document.getElementById("road-track"),
    layer: document.getElementById("milestone-layer"),
    base: document.getElementById("road-base"),
    draw: document.getElementById("road-draw"),
    identity: document.getElementById("identity-stage"),
    card: document.getElementById("journey-card"),
    statYears: document.getElementById("j-stat-years"),
    statPlaces: document.getElementById("j-stat-places"),
    statRole: document.getElementById("j-stat-role"),
    statSummer: document.getElementById("j-stat-summer"),
    statStep: document.getElementById("j-stat-step"),
    progressFill: document.getElementById("journey-progress-fill")
  };

  if (jEls.track && jEls.base && jEls.draw && jEls.layer) {
    const points = stages.map(function (_, i) {
      return { x: 130 + i * 215, y: i % 2 === 0 ? 64 : 118 };
    });

    const roadPath = points.map(function (p, i) {
      if (i === 0) return "M " + p.x + " " + p.y;
      const prev = points[i - 1];
      const cx = (prev.x + p.x) / 2;
      return "C " + cx + " " + prev.y + ", " + cx + " " + p.y + ", " + p.x + " " + p.y;
    }).join(" ");

    jEls.base.setAttribute("d", roadPath);
    jEls.draw.setAttribute("d", roadPath);

    const totalLen = jEls.draw.getTotalLength();
    jEls.draw.style.strokeDasharray = String(totalLen);
    jEls.draw.style.strokeDashoffset = String(totalLen);

    let jIndex = 0;
    let playing = !reduceMotion;
    let timer = 0;
    let cameraX = 0;
    let drag = null;

    function artMarkup(kind) {
      const wrap = function (inner) {
        return '<svg viewBox="0 0 280 240" class="stage-art-enter">' + inner + "</svg>";
      };
      if (kind === "crest") {
        return wrap(
          '<path class="art-draw" d="M140 24 L214 54 V116 C214 164 178 196 140 214 C102 196 66 164 66 116 V54 Z"/>' +
          '<path class="art-draw-muted" d="M140 48 L188 68 V112 C188 144 166 168 140 182 C114 168 92 144 92 112 V68 Z"/>' +
          '<path class="art-draw" d="M110 100 H170 M140 100 V142 M110 100 C120 92 130 92 140 100 C150 92 160 92 170 100 V142 C160 134 150 134 140 142 C130 134 120 134 110 142 Z"/>' +
          '<text x="140" y="232" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-family="Space Grotesk, sans-serif" font-size="13" letter-spacing="2">LADY IRWIN</text>'
        );
      }
      if (kind === "degree" || kind === "diploma") {
        const label = kind === "diploma" ? "PGDIE · IB DISTINCTION" : "B.TECH · AEROSPACE";
        return wrap(
          '<polygon points="140,36 226,74 140,112 54,74" fill="rgba(255,255,255,0.12)" stroke="#ffffff" stroke-width="2.2"/>' +
          '<path class="art-draw" d="M98 84 C98 114 182 114 182 84 V104 C182 134 98 134 98 104 Z"/>' +
          '<path class="art-draw-muted" d="M140 74 C186 82 198 108 188 142"/>' +
          '<rect x="180" y="140" width="16" height="20" rx="2" fill="#ffffff"/>' +
          '<rect x="66" y="176" width="148" height="32" rx="16" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.35)"/>' +
          '<text x="140" y="196" text-anchor="middle" fill="#ffffff" font-family="Space Grotesk, sans-serif" font-size="10.5" letter-spacing="1.2">' + label + "</text>"
        );
      }
      if (kind === "medal") {
        return wrap(
          '<path class="art-draw-muted" d="M112 24 L140 78 L168 24"/>' +
          '<circle cx="140" cy="134" r="56" fill="rgba(255,255,255,0.08)" stroke="#ffffff" stroke-width="2.5"/>' +
          '<circle cx="140" cy="134" r="44" fill="none" stroke="rgba(255,255,255,0.45)" stroke-dasharray="4 4"/>' +
          '<text x="140" y="132" text-anchor="middle" fill="#ffffff" font-family="Space Grotesk, sans-serif" font-size="30" font-weight="700">1ST</text>' +
          '<text x="140" y="152" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-family="Inter, sans-serif" font-size="10" letter-spacing="1.8">M.TECH MERIT</text>' +
          '<text x="140" y="218" text-anchor="middle" fill="rgba(255,255,255,0.65)" font-family="Space Grotesk, sans-serif" font-size="11" letter-spacing="1.6">SHARDA · DRDO</text>'
        );
      }
      if (kind === "book") {
        return wrap(
          '<rect x="46" y="48" width="188" height="132" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.3)"/>' +
          '<path class="art-draw" d="M140 42 H60 C54 42 50 46 50 52 V168 C50 174 54 178 60 178 H140 Z"/>' +
          '<path class="art-draw" d="M140 42 H220 C226 42 230 46 230 52 V168 C230 174 226 178 220 178 H140 Z"/>' +
          '<path class="art-draw-muted" d="M70 76 H120 M70 96 H120 M70 116 H108 M160 76 H210 M160 96 H210 M160 116 H196"/>' +
          '<text x="140" y="210" text-anchor="middle" fill="#ffffff" font-family="Space Grotesk, sans-serif" font-size="12" letter-spacing="2">ROUTLEDGE · NCTE</text>'
        );
      }
      const badgeMap = {
        faculty: { role: "ASST. PROFESSOR", org: "CMR · PRATAP · AXIS", year: "2015–2018" },
        msme: { role: "GUEST FACULTY", org: "MSME-TC, NEW DELHI", year: "2018" },
        maker: { role: "MAKERSPACE LEAD", org: "CISCO & PROJECT DEFY", year: "2018–2019" },
        aes: { role: "COORDINATOR & ED", org: "AMERICAN EMBASSY SCHOOL", year: "2019–2023" },
        asylum: { role: "DRONE · VR/AR", org: "MAKER'S ASYLUM", year: "2022–2026" },
        inventure: { role: "D&T LEAD", org: "INVENTURE · IIT-GN", year: "2023–2026" }
      };
      const meta = badgeMap[kind] || badgeMap.faculty;
      return wrap(
        '<path class="art-draw-muted" d="M140 8 L108 58 M140 8 L172 58"/>' +
        '<rect x="128" y="52" width="24" height="14" rx="3" fill="#ffffff"/>' +
        '<rect x="44" y="66" width="192" height="154" rx="12" fill="rgba(255,255,255,0.08)" stroke="#ffffff" stroke-width="2"/>' +
        '<rect x="60" y="84" width="44" height="52" rx="6" fill="rgba(255,255,255,0.16)"/>' +
        '<circle cx="82" cy="102" r="9" fill="#ffffff"/>' +
        '<path d="M68 128 C72 117 92 117 96 128" fill="rgba(255,255,255,0.85)"/>' +
        '<text x="116" y="102" fill="#ffffff" font-family="Space Grotesk, sans-serif" font-size="11.5" font-weight="600">GARGI SHARMA</text>' +
        '<text x="116" y="119" fill="rgba(255,255,255,0.68)" font-family="Inter, sans-serif" font-size="8.2" letter-spacing="0.5">' + meta.role + '</text>' +
        '<line x1="60" y1="154" x2="220" y2="154" stroke="rgba(255,255,255,0.2)"/>' +
        '<text x="60" y="177" fill="rgba(255,255,255,0.9)" font-family="Space Grotesk, sans-serif" font-size="9.5" letter-spacing="0.6">' + meta.org + '</text>' +
        '<text x="60" y="196" fill="rgba(255,255,255,0.52)" font-family="Inter, sans-serif" font-size="8.8" letter-spacing="1">' + meta.year + "</text>"
      );
    }

    function addAmbientDots() {
      if (reduceMotion) return;
      // Add subtle 3D rotating orbital gyroscope behind each milestone emblem
      jEls.identity.insertAdjacentHTML(
        "beforeend",
        '<div class="gyro-3d journey-gyro" aria-hidden="true">' +
          '<div class="gyro-ring ring-a"></div>' +
          '<div class="gyro-ring ring-b"></div>' +
          '<div class="gyro-ring ring-c"></div>' +
        "</div>"
      );
      for (let i = 0; i < 10; i += 1) {
        const dot = document.createElement("span");
        dot.className = "stage-dot";
        dot.style.left = (10 + (i * 19) % 82) + "%";
        dot.style.top = (16 + (i * 23) % 70) + "%";
        dot.style.animationDelay = (i * 0.35) + "s";
        jEls.identity.appendChild(dot);
      }
    }

    const ROAD_WIDTH = 2440;
    jEls.track.style.width = ROAD_WIDTH + "px";
    const roadSvg = document.getElementById("road-svg");
    if (roadSvg) {
      roadSvg.style.width = ROAD_WIDTH + "px";
      roadSvg.setAttribute("viewBox", "0 0 " + ROAD_WIDTH + " 180");
    }

    function centerCamera(idx) {
      const vw = jEls.viewport.clientWidth || 900;
      const maxScroll = Math.max(0, ROAD_WIDTH - vw);
      cameraX = Math.max(0, Math.min(maxScroll, points[idx].x - vw / 2));
      jEls.track.style.transform = "translateX(" + (-cameraX) + "px)";
    }

    function showStage(idx) {
      jIndex = Math.max(0, Math.min(stages.length - 1, idx));
      const s = stages[jIndex];

      // Update milestones
      Array.from(jEls.layer.children).forEach(function (btn, i) {
        btn.setAttribute("aria-current", i === jIndex ? "true" : "false");
        btn.classList.toggle("visited", i < jIndex);
      });

      // Draw SVG progress path
      const portion = stages.length === 1 ? 1 : jIndex / (stages.length - 1);
      jEls.draw.style.strokeDashoffset = String(totalLen * (1 - portion));

      // Pan road camera
      centerCamera(jIndex);

      // Update stats
      if (jEls.statYears) jEls.statYears.textContent = s.yearsSince ? String(s.yearsSince) : "Student";
      if (jEls.statPlaces) jEls.statPlaces.textContent = s.short;
      if (jEls.statRole) jEls.statRole.textContent = s.title;
      if (jEls.statSummer) jEls.statSummer.textContent = s.summer ? "800+" : "—";
      if (jEls.statStep) jEls.statStep.textContent = String(jIndex + 1).padStart(2, "0") + " / " + String(stages.length).padStart(2, "0");
      if (jEls.progressFill) jEls.progressFill.style.width = (((jIndex + 1) / stages.length) * 100) + "%";
      if (jEls.skip) jEls.skip.value = String(jIndex);
      if (jEls.prev) jEls.prev.disabled = jIndex === 0;
      if (jEls.next) jEls.next.disabled = jIndex === stages.length - 1;

      // Render animated artwork
      jEls.identity.innerHTML = "";
      addAmbientDots();
      jEls.identity.insertAdjacentHTML("beforeend", artMarkup(s.art));

      // Render detail card
      const marksHtml = s.marks ? '<p class="journey-note">' + s.marks + "</p>" : "";
      const awardHtml = s.award
        ? '<p class="journey-award"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.2 3.5h7.6l-1.3 5.1"/><path d="M15.8 3.5 14.5 8.6"/><circle cx="12" cy="14.2" r="5.4"/><path d="M12 11.6v5.2M9.6 14.2h4.8"/></svg><span>' + s.award + "</span></p>"
        : "";
      jEls.card.classList.remove("stage-detail-enter");
      void jEls.card.offsetWidth;
      jEls.card.classList.add("stage-detail-enter");
      jEls.card.innerHTML =
        '<div class="journey-meta">' + s.years + " · " + s.short + "</div>" +
        "<h3>" + s.title + "</h3>" +
        "<p>" + s.summary + "</p>" +
        "<ul>" + s.details.map(function (d) { return "<li>" + d + "</li>"; }).join("") + "</ul>" +
        marksHtml +
        awardHtml +
        '<div class="journey-places">' + s.places.map(function (p) { return "<span>" + p + "</span>"; }).join("") + "</div>";
    }

    function syncPlayBtn() {
      if (!jEls.play) return;
      jEls.play.textContent = playing ? "Pause" : "Play";
      jEls.play.setAttribute("aria-pressed", String(playing));
    }

    function stopAuto() {
      window.clearTimeout(timer);
      timer = 0;
    }

    function pauseManual() {
      if (!playing) return;
      playing = false;
      stopAuto();
      syncPlayBtn();
    }

    function scheduleNext() {
      stopAuto();
      if (!playing || reduceMotion) return;
      timer = window.setTimeout(function () {
        if (jIndex >= stages.length - 1) {
          playing = false;
          syncPlayBtn();
          return;
        }
        showStage(jIndex + 1);
        scheduleNext();
      }, 4800);
    }

    // Build clickable pins + skip dropdown
    stages.forEach(function (st, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "milestone " + (i % 2 === 0 ? "high" : "low");
      btn.style.left = points[i].x + "px";
      btn.style.top = points[i].y + "px";
      btn.setAttribute("aria-label", st.short + " (" + st.years + "): " + st.title);
      btn.innerHTML = '<span class="milestone-label"><strong>' + st.short + "</strong><small>" + st.years + "</small></span>";
      btn.addEventListener("click", function () {
        pauseManual();
        showStage(i);
      });
      jEls.layer.appendChild(btn);

      if (jEls.skip) {
        const opt = document.createElement("option");
        opt.value = String(i);
        opt.textContent = String(i + 1).padStart(2, "0") + " · " + st.short + " (" + st.years + ")";
        jEls.skip.appendChild(opt);
      }
    });

    // Controls
    if (jEls.play) {
      jEls.play.addEventListener("click", function () {
        playing = !playing;
        syncPlayBtn();
        if (playing) {
          if (jIndex >= stages.length - 1) showStage(0);
          scheduleNext();
        } else {
          stopAuto();
        }
      });
    }
    if (jEls.replay) {
      jEls.replay.addEventListener("click", function () {
        playing = !reduceMotion;
        syncPlayBtn();
        showStage(0);
        scheduleNext();
      });
    }
    if (jEls.skip) {
      jEls.skip.addEventListener("change", function () {
        pauseManual();
        showStage(Number(jEls.skip.value));
      });
    }
    if (jEls.prev) {
      jEls.prev.addEventListener("click", function () {
        pauseManual();
        showStage(jIndex - 1);
      });
    }
    if (jEls.next) {
      jEls.next.addEventListener("click", function () {
        pauseManual();
        showStage(jIndex + 1);
      });
    }

    // Drag to pan road
    jEls.viewport.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".milestone")) return;
      drag = { x: e.clientX, start: cameraX };
      jEls.viewport.classList.add("dragging");
      jEls.viewport.setPointerCapture(e.pointerId);
      pauseManual();
    });
    jEls.viewport.addEventListener("pointermove", function (e) {
      if (!drag) return;
      const vw = jEls.viewport.clientWidth || 900;
      const next = Math.max(0, Math.min(Math.max(0, ROAD_WIDTH - vw), drag.start - (e.clientX - drag.x)));
      cameraX = next;
      jEls.track.style.transform = "translateX(" + (-next) + "px)";
    });
    function releaseDrag() {
      if (!drag) return;
      drag = null;
      jEls.viewport.classList.remove("dragging");
      const vw = jEls.viewport.clientWidth || 900;
      const center = cameraX + vw / 2;
      let nearest = 0;
      let best = Infinity;
      points.forEach(function (p, i) {
        const d = Math.abs(p.x - center);
        if (d < best) { best = d; nearest = i; }
      });
      showStage(nearest);
    }
    jEls.viewport.addEventListener("pointerup", releaseDrag);
    jEls.viewport.addEventListener("pointercancel", releaseDrag);

    // Keyboard arrows when road focused
    jEls.viewport.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { pauseManual(); showStage(jIndex + 1); }
      if (e.key === "ArrowLeft") { pauseManual(); showStage(jIndex - 1); }
    });

    window.addEventListener("resize", function () { centerCamera(jIndex); }, { passive: true });

    showStage(0);
    syncPlayBtn();
    scheduleNext();
  }

  /* ---------------- Reveal Animations ---------------- */
  const reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Stat Counters ---------------- */
  const counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    const target = Number(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion || !target) {
      el.textContent = target + suffix;
      return;
    }
    const start = performance.now();
    const duration = 1000;
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window && counters.length) {
    const cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------------- Interactive 3D Card Tilt across page ---------------- */
  if (!reduceMotion) {
    const tiltTargets = document.querySelectorAll(".work-card, .tilt-3d");
    tiltTargets.forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rx = (-py * 7).toFixed(2);
        const ry = (px * 7).toFixed(2);
        card.style.transform = "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-4px)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
  }

  /* ---------------- Contact Form (mailto) ---------------- */
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();
      const subject = encodeURIComponent("Portfolio enquiry from " + name);
      const body = encodeURIComponent(message + "\n\nFrom: " + name + " <" + email + ">");
      window.location.href = "mailto:gargisharma.aero@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
})();
