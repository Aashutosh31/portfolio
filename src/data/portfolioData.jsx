import React from 'react';
import { Zap, Activity, Layers, Wrench, Server, Cpu, Database } from 'lucide-react';

export const DATA = {
  personal: {
    name: "Aashutosh Bairagi",
    role: "Computer Science Student",
    headline: "Building AI Systems &\nFull Stack Products.",
    subhead: "I build real-time web apps, AI tools, and open-source Linux utilities.",
    about: "I'm a third-year computer science student. I use my projects to understand what happens when a connection drops, an AI response is interrupted, or a user needs to review an action before it runs. WebChat, ARC-AI, and Review Cleaner are three examples. I’m also practicing data structures and algorithms in C++.",
    quickFacts: {
      location: "Ratlam, India",
      degree: "B.Tech Computer Science (3rd Year)",
      primaryStack: "React, Node.js, Flutter, MongoDB",
      focus: "Real-Time Systems & AI Agents",
      yearsBuilding: "3+ Years"
    },
    socials: {
      github: "https://github.com/Aashutosh31",
      linkedin: "https://www.linkedin.com/in/aashutosh-bairagi-559aa530b",
      twitter: "https://x.com/Aashutosh_dev31",
      devto: "https://dev.to/aashutosh_bairagi_31",
      medium: "https://medium.com/@aashutosh.bairagi05",
      email: "aashutosh.bairagi05@gmail.com"
    }
  },
  currently: {
    learning: ["System design", "Data structures and algorithms in C++", "Python", "Technical communication"],
    exploring: ["Autonomous AI agents", "Browser extensions", "Local-first apps"]
  },
  principles: [
    { title: "Build first, optimize later", icon: <Zap className="w-5 h-5"/>, desc: "Momentum is critical. Ship the core functionality, profile the bottlenecks, then optimize."},
    { title: "Solve real problems", icon: <Activity className="w-5 h-5"/>, desc: "Technology is just a tool. The goal is always to deliver tangible value and smooth user experiences." },
    { title: "Simplicity over complexity", icon: <Layers className="w-5 h-5"/>, desc: "Avoid over-engineering. The best architectures are the easiest to reason about." },
    { title: "Keep systems maintainable", icon: <Wrench className="w-5 h-5"/>, desc: "Write code for the next engineer. Clear boundaries, modularity, and comprehensive documentation." }
  ],
  insights: [
    { title: "When to acknowledge a message", readTime: "WebChat", desc: "I wait for MongoDB to save each message before Socket.IO acknowledges it. That adds a database write to the wait, but a failed write won’t leave the sender thinking the message went through.", href: "https://dev.to/aashutosh_bairagi_31" },
    { title: "Sharing events across servers", readTime: "WebChat", desc: "Two people in the same chat can connect to different servers. Redis Pub/Sub relays events between those servers while MongoDB keeps the message history.", href: "https://dev.to/aashutosh_bairagi_31" },
    { title: "Bulk deletion without telemetry", readTime: "Bulk Delete for ChatGPT", desc: "Conversation selection and deletion run in the browser. The extension needs no separate account or backend and collects no telemetry.", href: "https://github.com/Aashutosh31/bulk-delete-for-chatgpt" },
    { title: "Keeping the context window small", readTime: "ARC-AI", desc: "I use Pinecone to retrieve relevant passages from long-term memory so the model can work with a smaller set of context on each turn.", href: "https://dev.to/aashutosh_bairagi_31" }
  ],
  roadmap: [
    { topic: "System design", reason: "Compare how different storage choices affect latency and recovery after a failure." },
    { topic: "Docker & CI/CD", reason: "Practice multi-stage Docker builds and automate build checks on pull requests." },
    { topic: "Application security", reason: "Trace how user data moves through an app and check where access controls belong." },
    { topic: "Git and GitHub", reason: "Practice reviewing pull requests and resolving conflicts on shared branches." }
  ],
  skills: {
    frontend: ["React", "TypeScript", "JavaScript (ES6+)", "Vite", "Tailwind CSS", "Framer Motion", "Zustand", "Flutter"],
    backend: ["Node.js", "Express.js", "REST APIs", "WebSockets", "Socket.IO", "LiveKit (WebRTC)", "Supabase", "JWT"],
    database: ["MongoDB Atlas", "Redis", "Pinecone (Vector)", "PostgreSQL", "Supabase", "Drift (SQLite)"],
    tools: ["Git & GitHub", "Linux (Arch)", "Docker", "Nginx", "Postman", "Vercel", "Render", "Capacitor", "TensorFlow.js"]
  },
  timeline: [
    { year: "2026", date: "Nov", title: "Bulk Delete for ChatGPT v1.0.0", desc: "Released the privacy-first browser extension under the MIT license." },
    { year: "2026", date: "Nov", title: "XERJ Corpus Hub", desc: "Listed as a contributor to XERJ Corpus Hub." },
    { year: "2026", date: "Oct", title: "Receipts v1.0.0", desc: "Shipped a local-first Flutter app with Drift storage, Supabase sync and timezone-aware reminders." },
    { year: "2026", date: "Sep", title: "SIH Intelligence", desc: "Combined Gemini extraction with deterministic scoring and task allocation for Smart India Hackathon. My other hackathon project, Sahaay, explored multilingual voice triage." },
    { year: "2026", date: "Jul", title: "AttendTrack", desc: "Built role-specific attendance dashboards and face-recognition check-in." },
    { year: "2026", date: "May–Jul", title: "ARC-AI v0.13.0 to v1.0.0", desc: "Rewrote the runtime to isolate workspaces in May. The first stable release in July included retrieval-based memory and live web research." },
    { year: "2026", date: "Jan–Apr", title: "WebChat voice rooms and event delivery", desc: "Added LiveKit WebRTC voice rooms in January. In April, I moved presence tracking and Socket.IO coordination to Redis for web and Android messaging." },
    { year: "2025", date: "Nov", title: "First retrieval experiment", desc: "Indexed a 50-page PDF in Pinecone and used Mistral embeddings to find relevant passages." },
    { year: "2025", title: "First full-stack deployment", desc: "Connected a frontend to a backend and deployed them together. I also learned WebSockets and Socket.IO and explored how backend services synchronize live data." },
    { year: "2024", title: "First programs and personal website", desc: "Started with C++ and algorithms, built a portfolio in HTML, CSS and JavaScript, and learned to track changes with Git and GitHub pull requests." }
  ],
  projects: [
    {
      id: "webchat",
      title: "WebChat",
      accentColor: "#3B82F6",
      shortDesc: "A web and Android app for direct messages, community channels, and voice and video rooms.",
      image: "/images/webchat-hero.png",
      tags: ["React", "TypeScript", "Node.js", "Socket.IO", "Redis", "MongoDB", "LiveKit", "Docker"],
      links: { demo: "https://webchat.qzz.io", github: "https://github.com/Aashutosh31/webchat-system-design" },
      metrics: { status: "Web & Android", architecture: "Real-time messaging" },
      video: "/videos/webchat-demo.mp4",
      overview: "WebChat brings direct messages, community channels, and voice and video rooms into a web and Android app. Both clients use the same backend.",
      problem: "The challenge was keeping chat state consistent between clients while messaging and live calls follow different paths.",
      solution: "MongoDB stores messages before Socket.IO broadcasts them. Redis Pub/Sub relays events across server instances, and LiveKit handles the WebRTC media path.",
      architectureNodes: [
        { id: "client", label: "React Client", tech: "TypeScript, Zustand, Tailwind", icon: <Cpu/>, type: "frontend" },
        { id: "api", label: "Express Backend", tech: "Node.js, REST", icon: <Server/>, type: "backend" },
        { id: "socket", label: "Socket.IO", tech: "Real-time Mesh", icon: <Activity/>, type: "backend" },
        { id: "redis", label: "Redis", tech: "Pub/Sub & Presence", icon: <Layers/>, type: "database" },
        { id: "mongo", label: "MongoDB", tech: "Persistence", icon: <Database/>, type: "database" },
        { id: "livekit", label: "LiveKit", tech: "WebRTC Voice", icon: <Zap/>, type: "external" }
      ],
      challenges: [
        { title: "Real-time State Synchronization", desc: "Ensuring messages were saved before socket emission to prevent phantom messages. Solved by chaining DB writes with Socket.IO acknowledgments." },
        { title: "WebRTC Complexity", desc: "Scaling voice channels. Integrated LiveKit infrastructure to handle multi-party audio transmission, reducing Node.js server load." },
        { title: "Session handling", desc: "Separated short-lived access tokens from refresh tokens to manage session renewal." }
      ],
      lessons: "I learned to separate storing a message from delivering its live event. Redis helps relay the event across instances; MongoDB remains the record of the message."
    },
    {
      id: "arc-ai",
      title: "ARC-AI",
      accentColor: "#8B5CF6",
      shortDesc: "A web assistant with streaming replies, tool calls, voice input, and memory scoped to each workspace.",
      image: "/images/arc.png",
      tags: ["AI Agent", "RAG", "Groq", "Gemini", "Pinecone", "Socket.IO"],
      links: { demo: "https://arc-ai-project.vercel.app/", github: "https://github.com/Aashutosh31/arc-ai-project" },
      metrics: { status: "v1.0.0", architecture: "Event-driven assistant" },
      video: "/videos/finalcut-arcai.mp4",
      overview: "ARC-AI streams replies, runs tools, and retrieves relevant conversation context. It supports voice input and keeps memory separate between workspaces.",
      problem: "A new chat should be able to recall relevant details without pulling in unrelated work. A failed tool call should be visible to the user rather than leaving the turn hanging.",
      solution: "Built a provider-agnostic runtime with a capability-aware router across Groq and Gemini. Implemented Pinecone-backed retrieval memory and a WorkspaceRuntimeManager that isolates conversation state, semantic indexing, and tool execution.",
      architectureNodes: [
        { id: "client", label: "React UI", tech: "Voice & Text Input", icon: <Cpu/>, type: "frontend" },
        { id: "orchestrator", label: "Workspace Manager", tech: "Node.js Runtime", icon: <Server/>, type: "backend" },
        { id: "llm", label: "LLM Router", tech: "Groq / Gemini", icon: <Activity/>, type: "external" },
        { id: "rag", label: "Pinecone DB", tech: "Vector Memory", icon: <Database/>, type: "database" },
        { id: "tools", label: "Actuation Engine", tech: "Cron, Puppeteer", icon: <Wrench/>, type: "backend" }
      ],
      challenges: [
        { title: "Context Contamination", desc: "I scoped memory and tool execution to the workspace, so a follow-up can use relevant context while other workspaces stay separate." },
        { title: "Multimodal Safety", desc: "Handling image uploads when an API falls back to a non-vision model. Built a capability-aware router that blocks invalid multimodal fallbacks to prevent silent crashes." },
        { title: "Realtime Interruption", desc: "Added a stopped state for interrupted responses and guarded against late results replacing it." }
      ],
      lessons: "I learned to keep the model’s answer separate from the application’s record of what actually ran. A tool result or failure is useful evidence, even when the model can’t write a complete answer."
    }
  ],
  latestBuild: {
    id: "bulk-delete-for-chatgpt",
    title: "Bulk Delete for ChatGPT",
    shortDesc: "Select and permanently delete your own ChatGPT conversations in bulk — open source, no telemetry, no servers.",
    tags: ["JavaScript", "WebExtension", "Firefox", "Chrome"],
    meta: "MIT License · v1.0.0 · Firefox Add-ons",
    links: {
      amo: "https://addons.mozilla.org/addon/bulk-delete-for-chatgpt/",
      github: "https://github.com/Aashutosh31/bulk-delete-for-chatgpt"
    }
  },
  otherProjects: [
    {
      id: "sih-intelligence",
      title: "SIH Intelligence",
      category: "Hackathon build",
      accent: "blue",
      icon: "brain",
      shortDesc: "Paste a Smart India Hackathon problem statement and get a structured execution plan — interpretation, difficulty scorecard, recommended stack, team-fit, and task allocation.",
      tags: ["React", "Node.js", "Gemini", "MongoDB"],
      links: { demo: "https://sih-intelligent-problem-analyzer.vercel.app", github: "https://github.com/Aashutosh31/SIH-Intelligent-Problem-Analyzer" },
      status: "Live",
      meta: "AI + deterministic scoring"
    },
    {
      id: "attendtrack",
      title: "AttendTrack",
      category: "Full-stack platform",
      accent: "violet",
      icon: "scan",
      shortDesc: "Role-based college attendance with separate dashboards for admins, HODs, faculty, coordinators, and students — plus face-recognition check-in.",
      tags: ["React", "Express", "MongoDB", "TensorFlow.js"],
      links: { demo: "https://smart-attendance-frontend-seven.vercel.app", github: "https://github.com/Aashutosh31/smart-attendance-backend" },
      status: "Live",
      meta: "Role-based access"
    },
    {
      id: "receipts",
      title: "Receipts",
      category: "Mobile app",
      accent: "amber",
      icon: "calendar",
      shortDesc: "A local-first Flutter app for keeping an honest 90-day record of daily progress, with offline storage and Supabase sync.",
      tags: ["Flutter", "Dart", "Supabase", "Drift"],
      links: { demo: "https://aashutosh31.github.io/receipts/", github: "https://github.com/Aashutosh31/receipts-app" },
      status: "v1.0.0",
      meta: "Android APK"
    },
    {
      id: "sahaay",
      title: "Sahaay",
      category: "Hackathon prototype",
      accent: "emerald",
      icon: "mic",
      shortDesc: "A voice-first, multilingual triage prototype for a public helpline — AI extracts evidence-backed signals while a fixed-weight engine computes the Stress & Vulnerability Index, keeping humans in the loop.",
      tags: ["AI", "Voice", "Multilingual", "Human-in-the-loop"],
      links: {},
      status: "Private",
      meta: "SIH26093"
    }
  ],
  desktopTools: {
    dotfiles: {
      title: "Arch Linux dotfiles",
      desc: "I keep my daily Omarchy setup under version control, from Hyprland configuration to shell settings and Aether theming.",
      href: "https://github.com/Aashutosh31/dotfiles"
    },
    plugins: [
      { title: "Omarchy Guard", desc: "Monitor local AI agents, system events and hardware health.", href: "https://github.com/Aashutosh31/omarchy-guard" },
      { title: "Review Cleaner", desc: "Inspect file paths and sizes before clearing caches, logs or trash.", href: "https://github.com/Aashutosh31/omarchy-review-cleaner" },
      { title: "Task Coach", desc: "Set priorities, schedule reminders and snooze tasks locally.", href: "https://github.com/Aashutosh31/omarchy-task-coach" },
      { title: "Media Deck", desc: "See what’s playing and control MPRIS media players from the bar.", href: "https://github.com/Aashutosh31/omarchy-media-deck" },
      { title: "Chess Bot", desc: "Play either side against a local chess engine with adjustable difficulty.", href: "https://github.com/Aashutosh31/omarchy-chess" }
    ]
  },
  recognition: [
    {
      id: "xerj",
      title: "XERJ Corpus Hub",
      label: "Contributor",
      desc: "Listed as a contributor on the XERJ Corpus Hub.",
      href: "https://hub.xerj.org/contributors/Aashutosh31",
      badge: "https://hub.xerj.org/contributors/Aashutosh31/badge.svg",
      icon: "badge",
      accent: "blue",
      meta: "Open source"
    },
    {
      id: "sih",
      title: "Smart India Hackathon",
      label: "Hackathon builder",
      desc: "Built SIH Intelligence and Sahaay (SIH26093) — a problem-statement analyzer and a voice-first, multilingual triage prototype.",
      href: "https://sahaay-india.vercel.app/",
      icon: "trophy",
      accent: "violet",
      meta: "SIH26093"
    }
  ]
};
