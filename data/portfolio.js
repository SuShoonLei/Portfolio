export const SKILLS = [
  { icon:"🎨", title:"Frontend", tags:[["HTML5","tp"],["CSS3","ti"],["JavaScript","ty"],["React","tc"]] },
  { icon:"⚙️", title:"Backend & Languages", tags:[["Python","tc"],["Java","ty"],["C","ti"],["NodeJS","tg"],["Clojure","tv"],["MySQL","tg"]] },
  { icon:"🎮", title:"Game Development", tags:[["Unity","tp"],["libGDX","ty"],["C#","tg"]] },
  { icon:"⚡", title:"DevOps & Tools", tags:[["Git","ty"],["GitHub","tv"],["GitHub Actions","tc"],["Linux","tg"],["Terminal","ti"]] },
  { icon:"🧰", title:"IDEs & Editors", tags:[["VS Code","tc"],["IntelliJ IDEA","tv"],["Xcode","ti"],["Cursor","tp"]] },
  { icon:"🤝", title:"Soft Skills", tags:[["Communication","tp"],["Customer Service","tg"],["Leadership","tv"],["Mentoring","tc"]] },
];

export const CERTS = [
  {
    logo:"🌍",
    name:"ISSS Office Assistant Certificate of Completion",
    issuer:"SUNY Oswego · International Student & Scholar Services (Student Ambassador)",
    date:"Issued May 2026",
    tags:[["Student Ambassador","tp"],["ISSS","tc"],["Leadership","tv"],["International Education","tg"]],
    credentialHref: new URL("../assets/isss-office-assistant-certificate.png", import.meta.url).href,
  },
  { logo:"🗄️", name:"SQL for Non-Programmers", issuer:"LinkedIn Learning Community", date:"Issued Jan 2026", tags:[["SQL","tc"]] },
  { logo:"🤖", name:"Prompt Engineering: How to Talk to the AIs", issuer:"LinkedIn Learning Community", date:"Issued Jan 2026", tags:[["Prompt Engineering","tv"],["AI","tg"],["LLM","tc"]] },
  { logo:"⚡", name:"Advanced C Programming: Optimize Performance and Efficiency", issuer:"LinkedIn Learning Community", date:"Issued Jan 2026", tags:[["C","ti"]] },
  { logo:"🔷", name:"Introduction to Scala", issuer:"LinkedIn Learning Community", date:"Issued Feb 2025", tags:[["Scala","tv"]] },
];

export const CATEGORY_ORDER = [
  "AI Agents & LLM Apps",
  "Distributed Systems & Backend",
  "Real-time Data & Observability",
  "Full-Stack Products",
  "Developer Tools",
  "Systems & Performance",
  "Games & Creative",
  "Social Impact",
];

export const PROJECTS = [
  // —— AI Agents & LLM Apps ——
  {
    banner:"🤖",
    bannerBg:"linear-gradient(135deg,#2a2438,#3d4a5c)",
    title:"Multi-agent code reviewer",
    // TODO: edit
    desc:"Multi-agent pipeline that reviews pull requests with specialized LLM roles for style, bugs, and security.",
    tags:[["LLM","tg"],["Agents","tv"],["Python","ty"]],
    links:[],
    category:"AI Agents & LLM Apps",
    featured:true,
    status:"in-progress",
  },
  {
    banner:"📚",
    bannerBg:"linear-gradient(135deg,#243530,#2f4a48)",
    title:"RAG assistant over a real corpus",
    // TODO: edit
    desc:"Retrieval-augmented chat over a document corpus with chunking, embeddings, and cited answers.",
    tags:[["RAG","tg"],["Embeddings","ti"],["LLM","tv"]],
    links:[],
    category:"AI Agents & LLM Apps",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🎓",
    bannerBg:"linear-gradient(135deg,#2e2438,#3a3550)",
    title:"AI study coach",
    // TODO: edit
    desc:"LLM study coach that quizzes from notes and adapts difficulty from recent answers.",
    tags:[["LLM","tg"],["Education","tc"],["React","ti"]],
    links:[],
    category:"AI Agents & LLM Apps",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🎙️",
    bannerBg:"linear-gradient(135deg,#2a2430,#3d4a5c)",
    title:"Voice AI agent",
    // TODO: edit
    desc:"Speech-in / speech-out agent that runs tool calls from spoken requests.",
    tags:[["Voice","tv"],["STT/TTS","ti"],["Agents","tg"]],
    links:[],
    category:"AI Agents & LLM Apps",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"📊",
    bannerBg:"linear-gradient(135deg,#243038,#3a4a5c)",
    title:"LLM eval harness",
    // TODO: edit
    desc:"Harness to score LLM outputs on fixed datasets with repeatable metrics and reports.",
    tags:[["Eval","ty"],["LLM","tg"],["Python","tc"]],
    links:[],
    category:"AI Agents & LLM Apps",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"💻",
    bannerBg:"linear-gradient(135deg,#1e2a38,#2f4a5c)",
    title:"Local-first AI assistant",
    // TODO: edit
    desc:"On-device assistant that runs a local model with offline chat and file context.",
    tags:[["Local LLM","tg"],["Privacy","ti"],["Desktop","tv"]],
    links:[],
    category:"AI Agents & LLM Apps",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"♿",
    bannerBg:"linear-gradient(135deg,#2e2838,#4a3a55)",
    title:"AI accessibility companion",
    // TODO: edit
    desc:"Assistive agent that describes UI state and suggests accessible actions from screen context.",
    tags:[["A11y","tp"],["Vision","tg"],["Agents","tv"]],
    links:[],
    category:"AI Agents & LLM Apps",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🛡️",
    bannerBg:"linear-gradient(135deg,#2e2430,#4a3a38)",
    title:"Prompt-injection defense lab",
    // TODO: edit
    desc:"Lab for testing prompt-injection attacks and defenses against LLM tool agents.",
    tags:[["Security","ty"],["LLM","tg"],["Red team","tv"]],
    links:[],
    category:"AI Agents & LLM Apps",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🎭",
    bannerBg:"linear-gradient(135deg,#2a2438,#3d4a5c)",
    title:"Camrades",
    desc:"Multiplayer charades where a CLIP vision model is the judge. Teams submit words, performers act on camera, and on-device AI guesses live from a decoy pool—React, Socket.IO, and Transformers.js, no server-side inference.",
    tags:[["React","tc"],["TypeScript","ti"],["Socket.IO","tv"],["CLIP / AI","tg"],["Vite","ty"],["In Progress","tp"]],
    links:[{ label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/Camrades" }],
    category:"AI Agents & LLM Apps",
    featured:false,
    status:"in-progress",
  },

  // —— Distributed Systems & Backend ——
  {
    banner:"🗄️",
    bannerBg:"linear-gradient(135deg,#243038,#3a4a5c)",
    title:"Distributed key-value store with Raft consensus",
    // TODO: edit
    desc:"Replicated key-value store using Raft for leader election, log replication, and failover.",
    tags:[["Raft","tc"],["Go","ty"],["Distributed","tv"]],
    links:[],
    category:"Distributed Systems & Backend",
    featured:true,
    status:"in-progress",
  },
  {
    banner:"📝",
    bannerBg:"linear-gradient(135deg,#2a2430,#3d4a5c)",
    title:"Real-time collaborative editor (CRDTs)",
    // TODO: edit
    desc:"Multiplayer text editor synced with CRDTs for concurrent edits without central locking.",
    tags:[["CRDT","ti"],["WebSocket","tv"],["React","tc"]],
    links:[],
    category:"Distributed Systems & Backend",
    featured:true,
    status:"in-progress",
  },
  {
    banner:"⏱️",
    bannerBg:"linear-gradient(135deg,#243530,#2f4a48)",
    title:"Distributed task queue / job scheduler",
    // TODO: edit
    desc:"Worker queue that schedules jobs across nodes with retries, delays, and dead-letter handling.",
    tags:[["Queues","ty"],["Workers","tc"],["Redis","tg"]],
    links:[],
    category:"Distributed Systems & Backend",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🚦",
    bannerBg:"linear-gradient(135deg,#2e2438,#3a3550)",
    title:"Rate limiter + API gateway",
    // TODO: edit
    desc:"API gateway with token-bucket / sliding-window rate limits and basic routing.",
    tags:[["Gateway","ti"],["Rate limit","tv"],["Node.js","tg"]],
    links:[],
    category:"Distributed Systems & Backend",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🌐",
    bannerBg:"linear-gradient(135deg,#1e2a38,#2f4a5c)",
    title:"Tiny CDN / edge cache",
    // TODO: edit
    desc:"Small edge cache that stores static assets near clients with TTL and purge controls.",
    tags:[["CDN","tc"],["Cache","ty"],["HTTP","tv"]],
    links:[],
    category:"Distributed Systems & Backend",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"📡",
    bannerBg:"linear-gradient(135deg,#2a2438,#3d4a5c)",
    title:"Pub/sub event bus",
    // TODO: edit
    desc:"Publish/subscribe message bus for fan-out events between services.",
    tags:[["Pub/Sub","tg"],["Messaging","ti"],["Backend","ty"]],
    links:[],
    category:"Distributed Systems & Backend",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🔎",
    bannerBg:"linear-gradient(135deg,#243038,#3a4a5c)",
    title:"Distributed tracing visualizer",
    // TODO: edit
    desc:"UI that renders request traces across services from span data (latency, errors, deps).",
    tags:[["Tracing","tv"],["Observability","tc"],["Frontend","ti"]],
    links:[],
    category:"Distributed Systems & Backend",
    featured:false,
    status:"in-progress",
  },

  // —— Real-time Data & Observability ——
  {
    banner:"🔥",
    bannerBg:"linear-gradient(135deg,#2e2430,#4a3a38)",
    title:"PyroWatch 2.0 (multi-hazard risk platform)",
    // TODO: edit
    desc:"Multi-hazard risk platform that ingests live signals and surfaces alerts on a shared map.",
    tags:[["Realtime","tv"],["Maps","ti"],["Alerts","tg"]],
    links:[],
    category:"Real-time Data & Observability",
    featured:true,
    status:"in-progress",
  },
  {
    banner:"🏙️",
    bannerBg:"linear-gradient(135deg,#243530,#2f4a48)",
    title:"Live city dashboard",
    // TODO: edit
    desc:"Dashboard of live city feeds (transit, weather, incidents) updated over websockets.",
    tags:[["Dashboard","tc"],["WebSocket","tv"],["Maps","ti"]],
    links:[],
    category:"Real-time Data & Observability",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"📈",
    bannerBg:"linear-gradient(135deg,#2a2430,#3d4a5c)",
    title:"Log anomaly detector",
    // TODO: edit
    desc:"Pipeline that scores log streams for anomalies and flags unusual patterns.",
    tags:[["Logs","ty"],["Anomaly","tg"],["ML","tv"]],
    links:[],
    category:"Real-time Data & Observability",
    featured:false,
    status:"in-progress",
  },

  // —— Full-Stack Products ——
  {
    banner:"🌍",
    bannerBg:"linear-gradient(135deg,#243038,#3a4a5c)",
    title:"International student hub",
    // TODO: edit
    desc:"Web hub for international students: resources, events, and peer connections in one place.",
    tags:[["React","tc"],["Full-stack","ti"],["Community","tv"]],
    links:[],
    category:"Full-Stack Products",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🐾",
    bannerBg:"linear-gradient(135deg,#2e2838,#4a3a55)",
    title:"StudyPaws 2.0",
    // TODO: edit
    desc:"Next version of StudyPaws: Pomodoro study sessions with pets, rewards, and synced progress.",
    tags:[["React","tc"],["FastAPI","tg"],["Product","tv"]],
    links:[],
    category:"Full-Stack Products",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🔗",
    bannerBg:"linear-gradient(135deg,#243530,#2f4a48)",
    title:"URL shortener with analytics",
    // TODO: edit
    desc:"URL shortener that stores links and shows click counts, referrers, and time series.",
    tags:[["Node.js","tg"],["Analytics","ti"],["SQL","ty"]],
    links:[],
    category:"Full-Stack Products",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🍲",
    bannerBg:"linear-gradient(135deg,#2e2430,#4a3a38)",
    title:"Kitchi — Waste Less, Taste Best",
    desc:"Multi-page Next.js app that helps people cook with what they already have. Tracks ingredient expiry, suggests meals by cuisine preference, builds grocery lists from eating habits, and logs weekly grocery and eating-out spend—with a sticker-style mascot brand and 3D holographic week-folder cards.",
    tags:[["In Progress","tp"],["Next.js","tc"],["TypeScript","ti"],["Tailwind","tv"],["Framer Motion","tg"],["Zustand","ty"]],
    links:[{ label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/Kitchi" }],
    category:"Full-Stack Products",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🖐️",
    bannerBg:"linear-gradient(135deg,#243038,#3a4a5c)",
    title:"Gestura — Hands-Free Computer Control",
    desc:"Browser app that tracks your hand via webcam and maps gestures to actions—swipe for slides, finger cues for music, pinch for volume—plus a custom gesture library for accessibility. MediaPipe hand tracking runs fully on-device; no video leaves your computer.",
    tags:[["In Progress","tp"],["React","tc"],["TypeScript","ti"],["Vite","ty"],["MediaPipe","tg"],["Tailwind","tv"],["Zustand","ty"]],
    links:[
      // TODO: add Gestura live link when deployed
      { label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/Gestura" },
    ],
    category:"Full-Stack Products",
    featured:false,
    status:"in-progress",
  },

  // —— Developer Tools ——
  {
    banner:"⚙️",
    bannerBg:"linear-gradient(135deg,#2a2430,#3d4a5c)",
    title:"GitHub Action / CLI for changelogs or flaky tests",
    // TODO: edit
    desc:"CLI and GitHub Action that generate changelogs or surface flaky tests from CI history.",
    tags:[["CLI","ty"],["GitHub Actions","tc"],["DevEx","tv"]],
    links:[],
    category:"Developer Tools",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🕸️",
    bannerBg:"linear-gradient(135deg,#2e2438,#3a3550)",
    title:"Dependency graph visualizer",
    // TODO: edit
    desc:"Tool that parses package graphs and draws interactive dependency trees.",
    tags:[["Graph","ti"],["DevTools","tg"],["Visualization","tv"]],
    links:[],
    category:"Developer Tools",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🧪",
    bannerBg:"linear-gradient(135deg,#243530,#2f4a48)",
    title:"AI test generator",
    // TODO: edit
    desc:"Utility that proposes unit tests from source files using an LLM.",
    tags:[["Testing","ty"],["LLM","tg"],["CLI","tc"]],
    links:[],
    category:"Developer Tools",
    featured:false,
    status:"in-progress",
  },

  // —— Systems & Performance ——
  {
    banner:"💽",
    bannerBg:"linear-gradient(135deg,#1e2a38,#2f4a5c)",
    title:"Mini database engine",
    // TODO: edit
    desc:"Small storage engine with a page file, B-tree index, and a simple SQL subset.",
    tags:[["Database","ty"],["Systems","tc"],["C/C++","ti"]],
    links:[],
    category:"Systems & Performance",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"✨",
    bannerBg:"linear-gradient(135deg,#2e2438,#3a3550)",
    title:"Ray tracer / small game engine",
    // TODO: edit
    desc:"CPU ray tracer or lightweight engine for scenes, materials, and basic rendering.",
    tags:[["Graphics","tv"],["C++","ty"],["Math","ti"]],
    links:[],
    category:"Systems & Performance",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"⚡",
    bannerBg:"linear-gradient(135deg,#2a2430,#3d4a5c)",
    title:"WebAssembly speed-up",
    // TODO: edit
    desc:"Hot path rewritten in WebAssembly and compared against a JS baseline.",
    tags:[["WASM","tc"],["Performance","ty"],["Rust","tg"]],
    links:[],
    category:"Systems & Performance",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"📡",
    bannerBg:"linear-gradient(135deg,#2a2430,#3d4a5c)",
    title:"SocketBench",
    desc:"Java TCP/UDP benchmarking suite: client-server pairs measure RTT and throughput across payload sizes, warm-up rounds, optional XOR obfuscation, and JSON export for plotting.",
    tags:[["Java","ty"],["TCP/UDP","tc"],["Sockets","tv"],["Networking","ti"],["Benchmarking","tg"]],
    links:[{ label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/SocketBench" }],
    category:"Systems & Performance",
    featured:false,
    status:"shipped",
  },
  {
    banner:"🧬",
    bannerBg:"linear-gradient(135deg,#2e2438,#3a3550)",
    title:"Factory Layout Optimizer (GA)",
    desc:"Parallel genetic algorithm that places factory stations on a 2D grid to maximize pairwise affinity—multi-worker evolution with live visualization.",
    tags:[["Java","ty"],["Genetic Algorithm","tv"],["Parallel","tc"],["Optimization","ti"],["Swing/GUI","tp"]],
    links:[{ label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/GeneticAlgorithm" }],
    category:"Systems & Performance",
    featured:false,
    status:"shipped",
  },

  // —— Games & Creative ——
  {
    banner:"🎮",
    bannerBg:"linear-gradient(135deg,#2e2438,#3a3550)",
    title:"Unity game with AI-driven NPCs",
    // TODO: edit
    desc:"Unity prototype where NPCs choose actions from simple AI policies or behavior trees.",
    tags:[["Unity","ty"],["C#","tc"],["AI","tg"]],
    links:[],
    category:"Games & Creative",
    featured:true,
    status:"in-progress",
  },
  {
    banner:"🗺️",
    bannerBg:"linear-gradient(135deg,#243530,#2f4a48)",
    title:"Procedural world generator",
    // TODO: edit
    desc:"Generator for terrain and biomes from noise, seeds, and rule-based features.",
    tags:[["Procedural","tv"],["Graphics","ti"],["Game","tg"]],
    links:[],
    category:"Games & Creative",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"🎵",
    bannerBg:"linear-gradient(135deg,#2e2838,#4a3a55)",
    title:"Interactive music visualizer",
    // TODO: edit
    desc:"Audio-reactive visualizer that maps spectrum data to shapes and color in the browser.",
    tags:[["Web Audio","tc"],["Canvas","tv"],["Creative","ti"]],
    links:[],
    category:"Games & Creative",
    featured:false,
    status:"in-progress",
  },

  // —— Social Impact ——
  {
    banner:"🇲🇲",
    bannerBg:"linear-gradient(135deg,#2a2438,#3d4a5c)",
    title:"Myanmar language tool",
    // TODO: edit
    desc:"Utility for Myanmar (Burmese) text: input helpers, conversion, or basic NLP utilities.",
    tags:[["NLP","tg"],["i18n","ti"],["Language","tv"]],
    links:[],
    category:"Social Impact",
    featured:false,
    status:"in-progress",
  },
  {
    banner:"📱",
    bannerBg:"linear-gradient(135deg,#2e2430,#4a3a38)",
    title:"Disaster SMS alert system",
    // TODO: edit
    desc:"Alert pipeline that sends SMS notifications for disaster events to subscribed numbers.",
    tags:[["SMS","ty"],["Alerts","tc"],["Backend","tg"]],
    links:[],
    category:"Social Impact",
    featured:false,
    status:"in-progress",
  },
];

export const WEBSITES = [
  {
    banner:"✨",
    bannerBg:"linear-gradient(135deg,#2e2438,#4a3558)",
    title:"ZuZu's Portfolio",
    desc:"Personal portfolio for Myat Myint Zu (HR Leader, Bangkok)—React + Vite with Three.js antigravity cursor particles and a WebGL metallic paint name treatment.",
    tags:[["React","tc"],["Vite","ty"],["Three.js","tv"],["WebGL","ti"],["CSS","tg"]],
    links:[{ label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/ZuZu-s-Portfolio" }],
  },
  {
    banner:"💻",
    bannerBg:"linear-gradient(135deg,#24303a,#3d4a5c)",
    title:"Su Shoon Lei — Portfolio",
    desc:"This site—multi-page React portfolio with GSAP spiral hovers, decrypted text, electric borders, skill orbit, and optional Spring Boot config API. Deployed on Vercel and GitHub Pages.",
    tags:[["React","tc"],["Vite","ty"],["React Router","ti"],["GSAP","tv"],["Spring Boot","tg"]],
    links:[
      { label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/Portfolio" },
      { label:"↗ Live", cls:"pl-live", href:"https://sushoonlei.github.io/Portfolio/" },
    ],
  },
  {
    banner:"🛒",
    bannerBg:"linear-gradient(135deg,#24302e,#3a4a48)",
    title:"SHOP — Students Helping Oz Peers",
    desc:"Full-stack web app for the SUNY Oswego student food pantry: public inventory browser, staff dashboard, checkouts, donations, requests, and SQL-backed reports—React, Express, and PostgreSQL.",
    tags:[["React","tc"],["Node.js","tg"],["Express","ty"],["PostgreSQL","ti"],["Tailwind","tv"]],
    links:[{ label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/SHOP_SUNY_Oswego" }],
  },
  {
    banner:"🐾",
    bannerBg:"linear-gradient(135deg,#2e2838,#4a3a55)",
    title:"StudyPaws",
    desc:"Cute Pomodoro study timer with animated animal companions—focus, play a food mini-game for treats, then feed your pet. React frontend with an optional FastAPI backend.",
    tags:[["React","tc"],["JavaScript","ty"],["FastAPI","tg"],["Python","ti"],["Vite","tv"]],
    links:[{ label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/StudyPaws" }],
  },
];

export const GAMES = [
  {
    banner:"🚢",
    bannerBg:"linear-gradient(135deg,#1e2a38,#2f4a5c)",
    title:"BattleShip",
    desc:"Multiplayer Battleship (3–4 players) built as a WebSocket network testing tool—vanilla browser client, Node.js ws server, optional Java Swing client, with RTT stats and reconnect.",
    tags:[["JavaScript","ty"],["WebSocket","tc"],["Node.js","tg"],["Java","ti"],["Networking","tv"]],
    links:[{ label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/BattleShip" }],
  },
  {
    banner:"🏃",
    bannerBg:"linear-gradient(135deg,#2a2430,#3d4a5c)",
    title:"Out You Run!",
    desc:"Unity 2D multiplayer platformer with classmates—Netcode for GameObjects, LAN discovery, client-authoritative movement, server-spawned weapons/spells, and NPC combat.",
    tags:[["Unity","ty"],["C#","tc"],["Netcode","tv"],["Multiplayer","ti"],["2D","tg"]],
    links:[{ label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/Min1322003/GroupGame" }],
  },
  {
    banner:"👀",
    bannerBg:"linear-gradient(135deg,#2e2438,#3a3550)",
    title:"PeekABoo",
    desc:"Desktop peek-a-boo game built with libGDX and LWJGL3—shared core game logic with a Gradle desktop launcher.",
    tags:[["Java","ty"],["libGDX","tc"],["LWJGL3","tv"],["Gradle","tg"],["Desktop","ti"]],
    links:[{ label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/PeekABoo" }],
  },
  {
    banner:"🧩",
    bannerBg:"linear-gradient(135deg,#243530,#2f4a48)",
    title:"Sudoku Game (API + Swing)",
    desc:"Desktop Sudoku with Swing UI, Dosuku API puzzles, validation and hints via backtracking, plus distributed hint servers for harder cases.",
    tags:[["Java","ty"],["Swing","tp"],["REST API","tc"],["Concurrency","tv"],["Maven","tg"]],
    links:[{ label:"⭐ GitHub", cls:"pl-gh", href:"https://github.com/SuShoonLei/two--player-game-puzzle-using-parallel-move-evaluation" }],
  },
];

export const PHRASES = [
  "CS Student @ SUNY Oswego 🎓",
  "Game Dev | Web Dev | AI | Cybersecurity 🚀",
  "Coder by day, Foodie by night",
  "Crafting code & food with equal passion ✨",
  "Building cool things, one commit at a time 💜",
];

export const DT_SECTION = {
  animateOn: "view",
  sequential: true,
  revealDirection: "start",
  speed: 60,
  className: "sec-title-dt-rev",
  encryptedClassName: "sec-title-dt-enc",
  parentClassName: "sec-title-dt-wrap",
};

export const DEFAULT_CONFIG = {
  links: {
    linkedin: "https://www.linkedin.com/in/su-shoon-lei-khaing-k280825",
    github: "https://github.com/SuShoonLei",
    email: "sushoonleikhaing04@gmail.com",
  },
  certifications: {
    credentialUrl: "https://www.linkedin.com/in/su-shoon-lei-khaing-k280825",
  },
  projects: {
    allProjectsUrl: "https://github.com/SuShoonLei",
    linksByTitle: {},
  },
};

export const NAV_LINKS = [
  ["/skills", "Skills"],
  ["/experience", "Experience"],
  ["/certifications", "Certs"],
  ["/projects", "Projects"],
  ["/websites", "Websites"],
  ["/games", "Games"],
  ["/now", "Now"],
  ["/contact", "Contact"],
];
