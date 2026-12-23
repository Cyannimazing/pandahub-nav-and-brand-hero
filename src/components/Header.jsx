"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Armchair,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CircleDot,
  Layers,
  MapPin,
  Menu,
  MessageSquareText,
  PlusCircle,
  Search,
  Send,
  Sparkles,
  Tag,
  User,
  X,
} from "lucide-react";
import styles from "./Header.module.css";

// Pramisha @52:48-53:47: Headers ONLY (zero verbose descriptions like "Inside and out in 1 visit") + clean Add-ons!
const CORE_SERVICES = [
  { label: "Full car detailing", href: "https://www.pandahub.com/services/mobile-car-detailing", icon: Sparkles },
  { label: "Interior detailing", href: "https://www.pandahub.com/services/interior-car-detailing", icon: Armchair },
  { label: "Exterior detailing", href: "https://www.pandahub.com/services/exterior-car-detailing", icon: CircleDot },
  { label: "Add-ons", href: "https://www.pandahub.com/services/add-ons", icon: PlusCircle, isAddon: true },
];

const PRICE_GUIDE_ITEMS = [
  { label: "Packages & upfront pricing", href: "https://www.pandahub.com/pricing", icon: Layers },
  { label: "Current promos", href: "https://www.pandahub.com/promos", icon: Tag },
  { label: "Panda One membership", href: "https://www.pandahub.com/panda-one", isPandaOne: true },
];

const LOCATION_ITEMS = [
  { label: "California (State guide)", href: "https://www.pandahub.com/state/california" },
  { label: "Los Angeles, CA", href: "https://www.pandahub.com/locations/los-angeles" },
  { label: "Austin, TX", href: "https://www.pandahub.com/locations/austin" },
  { label: "Toronto, ON", href: "https://www.pandahub.com/locations/toronto" },
  { label: "All 100+ US & Canada cities", href: "https://www.pandahub.com/locations" },
];

const SEARCH_CATALOG = [
  { label: "Full car detailing", tag: "Core service", price: "from $149", href: "https://www.pandahub.com/services/mobile-car-detailing" },
  { label: "Interior detailing", tag: "Core service", price: "from $99", href: "https://www.pandahub.com/services/interior-car-detailing" },
  { label: "Exterior detailing", tag: "Core service", price: "from $89", href: "https://www.pandahub.com/services/exterior-car-detailing" },
  { label: "Add-ons (Pet hair, odor, ceramic, engine bay)", tag: "Add-ons", price: "from $35", href: "https://www.pandahub.com/services/add-ons" },
];

const ASK_PRESETS = [
  {
    q: "Do pros bring their own water and power?",
    a: "Yes. Every Panda Hub Certified pro arrives in your driveway or workplace parking spot with onboard purified water tanks, compact power, and commercial extraction equipment.",
  },
  {
    q: "What is included in Full car detailing?",
    a: "Full car detailing combines deep cabin vacuuming, steam sanitation, stain & trim care, pH-neutral foam hand wash, wheel decontamination, and hydrophobic paint sealant in one driveway visit.",
  },
  {
    q: "How do Add-ons work by city?",
    a: "Because specialty treatments like pet hair extraction, smoke ozone, engine bay cleaning, or paint protection vary by detailer, Panda Hub matches you with certified pros offering your selected add-ons during booking.",
  },
];

export default function Header({ embedded = false, viewport = "full" }) {
  const isMob = viewport === "mobile";
  const isTab = viewport === "tablet";
  const isDesk = viewport === "desktop";
  const padClass = isMob
    ? "px-4"
    : isTab
    ? "px-6"
    : isDesk
    ? "px-10"
    : "px-5 sm:px-8 xl:px-0";

  const [showBanner, setShowBanner] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Koray @54:55: Services opens in 1 tap when opening mobile menu!
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [openMenu, setOpenMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [askOpen, setAskOpen] = useState(false);
  const [askInput, setAskInput] = useState("");
  const [askMessages, setAskMessages] = useState([
    {
      role: "assistant",
      text: "Hi! Ask Pandahub about mobile car detailing pricing, what is included, onboard water & power, or add-ons in your city.",
    },
  ]);
  const [mounted, setMounted] = useState(false);

  const headerRef = useRef(null);
  const searchInputRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleOutside(e) {
      if (!headerRef.current?.contains(e.target)) {
        setOpenMenu(null);
        setSearchOpen(false);
      }
    }
    function handleKeys(e) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setSearchOpen(false);
        setAskOpen(false);
        setMobileMenuOpen(false);
      } else if (
        e.key === "/" &&
        !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName || "")
      ) {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 40);
      }
    }
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleKeys);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleKeys);
      clearTimeout(closeTimerRef.current);
    };
  }, []);

  function openDropdown(name) {
    clearTimeout(closeTimerRef.current);
    setSearchOpen(false);
    setOpenMenu(name);
  }

  function delayedCloseDropdown() {
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setOpenMenu(null), 160);
  }

  function submitAsk(questionText) {
    const q = (questionText || askInput).trim();
    if (!q) return;
    const preset = ASK_PRESETS.find((p) => p.q.toLowerCase() === q.toLowerCase());
    const reply = preset
      ? preset.a
      : "Panda Hub Certified pros come directly to your driveway across 100+ US and Canada cities with transparent upfront pricing and zero deposit until a pro accepts. Select Full car detailing, Interior, Exterior, or Add-ons above to view instant city slots.";
    setAskMessages((prev) => [...prev, { role: "user", text: q }, { role: "assistant", text: reply }]);
    setAskInput("");
  }

  const filteredSearch = SEARCH_CATALOG.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <header
      ref={headerRef}
      className={`${embedded ? "relative z-40" : "sticky top-0 z-50"} w-full border-b border-panda-line bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled && !embedded ? "shadow-[0_6px_24px_rgba(17,19,23,0.06)]" : ""
      }`}
    >
      {/* Untouched Live pandahub.com Top App Banner (Zero redoing per Cyril) */}
      {showBanner && (
        <div className={`border-b border-panda-line ${isMob ? "bg-panda-panel" : "bg-white"}`}>
          <div className={`mx-auto flex max-w-[1280px] items-center justify-between py-2 ${padClass}`}>
            <div className={`flex flex-1 items-center gap-2.5 sm:gap-3 ${isMob ? "justify-between" : "justify-center"}`}>
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/panda-app-icon.png"
                  alt="Panda Hub App"
                  className="h-6 w-6 rounded-md object-cover shadow-sm"
                />
                <span className="text-[12.5px] font-medium text-panda-ink">Panda Hub app</span>
                {!isMob && (
                  <span className="hidden text-[12.5px] text-panda-muted sm:inline">
                    The better way to book
                  </span>
                )}
              </div>
              <a
                href="https://www.pandahub.com/app"
                target="_blank"
                rel="noopener noreferrer"
                className={`whitespace-nowrap rounded-lg px-3 py-1 text-[11.5px] font-medium text-panda-ink transition hover:bg-panda-blue50 hover:text-panda-blueInk ${
                  isMob ? "border border-panda-line2 bg-white shadow-2xs" : "bg-[#F2F5F9]"
                }`}
              >
                Get the app
              </a>
            </div>
            {!isMob && (
              <button
                type="button"
                aria-label="Dismiss app banner"
                onClick={() => setShowBanner(false)}
                className="ml-2 inline-flex h-7 w-7 items-center justify-center rounded-md text-panda-muted transition hover:bg-panda-panel hover:text-panda-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Flagship 3-Zone Pramisha & Koray Navbar (@52:38-54:46) */}
      <div className={`mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-3 ${padClass}`}>
        {/* ZONE 1 (LEFT): Official pända hub Logo + Exact Koray "Search services /" pill */}
        <div className="flex shrink-0 items-center gap-3.5">
          <a
            href="https://www.pandahub.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.02]"
            aria-label="Panda Hub Home"
          >
            <img
              src="/assets/pandahub-logo.svg"
              alt="Panda Hub"
              className={isTab ? "h-[24px] w-auto" : "h-[26px] w-auto sm:h-[28px]"}
            />
          </a>

          {!isMob && !isTab && (
            <div className="relative hidden lg:block">
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  setSearchOpen((v) => !v);
                  setTimeout(() => searchInputRef.current?.focus(), 40);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-panda-line bg-panda-panel px-3.5 py-1.5 text-[12.5px] text-panda-muted transition hover:border-panda-blue100 hover:bg-white hover:text-panda-ink"
              >
                <Search className="h-3.5 w-3.5 text-panda-muted" />
                <span>Search services</span>
                <kbd className="rounded-[5px] border border-panda-line2 bg-white px-1.5 py-0.5 font-mono text-[10px] text-panda-muted">
                  /
                </kbd>
              </button>

              {searchOpen && (
                <div className="absolute left-0 top-[calc(100%+10px)] z-50 w-[340px] rounded-[16px] border border-panda-line2 bg-white p-3 shadow-[0_18px_42px_rgba(17,19,23,0.14)]">
                  <div className="flex items-center gap-2 rounded-[10px] border border-panda-blue100 bg-panda-panel px-3 py-2">
                    <Search className="h-3.5 w-3.5 text-panda-blueInk" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search Full car detailing, Add-ons..."
                      className="w-full bg-transparent text-[13px] text-panda-ink placeholder:text-panda-muted focus:outline-none"
                    />
                  </div>
                  <div className="mt-2.5 space-y-1">
                    {filteredSearch.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-[10px] px-2.5 py-2 text-left transition hover:bg-panda-blue50"
                      >
                        <div>
                          <div className="text-[13px] font-medium text-panda-ink">{item.label}</div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-panda-muted">
                            {item.tag}
                          </div>
                        </div>
                        <span className="font-mono text-[11px] font-medium text-panda-blueInk">
                          {item.price}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ZONE 2 (CENTER): Floating Pill Rail (Services v | Price Guide v | Locations v | Ask Pandahub) */}
        <nav
          aria-label="Main navigation"
          className={
            isMob
              ? "hidden"
              : isTab
              ? "flex items-center gap-1 rounded-full border border-panda-line bg-[#F8F9FB] p-1"
              : "hidden items-center gap-1 rounded-full border border-panda-line bg-[#F8F9FB] p-1 md:flex"
          }
        >
          {/* 1. Services (Headers ONLY + Add-ons per Pramisha @52:48-53:47!) */}
          <div
            className="relative"
            onMouseEnter={() => openDropdown("Services")}
            onMouseLeave={delayedCloseDropdown}
          >
            <button
              type="button"
              aria-expanded={openMenu === "Services"}
              onClick={() => setOpenMenu((m) => (m === "Services" ? null : "Services"))}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-normal transition ${
                openMenu === "Services"
                  ? "bg-white text-panda-blueInk shadow-2xs"
                  : "text-panda-ink hover:bg-white/80"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-panda-muted transition-transform ${
                  openMenu === "Services" ? "rotate-180 text-panda-blueInk" : ""
                }`}
              />
            </button>

            <div
              className={`${styles.dropdown} w-[430px] ${
                openMenu === "Services" ? styles.dropdownOpen : ""
              }`}
            >
              <div className="grid grid-cols-12 gap-3.5">
                <div className="col-span-7">
                  <p className="mb-2 px-2 font-mono text-[10px] font-medium uppercase tracking-wider text-panda-muted">
                    Services (Headers only)
                  </p>
                  <div className="flex flex-col gap-1">
                    {CORE_SERVICES.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center justify-between rounded-[10px] px-2.5 py-2.5 text-[13.5px] font-medium transition ${
                            item.isAddon
                              ? "border border-panda-blue100 bg-panda-blue50/70 text-panda-blueInk hover:bg-panda-blue50"
                              : "text-panda-ink hover:bg-panda-panel hover:text-panda-blueInk"
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            <Icon className="h-4 w-4 text-panda-blueInk" strokeWidth={1.8} />
                            <span>{item.label}</span>
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-panda-muted" />
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Koray @53:51 Dynamic City Conversion Card */}
                <div className="col-span-5 flex flex-col justify-between rounded-[14px] bg-[#1667C2] p-3.5 text-white">
                  <div>
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-panda-blue100">
                      Now in your city
                    </span>
                    <p className="mt-1.5 text-[13px] font-medium leading-snug">
                      Same-day slots in Austin & Toronto
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-panda-blue50/90">
                      Avg arrival under 3 h. Free travel inside 25 miles.
                    </p>
                  </div>
                  <a
                    href="https://www.pandahub.com/book"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center justify-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-medium text-[#1667C2] transition hover:bg-panda-blue50"
                  >
                    See open slots <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Price Guide Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => openDropdown("PriceGuide")}
            onMouseLeave={delayedCloseDropdown}
          >
            <button
              type="button"
              aria-expanded={openMenu === "PriceGuide"}
              onClick={() => setOpenMenu((m) => (m === "PriceGuide" ? null : "PriceGuide"))}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-normal transition ${
                openMenu === "PriceGuide"
                  ? "bg-white text-panda-blueInk shadow-2xs"
                  : "text-panda-ink hover:bg-white/80"
              }`}
            >
              <span>Price Guide</span>
              <ChevronDown className="h-3.5 w-3.5 text-panda-muted" />
            </button>
            <div
              className={`${styles.dropdown} w-[235px] ${
                openMenu === "PriceGuide" ? styles.dropdownOpen : ""
              }`}
            >
              <div className="flex flex-col gap-1">
                {PRICE_GUIDE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.dropItem}
                    >
                      {item.isPandaOne ? (
                        <span className="inline-flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-panda-ink font-mono text-[11px] font-bold text-white">
                          1
                        </span>
                      ) : (
                        <Icon strokeWidth={1.7} />
                      )}
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3. Locations Dropdown (hidden on compact tablet so nav never crowds!) */}
          {!isTab && (
            <div
              className="relative"
              onMouseEnter={() => openDropdown("Locations")}
              onMouseLeave={delayedCloseDropdown}
            >
              <button
                type="button"
                aria-expanded={openMenu === "Locations"}
                onClick={() => setOpenMenu((m) => (m === "Locations" ? null : "Locations"))}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-normal transition ${
                  openMenu === "Locations"
                    ? "bg-white text-panda-blueInk shadow-2xs"
                    : "text-panda-ink hover:bg-white/80"
                }`}
              >
                <span>Locations</span>
                <ChevronDown className="h-3.5 w-3.5 text-panda-muted" />
              </button>
              <div
                className={`${styles.dropdown} w-[240px] ${
                  openMenu === "Locations" ? styles.dropdownOpen : ""
                }`}
              >
                <div className="flex flex-col gap-1">
                  {LOCATION_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.dropItem}
                    >
                      <MapPin strokeWidth={1.7} />
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. Ask Pandahub Interactive Brand Assistant Pill (@54:05 Koray) */}
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              setAskOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-panda-blue100 bg-panda-blue50 px-3.5 py-1.5 text-[13px] font-medium text-panda-blueInk transition hover:bg-[#DCEEFF]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-panda-blue" />
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ask Pandahub</span>
          </button>
        </nav>

        {/* ZONE 3 (RIGHT): Single Clean "Become a pro" | Divider | Log in | Book online -> */}
        <div
          className={
            isMob
              ? "hidden"
              : isTab
              ? "flex shrink-0 items-center gap-2.5"
              : "hidden shrink-0 items-center gap-3.5 md:flex"
          }
        >
          <a
            href="https://www.pandahub.com/become-a-detailer"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium text-panda-ink2 transition hover:bg-panda-panel hover:text-panda-ink"
          >
            Become a pro
          </a>

          <span className="h-5 w-px bg-panda-line" aria-hidden="true" />

          {!isTab && (
            <a
              href="https://www.pandahub.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium text-panda-ink transition hover:bg-panda-panel"
            >
              <User className="h-3.5 w-3.5 text-panda-ink2" />
              <span>Log in</span>
            </a>
          )}

          <a
            href="https://www.pandahub.com/book"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-panda-blue px-4 py-2 text-[13px] font-medium text-white shadow-xs transition hover:bg-[#3594F5]"
          >
            <span>Book online</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Open navigation"
          aria-expanded={mobileMenuOpen}
          onClick={() => {
            setMobileServicesOpen(true);
            setMobileMenuOpen(true);
          }}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg text-panda-ink transition hover:bg-panda-panel ${
            isMob ? "flex" : "md:hidden"
          }`}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Portaled Interactive "Ask Pandahub" Assistant Drawer (@54:05 Koray) */}
      {mounted &&
        askOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Ask Pandahub"
            className="animate-backdrop fixed inset-0 z-[110] flex justify-end bg-black/40 p-3 backdrop-blur-[2px]"
            onClick={() => setAskOpen(false)}
          >
            <div
              className={`${styles.sheetPanel} flex h-full w-full max-w-[400px] flex-col rounded-2xl border border-panda-line bg-white p-5 shadow-2xl`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-panda-line pb-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-panda-blue50 text-panda-blueInk">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[15px] font-medium text-panda-ink">Ask Pandahub</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-panda-green">
                      Brand assistant • Instant answers
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close Ask Pandahub"
                  onClick={() => setAskOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-panda-line text-panda-ink hover:bg-panda-panel"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
                {askMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`rounded-[14px] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      msg.role === "user"
                        ? "ml-8 bg-[#181D27] text-white"
                        : "mr-4 border border-panda-line bg-panda-panel text-panda-ink2"
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}

                <div className="pt-2">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-panda-muted">
                    Quick questions
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ASK_PRESETS.map((p) => (
                      <button
                        key={p.q}
                        type="button"
                        onClick={() => submitAsk(p.q)}
                        className="rounded-full border border-panda-blue100 bg-panda-blue50 px-3 py-1.5 text-left text-[11.5px] font-medium text-panda-blueInk transition hover:bg-[#DCEEFF]"
                      >
                        {p.q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitAsk();
                }}
                className="mt-4 flex items-center gap-2 border-t border-panda-line pt-4"
              >
                <input
                  type="text"
                  value={askInput}
                  onChange={(e) => setAskInput(e.target.value)}
                  placeholder="Ask about pricing, add-ons, or availability..."
                  className="flex-1 rounded-[10px] border border-panda-line bg-panda-panel px-3 py-2.5 text-[13px] text-panda-ink focus:border-panda-blue focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send question"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-panda-blue text-white transition hover:bg-[#3594F5]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>,
          document.body
        )}

      {/* Portaled Mobile 1-Tap Services Drawer (@54:55 Koray) */}
      {mounted &&
        mobileMenuOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className={`animate-backdrop fixed inset-0 z-[100] flex justify-end bg-black/45 p-3 backdrop-blur-[2px] ${
              isMob ? "" : "md:hidden"
            }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <div
              className={`${styles.sheetPanel} flex h-full w-full max-w-[360px] flex-col rounded-2xl border border-panda-line bg-white p-6 shadow-2xl`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-5">
                <img src="/assets/pandahub-logo.svg" alt="Panda Hub" className="h-[26px] w-auto" />
                <button
                  type="button"
                  aria-label="Close navigation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-panda-line text-panda-ink hover:bg-panda-panel"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col divide-y divide-panda-line overflow-y-auto">
                {/* Services expanded directly on 1st tap per Koray @54:55 */}
                <div className="pb-3">
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    className="flex min-h-[46px] w-full items-center justify-between text-left text-[15px] font-medium text-panda-ink"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`h-4 w-4 text-panda-muted transition-transform ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="mt-1 flex flex-col gap-1.5">
                      {CORE_SERVICES.map((svc) => (
                        <a
                          key={svc.label}
                          href={svc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex min-h-[42px] items-center justify-between rounded-[10px] border px-3 text-[14px] font-medium ${
                            svc.isAddon
                              ? "border-panda-blue100 bg-panda-blue50 text-panda-blueInk"
                              : "border-panda-line bg-panda-panel text-panda-ink"
                          }`}
                        >
                          <span>{svc.label}</span>
                          <ArrowRight className="h-4 w-4 opacity-70" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  href="https://www.pandahub.com/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[50px] items-center justify-between text-[15px] font-medium text-panda-ink"
                >
                  <span>Price Guide</span>
                  <ArrowUpRight className="h-4 w-4 text-panda-muted" />
                </a>

                <a
                  href="https://www.pandahub.com/locations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[50px] items-center justify-between text-[15px] font-medium text-panda-ink"
                >
                  <span>Locations</span>
                  <ArrowUpRight className="h-4 w-4 text-panda-muted" />
                </a>

                <div className="py-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAskOpen(true);
                    }}
                    className="flex w-full items-center justify-between rounded-[12px] border border-panda-blue100 bg-panda-blue50 px-3.5 py-3 text-[14px] font-medium text-panda-blueInk"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageSquareText className="h-4 w-4" />
                      Ask Pandahub
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <a
                  href="https://www.pandahub.com/become-a-detailer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[50px] items-center justify-between text-[15px] font-medium text-panda-ink2"
                >
                  <span>Become a pro</span>
                  <ArrowUpRight className="h-4 w-4 text-panda-muted" />
                </a>
              </nav>

              <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-panda-line pt-4">
                <a
                  href="https://www.pandahub.com/book"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-panda-blue px-4 text-[14px] font-medium text-white"
                >
                  Book online
                </a>
                <a
                  href="https://www.pandahub.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-panda-line2 bg-white px-4 text-[14px] font-medium text-panda-ink"
                >
                  <User className="h-4 w-4" />
                  <span>Log in</span>
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
