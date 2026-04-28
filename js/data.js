// ============================================
// data.js — Portfolio Content & Configuration
// ============================================

const PORTFOLIO_DATA = {
  personal: {
    name:     "Vignesh",
    role:     "Frontend Developer",
    location: "Tamil Nadu, India",
    email:    "vignesh@devmail.io",
    github:   "github.com/vignesh-dev",
    linkedin: "linkedin.com/in/vignesh-dev",
    twitter:  "@vignesh_dev",
    bio: [
      "Frontend Developer with a passion for crafting beautiful,",
      "performant user interfaces and full-stack web applications.",
      "Turning complex ideas into pixel-perfect digital experiences.",
    ],
  },

  typedStrings: [
    "Frontend Developer.",
    "React & UI Engineer.",
    "Full Stack Developer.",
    "Node.js & Python Dev.",
    "AWS Cloud Builder.",
    "UI/UX Enthusiast.",
  ],

  skills: [
    { icon: "⚛️",  name: "React",      level: "Expert",       category: "frontend" },
    { icon: "🟨",  name: "JavaScript", level: "Expert",        category: "frontend" },
    { icon: "💙",  name: "TypeScript", level: "Advanced",      category: "frontend" },
    { icon: "🎨",  name: "CSS/Tailwind",level: "Advanced",     category: "frontend" },
    { icon: "🟢",  name: "Node.js",    level: "Expert",        category: "backend"  },
    { icon: "🐍",  name: "Python",     level: "Expert",        category: "backend"  },
    { icon: "🌐",  name: "Django",     level: "Advanced",      category: "backend"  },
    { icon: "🚀",  name: "FastAPI",    level: "Advanced",      category: "backend"  },
    { icon: "🍃",  name: "MongoDB",    level: "Advanced",      category: "database" },
    { icon: "🐘",  name: "PostgreSQL", level: "Advanced",      category: "database" },
    { icon: "🔴",  name: "Redis",      level: "Intermediate",  category: "database" },
    { icon: "☁️",  name: "AWS",        level: "Advanced",      category: "cloud"    },
    { icon: "🐳",  name: "Docker",     level: "Advanced",      category: "devops"   },
    { icon: "⚙️",  name: "Kubernetes", level: "Intermediate",  category: "devops"   },
    { icon: "🔧",  name: "Git/GitHub", level: "Expert",        category: "tools"    },
    { icon: "📊",  name: "GraphQL",    level: "Intermediate",  category: "backend"  },
  ],

  proficiency: [
    { name: "React / Next.js",     pct: 92 },
    { name: "Python / Django",     pct: 88 },
    { name: "Node.js / Express",   pct: 85 },
    { name: "PostgreSQL",          pct: 82 },
    { name: "AWS / Cloud",         pct: 78 },
    { name: "Docker / Kubernetes", pct: 75 },
  ],

  projects: [
    {
      title:  "PixelUI — Component Library",
      desc:   "A fully accessible, themeable React component library with 80+ components, dark/light mode, Storybook docs, and zero-dependency animations. Used by 500+ developers.",
      tags:   ["React", "TypeScript", "Storybook", "Vite", "CSS-in-JS"],
      github: "#",
      live:   "#",
    },
    {
      title:  "ShopLens — E-commerce Frontend",
      desc:   "High-performance Next.js storefront with server-side rendering, real-time cart sync via Node.js backend, Stripe checkout, and 98/100 Lighthouse score.",
      tags:   ["Next.js", "Node.js", "MongoDB", "Stripe", "AWS S3", "Redux"],
      github: "#",
      live:   "#",
    },
    {
      title:  "TaskFlow — Project Manager",
      desc:   "Notion-inspired project management app with drag-and-drop Kanban boards, real-time collaboration, Markdown editing, and Python-powered analytics dashboard.",
      tags:   ["React", "Python", "FastAPI", "WebSocket", "PostgreSQL", "AWS"],
      github: "#",
      live:   "#",
    },
    {
      title:  "VisualQuery — SQL Explorer",
      desc:   "Browser-based SQL IDE with visual query builder, schema explorer, live charting of results, and AI-assisted query optimization powered by the OpenAI API.",
      tags:   ["React", "Node.js", "D3.js", "PostgreSQL", "OpenAI", "Docker"],
      github: "#",
      live:   "#",
    },
    {
      title:  "StreamCast — Live Dashboard",
      desc:   "Real-time analytics dashboard consuming live event streams. Animated charts update at 60fps, WebSocket-powered, deployed on AWS with auto-scaling.",
      tags:   ["React", "WebSocket", "Node.js", "Redis", "AWS EC2", "Recharts"],
      github: "#",
      live:   "#",
    },
    {
      title:  "PortfolioGen — AI Site Builder",
      desc:   "AI-powered portfolio generator where users answer questions and get a deployed personal site in under 60 seconds. Built with React frontend, Python backend on AWS Lambda.",
      tags:   ["React", "Python", "AWS Lambda", "GPT-4", "Tailwind", "Vercel"],
      github: "#",
      live:   "#",
    },
  ],

  codeSnippet: [
    '<span style="color:#7a9fbf">// portfolio.js</span>',
    '<span style="color:#00ffaa">const</span> <span style="color:#00d4ff">developer</span> = {',
    '  <span style="color:#e0f0ff">name</span>: <span style="color:#ffd700">"Vignesh"</span>,',
    '  <span style="color:#e0f0ff">role</span>: <span style="color:#ffd700">"Frontend Developer"</span>,',
    '  <span style="color:#e0f0ff">stack</span>: [<span style="color:#ffd700">"React"</span>, <span style="color:#ffd700">"Node"</span>, <span style="color:#ffd700">"Python"</span>, <span style="color:#ffd700">"AWS"</span>],',
    '  <span style="color:#e0f0ff">passion</span>: <span style="color:#ffd700">"Beautiful UIs"</span>,',
    '  <span style="color:#e0f0ff">coffee</span>: <span style="color:#00ffaa">Infinity</span>,',
    '  <span style="color:#e0f0ff">bugs</span>: <span style="color:#00ffaa">0</span>, <span style="color:#7a9fbf">// obviously 😄</span>',
    '}',
    '',
    '<span style="color:#00ffaa">async function</span> <span style="color:#00d4ff">buildSomethingAwesome</span>() {',
    '  <span style="color:#00ffaa">const</span> idea = <span style="color:#00ffaa">await</span> <span style="color:#00d4ff">getYourIdea</span>();',
    '  <span style="color:#00ffaa">return</span> <span style="color:#00d4ff">vignesh</span>.<span style="color:#00ffaa">ship</span>(idea);',
    '}',
  ],
};