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
  {
    banner:"🤖",
    bannerBg:"linear-gradient(135deg,#2a2438,#3d4a5c)",
    title:"Multi-agent code reviewer",
    desc:"Planned multi-agent system that reviews pull requests with specialized LLM agents.",
    tags:[["Planned","tp"]],
    links:[],
    category:"AI Agents & LLM Apps",
    featured:true,
    status:"planned",
  },
  {
    banner:"🗄️",
    bannerBg:"linear-gradient(135deg,#243038,#3a4a5c)",
    title:"Distributed key-value store with Raft consensus",
    desc:"Planned distributed KV store exploring Raft-based replication and fault tolerance.",
    tags:[["Planned","tp"]],
    links:[],
    category:"Distributed Systems & Backend",
    featured:true,
    status:"planned",
  },
  {
    banner:"📝",
    bannerBg:"linear-gradient(135deg,#2a2430,#3d4a5c)",
    title:"Real-time collaborative editor",
    desc:"Planned real-time collaborative editor with live presence and shared editing.",
    tags:[["Planned","tp"]],
    links:[],
    category:"Real-time Data & Observability",
    featured:true,
    status:"planned",
  },
  {
    banner:"🔥",
    bannerBg:"linear-gradient(135deg,#2e2430,#4a3a38)",
    title:"PyroWatch 2.0",
    desc:"Planned next generation of PyroWatch — wildfire / fire-risk monitoring and alerts.",
    tags:[["Planned","tp"]],
    links:[],
    category:"Social Impact",
    featured:true,
    status:"planned",
  },
  {
    banner:"🎮",
    bannerBg:"linear-gradient(135deg,#2e2438,#3a3550)",
    title:"Unity game with AI-driven NPCs",
    desc:"Planned Unity game featuring NPCs driven by AI decision-making.",
    tags:[["Planned","tp"]],
    links:[],
    category:"Games & Creative",
    featured:true,
    status:"planned",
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
