/* =========================================================
   Pankaj Maddheshiya — Portfolio
   Data + interactions (vanilla JS, no dependencies)
   ========================================================= */

/* =========================================================
   CONFIG — paste your Web3Forms access key here
   Get one free at https://web3forms.com (enter your email).
   The key is safe to keep in front-end code.
   ========================================================= */
const FORM_ACCESS_KEY = "a9eb423f-6eac-4bd1-985b-c2ef24c7835e";

/* =========================================================
   SITE DATA — edit this object to update portfolio content
   ========================================================= */
const SITE_DATA = {
  owner: {
    name: "Pankaj Maddheshiya",
    shortName: "Pankaj",
    role: "Aspiring Software Developer",
    headline: "I build backend-driven, AI-powered web apps.",
    valueProp:
      "B.Tech CSE student focused on backend, full-stack and applied AI/ML. I turn rough ideas into reliable products, from API and data model to a usable interface.",
    email: "maddheshiyap181@gmail.com",
    // Phone is revealed on click in the contact section (not exposed in plain text).
    phone: "+91 8176037328",
    phoneLabel: "+91 81760 37328",
    location: "Greater Noida, India",
    availability: "Open to internships & entry-level roles",
    replyTime: "I usually reply within 24 hours.",
    github: "https://github.com/pankaj425",
    githubUser: "pankaj425",
    linkedin: "https://www.linkedin.com/in/pankaj-maddheshiya/",
    linkedinLabel: "pankaj-maddheshiya",
    resume: "assets/Pankaj_Maddheshiya_Resume.pdf",
    photo: "assets/profile.jpg"
  },

  /* Hero proof strip (real facts only) */
  proof: [
    { icon: "fa-solid fa-trophy", value: "SIH 2025", label: "Phase 2 participant" },
    { icon: "fa-solid fa-briefcase", value: "2 internships", label: "AI/ML & Full Stack" },
    { icon: "fa-solid fa-graduation-cap", value: "8.01 / 10", label: "B.Tech CSE CGPA" },
    { icon: "fa-solid fa-code", value: "4+ projects", label: "built & shipped" }
  ],

  heroRoles: [
    "backend-driven, AI-powered web apps.",
    "reliable APIs and data models.",
    "full-stack products people can use."
  ],

  about: {
    lead: "I'm a Computer Science and Engineering student at Galgotias University with a strong interest in backend engineering, full-stack development and applied AI.",
    paragraphs: [
      "Through internships with EduSkills and CodeSoft, I've worked on AI/ML fundamentals, responsive web applications and full-stack features. I enjoy taking an idea from a rough data model to a working product: designing the API, shaping the interface, and making sure the result is reliable and easy to use.",
      "Recent projects include RecoveryAI, an ML-powered revenue recovery platform, and OrderFlow-AI, a conversational analytics interface for SAP order-to-cash data. I'm looking for an internship or entry-level role where I can contribute to real products and keep learning from experienced engineers."
    ],
    tags: ["Backend development", "Full-stack applications", "Applied AI/ML", "REST APIs"],
    facts: [
      { label: "Degree", value: "B.Tech CSE" },
      { label: "University", value: "Galgotias University" },
      { label: "CGPA", value: "8.01 / 10" },
      { label: "Focus", value: "Backend / Full-stack / Applied ML" },
      { label: "Hackathon", value: "Smart India Hackathon 2025" },
      { label: "Availability", value: "Internships & entry-level roles" }
    ],
    currentlyBuilding: {
      title: "RecoveryAI & OrderFlow-AI",
      note: "Exploring recovery analytics, conversational interfaces and applied AI.",
      links: [
        { label: "RecoveryAI", url: "https://github.com/pankaj425/recovery-ai" },
        { label: "OrderFlow-AI", url: "https://github.com/pankaj425/OrderFlow-AI" }
      ]
    },
    currentlyLearning: {
      title: "System design & backend depth",
      note: "Strengthening API design, databases, and production-ready backend patterns. (TODO: update this with your current focus.)"
    }
  },

  skills: {
    core: ["Java", "Python", "JavaScript", "React", "SQL", "FastAPI", "Node.js", "PostgreSQL"],
    groups: [
      {
        icon: "fa-solid fa-code",
        title: "Languages",
        note: "Core languages for problem solving and application development.",
        items: [
          { name: "Java", level: "Comfortable" },
          { name: "Python", level: "Comfortable" },
          { name: "JavaScript", level: "Comfortable" },
          { name: "SQL", level: "Comfortable" }
        ]
      },
      {
        icon: "fa-solid fa-laptop-code",
        title: "Frontend",
        note: "Responsive interfaces with semantic markup and component-based UI.",
        items: [
          { name: "HTML & CSS", level: "Comfortable" },
          { name: "React.js", level: "Comfortable" },
          { name: "Responsive UI", level: "Comfortable" }
        ]
      },
      {
        icon: "fa-solid fa-server",
        title: "Backend",
        note: "APIs, authentication and server-side application logic.",
        items: [
          { name: "FastAPI", level: "Comfortable" },
          { name: "Node.js / Express", level: "Learning" },
          { name: "Spring Boot", level: "Learning" }
        ]
      },
      {
        icon: "fa-solid fa-database",
        title: "Databases",
        note: "Schema design, SQL queries and data modelling.",
        items: [
          { name: "PostgreSQL", level: "Comfortable" },
          { name: "MySQL", level: "Comfortable" },
          { name: "MongoDB", level: "Learning" }
        ]
      },
      {
        icon: "fa-solid fa-screwdriver-wrench",
        title: "Developer tools",
        note: "A practical workflow for version control, testing and delivery.",
        items: [
          { name: "Git & GitHub", level: "Comfortable" },
          { name: "VS Code / IntelliJ", level: "Comfortable" },
          { name: "Postman / Maven", level: "Learning" }
        ]
      },
      {
        icon: "fa-solid fa-diagram-project",
        title: "CS fundamentals",
        note: "The foundations behind the code I write.",
        items: [
          { name: "DSA & OOP", level: "Comfortable" },
          { name: "DBMS & OS", level: "Comfortable" },
          { name: "Computer Networks", level: "Learning" }
        ]
      }
    ]
  },

  projects: [
    {
      id: "recoveryai",
      featured: true,
      title: "RecoveryAI",
      subtitle: "Revenue Recovery Intelligence Platform",
      category: ["ai-ml", "full-stack", "backend"],
      year: "2026",
      repo: "recovery-ai",
      github: "https://github.com/pankaj425/recovery-ai",
      demo: "",
      image: "",
      imageAlt: "RecoveryAI dashboard screenshot",
      problem: "Failed payments and dropped recovery cases create revenue loss, but teams often lack a clear way to prioritize which cases to act on first.",
      solution: "Built a platform that ingests failed-payment events, classifies root causes, scores recovery probability, and ranks cases by expected value in an approval-gated workflow.",
      role: "Built end-to-end: API design, data models, ML scoring integration, and the React dashboard/workflow UI.",
      features: [
        "FastAPI + SQLAlchemy backend with JWT auth and idempotent webhook ingestion.",
        "Interpretable ML scoring with an approval-gated recovery workflow.",
        "React dashboard with analytics, action queue, and a tool-calling AI assistant."
      ],
      challenges: "Designed the flow to keep automated actions safe by using an approval-gated workflow and making scoring outputs easy to inspect.",
      stack: ["React", "FastAPI", "PostgreSQL", "SQLAlchemy", "ML"],
      diagram: "recovery"
    },
    {
      id: "orderflow",
      featured: true,
      title: "OrderFlow-AI",
      subtitle: "Order-to-Cash Analytics Platform",
      category: ["ai-ml", "full-stack", "backend"],
      year: "2026",
      repo: "OrderFlow-AI",
      github: "https://github.com/pankaj425/OrderFlow-AI",
      demo: "https://ordertocash-frontend.onrender.com/",
      image: "",
      imageAlt: "OrderFlow-AI interface screenshot",
      problem: "SAP order-to-cash data is hard to explore quickly when answers require understanding document relationships and writing queries.",
      solution: "Built a conversational analytics workspace that answers natural-language questions with visible SQL and a 3D document-chain view for context.",
      role: "Built the full-stack experience: FastAPI/SQLite backend, query flow, and the React + Three.js interface.",
      features: [
        "Natural-language questions with data-backed answers and SQL transparency.",
        "3D document-chain graph that highlights and focuses queried nodes.",
        "FastAPI and SQLite backend with a React and Three.js frontend."
      ],
      challenges: "Balanced usability and trust by showing the SQL behind answers and keeping the graph interaction tied to query results.",
      stack: ["React", "FastAPI", "SQLite", "Groq", "Three.js"],
      diagram: "orderflow"
    },
    {
      id: "chatapp",
      featured: false,
      title: "Real-Time Chat",
      subtitle: "MERN messaging application",
      category: ["full-stack", "backend"],
      year: "2026",
      repo: "realtimeChatApp",
      github: "https://github.com/pankaj425/realtimeChatApp",
      demo: "https://realtime-chat-app-eta-azure.vercel.app",
      image: "",
      imageAlt: "Real-time chat app screenshot",
      problem: "Users need a simple way to exchange messages instantly with clear presence and secure access.",
      solution: "Built a full-stack chat application with real-time one-to-one messaging, presence indicators, authentication, and media sharing.",
      role: "Implemented the MERN-stack application, Socket.IO messaging flow, auth, and responsive UI.",
      features: [
        "JWT authentication and real-time one-to-one messaging with Socket.IO.",
        "Online/offline presence and Cloudinary-backed image sharing.",
        "Responsive React interface with a Node.js and MongoDB backend."
      ],
      challenges: "Handled real-time state updates (presence/messages) while keeping the UI responsive and the API secure.",
      stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
      diagram: null
    },
    {
      id: "carrental",
      featured: false,
      title: "Car Rental System",
      subtitle: "Vehicle rental management (academic)",
      category: ["backend"],
      year: "Academic",
      repo: null,
      github: "",
      demo: "",
      image: "",
      imageAlt: "Car rental system screenshot",
      problem: "Manual rental tracking makes it hard to manage vehicle availability and bookings reliably.",
      solution: "Built a Java-based rental management application with a MySQL database and JDBC-backed data access.",
      role: "Designed the application logic and database-backed workflows as an academic project.",
      features: [
        "Object-oriented Java application with relational data access.",
        "MySQL schema managed through JDBC.",
        "Academic project; source and walkthrough available on request."
      ],
      challenges: "Modeled rental entities and CRUD flows cleanly while keeping database access consistent through JDBC.",
      stack: ["Java", "MySQL", "JDBC", "HTML", "CSS"],
      diagram: null
    }
  ],

  moreWork: [
    { name: "Local AI Agent with RAG", meta: "Python / RAG", url: "https://github.com/pankaj425/LocalAIAgentWithRAG", note: "Local retrieval-augmented question answering for private documents." },
    { name: "Email Spam Detector", meta: "Python / Flask / Scikit-learn", url: "https://github.com/pankaj425/Email_Spam_Detector", note: "Spam classification with a simple web interface." },
    { name: "Amazon Clone", meta: "HTML / CSS", url: "https://github.com/pankaj425/Amazon-Clone", note: "Front-end UI clone for layout and styling practice." }
  ],

  experience: [
    {
      icon: "fa-solid fa-brain",
      badge: "Virtual internship",
      title: "Google AI-ML Virtual Internship",
      org: "EduSkills",
      period: "AICTE / EduSkills program",
      summary: "Completed a virtual internship covering AI/ML fundamentals, practical problem-solving and real-world applications.",
      bullets: [
        "Studied AI/ML fundamentals and applied them to guided, real-world problem scenarios using Python-based workflows.",
        "Practiced structured problem-solving by translating concepts into working ML exercises and documented outcomes."
      ]
    },
    {
      icon: "fa-solid fa-layer-group",
      badge: "Internship",
      title: "Full Stack Development Internship",
      org: "CodeSoft",
      period: "Internship",
      summary: "Developed responsive web applications and gained hands-on experience across frontend and backend development.",
      bullets: [
        "Built and improved responsive web application features using HTML, CSS, JavaScript and backend fundamentals.",
        "Worked across frontend and backend tasks, strengthening debugging, implementation, and delivery habits."
      ]
    }
  ],

  education: [
    { status: "Pursuing", score: "CGPA 8.01 / 10", title: "B.Tech in Computer Science & Engineering", school: "Galgotias University, Greater Noida", note: "Focus areas include data structures, algorithms, DBMS, operating systems, computer networks and OOP." },
    { status: "2023", score: "82%", title: "Class XII (UP Board)", school: "Sachidanand Inter College, Kaptanganj, Kushinagar", note: "Senior secondary education." },
    { status: "2021", score: "87.5%", title: "Class X (UP Board)", school: "Sachidanand Inter College, Kaptanganj, Kushinagar", note: "Secondary education." }
  ],

  achievements: [
    { icon: "fa-solid fa-trophy", label: "Achievement", title: "Smart India Hackathon 2025", meta: "Phase 2 participant", note: "Participated in Phase 2, working on a solution under time constraints with a focus on teamwork and problem-solving.", tags: ["Teamwork", "Problem solving", "Innovation"] }
  ],

  certifications: [
    { icon: "fa-brands fa-python", year: "Jan 2024", title: "Python Certification", issuer: "GUVI (in collaboration with HCL)", note: "Python programming fundamentals and practical problem-solving.", link: "" },
    { icon: "fa-solid fa-wand-magic-sparkles", year: "2025", title: "Oracle Generative AI Professional", issuer: "Oracle", note: "Generative AI concepts and professional application.", link: "" },
    { icon: "fa-solid fa-certificate", year: "Mar 2026", title: "Software Engineering", issuer: "NPTEL", note: "Software engineering principles, process and design.", link: "" }
  ]
};

/* =========================================================
   APP
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const OWNER = SITE_DATA.owner;

  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  /* ---------- year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- theme ---------- */
  const themeToggle = $("#themeToggle");
  const themeColor = $("#themeColor");
  const themeIcon = themeToggle ? themeToggle.querySelector("i") : null;

  function setTheme(theme, persist) {
    const next = theme === "light" ? "light" : "dark";
    root.dataset.theme = next;
    if (themeIcon) themeIcon.className = "fa-solid " + (next === "dark" ? "fa-sun" : "fa-moon");
    if (themeToggle) {
      const label = next === "dark" ? "Switch to light theme" : "Switch to dark theme";
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
      themeToggle.setAttribute("aria-pressed", String(next === "light"));
    }
    if (themeColor) themeColor.setAttribute("content", next === "dark" ? "#070a0f" : "#f4f7fa");
    if (persist) { try { localStorage.setItem("theme", next); } catch (e) {} }
  }
  setTheme(root.dataset.theme === "light" ? "light" : "dark", false);
  if (themeToggle) themeToggle.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

  /* ---------- toast ---------- */
  const toast = $("#toast");
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
  }

  /* ---------- scroll progress / header / back-to-top ---------- */
  const header = $("#siteHeader");
  const bar = $("#scrollBar");
  const toTop = $("#toTop");
  function onScroll() {
    const top = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (top / max) * 100 : 0) + "%";
    if (header) header.classList.toggle("is-scrolled", top > 10);
    if (toTop) toTop.classList.toggle("show", top > 620);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", onScroll);
  onScroll();

  /* ---------- mobile nav ---------- */
  const navToggle = $("#navToggle");
  const nav = $("#primaryNav");
  function setNav(open) {
    if (!navToggle || !nav) return;
    nav.classList.toggle("is-open", open);
    navToggle.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("nav-open", open);
    if (open) { const first = nav.querySelector("a"); if (first) setTimeout(() => first.focus({ preventScroll: true }), 60); }
  }
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setNav(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });
    document.addEventListener("click", (e) => {
      if (!nav.classList.contains("is-open")) return;
      if (!nav.contains(e.target) && !navToggle.contains(e.target)) setNav(false);
    });
    const mq = window.matchMedia("(min-width: 981px)");
    const closeDesktop = (e) => { if (e.matches) setNav(false); };
    if (mq.addEventListener) mq.addEventListener("change", closeDesktop); else if (mq.addListener) mq.addListener(closeDesktop);
  }

  /* ---------- active nav link ---------- */
  const navLinks = $$("#primaryNav a[href^='#']");
  const sections = $$("main section[id]");
  if ("IntersectionObserver" in window && navLinks.length) {
    const map = new Map(navLinks.map((a) => [a.getAttribute("href").slice(1), a]));
    const setActive = (id) => {
      navLinks.forEach((a) => {
        const on = a.getAttribute("href") === "#" + id;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- reveal on scroll ---------- */
  const revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); ro.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach((el, i) => { el.style.setProperty("--reveal-delay", (Math.min(i % 4, 3) * 60) + "ms"); ro.observe(el); });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- rotating hero role ---------- */
  const roleEl = $("#heroRole");
  if (roleEl && SITE_DATA.heroRoles && SITE_DATA.heroRoles.length > 1) {
    let ri = 0;
    const setRole = (n) => { roleEl.textContent = SITE_DATA.heroRoles[n]; };
    setRole(0);
    if (!prefersReduced) {
      setInterval(() => {
        ri = (ri + 1) % SITE_DATA.heroRoles.length;
        roleEl.classList.add("is-swapping");
        setTimeout(() => { setRole(ri); roleEl.classList.remove("is-swapping"); }, 220);
      }, 2800);
    }
  }

  /* ---------- copy email ---------- */
  async function copyText(value) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const t = document.createElement("textarea");
        t.value = value; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
        document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
      }
      showToast("Email copied to clipboard");
      return true;
    } catch (e) {
      showToast("Could not copy. Please copy the email manually.");
      return false;
    }
  }
  $$("[data-copy]").forEach((btn) => btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy") || OWNER.email)));
  const copyEmailBtn = $("#copyEmailBtn");
  if (copyEmailBtn) copyEmailBtn.addEventListener("click", () => copyText(OWNER.email));

  /* ---------- phone reveal ---------- */
  const phoneReveal = $("#phoneReveal");
  if (phoneReveal) {
    const phoneBtn = phoneReveal.querySelector("[data-reveal-phone]");
    const phoneOut = $("#phoneValue");
    if (phoneBtn && phoneOut) {
      phoneBtn.addEventListener("click", () => {
        const shown = phoneReveal.classList.toggle("revealed");
        phoneBtn.setAttribute("aria-expanded", String(shown));
        if (shown) {
          phoneOut.innerHTML = '<a href="tel:' + esc(OWNER.phone.replace(/\s+/g, "")) + '">' + esc(OWNER.phoneLabel) + '</a>';
          phoneBtn.querySelector("span").textContent = "Hide number";
        } else {
          phoneOut.textContent = "Number hidden for privacy.";
          phoneBtn.querySelector("span").textContent = "Show number";
        }
      });
    }
  }

  /* ---------- render helpers ---------- */
  function levelClass(level) {
    const l = String(level).toLowerCase();
    if (l === "strong") return "level-strong";
    if (l === "comfortable") return "level-comfortable";
    return "level-learning";
  }

  function diagramSVG(kind) {
    if (kind === "recovery") {
      return '<svg class="arch-svg" viewBox="0 0 560 180" role="img" aria-label="RecoveryAI flow: failed payment events flow to classification, ML scoring, an approval gate, then a recovery action and dashboard."><defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0%" stop-color="#5eead4"/><stop offset="100%" stop-color="#60a5fa"/></linearGradient></defs>'
        + box(10,60,100,52,'Failed','payment event') + arrow(110,86,150,86)
        + box(150,60,100,52,'Classify','root cause') + arrow(250,86,290,86)
        + box(290,60,100,52,'ML score','recovery prob.') + arrow(390,86,430,86)
        + box(430,46,120,80,'Approval gate','human review','gate')
        + arrow(490,126,490,150) + arrow(490,150,320,150) + arrow(320,150,320,132)
        + box(250,132,140,40,'Recovery action','+ dashboard', 'wide')
        + '</svg>';
    }
    if (kind === "orderflow") {
      return '<svg class="arch-svg" viewBox="0 0 560 180" role="img" aria-label="OrderFlow-AI flow: user asks a question, the API and LLM generate SQL, SQLite returns data, and the UI shows the answer with a graph."><defs><linearGradient id="rg2" x1="0" x2="1"><stop offset="0%" stop-color="#5eead4"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient></defs>'
        + box(10,60,100,52,'User','question') + arrow(110,86,150,86)
        + box(150,60,105,52,'FastAPI','+ LLM / SQL') + arrow(255,86,295,86)
        + box(295,60,95,52,'SQLite','O2C data') + arrow(390,86,430,86)
        + box(430,46,120,80,'Answer + SQL','+ 3D graph','gate')
        + '</svg>';
    }
    return '';
    function box(x,y,w,h,l1,l2,kind) {
      const stroke = kind === 'gate' ? 'url(#rg)' : 'rgba(94,234,212,0.35)';
      const fill = kind === 'gate' ? 'rgba(94,234,212,0.08)' : 'rgba(255,255,255,0.03)';
      const fs = kind === 'wide' ? 11 : 12;
      return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="'+fill+'" stroke="'+stroke+'"/>'
        + '<text x="'+(x+w/2)+'" y="'+(y+h/2-2)+'" text-anchor="middle" fill="#eef4f8" font-size="'+fs+'" font-family="Inter,system-ui,sans-serif" font-weight="600">'+l1+'</text>'
        + '<text x="'+(x+w/2)+'" y="'+(y+h/2+14)+'" text-anchor="middle" fill="#93a3b5" font-size="10" font-family="Inter,system-ui,sans-serif">'+l2+'</text>';
    }
    function arrow(x1,y1,x2,y2) {
      return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="rgba(94,234,212,0.5)" stroke-width="1.5"/>'
        + '<polygon points="'+x2+','+y2+' '+(x2-6)+','+(y2-3)+' '+(x2-6)+','+(y2+3)+'" fill="rgba(94,234,212,0.7)"/>';
    }
  }

  /* ---------- render proof strip ---------- */
  const proofStrip = $("#proofStrip");
  if (proofStrip) {
    proofStrip.innerHTML = SITE_DATA.proof.map((p) =>
      '<div class="proof-item"><span class="proof-icon"><i class="' + esc(p.icon) + '" aria-hidden="true"></i></span>'
      + '<div><b>' + esc(p.value) + '</b><span>' + esc(p.label) + '</span></div></div>'
    ).join("");
  }

  /* ---------- render about ---------- */
  const aboutLead = $("#aboutLead");
  const aboutBody = $("#aboutBody");
  const aboutTags = $("#aboutTags");
  const factList = $("#factList");
  const buildingTitle = $("#buildingTitle");
  const buildingNote = $("#buildingNote");
  const buildingLinks = $("#buildingLinks");
  const learningTitle = $("#learningTitle");
  const learningNote = $("#learningNote");
  if (aboutLead) aboutLead.textContent = SITE_DATA.about.lead;
  if (aboutBody) aboutBody.innerHTML = SITE_DATA.about.paragraphs.map((p) => '<p>' + esc(p) + '</p>').join("");
  if (aboutTags) aboutTags.innerHTML = SITE_DATA.about.tags.map((t) => '<span class="tag">' + esc(t) + '</span>').join("");
  if (factList) factList.innerHTML = SITE_DATA.about.facts.map((f) => '<div class="fact-row"><dt>' + esc(f.label) + '</dt><dd>' + esc(f.value) + '</dd></div>').join("");
  if (buildingTitle) buildingTitle.textContent = SITE_DATA.about.currentlyBuilding.title;
  if (buildingNote) buildingNote.textContent = SITE_DATA.about.currentlyBuilding.note;
  if (buildingLinks) buildingLinks.innerHTML = SITE_DATA.about.currentlyBuilding.links.map((l) => '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ' <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>').join("");
  if (learningTitle) learningTitle.textContent = SITE_DATA.about.currentlyLearning.title;
  if (learningNote) learningNote.textContent = SITE_DATA.about.currentlyLearning.note;

  /* ---------- render skills ---------- */
  const skillsGrid = $("#skillsGrid");
  if (skillsGrid) {
    skillsGrid.innerHTML = SITE_DATA.skills.groups.map((g) => {
      const items = g.items.map((it) => '<li class="skill-item"><span class="skill-name">' + esc(it.name) + '</span><span class="skill-level ' + levelClass(it.level) + '">' + esc(it.level) + '</span></li>').join("");
      return '<article class="skill-card" data-reveal><span class="card-icon"><i class="' + esc(g.icon) + '" aria-hidden="true"></i></span><h3>' + esc(g.title) + '</h3><p>' + esc(g.note) + '</p><ul class="skill-list">' + items + '</ul></article>';
    }).join("");
  }
  const coreStack = $("#coreStack");
  if (coreStack) coreStack.innerHTML = SITE_DATA.skills.core.map((s) => '<span>' + esc(s) + '</span>').join("");

  /* ---------- render projects ---------- */
  const projectsGrid = $("#projectsGrid");
  function projectLinks(p) {
    let html = '';
    if (p.demo) html += '<a class="project-link primary" href="' + esc(p.demo) + '" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live demo</a>';
    if (p.github) html += '<a class="project-link" href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github" aria-hidden="true"></i> Source</a>';
    if (!p.demo && !p.github) html += '<span class="project-link muted"><i class="fa-regular fa-envelope" aria-hidden="true"></i> Source available on request</span>';
    // TODO placeholder for case study
    html += '<span class="project-link muted case-note" title="Detailed case study write-up coming soon"><i class="fa-regular fa-file-lines" aria-hidden="true"></i> Case study: TODO</span>';
    return html;
  }

  function projectMedia(p) {
    const shot = p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt) + '" loading="lazy" width="1200" height="675" />'
      : '<div class="shot-placeholder"><i class="fa-regular fa-image" aria-hidden="true"></i><span>Screenshot placeholder</span><small>TODO: add <code>assets/projects/' + esc(p.id) + '.webp</code></small></div>';
    const diagram = p.diagram ? '<div class="project-diagram"><div class="diagram-label"><i class="fa-solid fa-sitemap" aria-hidden="true"></i> Architecture / flow</div>' + diagramSVG(p.diagram) + '</div>' : '';
    return '<div class="project-media">' + shot + diagram + '</div>';
  }

  function projectCard(p) {
    const cats = (p.category || []).join(" ");
    const badge = p.featured ? '<span class="badge badge-featured"><i class="fa-solid fa-star" aria-hidden="true"></i> Featured</span>' : '<span class="badge">Project</span>';
    const demoBadge = p.demo ? '<span class="badge badge-live"><span class="dot" aria-hidden="true"></span>Live demo</span>' : '';
    const features = (p.features || []).map((f) => '<li>' + esc(f) + '</li>').join("");
    const stack = (p.stack || []).map((s) => '<span class="tag">' + esc(s) + '</span>').join("");
    const repoMeta = p.repo ? '<div class="repo-meta" data-repo="' + esc(p.repo) + '" aria-live="polite"><span class="meta-pill"><i class="fa-regular fa-star" aria-hidden="true"></i> <span data-stars>—</span></span><span class="meta-pill"><i class="fa-solid fa-code-branch" aria-hidden="true"></i> <span data-lang>—</span></span><span class="meta-pill"><i class="fa-regular fa-clock" aria-hidden="true"></i> <span data-updated>—</span></span></div>' : '';
    return '<article class="project-card' + (p.featured ? ' is-featured' : '') + '" data-category="' + esc(cats) + '" data-reveal>'
      + projectMedia(p)
      + '<div class="project-body">'
      +   '<div class="project-top">' + badge + demoBadge + '<span class="project-year">' + esc(p.year) + '</span></div>'
      +   '<h3>' + esc(p.title) + '</h3>'
      +   '<p class="project-subtitle">' + esc(p.subtitle) + '</p>'
      +   '<div class="case-grid">'
      +     '<div class="case-block"><span class="case-label">Problem</span><p>' + esc(p.problem) + '</p></div>'
      +     '<div class="case-block"><span class="case-label">Solution</span><p>' + esc(p.solution) + '</p></div>'
      +   '</div>'
      +   '<div class="case-block case-block-full"><span class="case-label">My role</span><p>' + esc(p.role) + '</p></div>'
      +   '<ul class="project-points">' + features + '</ul>'
      +   '<div class="case-block case-block-full"><span class="case-label">Challenge &amp; approach</span><p>' + esc(p.challenges) + '</p></div>'
      +   '<div class="tag-list project-stack">' + stack + '</div>'
      +   repoMeta
      +   '<div class="project-links">' + projectLinks(p) + '</div>'
      + '</div></article>';
  }

  function renderProjects(filter) {
    if (!projectsGrid) return;
    const f = filter || "all";
    const items = SITE_DATA.projects.filter((p) => f === "all" || (p.category || []).indexOf(f) !== -1);
    projectsGrid.innerHTML = items.map(projectCard).join("");
    // reveal newly rendered cards
    projectsGrid.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
    // Defer so shared GitHub helpers are initialized before first use.
    Promise.resolve().then(hydrateRepoMeta);
  }

  // filter bar
  const filterBar = $("#projectFilters");
  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      const f = btn.getAttribute("data-filter");
      filterBar.querySelectorAll("[data-filter]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      renderProjects(f);
    });
  }
  renderProjects("all");

  /* ---------- render experience / education / certs / more work ---------- */
  const expGrid = $("#experienceGrid");
  if (expGrid) {
    expGrid.innerHTML = SITE_DATA.experience.map((e) => (
      '<article class="intern-card" data-reveal>'
      + '<div class="intern-top"><span class="card-icon"><i class="' + esc(e.icon) + '" aria-hidden="true"></i></span><span class="badge">' + esc(e.badge) + '</span></div>'
      + '<h3>' + esc(e.title) + '</h3>'
      + '<p class="intern-org">' + esc(e.org) + '</p>'
      + '<p class="intern-period">' + esc(e.period) + '</p>'
      + '<p>' + esc(e.summary) + '</p>'
      + '<ul class="check-list">' + e.bullets.map((b) => '<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>' + esc(b) + '</span></li>').join("") + '</ul>'
      + '</article>'
    )).join("");
  }

  const eduTimeline = $("#educationTimeline");
  if (eduTimeline) {
    eduTimeline.innerHTML = SITE_DATA.education.map((ed) => (
      '<article class="timeline-item" data-reveal><span class="timeline-dot" aria-hidden="true"></span>'
      + '<div class="timeline-meta"><span class="badge">' + esc(ed.status) + '</span><span class="timeline-score">' + esc(ed.score) + '</span></div>'
      + '<h3>' + esc(ed.title) + '</h3>'
      + '<p class="timeline-school">' + esc(ed.school) + '</p>'
      + '<p>' + esc(ed.note) + '</p></article>'
    )).join("");
  }

  const achievementsWrap = $("#achievementsWrap");
  if (achievementsWrap) {
    achievementsWrap.innerHTML = SITE_DATA.achievements.map((a) => (
      '<article class="achievement-card" data-reveal>'
      + '<span class="card-icon"><i class="' + esc(a.icon) + '" aria-hidden="true"></i></span>'
      + '<span class="eyebrow">' + esc(a.label) + '</span>'
      + '<h3>' + esc(a.title) + '</h3>'
      + '<p class="achievement-meta">' + esc(a.meta) + '</p>'
      + '<p>' + esc(a.note) + '</p>'
      + '<div class="tag-list">' + (a.tags || []).map((t) => '<span class="tag">' + esc(t) + '</span>').join("") + '</div>'
      + '</article>'
    )).join("");
  }

  const certGrid = $("#certGrid");
  if (certGrid) {
    certGrid.innerHTML = SITE_DATA.certifications.map((c) => {
      const link = c.link ? '<a class="cert-link" href="' + esc(c.link) + '" target="_blank" rel="noopener noreferrer">View credential <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>' : '<span class="cert-link muted">Credential link: TODO</span>';
      return '<article class="cert-card" data-reveal>'
        + '<div class="cert-top"><span class="card-icon"><i class="' + esc(c.icon) + '" aria-hidden="true"></i></span><span class="cert-year">' + esc(c.year) + '</span></div>'
        + '<h3>' + esc(c.title) + '</h3><p class="cert-issuer">' + esc(c.issuer) + '</p><p>' + esc(c.note) + '</p>' + link
        + '</article>';
    }).join("");
  }

  const moreWorkGrid = $("#moreWorkGrid");
  if (moreWorkGrid) {
    moreWorkGrid.innerHTML = SITE_DATA.moreWork.map((m) => (
      '<a class="more-work-item" href="' + esc(m.url) + '" target="_blank" rel="noopener noreferrer">'
      + '<span><b>' + esc(m.name) + '</b><small>' + esc(m.meta) + '</small></span>'
      + '<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>'
    )).join("");
  }

  /* ---------- GitHub repos: one shared list request, cached for 1 hour ---------- */
  const GH_CACHE_KEY = "pm_repo_meta_v3";
  const GH_CACHE_TTL = 1000 * 60 * 60; // 1 hour
  const GH_FEATURED_NAMES = ["recovery-ai", "OrderFlow-AI", "realtimeChatApp", "LocalAIAgentWithRAG"];
  const GH_STATIC_REPOS = [
    { name: "recovery-ai", language: "Python", description: "AI-powered revenue recovery platform that identifies high-value recovery opportunities.", html_url: "https://github.com/pankaj425/recovery-ai", meta: "Featured project" },
    { name: "OrderFlow-AI", language: "Python", description: "Order-to-cash analytics with a conversational interface and 3D document graph.", html_url: "https://github.com/pankaj425/OrderFlow-AI", meta: "Featured project" },
    { name: "realtimeChatApp", language: "JavaScript", description: "Full-stack real-time chat application built with the MERN stack and Socket.IO.", html_url: "https://github.com/pankaj425/realtimeChatApp", meta: "Featured project" },
    { name: "LocalAIAgentWithRAG", language: "Python", description: "A local retrieval-augmented question-answering agent for private documents.", html_url: "https://github.com/pankaj425/LocalAIAgentWithRAG", meta: "Featured project" }
  ];
  let ghRepoRequest = null;

  function readRepoCache(ignoreExpiry) {
    try {
      const raw = localStorage.getItem(GH_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.data) || !parsed.data.length) return null;
      if (!ignoreExpiry && Date.now() - parsed.ts > GH_CACHE_TTL) return null;
      return parsed.data;
    } catch (e) { return null; }
  }

  function writeRepoCache(data) {
    try { localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: data })); } catch (e) {}
  }

  function pickFeaturedRepos(list) {
    if (!Array.isArray(list)) return [];
    const byName = {};
    list.forEach((r) => { if (r && r.name) byName[r.name] = r; });
    const picked = GH_FEATURED_NAMES.map((n) => byName[n]).filter(Boolean);
    return picked.length ? picked : list.filter((r) => r && !r.fork && r.name !== "portfolio").slice(0, 4);
  }

  async function requestRepoList() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
      const res = await fetch("https://api.github.com/users/" + encodeURIComponent(OWNER.githubUser) + "/repos?per_page=100&sort=updated", {
        headers: { Accept: "application/vnd.github+json" }, signal: controller.signal
      });
      if (!res.ok) throw new Error("GitHub HTTP " + res.status);
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error("Unexpected GitHub response");
      writeRepoCache(data);
      return data;
    } catch (e) {
      // 403/429/offline all land here: one quiet info line, no console errors.
      console.info("GitHub repos unavailable (" + (e && e.message ? e.message : "unknown") + "); using cached or static data.");
      return null;
    } finally {
      clearTimeout(timeout);
    }
  }

  async function getRepoList() {
    const cached = readRepoCache(false);
    if (cached) return { repos: cached, source: "cache" };
    if (!ghRepoRequest) {
      ghRepoRequest = requestRepoList().then(
        (data) => { ghRepoRequest = null; return data; },
        () => { ghRepoRequest = null; return null; }
      );
    }
    const fresh = await ghRepoRequest;
    if (fresh && fresh.length) return { repos: fresh, source: "live" };
    const stale = readRepoCache(true);
    if (stale) return { repos: stale, source: "cache" };
    return { repos: null, source: "static" };
  }

  function fmtDate(v) {
    try { return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(v)); } catch (e) { return "Recently"; }
  }

  async function fetchRepoMeta() {
    const { repos, source } = await getRepoList();
    if (!repos) return null;
    const meta = {};
    repos.forEach((r) => {
      if (!r || !r.name) return;
      meta[r.name] = {
        stars: r.stargazers_count || 0,
        language: r.language || "Code",
        updated: r.pushed_at || r.updated_at || null
      };
    });
    if (!Object.keys(meta).length) return null;
    console.info("GitHub repo metadata source: " + source);
    return meta;
  }

  async function hydrateRepoMeta() {
    const nodes = $$("[data-repo]");
    if (!nodes.length) return;
    let meta = null;
    try {
      meta = await fetchRepoMeta();
    } catch (e) {
      console.info("GitHub repo metadata unavailable; using static data.");
    }
    nodes.forEach((node) => {
      const name = node.getAttribute("data-repo");
      const m = meta && meta[name];
      const stars = node.querySelector("[data-stars]");
      const lang = node.querySelector("[data-lang]");
      const updated = node.querySelector("[data-updated]");
      const project = SITE_DATA.projects.find((x) => x.repo === name);
      // Language always has a safe static fallback.
      if (lang) lang.textContent = (m && m.language) || (project && project.stack && project.stack[0]) || "Code";
      // Show stars / "Updated ..." only when real data is available.
      if (stars) {
        if (m) {
          stars.textContent = String(m.stars);
          if (stars.parentElement) stars.parentElement.classList.remove("is-empty");
        } else {
          stars.textContent = "";
          if (stars.parentElement) stars.parentElement.classList.add("is-empty");
        }
      }
      if (updated) {
        if (m && m.updated) {
          updated.textContent = "Updated " + fmtDate(m.updated);
          if (updated.parentElement) updated.parentElement.classList.remove("is-empty");
        } else {
          updated.textContent = "";
          if (updated.parentElement) updated.parentElement.classList.add("is-empty");
        }
      }
    });
  }

  /* ---------- featured repos list (profiles) ---------- */
  const repoList = $("#githubRepos");
  const repoStatus = $("#repoStatus");
  const languageColors = { JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", HTML: "#e34c26", CSS: "#563d7c", Java: "#b07219", Shell: "#89e051" };

  function renderRepoItems(repos, mode) {
    if (!repoList) return;
    repoList.innerHTML = repos.map((repo) => {
      const lang = repo.language || "Code";
      const color = languageColors[lang] || "#94a3b8";
      const desc = repo.description ? esc(repo.description) : "No description provided.";
      const hasDates = mode !== "fallback" && !!repo.updated_at;
      const meta = hasDates ? "Updated " + fmtDate(repo.updated_at) : (repo.meta || "Featured project");
      const safeUrl = esc(repo.html_url || repo.url || "#");
      return '<a class="repo-item" href="' + safeUrl + '" target="_blank" rel="noopener noreferrer">'
        + '<span class="repo-top"><span class="repo-name">' + esc(repo.name) + '</span>'
        + '<span class="repo-lang"><span class="lang-dot" style="--lang:' + esc(color) + '"></span>' + esc(lang) + '</span></span>'
        + '<span class="repo-desc">' + desc + '</span>'
        + '<span class="repo-meta-line">' + esc(meta) + '</span></a>';
    }).join("");
  }

  async function loadRepos() {
    if (!repoList || !repoStatus) return;
    // Static fallback is visible immediately.
    renderRepoItems(GH_STATIC_REPOS, "fallback");
    const { repos, source } = await getRepoList();
    if (!repos) {
      repoStatus.textContent = "Showing featured repositories (GitHub API unavailable)";
      repoStatus.className = "repo-status is-fallback";
      return;
    }
    const featured = pickFeaturedRepos(repos);
    if (!featured.length) return;
    renderRepoItems(featured, source === "static" ? "fallback" : "live");
    repoStatus.textContent = source === "live" ? "Live from GitHub" : "Cached GitHub data";
    repoStatus.className = "repo-status" + (source === "live" ? " is-live" : "");
  }
  loadRepos();

  /* ---------- contact form (Web3Forms) ---------- */
  const contactForm = $("#contactForm");
  const formStatus = $("#formStatus");
  const submitBtn = $("#submitBtn");
  const RATE_LIMIT_MS = 30000;
  const STALE_RATE_KEYS = ["pm_last_submit", "portfolio_last_submit", "last_submit"];

  // Clear stale rate-limit values left by earlier versions of the form.
  try {
    [sessionStorage, localStorage].forEach((store) => {
      STALE_RATE_KEYS.forEach((key) => { try { store.removeItem(key); } catch (err) {} });
    });
  } catch (err) {
    /* storage unavailable; continue */
  }

  function setStatus(type, msg, showFallback) {
    if (!formStatus) return;
    formStatus.className = "form-status " + (type || "");
    formStatus.innerHTML = msg || "";
    if (showFallback) {
      formStatus.innerHTML += '<div class="form-fallback">Or email me directly at <strong>' + esc(OWNER.email) + '</strong> '
        + '<button type="button" class="inline-copy" id="fallbackCopy">Copy email</button></div>';
      const fb = $("#fallbackCopy");
      if (fb) fb.addEventListener("click", () => copyText(OWNER.email));
    }
    formStatus.focus({ preventScroll: false });
  }

  function clearStatus() {
    if (!formStatus) return;
    formStatus.className = "form-status";
    formStatus.textContent = "";
  }

  function showError(field, msg) {
    const wrap = field ? field.closest(".field") : null;
    if (!wrap) return;
    wrap.classList.add("invalid");
    let err = wrap.querySelector(".field-error");
    if (!err) { err = document.createElement("p"); err.className = "field-error"; err.id = field.id + "-error"; wrap.appendChild(err); }
    err.textContent = msg;
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", err.id);
  }
  function clearError(field) {
    const wrap = field ? field.closest(".field") : null;
    if (!wrap) return;
    wrap.classList.remove("invalid");
    const err = wrap.querySelector(".field-error");
    if (err) err.textContent = "";
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  }

  function validate() {
    if (!contactForm) return false;
    const name = $("#name");
    const email = $("#email");
    const subject = $("#subject");
    const message = $("#message");
    let ok = true;
    [name, email, subject, message].forEach((f) => { if (f) clearError(f); });

    if (!name.value.trim()) { showError(name, "Please enter your name."); ok = false; }
    const emailVal = email.value.trim();
    if (!emailVal) { showError(email, "Please enter your email address."); ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) { showError(email, "Please enter a valid email address."); ok = false; }
    const msgVal = message.value.trim();
    if (!msgVal) { showError(message, "Please enter a message."); ok = false; }
    else if (msgVal.length < 10) { showError(message, "Please add a bit more detail (at least 10 characters)."); ok = false; }
    else if (msgVal.length > 2000) { showError(message, "Please keep your message under 2000 characters."); ok = false; }
    if (subject && subject.value.trim().length > 120) { showError(subject, "Please keep the subject under 120 characters."); ok = false; }
    return ok;
  }

  if (contactForm) {
    // Measured when the form first renders (script runs at end of <body>).
    const formRenderedAt = Date.now();

    // Browsers do not autofill readonly fields. Remove readonly only if the
    // field is actually focused (a bot typing into the trap).
    const spamTrap = contactForm.querySelector('input[name="hp_field_x7"]');
    if (spamTrap) {
      spamTrap.addEventListener("focus", () => spamTrap.removeAttribute("readonly"), { once: true });
    }

    // character counter
    const msgEl = $("#message");
    const counter = $("#messageCount");
    if (msgEl && counter) {
      const updateCount = () => { counter.textContent = msgEl.value.length + " / 2000"; };
      msgEl.addEventListener("input", updateCount);
      updateCount();
    }

    contactForm.querySelectorAll("input, textarea").forEach((f) => {
      f.addEventListener("input", () => clearError(f));
    });

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearStatus();

      const name = $("#name").value.trim();
      const email = $("#email").value.trim();
      const visitorSubject = $("#subject") ? $("#subject").value.trim() : "";
      const message = $("#message").value.trim();

      if (!validate()) {
        console.warn("form validation failed (required fields / email / message length)");
        setStatus("error", "Please fix the highlighted fields and try again.", true);
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Spam trap: only block if the value is non-empty AND is not an
      // autofill copy of one of the visitor's own fields.
      const trapValue = spamTrap ? String(spamTrap.value || "").trim() : "";
      const trapLower = trapValue.toLowerCase();
      const autofillCopy = !!trapValue && (
        trapLower === email.toLowerCase() ||
        trapLower === name.toLowerCase() ||
        (!!visitorSubject && trapLower === visitorSubject.toLowerCase())
      );
      if (autofillCopy) {
        console.warn("spam trap filled by autofill copy (value: " + trapValue + ") — ignored");
        spamTrap.value = "";
      } else if (trapValue) {
        console.warn("spam trap filled with a unique value (value: " + trapValue + ")");
        setStatus("error", "Please wait a few seconds and try again.", true);
        return;
      }

      // Minimum time from when the form first rendered (2 seconds).
      const elapsedMs = Date.now() - formRenderedAt;
      if (elapsedMs < 2000) {
        console.warn("too fast (" + (elapsedMs / 1000).toFixed(1) + "s since page load)");
        setStatus("error", "Please wait 2 seconds before sending your message.", true);
        return;
      }

      // Client-side rate limit — only a previous SUCCESS writes pm_last_submit.
      try {
        const last = Number(sessionStorage.getItem("pm_last_submit") || "0");
        const remainingMs = RATE_LIMIT_MS - (Date.now() - last);
        if (last > 0 && remainingMs > 0) {
          const wait = Math.ceil(remainingMs / 1000);
          console.warn("rate limited (" + wait + " s left)");
          setStatus("error", "Please wait " + wait + " seconds before sending another message.", true);
          return;
        }
      } catch (err) {
        /* storage may be unavailable; continue without rate limiting */
      }

      const payload = {
        access_key: FORM_ACCESS_KEY,
        name: name,
        email: email,
        subject: "Portfolio contact: " + name,
        message: message,
        replyto: email,
        botcheck: ""
      };
      if (visitorSubject) payload.user_subject = visitorSubject;

      if (submitBtn) { submitBtn.disabled = true; submitBtn.classList.add("is-loading"); }
      setStatus("loading", '<span class="spinner" aria-hidden="true"></span> Sending your message...');

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        });

        const responseBody = await res.text();
        let data = {};
        try { data = JSON.parse(responseBody); } catch (err) { data = {}; }

        if (res.ok && data.success === true) {
          contactForm.reset();
          if (spamTrap) spamTrap.setAttribute("readonly", "");
          const counter = $("#messageCount");
          if (counter) counter.textContent = "0 / 2000";
          try { sessionStorage.setItem("pm_last_submit", String(Date.now())); } catch (err) {}
          setStatus("success", "Thank you, " + esc(name.split(/\s+/)[0]) + "! Your message was sent. I'll get back to you soon.");
        } else {
          console.error("Web3Forms submission failed", {
            status: res.status,
            statusText: res.statusText,
            ok: res.ok,
            body: responseBody
          });
          const apiMessage = (data && data.message) ? esc(data.message) : "";
          setStatus("error", (apiMessage ? apiMessage + " " : "") + "Please try again.", true);
        }
      } catch (err) {
        console.error("Web3Forms submission error", err);
        setStatus("error", "Couldn't send the message (network issue). Please try again.", true);
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.classList.remove("is-loading"); }
      }
    });
  }

  // close: init reveal for dynamically rendered items
  // (render functions above already added is-visible for project cards; ensure others get observed)
  function observeNewReveals() {
    const fresh = $$("[data-reveal]:not(.is-visible)");
    if (!fresh.length) return;
    if ("IntersectionObserver" in window && !prefersReduced) {
      const ro = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); ro.unobserve(en.target); } });
      }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
      fresh.forEach((el, i) => { el.style.setProperty("--reveal-delay", (Math.min(i % 4, 3) * 60) + "ms"); ro.observe(el); });
    } else {
      fresh.forEach((el) => el.classList.add("is-visible"));
    }
  }
  // run after renders
  observeNewReveals();

})();
