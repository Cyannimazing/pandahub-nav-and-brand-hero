"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  AlignCenter,
  CheckCircle2,
  ChevronDown,
  Columns2,
  ExternalLink,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react";
import { PAGE_TABS, VIEWPORT_MODES } from "@/content/pages.mjs";
import Header from "./Header";
import Footer from "./Footer";
import PageMotion from "./motion/PageMotion";
import HomeView from "./HomeView";
import { CityView, StateView } from "./StateCityViews";
import { AboutView, BlogHubView, BlogPostView, ContactView } from "./BlogAboutContactViews";

const T34_AUDIT = [
  {
    area: "Task 4 Priority: Brand Hero First (@56:53)",
    before: "Mockup opened on a schematic illustration instead of Panda Hub's proven live brand photo.",
    after: "HD official Panda Hub Pro + G-Wagon + cart photo renders FIRST above the fold for LCP & Google Ads conversion.",
  },
  {
    area: "Lazy Interactive Hero Tabs (@57:54)",
    before: "Heavy interactive tabs and map widgets rendered eagerly on initial page paint.",
    after: "Floating frosted tab dock mounts Before & After, Pros on Map, and Open Slots lazily ONLY when clicked.",
  },
  {
    area: "Services Dropdown Headers Only (@52:48)",
    before: "Verbose sub-descriptions ('Inside and out in 1 visit') and scattered ceramic/wax items cluttered the menu.",
    after: "Clean headers only (Full car detailing, Interior detailing, Exterior detailing) plus dedicated Add-ons.",
  },
  {
    area: "Ask Pandahub Brand Assistant (@54:05)",
    before: "'Ask a Detailer' promoted marketplace providers instead of Panda Hub's brand.",
    after: "Renamed to interactive 'Ask Pandahub' pill triggering an instant brand Q&A assistant drawer.",
  },
  {
    area: "Single Clean 'Become a pro' Link (@54:36)",
    before: "Large detailer recruitment sections competed with customer booking flows.",
    after: "One clean, balanced 'Become a pro' link in the right header zone alongside Log in and Book online.",
  },
  {
    area: "Mobile 1-Tap Services Drawer (@54:55)",
    before: "Mobile users needed 2 clicks just to view core services inside the hamburger menu.",
    after: "Opening the mobile drawer reveals all 4 core services immediately in 1 tap.",
  },
];

export default function PageSuiteShell() {
  const [activePage, setActivePage] = useState("home");
  // Default to Split Screen so the Official Brand Hero sits right beside the booking form above the fold!
  const [layoutMode, setLayoutMode] = useState("split");
  const [device, setDevice] = useState("full");
  const [auditOpen, setAuditOpen] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  const tabRailRef = useRef(null);
  const tabPillRef = useRef(null);

  const pageMeta = PAGE_TABS.find((p) => p.id === activePage) || PAGE_TABS[0];
  const vpMeta = VIEWPORT_MODES.find((v) => v.id === device) || VIEWPORT_MODES[0];

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setReadProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activePage, device, layoutMode]);

  function moveTabPill(id) {
    const rail = tabRailRef.current;
    const pill = tabPillRef.current;
    if (!rail || !pill) return;
    const el = rail.querySelector(`[data-page-tab="${id}"]`);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(pill, {
      x: el.offsetLeft,
      width: el.offsetWidth,
      height: el.offsetHeight,
      opacity: 1,
      duration: reduced ? 0 : 0.3,
      ease: "power3.out",
      overwrite: true,
    });
  }

  useLayoutEffect(() => {
    moveTabPill(activePage);
  }, [activePage]);

  useEffect(() => {
    const onResize = () => moveTabPill(activePage);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activePage]);

  function renderPage() {
    switch (activePage) {
      case "home":
        return <HomeView device={device} layout={layoutMode} />;
      case "state":
        return <StateView device={device} layout={layoutMode} />;
      case "city":
        return <CityView device={device} layout={layoutMode} />;
      case "blog":
        return <BlogHubView device={device} layout={layoutMode} />;
      case "blog-post":
        return <BlogPostView device={device} layout={layoutMode} />;
      case "about":
        return <AboutView device={device} layout={layoutMode} />;
      case "contact":
        return <ContactView device={device} layout={layoutMode} />;
      default:
        return <HomeView device={device} layout={layoutMode} />;
    }
  }

  const isFramed = device !== "full";

  return (
    <div className="min-h-screen bg-[#EEF2F7]">
      {/* PROTOTYPE SWITCHER BAR */}
      <div className="sticky top-0 z-50 border-b border-white/10 bg-[#181D27] text-white shadow-sm">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6 xl:px-0">
          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="shrink-0 font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blue100">
              Panda Hub
            </span>
            <span className="text-white/25">|</span>
            <div
              ref={tabRailRef}
              onMouseLeave={() => moveTabPill(activePage)}
              className="relative flex items-center gap-1"
            >
              <span
                ref={tabPillRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 rounded-full bg-panda-blue opacity-0 shadow-xs"
              />
              {PAGE_TABS.map((tab) => {
                const active = tab.id === activePage;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    data-page-tab={tab.id}
                    onClick={() => setActivePage(tab.id)}
                    onMouseEnter={() => moveTabPill(tab.id)}
                    className={`relative z-10 shrink-0 rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                      active ? "text-white" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Layout variation switcher"
              className="flex items-center gap-1 rounded-full border border-panda-blue/40 bg-panda-blue/15 p-1"
            >
              <button
                type="button"
                onClick={() => setLayoutMode("split")}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition ${
                  layoutMode === "split"
                    ? "bg-panda-blue text-white shadow-xs"
                    : "text-panda-blue100 hover:text-white"
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" />
                <span>Split Screen</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode("centered")}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition ${
                  layoutMode === "centered"
                    ? "bg-white text-[#181D27] shadow-xs"
                    : "text-panda-blue100 hover:text-white"
                }`}
              >
                <AlignCenter className="h-3.5 w-3.5" />
                <span>Centered</span>
              </button>
            </div>

            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1">
              {VIEWPORT_MODES.map((m) => {
                const active = m.id === device;
                const Icon =
                  m.id === "mobile" ? Smartphone : m.id === "tablet" ? Tablet : Monitor;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDevice(m.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition ${
                      active ? "bg-white text-[#181D27]" : "text-white/75 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="hidden lg:inline">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sub-bar */}
        <div className="border-t border-white/10 bg-[#1F2633]">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11.5px] sm:px-6 xl:px-0">
            <div className="flex flex-wrap items-center gap-2 text-white/80">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-panda-greenTint">
                <CheckCircle2 className="h-3.5 w-3.5" /> Brand Hero First + Updated Nav ({vpMeta.widthLabel})
              </span>
              <span className="text-white/30">|</span>
              <span>
                Tasks 3 & 4: Official Brand Hero LCP first + lazy tabs + Pramisha headers-only Services & Ask Pandahub
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setAuditOpen((p) => !p)}
                className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider text-panda-blue100 hover:text-white"
              >
                52:38 & 56:53 Audit
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${auditOpen ? "rotate-180" : ""}`} />
              </button>
              <a
                href={pageMeta.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white transition hover:bg-panda-blue"
              >
                Compare Live pandahub.com <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Collapsible Tasks 3 & 4 Audit Drawer */}
        {auditOpen && (
          <div className="border-t border-white/10 bg-[#141923]">
            <div className="mx-auto max-w-[1280px] px-4 py-4 sm:px-6 xl:px-0">
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {T34_AUDIT.map((row) => (
                  <div key={row.area} className="rounded-[12px] border border-white/10 bg-white/5 p-3">
                    <div className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blue100">
                      {row.area}
                    </div>
                    <p className="mt-1 text-[11.5px] text-rose-300">Before: {row.before}</p>
                    <p className="mt-1 text-[11.5px] text-emerald-300">Updated: {row.after}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Live Reading Progress Hairline */}
        <div className="h-[2.5px] w-full bg-white/10">
          <div
            style={{ width: `${Math.round(readProgress * 100)}%` }}
            className="h-full bg-gradient-to-r from-[#48A3FE] to-[#74BEFF] transition-[width] duration-150"
          />
        </div>
      </div>

      {/* CENTERED VIEWPORT STAGE */}
      <div className={isFramed ? "px-3 py-6 sm:px-6" : ""}>
        <div
          style={{ maxWidth: vpMeta.maxWidth }}
          className={`mx-auto bg-white transition-all duration-300 ${
            isFramed
              ? "overflow-x-clip rounded-[20px] border border-panda-line2 shadow-[0_18px_50px_rgba(17,19,23,0.14)]"
              : "w-full"
          }`}
        >
          <Header embedded viewport={device} />
          <main>
            <PageMotion key={`${activePage}-${device}-${layoutMode}`}>{renderPage()}</PageMotion>
          </main>
          <Footer viewport={device} />
        </div>
      </div>
    </div>
  );
}
