/* R&M Foundation — v3 interactions */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WHATSAPP = "918898794786";

  /* ── Toast ── */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.innerHTML = '<i class="fa-solid fa-circle-check"></i>' + msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3400);
  }

  /* ── Header / progress / back-to-top ── */
  const header = $("#siteHeader"), progress = $("#scrollProgress"), toTop = $("#toTop");
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 24);
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    toTop.hidden = y < 600;
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));

  /* ── Mobile nav ── */
  const navToggle = $("#navToggle"), mainNav = $("#mainNav");
  navToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$(".nav-link", mainNav).forEach(a => a.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }));

  /* ── Active nav section ── */
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        $$(".nav-link").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  ["home", "about", "services", "process", "equipment", "gallery", "projects", "contact"]
    .forEach(id => { const el = document.getElementById(id); if (el) navObserver.observe(el); });

  /* ── Reveal on scroll ── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => revealObserver.observe(el));

  /* ── Counters (number + suffix share one font-size) ── */
  function animateCounter(el) {
    const target = +el.dataset.counter;
    if (reduced) { el.textContent = target; return; }
    const dur = 1400, t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); counterObserver.unobserve(e.target); } });
  }, { threshold: 0.5 });
  $$("[data-counter]").forEach(el => counterObserver.observe(el));

  /* ── Services ── */
  const SERVICES = {
    piling: {
      kicker: "Division 01 — Foundations",
      title: "Piling Works",
      img: "assets/images/rotary-rig.jpg",
      alt: "Hydraulic rotary piling rig on crawler tracks with loader and reinforcement steel on site",
      caption: "Hydraulic rotary rig — working platform",
      text: "Bored cast-in-situ, driven cast-in-situ, precast spun pile and sheet pile operations — executed end-to-end with our own rigs and crews, from setting out to concreting.",
      list: [
        "Bored cast-in-situ piles, 400 mm – 2000 mm diameter",
        "Driven cast-in-situ & precast spun piles",
        "Sheet piling operations",
        "Full execution: boring, casing, cage lowering & concreting"
      ],
      specs: ["Ø 400–2000 mm", "10 rotary rigs", "Bored · driven · spun"],
      cta: "Enquire about piling"
    },
    ground: {
      kicker: "Division 02 — Ground engineering",
      title: "Ground Improvement",
      img: "assets/images/tripod-hammer-3.jpg",
      alt: "Tripod derrick and winch set deployed for ground-improvement works",
      caption: "Tripod derrick & winch set on site",
      text: "Soil and rock stabilisation that strengthens weak ground before construction — improving bearing capacity and reducing settlement for the structures above.",
      list: [
        "Vibro stone columns — 130 kW, to 25 m depth",
        "Top-feed and bottom-feed vibro systems",
        "Micro piling for restricted-access sites",
        "Soil & rock stabilisation works"
      ],
      specs: ["130 kW vibro rigs", "Depth to 25 m", "4 vibro sets"],
      cta: "Enquire about ground improvement"
    },
    shoring: {
      kicker: "Division 03 — Retention",
      title: "Shoring & Anchoring",
      img: "assets/images/casing-hammer-2.jpg",
      alt: "Boring derrick at an industrial site during shoring and anchoring works",
      caption: "Derrick working against industrial backdrop",
      text: "Specialised retention works that hold excavations safely and transfer loads where conventional foundations cannot — proven on metro and heavy-industry sites.",
      list: [
        "Rock anchoring & soil nailing",
        "Shoring systems for deep excavations",
        "Diaphragm wall works",
        "Anchoring for metro & infrastructure projects"
      ],
      specs: ["Rock anchors", "Diaphragm walls", "Deep excavation shoring"],
      cta: "Enquire about shoring & anchoring"
    },
    rental: {
      kicker: "Division 04 — Heavy plant",
      title: "Equipment Rental",
      img: "assets/images/cage-lowering-1.jpg",
      alt: "Mobile crane lifting a reinforcement cage with tripod derrick support",
      caption: "Crane-assisted cage lowering",
      text: "Medium to large heavy-duty plant on rental — hydraulic telescopic, crawler and tower cranes, boom lifts and drilling piling rigs, with experienced operators available.",
      list: [
        "Cranes: 20 T – 450 T (telescopic, crawler, tower)",
        "Boom lifts: 40 ft – 210 ft reach",
        "Rotary piling rigs: 400 mm – 2000 mm diameter",
        "Excavators, loaders, boom placers & support vehicles"
      ],
      specs: ["20–450 T cranes", "40–210 ft boom lifts", "Operators available"],
      cta: "Enquire about equipment rental"
    }
  };
  const servicePanel = $(".service-panel");
  const checkItem = t => '<li><i class="fa-solid fa-circle-check"></i><span>' + t + "</span></li>";
  function renderService(key) {
    const svc = SERVICES[key];
    $("#serviceImg").src = svc.img;
    $("#serviceImg").alt = svc.alt;
    $("#serviceCaption").textContent = svc.caption;
    $("#serviceKicker").textContent = svc.kicker;
    $("#serviceTitle").textContent = svc.title;
    $("#serviceText").textContent = svc.text;
    $("#serviceList").innerHTML = svc.list.map(checkItem).join("");
    $("#serviceSpecs").innerHTML = svc.specs.map(s => '<span class="spec-chip">' + s + "</span>").join("");
    $("#serviceCta").querySelector("span").textContent = svc.cta;
  }
  $$(".service-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      if (tab.classList.contains("is-active")) return;
      $$(".service-tab").forEach(t => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", t === tab); });
      if (reduced) { renderService(tab.dataset.service); return; }
      servicePanel.classList.add("is-switching");
      setTimeout(() => { renderService(tab.dataset.service); servicePanel.classList.remove("is-switching"); }, 200);
    });
  });
  renderService("piling");

  /* ── Process stepper ── */
  const PROCESS = [
    { short: "Setting out", title: "Mobilisation & setting out", img: "assets/images/site-overview.jpg",
      alt: "Pile site with tripod boring sets, casing pipes and welding in progress",
      caption: "Site mobilisation — multiple boring sets in parallel",
      text: "Rigs, derricks and casing are mobilised to site, pile positions are set out, and the working platform is prepared. Multiple tripod sets can work in parallel to keep the programme moving." },
    { short: "Drilling", title: "Boring & drilling", img: "assets/images/rotary-rig.jpg",
      alt: "Hydraulic rotary piling rig drilling on crawler tracks, loader alongside",
      caption: "Rotary drilling with loader support",
      text: "Rotary rigs (400–2000 mm) or tripod boring sets drill to the designed depth and diameter, with spoil managed on site by our own support fleet." },
    { short: "Casing", title: "Casing & boring tools", img: "assets/images/casing-hammer-1.jpg",
      alt: "Casing and boring tool suspended from a tripod derrick over the bore",
      caption: "Casing stabilising the bore",
      text: "Casing stabilises the bore through weak strata while chisel and shell tools break and bail out material — fabricated and maintained in-house." },
    { short: "Cage lowering", title: "Reinforcement cage lowering", img: "assets/images/cage-lowering-1.jpg",
      alt: "Crane and derrick lowering a long reinforcement cage into a pile bore",
      caption: "Cage lowering under crane control",
      text: "Prefabricated reinforcement cages are lifted, guided and lowered into the bore under supervision — checked for length, cover and alignment before pouring." },
    { short: "Concreting", title: "Concreting", img: "assets/images/concreting-bucket.jpg",
      alt: "Concrete being poured into a pile through a funnel and bucket",
      caption: "Controlled placement through the funnel",
      text: "Concrete is placed continuously through the funnel arrangement, maintaining head of concrete and limiting segregation until the pile is complete." },
    { short: "Fabrication & QA", title: "Fabrication & quality checks", img: "assets/images/plate-rolling.jpg",
      alt: "Steel plate rolled into casing on an in-house plate rolling machine",
      caption: "In-house plate rolling for casing",
      text: "Casing pipes and cages are rolled, welded and inspected by our own fabrication crew. Pile heads are then finished and handed over, ready for the next stage of construction." }
  ];
  const stepsWrap = $("#processSteps");
  PROCESS.forEach((step, i) => {
    const b = document.createElement("button");
    b.className = "process-tab" + (i === 0 ? " is-active" : "");
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", i === 0);
    b.setAttribute("aria-label", step.title);
    b.innerHTML = "<strong>" + String(i + 1).padStart(2, "0") + "</strong><span>" + step.short + "</span>";
    b.addEventListener("click", () => selectProcess(i));
    stepsWrap.appendChild(b);
  });
  const stepBtns = $$(".process-tab", stepsWrap);
  const processPanel = $(".process-panel");
  let processIndex = 0;
  function selectProcess(i) {
    processIndex = Math.max(0, Math.min(i, PROCESS.length - 1));
    const step = PROCESS[processIndex], img = $("#processImg");
    stepBtns.forEach((b, k) => { b.classList.toggle("is-active", k === processIndex); b.setAttribute("aria-selected", k === processIndex); });
    $("#processStepNo").textContent = "Stage " + String(processIndex + 1).padStart(2, "0") + " / " + PROCESS.length;
    $("#processTitle").textContent = step.title;
    $("#processText").textContent = step.text;
    $("#processCaption").textContent = step.caption;
    $("#processProgressFill").style.width = ((processIndex + 1) / PROCESS.length * 100) + "%";
    $("#processPrev").disabled = processIndex === 0;
    $("#processNext").disabled = processIndex === PROCESS.length - 1;
    if (reduced) { img.src = step.img; img.alt = step.alt; return; }
    img.classList.add("is-fading");
    processPanel.classList.add("is-switching");
    setTimeout(() => {
      img.src = step.img; img.alt = step.alt;
      img.onload = () => { img.classList.remove("is-fading"); processPanel.classList.remove("is-switching"); };
    }, 200);
  }
  $("#processPrev").addEventListener("click", () => selectProcess(processIndex - 1));
  $("#processNext").addEventListener("click", () => selectProcess(processIndex + 1));
  selectProcess(0);

  /* ── Shared filter logic ── */
  function bindFilter(barId, itemSelector, onCount) {
    const bar = document.getElementById(barId);
    $$(".filter-btn", bar).forEach(btn => {
      btn.addEventListener("click", () => {
        $$(".filter-btn", bar).forEach(b => b.classList.toggle("is-active", b === btn));
        const f = btn.dataset.filter;
        let shown = 0;
        $$(itemSelector).forEach(item => {
          const show = f === "all" || (item.dataset.cat || "").split(" ").includes(f);
          item.hidden = !show;
          if (show) shown++;
        });
        if (onCount) onCount(shown);
      });
    });
  }
  bindFilter("equipFilters", ".equip-card");
  $$(".equip-enquire").forEach(btn => {
    btn.addEventListener("click", () => {
      $("#equipmentField").value = btn.dataset.equip;
      document.getElementById("contact").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      toast("Added to your enquiry: <b>" + btn.dataset.equip + "</b>");
      setTimeout(() => $("#enquiryForm input[name=name]").focus({ preventScroll: true }), 750);
    });
  });

  /* ── Gallery (natural aspect) + lightbox ── */
  const GALLERY = [
    ["site-overview.jpg", "fabrication", "Active piling site", "Tripod boring sets, casing pipes and on-site welding across the working platform."],
    ["rotary-rig.jpg", "drilling", "Rotary piling rig", "Hydraulic rotary rig with JCB support — reinforcement laid out ready for cages."],
    ["cage-lowering-1.jpg", "reinforcement", "Cage lowering", "Full-length reinforcement cage lifted by crane and derrick into the bore."],
    ["concreting-bucket.jpg", "concreting", "Pile concreting", "Concrete poured through the funnel into the pile as the cage is held in position."],
    ["plate-rolling.jpg", "fabrication", "Casing fabrication", "Steel plate rolled into casing on our in-house plate rolling machine."],
    ["tripod-bore.jpg", "drilling", "Tripod boring set", "Derrick over a completed bore with casing and bentonite drums on standby."],
    ["casing-hammer-1.jpg", "drilling", "Casing & boring tool", "Boring tool suspended over the casing at the pile position."],
    ["cage-lowering-2.jpg", "reinforcement", "Guiding the cage", "Workers guide the cage vertically as it enters the bore under crane control."],
    ["tripod-hammer-1.jpg", "drilling", "Winch boring set", "Tripod derrick and winch unit at work under overcast conditions."],
    ["casing-hammer-2.jpg", "drilling", "Boring operation", "Boring in progress with casing drums and industrial plant beyond."],
    ["cage-lowering-3.jpg", "reinforcement", "Cage at pile head", "Final positioning of the cage at the bore mouth before concreting."],
    ["winch-tripod.jpg", "fabrication", "Winch & funnel station", "Winch unit with concreting funnel at the base of the derrick."],
    ["tripod-hammer-2.jpg", "drilling", "Boring in progress", "Shell tool raised from the bore by the tripod derrick."],
    ["tripod-hammer-3.jpg", "concreting", "Derrick & bucket", "Concrete bucket staged beside the tripod set, ready to pour."]
  ];
  const galleryGrid = $("#galleryGrid"), galleryCount = $("#galleryCount");
  GALLERY.forEach(([file, cat, title, caption]) => {
    const fig = document.createElement("figure");
    fig.className = "gallery-item reveal";
    fig.dataset.cat = cat;
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", "View photo: " + title);
    fig.innerHTML = '<img src="assets/images/' + file + '" alt="' + title + " — " + caption + '" loading="lazy">' +
      "<figcaption>" + title + "</figcaption>";
    fig.addEventListener("click", () => openLightbox(fig));
    fig.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(fig); } });
    galleryGrid.appendChild(fig);
    revealObserver.observe(fig);
  });
  function visibleGallery() { return $$(".gallery-item", galleryGrid).filter(f => !f.hidden); }
  function updateGalleryCount(shown) {
    shown = shown == null ? visibleGallery().length : shown;
    galleryCount.textContent = shown === GALLERY.length
      ? GALLERY.length + " photographs from R&M sites — shown in full, never cropped"
      : "Showing " + shown + " of " + GALLERY.length + " photographs";
  }
  bindFilter("galleryFilters", ".gallery-item", updateGalleryCount);
  updateGalleryCount();

  const lightbox = $("#lightbox"), lbImg = $("#lbImg");
  let lbIndex = 0;
  function openLightbox(item) {
    lbIndex = visibleGallery().indexOf(item);
    showLb();
    lightbox.hidden = false;
    document.body.classList.add("lb-open");
    $("#lbClose").focus();
  }
  function showLb() {
    const vis = visibleGallery(), item = vis[lbIndex];
    if (!item) return;
    const src = $("img", item).src;
    lbImg.src = src;
    lbImg.alt = $("img", item).alt;
    const found = GALLERY.find(g => src.includes(g[0]));
    if (found) {
      $("#lbTitle").textContent = found[2];
      $("#lbCaption").textContent = found[3];
    }
    $("#lbCounter").textContent = (lbIndex + 1) + " / " + vis.length;
  }
  function stepLb(d) { const vis = visibleGallery(); lbIndex = (lbIndex + d + vis.length) % vis.length; showLb(); }
  function closeLb() { lightbox.hidden = true; document.body.classList.remove("lb-open"); }
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => stepLb(-1));
  $("#lbNext").addEventListener("click", () => stepLb(1));
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLb(); });
  document.addEventListener("keydown", e => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
  });

  /* ── Projects: search + location filter ── */
  const projectSearch = $("#projectSearch"), projectLocation = $("#projectLocation"),
        projectRows = $$(".project-row"), projectsCount = $("#projectsCount"),
        projectsEmpty = $("#projectsEmpty");
  function filterProjects() {
    const q = projectSearch.value.trim().toLowerCase();
    const loc = projectLocation.value;
    let shown = 0;
    projectRows.forEach(r => {
      const hit = (!q || r.textContent.toLowerCase().includes(q)) &&
                  (loc === "all" || r.dataset.location === loc);
      r.hidden = !hit;
      if (hit) shown++;
    });
    projectsCount.textContent = shown + " / " + projectRows.length + " projects";
    projectsEmpty.hidden = shown !== 0;
  }
  projectSearch.addEventListener("input", filterProjects);
  projectLocation.addEventListener("change", filterProjects);
  filterProjects();
  $("#projectsReset").addEventListener("click", () => {
    projectSearch.value = ""; projectLocation.value = "all";
    filterProjects(); projectSearch.focus();
  });

  /* ── FAQ accordion ── */
  $$(".faq-item").forEach(item => {
    const btn = $(".faq-q", item), panel = $(".faq-a", item);
    btn.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");
      $$(".faq-item").forEach(i => {
        i.classList.remove("is-open");
        $(".faq-a", i).style.maxHeight = null;
        $(".faq-q", i).setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("is-open");
        panel.style.maxHeight = panel.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ── Enquiry form → WhatsApp ── */
  const form = $("#enquiryForm"), formError = $("#formError"),
        success = $("#formSuccess"), successSummary = $("#successSummary");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(form);
    const name = (f.get("name") || "").trim();
    const phone = (f.get("phone") || "").replace(/\D/g, "");
    const service = (f.get("service") || "").trim();
    $$("input,select", form).forEach(el => el.classList.remove("is-invalid"));
    let err = "", bad = null;
    if (!name) { err = "Please enter your name."; bad = form.querySelector("[name=name]"); }
    else if (phone.length < 10) { err = "Please enter a valid 10-digit phone / WhatsApp number."; bad = form.querySelector("[name=phone]"); }
    else if (!service) { err = "Please select the service you need."; bad = form.querySelector("[name=service]"); }
    if (err) {
      formError.textContent = err;
      formError.hidden = false;
      if (bad) { bad.classList.add("is-invalid"); bad.focus(); }
      return;
    }
    formError.hidden = true;
    const lines = [
      "Hello R&M Foundation, I would like an enquiry.",
      "Name: " + name,
      "Phone: " + phone,
      f.get("company") ? "Company: " + f.get("company") : null,
      "Service: " + service,
      f.get("location") ? "Project location: " + f.get("location") : null,
      f.get("equipment") ? "Equipment of interest: " + f.get("equipment") : null,
      f.get("message") ? "Details: " + f.get("message") : null
    ].filter(Boolean);
    const text = lines.join("\n");
    $("#mailFallback").href = "mailto:?subject=" + encodeURIComponent("Enquiry — " + service + " (" + name + ")") +
      "&body=" + encodeURIComponent(text);
    successSummary.textContent = "Your " + service + " enquiry for " + name + " is filled in — WhatsApp should open in a new tab. If it didn’t, use the call button or tap WhatsApp below.";
    success.hidden = false;
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    toast("Enquiry opened in WhatsApp — just press send there.");
  });

  $("#year").textContent = new Date().getFullYear();
})();
