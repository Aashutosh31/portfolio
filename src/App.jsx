import { Button } from "./components/ui/Button";
import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Search,
  X,
  Menu,
  Activity,
  Layers,
  Mail,
  Terminal,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { Home } from "./pages/Home";
import { CaseStudy } from "./pages/CaseStudy";
import { ContactPage } from "./pages/Contact";
import { Resume } from "./pages/Resume";
import { DATA } from "./data/portfolioData";

// ── Navbar ─────────────────────────────────────────────────────
function Navbar({ route, setRoute, onCmd }) {
  const reduceMotion = useReducedMotion();
  const [menu, toggle] = useState(false);
  const [active, setActive] = useState("");
  const links = {
    projects: "Work",
    skills: "Stack",
    journey: "Journey",
    recognition: "Recognition",
    contact: "Contact",
  };
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape" || ((e.ctrlKey || e.metaKey) && e.key === "k"))
        toggle(false);
    };
    const update = () => {
      const sections = document.querySelectorAll(
        "#projects,#skills,#journey,#recognition,#contact",
      );
      setActive(
        Array.from(sections)
          .filter(
            (el) =>
              el.getBoundingClientRect().top < innerHeight * 0.35 ||
              (el.id === "contact" &&
                el.getBoundingClientRect().bottom <= innerHeight + 1),
          )
          .pop()?.id,
      );
    };
    update();
    window.addEventListener("keydown", close);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("scroll", update);
    };
  }, [route]);
  function go(page) {
    toggle(false);
    setRoute(page);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  return (
    <motion.nav
      layoutRoot
      className="fixed top-0 w-full z-50"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div className="shell flex items-center justify-between h-[72px]">
        <button
          aria-label="Aashutosh Bairagi home"
          onClick={() => go("home")}
          className="flex items-center h-11"
        >
          <svg
            width="50"
            height="32"
            viewBox="0 0 50 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 28L14 4h2l10 24M7 20h12M28 27V5h6c9 0 9 11 0 11h-6 7c9 0 9 11 0 11h-9"
              stroke="currentColor"
              strokeWidth="4"
            />
            <circle cx="47" cy="26" r="2.5" fill="var(--accent)" />
          </svg>
        </button>
        {route === "home" && (
          <button
            className="lg:hidden order-last p-2 ml-2"
            aria-label="Navigation menu"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        )}
        {route === "home" && (
          <div
            className={
              menu
                ? "absolute top-full inset-x-0 bg-[var(--paper)] border-b border-white/15 px-[5%] pb-4 grid lg:static lg:flex lg:p-0 lg:border-none"
                : "hidden lg:flex"
            }
          >
            {Object.entries(links).map(([id, label]) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => toggle(false)}
              >
                {label}
                {active === id && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1 hidden h-px bg-current lg:block"
                    layoutId={reduceMotion ? undefined : "active-section"}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  />
                )}
              </a>
            ))}
            <a href="/resume">Resume</a>
          </div>
        )}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto lg:ml-0">
          {route !== "home" && (
            <a
              href="/resume"
              aria-current={route === "resume" ? "page" : undefined}
              className="max-sm:px-2"
            >
              Resume
            </a>
          )}
          <button
            aria-label="Search portfolio"
            onClick={() => {
              toggle(false);
              onCmd();
            }}
            className="meta flex items-center gap-2 p-2"
          >
            <Search size={17} />
            <kbd className="hidden sm:block">⌘ K</kbd>
          </button>
          <Button
            variant="secondary"
            size="sm"
            className="shrink-0 whitespace-nowrap max-sm:px-3"
            onClick={() => go("contact")}
          >
            Get in touch <ArrowUpRight size={16} />
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}
// ── Command Palette ─────────────────────────────────────────────
function CommandPalette({ open, onClose, setRoute }) {
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();
  const inputRef = useRef(null);

  useEffect(() => {
    const dialog = inputRef.current.closest("dialog");
    dialog.showModal();
    inputRef.current.focus();
    return () => dialog.close();
  }, [open]);

  const jumpTo = (id) => {
    setRoute("home");
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView();
    });
  };

  const allItems = [
    {
      group: "Navigation",
      items: [
        {
          label: "Home",
          icon: <Activity className="w-4 h-4" />,
          action: () => {
            setRoute("home");
            window.scrollTo({ top: 0, behavior: "instant" });
          },
        },
        {
          label: "Contact",
          icon: <Mail className="w-4 h-4" />,
          action: () => {
            setRoute("contact");
            window.scrollTo({ top: 0, behavior: "instant" });
          },
        },
      ],
    },
    {
      group: "Projects",
      items: [
        ...DATA.projects.map((project) => ({
          label: project.title,
          icon: <Layers className="w-4 h-4" />,
          action: () => {
            setRoute(project.id);
            window.scrollTo({ top: 0, behavior: "instant" });
          },
        })),
        ...[...DATA.selectedTools, ...DATA.otherProjects].map((project) => ({
          label: project.title,
          icon: <Layers className="w-4 h-4" />,
          action: () => jumpTo(project.id),
        })),
      ],
    },
    {
      group: "Sections",
      items: [
        ["projects", "Selected work"],
        ["more-builds", "Additional work"],
        ["desktop-tools", "Linux desktop tools"],
        ["insights", "Engineering notes"],
        ["skills", "Tech stack"],
        ["journey", "Engineering journey"],
        ["recognition", "Recognition"],
      ].map(([id, label]) => ({
        label,
        icon: <Terminal className="w-4 h-4" />,
        action: () => jumpTo(id),
      })),
    },
  ];

  const filtered = query.trim()
    ? allItems
        .map((g) => ({
          ...g,
          items: g.items.filter((i) =>
            i.label.toLowerCase().includes(query.trim().toLowerCase()),
          ),
        }))
        .filter((g) => g.items.length > 0)
    : allItems;

  const handleItemClick = (action) => {
    inputRef.current.closest("dialog").close();
    onClose();
    action();
  };

  if (!open) return null;

  return (
    <dialog
      aria-label="Search portfolio"
      className="fixed inset-0 m-0 w-full h-full max-h-none max-w-none bg-transparent flex items-start justify-center pt-[12vh] px-4"
    >
      {/* Backdrop */}
      <motion.div
        transition={{ duration: reduceMotion ? 0 : 0.15 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        aria-hidden="true"
        className="absolute inset-0 bg-[#101110]/75 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: -8 }}
        transition={{ duration: reduceMotion ? 0 : 0.15 }}
        className="relative w-full max-w-lg bg-[#191b1a]/95 border border-white/[0.09] rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl"
      >
        {/* Search input */}
        <div className="flex items-center px-4 py-3.5 bg-[#303330]/35 border-b border-white/[0.09]">
          <Search className="w-4 h-4 text-[#babeb9] mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search portfolio..."
            aria-label="Search portfolio"
            className="min-w-0 flex-1 bg-transparent text-white text-sm outline-none placeholder:text-[#babeb9] font-mono-custom"
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Escape") onClose();
              if (e.key === "Enter" && filtered[0]?.items.length) {
                handleItemClick(filtered[0].items[0].action);
              }
            }}
          />
          <button
            aria-label="Close search"
            onClick={onClose}
            className="text-[#babeb9] hover:text-white p-1 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="p-2 max-h-[60vh] overflow-y-auto">
          {filtered.map((group) => (
            <div key={group.group} className="mb-2">
              <div className="px-3 py-1.5 text-[10px] font-mono-custom uppercase tracking-widest text-[#babeb9]">
                {group.group}
              </div>
              {group.items.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleItemClick(item.action)}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-[#babeb9] focus-visible:bg-[#646964]/25 hover:bg-[#646964]/25 hover:text-white transition-all duration-150 flex items-center gap-3 group"
                >
                  <span className="text-[#babeb9] group-hover:text-[#babeb9] transition-colors">
                    {item.icon}
                  </span>
                  <span className="flex-1 text-sm">{item.label}</span>
                  <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-50 transition-opacity" />
                </button>
              ))}
            </div>
          ))}

          {filtered.every((g) => g.items.length === 0) && (
            <div className="py-8 text-center text-[#babeb9] text-sm font-mono-custom">
              No results for "{query}"
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#101110]/45 border-t border-white/[0.09] flex items-center gap-4 text-[10px] font-mono-custom text-[#babeb9]">
          <span className="flex items-center gap-1">
            <kbd className="bg-[#303330] border border-white/[0.09] px-1.5 py-0.5 rounded text-[9px] text-[#babeb9]">
              ↵
            </kbd>{" "}
            select
          </span>
          <span className="flex items-center gap-1">
            <kbd className="bg-[#303330] border border-white/[0.09] px-1.5 py-0.5 rounded text-[9px] text-[#babeb9]">
              esc
            </kbd>{" "}
            close
          </span>
        </div>
      </motion.div>
    </dialog>
  );
}

// ── App ────────────────────────────────────────────────────────
function routeFromLocation() {
  if (window.location.pathname.replace(/\/$/, "") === "/resume") return "resume";
  return window.history.state?.portfolioRoute ?? "home";
}

export default function App() {
  const [route, setCurrentRoute] = useState(routeFromLocation);
  const [cmdOpen, setCmdOpen] = useState(false);

  function setRoute(page) {
    if (route === "resume") {
      window.history.pushState({ portfolioRoute: page }, "", "/");
    }
    setCurrentRoute(page);
  }

  useEffect(() => {
    const handlePopState = () => setCurrentRoute(routeFromLocation());
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
      if (e.key === "Escape") setCmdOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const renderRoute = () => {
    if (route === "home") return <Home setRoute={setRoute} />;
    if (route === "resume") return <Resume />;
    if (route === "contact")
      return <ContactPage key="contact" setRoute={setRoute} />;
    const project = DATA.projects.find((p) => p.id === route);
    if (project)
      return <CaseStudy key={route} project={project} setRoute={setRoute} />;
    return null;
  };

  return (
    <div className="min-h-screen">
      <Navbar
        route={route}
        setRoute={setRoute}
        onCmd={() => setCmdOpen(true)}
      />

      {renderRoute()}

      <AnimatePresence>
        {cmdOpen && (
          <CommandPalette
            open={cmdOpen}
            onClose={() => setCmdOpen(false)}
            setRoute={setRoute}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
