"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Info,
  MapPin,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { HOME_DATA } from "@/content/pages.mjs";
import ArrowSparkline from "./ArrowSparkline";
import CustomSelect from "./CustomSelect";
import MirageChipRow from "./MirageChipRow";

const QUICK_SERVICES = [
  { id: "full", label: "Full car detailing", price: 149 },
  { id: "interior", label: "Interior detailing", price: 99 },
  { id: "exterior", label: "Exterior detailing", price: 89 },
  { id: "addons", label: "Add-ons", price: 45, isAddon: true },
];

const PRESS_LOGOS = ["Forbes", "Business Insider", "MotorTrend", "Yahoo Finance", "CNN", "CBC"];

export default function HomeView({ device = "full", layout = "split" }) {
  const isMob = device === "mobile";
  const isTab = device === "tablet";
  const isDesk = device === "desktop";
  const isCent = layout === "centered";
  const padClass = isMob ? "px-4" : isTab ? "px-6" : isDesk ? "px-10" : "px-5 sm:px-8 xl:px-0";

  const [service, setService] = useState("Full car detailing");
  const [city, setCity] = useState("Austin, TX");
  const [date, setDate] = useState("Today");
  const [vehicle, setVehicle] = useState("sedan");
  // Task 4 Priority (@56:53): Official Brand Hero loads FIRST by default; interactive tabs mount lazily ONLY when clicked!
  const [visualTab, setVisualTab] = useState("brand-hero");
  const [hydratedTabs, setHydratedTabs] = useState({ "brand-hero": true });
  const [activeKpi, setActiveKpi] = useState(null);
  const [eeatExpanded, setEeatExpanded] = useState(false);
  const [eeatTab, setEeatTab] = useState("pricing");
  const [svcFilter, setSvcFilter] = useState("All");
  const [selectedToast, setSelectedToast] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const estimatorRef = useRef(null);
  const eeatWrapRef = useRef(null);
  const eeatInnerRef = useRef(null);

  const vehObj = HOME_DATA.vehicles.find((v) => v.id === vehicle) || HOME_DATA.vehicles[0];
  const quickMatch = QUICK_SERVICES.find((s) => s.label === service);
  const catalogMatch = HOME_DATA.servicesCatalog.find((s) => s.name === service);
  const basePrice = quickMatch
    ? quickMatch.price
    : catalogMatch
    ? parseInt(catalogMatch.price.replace(/[^0-9]/g, ""), 10)
    : 149;
  const estPrice = Math.round(basePrice * vehObj.mult);
  const serviceOptions = Array.from(
    new Set([
      "Full car detailing",
      "Interior detailing",
      "Exterior detailing",
      "Add-ons",
      ...(catalogMatch ? [catalogMatch.name] : []),
    ])
  );

  function activateHeroTab(tabId) {
    setHydratedTabs((prev) => ({ ...prev, [tabId]: true }));
    setVisualTab(tabId);
  }

  // True GSAP liquid height tween for Read More / Show Less
  useEffect(() => {
    const wrap = eeatWrapRef.current;
    const inner = eeatInnerRef.current;
    if (!wrap || !inner) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const collapsedH = 72;
    const targetH = eeatExpanded ? inner.scrollHeight : Math.min(collapsedH, inner.scrollHeight);
    gsap.to(wrap, {
      height: targetH,
      duration: reduced ? 0 : 0.42,
      ease: "power3.inOut",
      overwrite: true,
    });
  }, [eeatExpanded, eeatTab]);

  function handleSelectCatalogService(item) {
    setService(item.name);
    setSelectedToast(`Loaded ${item.name} (${item.price}) into your booking estimator`);
    estimatorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => setSelectedToast(""), 3500);
  }

  const activeChunk = HOME_DATA.eeatChunks.find((c) => c.id === eeatTab) || HOME_DATA.eeatChunks[0];
  const filteredServices =
    svcFilter === "All"
      ? HOME_DATA.servicesCatalog
      : HOME_DATA.servicesCatalog.filter((s) => s.cat === svcFilter);

  const heroTabs = isMob
    ? [
        ["brand-hero", "Our Pro"],
        ["before-after", "Before & After"],
        ["pros-map", "Map"],
      ]
    : [
        ["brand-hero", "Our Pro"],
        ["before-after", "Before & After"],
        ["pros-map", "Pros on Map"],
        ["open-slots", "Open Slots"],
      ];

  return (
    <div className="bg-white">
      {/* TASK 4 PRIORITY (@56:53): BRAND HERO FIRST ABOVE THE FOLD + LAZY INTERACTIVE TABS */}
      <section className={isMob ? "py-6" : isCent ? "py-10 lg:py-12" : "py-9 lg:py-11"}>
        <div className={`mx-auto max-w-[1280px] ${padClass}`}>
          <div
            className={`grid gap-7 lg:gap-8 ${
              isCent || isMob || isTab ? "grid-cols-1" : "grid-cols-12 items-stretch"
            }`}
          >
            {/* LEFT / CENTERED TOP: Headline + Clean Pramisha Core Services Estimator */}
            <div
              className={`flex flex-col justify-between gap-5 ${
                isCent ? "mx-auto w-full max-w-[920px]" : isMob || isTab ? "" : "col-span-7"
              }`}
            >
              <div data-hero-copy className={isCent ? "text-center" : ""}>
                {isMob ? (
                  <MirageChipRow bg="white" trackClassName="gap-2">
                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-panda-amber50 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-amberInk">
                      <Star className="h-3 w-3 fill-current" /> 4.9 from 12,400 verified jobs
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-panda-greenTint px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-green">
                      <ShieldCheck className="h-3.5 w-3.5" /> Panda Hub Certified Pros
                    </span>
                  </MirageChipRow>
                ) : (
                  <div className={`flex flex-wrap items-center gap-2 ${isCent ? "justify-center" : ""}`}>
                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-panda-amber50 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-amberInk">
                      <Star className="h-3 w-3 fill-current" /> 4.9 from 12,400 verified jobs
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-panda-greenTint px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-green">
                      <ShieldCheck className="h-3.5 w-3.5" /> Panda Hub Certified Pros
                    </span>
                  </div>
                )}

                <h1
                  className={`mt-3 font-normal tracking-[-0.02em] text-panda-ink ${
                    isMob ? "text-[30px] leading-[1.16]" : "text-[42px] lg:text-[48px] leading-[1.12]"
                  } ${isCent ? "mx-auto max-w-[760px]" : ""}`}
                >
                  Book Mobile Car Detailing Near You
                </h1>

                <p
                  className={`mt-2.5 max-w-[600px] font-light leading-[1.58] text-panda-ink2 ${
                    isMob ? "text-[15px]" : "text-[17px]"
                  } ${isCent ? "mx-auto" : ""}`}
                >
                  A Panda Hub Certified pro comes to your driveway with water and power. Compare
                  transparent upfront prices and book in 2 minutes.
                </p>

                {/* Streamlined Booking Estimator aligned with Pramisha's 4 core items */}
                <div
                  ref={estimatorRef}
                  className="mt-5 rounded-[18px] border border-panda-line bg-white p-4 sm:p-5 text-left shadow-[0_10px_28px_rgba(17,19,23,0.06)]"
                >
                  {selectedToast && (
                    <div className="mb-3 flex items-center gap-1.5 rounded-[10px] border border-panda-blue100 bg-panda-blue50 px-3 py-2 text-[12px] font-medium text-panda-blueInk">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      {selectedToast}
                    </div>
                  )}

                  {/* Core Service Pills (Headers Only + Add-ons matching Pramisha @52:48!) */}
                  {isMob ? (
                    <MirageChipRow bg="white" trackClassName="gap-2">
                      {QUICK_SERVICES.map((item) => {
                        const active = service === item.label;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setService(item.label)}
                            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition ${
                              active
                                ? "border-[#181D27] bg-[#181D27] text-white shadow-xs"
                                : "border-panda-line bg-panda-panel text-panda-ink hover:border-panda-blue100 hover:bg-panda-blue50"
                            }`}
                          >
                            {item.isAddon ? (
                              <PlusCircle className={`h-3.5 w-3.5 ${active ? "text-panda-blue" : "text-panda-blueInk"}`} />
                            ) : (
                              <Sparkles className={`h-3.5 w-3.5 ${active ? "text-panda-blue" : "text-panda-blueInk"}`} />
                            )}
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </MirageChipRow>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      {QUICK_SERVICES.map((item) => {
                        const active = service === item.label;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setService(item.label)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition ${
                              active
                                ? "border-[#181D27] bg-[#181D27] text-white shadow-xs"
                                : "border-panda-line bg-panda-panel text-panda-ink hover:border-panda-blue100 hover:bg-panda-blue50"
                            }`}
                          >
                            {item.isAddon ? (
                              <PlusCircle className={`h-3.5 w-3.5 ${active ? "text-panda-blue" : "text-panda-blueInk"}`} />
                            ) : (
                              <Sparkles className={`h-3.5 w-3.5 ${active ? "text-panda-blue" : "text-panda-blueInk"}`} />
                            )}
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Service / City / Date Inputs */}
                  <div className={`mt-3 grid gap-2.5 ${isMob ? "grid-cols-1" : "grid-cols-3"}`}>
                    <CustomSelect
                      label="Service"
                      value={service}
                      options={serviceOptions}
                      onChange={setService}
                    />

                    <label className="rounded-[10px] border border-panda-line bg-panda-panel px-3 py-2 transition focus-within:border-panda-blue focus-within:bg-white focus-within:ring-2 focus-within:ring-panda-blue100">
                      <span className="block font-mono text-[10px] font-medium uppercase tracking-wider text-panda-muted">
                        City or ZIP
                      </span>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="mt-0.5 w-full bg-transparent text-[13.5px] font-medium text-panda-ink focus:outline-none"
                      />
                    </label>

                    <CustomSelect
                      label="Date"
                      value={date}
                      options={["Today", "Tomorrow", "This weekend"]}
                      onChange={setDate}
                    />
                  </div>

                  {/* Vehicle Selector */}
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-muted">
                      Vehicle
                    </span>
                    {HOME_DATA.vehicles.map((v) => {
                      const active = v.id === vehicle;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setVehicle(v.id)}
                          className={`rounded-full px-3 py-1 text-[12px] font-medium transition ${
                            active
                              ? "bg-[#181D27] text-white"
                              : "border border-panda-line bg-panda-panel text-panda-ink2 hover:border-panda-blue"
                          }`}
                        >
                          {v.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Estimate Dark CTA Bar */}
                  <div
                    className={`mt-3.5 flex justify-between gap-3 rounded-[14px] bg-[#181D27] px-4 py-3.5 text-white ${
                      isMob ? "flex-col items-stretch" : "flex-col sm:flex-row sm:items-center"
                    }`}
                  >
                    <div>
                      <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blue100">
                        Your upfront estimate
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
                        <span className="text-[24px] font-medium leading-none">from ${estPrice}</span>
                        <span className="text-[12.5px] text-white/75">
                          {service} ({vehObj.label}) | 312 certified pros
                        </span>
                      </div>
                    </div>
                    <a
                      href="https://www.pandahub.com/book"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-panda-blue px-5 py-2.5 text-[14px] font-medium text-white shadow-sm transition hover:bg-[#3695F5]"
                    >
                      See detailers <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Clean Trust Strip */}
              {isMob ? (
                <MirageChipRow bg="white" trackClassName="gap-2 text-[12px] text-panda-ink2">
                  {[
                    "No deposit until a pro accepts",
                    "Free travel inside 25 miles",
                    "Rebook within 48 hours",
                  ].map((item) => (
                    <span
                      key={item}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-panda-line bg-panda-panel px-3 py-1"
                    >
                      <Check className="h-3.5 w-3.5 text-panda-green" /> {item}
                    </span>
                  ))}
                </MirageChipRow>
              ) : (
                <div
                  className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-panda-ink2 ${
                    isCent ? "justify-center" : ""
                  }`}
                >
                  {[
                    "No deposit until a pro accepts",
                    "Free travel inside 25 miles",
                    "Rebook within 48 hours",
                  ].map((item) => (
                    <span key={item} className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap">
                      <Check className="h-3.5 w-3.5 text-panda-green" /> {item}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT / CENTERED STAR: FULL-HEIGHT OFFICIAL BRAND HERO STAGE + FLOATING FROSTED LAZY TAB DOCK (@56:53) */}
            <div
              data-hero-card
              className={`flex flex-col ${
                isCent ? "mx-auto w-full max-w-[980px]" : isMob || isTab ? "" : "col-span-5"
              }`}
            >
              <div
                data-hero-image
                className={`relative flex-1 overflow-hidden rounded-[22px] border border-panda-line bg-[#181D27] shadow-[0_14px_38px_rgba(17,19,23,0.10)] ${
                  isMob ? "min-h-[300px]" : isTab ? "min-h-[420px]" : isCent ? "min-h-[440px]" : "min-h-[470px]"
                }`}
              >
                {/* DEFAULT TAB 1: OFFICIAL BRAND HERO PHOTO FIRST (Instant LCP, zero JS overhead!) */}
                {visualTab === "brand-hero" && (
                  <img
                    src="/images/brand-hero-hd.jpg"
                    alt="Official Panda Hub Certified mobile detailing pro beside a black Mercedes G-Wagon and detailing cart"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                )}

                {/* LAZY TAB 2: BEFORE & AFTER (Mounted ONLY after click per Koray @57:54!) */}
                {visualTab === "before-after" && hydratedTabs["before-after"] && (
                  <div className="absolute inset-0">
                    <img
                      src="/images/hero-detailing.jpg"
                      alt="Driveway before and after car detailing result"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-4 bottom-[74px] rounded-[14px] border border-white/25 bg-[#181D27]/88 p-3.5 text-white backdrop-blur-md">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-panda-blue100">
                        <span>Live Service Timeline</span>
                        <span>3 h full driveway detail</span>
                      </div>
                      <div className="mt-2 grid grid-cols-4 gap-1.5">
                        {[
                          ["0:00", "Setup", true],
                          ["0:45", "Seats", false],
                          ["1:30", "Carpets", false],
                          ["2:40", "Glass", false],
                        ].map(([t, l, act]) => (
                          <div
                            key={t}
                            className={`rounded-[8px] px-2 py-1.5 ${
                              act ? "bg-panda-blue text-white" : "bg-white/10 text-white/90"
                            }`}
                          >
                            <div className="font-mono text-[9.5px] opacity-80">{t}</div>
                            <div className="text-[11.5px] font-medium">{l}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* LAZY TAB 3: PROS ON MAP (Mounted ONLY after click!) */}
                {visualTab === "pros-map" && hydratedTabs["pros-map"] && (
                  <div className="absolute inset-0">
                    <img
                      src="/images/ceramic-macro.jpg"
                      alt="Certified Panda Hub pros active near your city"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-4 bottom-[74px] rounded-[14px] border border-white/25 bg-[#181D27]/88 p-3.5 text-white backdrop-blur-md">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-panda-blue100">
                            Active Nearby in {city}
                          </div>
                          <div className="mt-0.5 text-[14px] font-medium">
                            14 Panda Hub Certified pros online now
                          </div>
                        </div>
                        <span className="rounded-full bg-panda-green px-2.5 py-1 font-mono text-[10px] font-medium uppercase text-white">
                          25 mi free
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* LAZY TAB 4: OPEN SLOTS (Mounted ONLY after click!) */}
                {visualTab === "open-slots" && hydratedTabs["open-slots"] && (
                  <div className="absolute inset-0">
                    <img
                      src="/images/brand-hero-hd.jpg"
                      alt="Open driveway slots today"
                      className="h-full w-full object-cover brightness-[0.82]"
                    />
                    <div className="absolute inset-x-4 bottom-[74px] rounded-[14px] border border-white/25 bg-white/95 p-3.5 text-panda-ink shadow-lg backdrop-blur-md">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="text-[13px] font-semibold text-panda-ink">
                            Marco R. | Panda Hub Certified
                          </div>
                          <div className="text-[11.5px] text-panda-muted">
                            4.9 rating (412 verified driveway reviews)
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[14px] font-semibold text-panda-blueInk">from ${estPrice}</div>
                          <div className="font-mono text-[10px] font-medium uppercase text-panda-green">
                            Today 2:00 PM
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Subtle Bottom Editorial Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[#181D27]/80 via-[#181D27]/30 to-transparent"
                />

                {/* Top-Left Subtle Verified Badge */}
                <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/94 px-3 py-1.5 text-[11.5px] font-medium text-panda-ink shadow-sm backdrop-blur">
                  <ShieldCheck className="h-3.5 w-3.5 text-panda-blue" />
                  <span>
                    {visualTab === "brand-hero"
                      ? isMob
                        ? "4.9 ★ · 12,400+ driveways"
                        : "Official Panda Hub Pro  |  Water & power onboard"
                      : "Lazy-loaded tab  |  Brand Hero renders first for LCP"}
                  </span>
                </div>

                {/* Floating Frosted Glass Tab Dock: [Our Pro] (Default Active) | Before & After | Pros on Map | Open Slots */}
                <div className="absolute inset-x-3.5 bottom-3.5 rounded-[14px] border border-white/70 bg-white/95 p-1.5 shadow-[0_8px_24px_rgba(17,19,23,0.18)] backdrop-blur-md">
                  <div className={`grid gap-1 ${isMob ? "grid-cols-3" : "grid-cols-4"}`}>
                    {heroTabs.map(([id, label]) => {
                      const active = visualTab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => activateHeroTab(id)}
                          className={`rounded-[10px] px-2 py-2 text-center text-[11.5px] font-medium transition ${
                            active
                              ? "bg-panda-blue text-white shadow-xs"
                              : "text-panda-ink2 hover:bg-panda-panel hover:text-panda-ink"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* LIVE PANDAHUB.COM "FEATURED ON" PRESS PROOF BAR (Directly below hero!) */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-panda-line bg-[#F8F9FB] px-5 py-3.5">
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-widest text-panda-muted">
              Featured on
            </span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {PRESS_LOGOS.map((name) => (
                <span key={name} className="text-[13.5px] font-semibold tracking-tight text-panda-muted">
                  {name}
                </span>
              ))}
            </div>
          </div>

          {/* 4-CARD ICON-ANCHORED INTERACTIVE KPI BAR */}
          <div
            data-reveal-grid
            className={`mt-6 grid gap-3.5 ${isMob ? "grid-cols-1" : isTab ? "grid-cols-2" : "grid-cols-4"}`}
          >
            {HOME_DATA.kpis.map((kpi, idx) => {
              const isOpen = activeKpi === kpi.id;
              const KpiIcon = [CheckCircle2, ShieldCheck, MapPin, Clock][idx % 4];
              const alignRight = !isMob && (idx === 3 || (isTab && idx % 2 === 1));
              return (
                <div
                  key={kpi.id}
                  className={`relative rounded-[14px] border p-4 text-left transition ${
                    isOpen
                      ? "border-panda-blue bg-panda-blue50/70 shadow-sm"
                      : "border-panda-line bg-white hover:border-panda-blue100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-wider text-panda-blueInk">
                      <KpiIcon className="h-3.5 w-3.5 shrink-0" />
                      {kpi.label}
                    </span>

                    <div
                      className="relative"
                      onMouseEnter={() => !isMob && setActiveKpi(kpi.id)}
                      onMouseLeave={() => !isMob && setActiveKpi(null)}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setActiveKpi(isOpen ? null : kpi.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] transition ${
                          isOpen
                            ? "bg-panda-blue text-white"
                            : "text-panda-muted hover:bg-panda-blue50 hover:text-panda-blueInk"
                        }`}
                      >
                        Timeline <Info className="h-3 w-3" />
                      </button>

                      {isOpen && (
                        <div
                          className={`animate-tooltip absolute top-[calc(100%+10px)] z-40 w-[290px] sm:w-[310px] rounded-[14px] border border-panda-line2 bg-white p-4 shadow-[0_14px_34px_rgba(17,19,23,0.16)] ${
                            isMob || alignRight ? "right-0" : "right-0 md:-right-2"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -top-[6px] right-4 h-3 w-3 rotate-45 border-l border-t border-panda-line2 bg-white"
                          />
                          <div className="text-[13px] font-medium text-panda-ink">{kpi.trendTitle}</div>
                          <p className="mt-1 text-[11.5px] leading-[1.45] text-panda-muted">{kpi.trendNote}</p>
                          <ArrowSparkline className="mt-2.5 h-11 w-full" />
                          <div className="mt-1.5 flex items-center justify-between border-t border-panda-line pt-2 font-mono text-[10px] text-panda-ink2">
                            {kpi.points.map((pt) => (
                              <span key={pt.year}>{pt.year}</span>
                            ))}
                          </div>
                          <div className="mt-1.5 font-mono text-[10.5px] font-medium text-panda-green">
                            {kpi.delta}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-1.5 text-[28px] font-light leading-tight text-panda-ink">{kpi.value}</div>
                  <div className="mt-0.5 text-[12px] text-panda-muted">{kpi.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHUNKED EXPANDABLE E-E-A-T OVERVIEW */}
      <section className="border-y border-panda-line bg-panda-panel py-8">
        <div className={`mx-auto max-w-[1280px] ${padClass}`}>
          <div className="rounded-[16px] border border-panda-line bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[18px] font-medium text-panda-ink">
                How Panda Hub Vetted Pricing & Mobile Coverage Work
              </h2>
              {eeatExpanded && (
                <MirageChipRow bg="white" trackClassName="gap-1.5">
                  {HOME_DATA.eeatChunks.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setEeatTab(ch.id)}
                      className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-medium transition ${
                        eeatTab === ch.id
                          ? "bg-[#181D27] text-white"
                          : "border border-panda-line bg-panda-panel text-panda-ink2 hover:border-panda-blue"
                      }`}
                    >
                      {ch.label}
                    </button>
                  ))}
                </MirageChipRow>
              )}
            </div>

            <div
              ref={eeatWrapRef}
              style={{ height: 72 }}
              className={`mt-3 overflow-hidden ${!eeatExpanded ? "read-more-fade-mask" : ""}`}
            >
              <div ref={eeatInnerRef} className="space-y-3">
                <p className="text-justify text-[14px] leading-[1.68] text-panda-ink2">{activeChunk.body}</p>
                {activeChunk.more && (
                  <p className="text-justify text-[14px] leading-[1.68] text-panda-ink2">{activeChunk.more}</p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setEeatExpanded((prev) => !prev)}
              className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-panda-blueInk transition hover:text-panda-blue"
            >
              {eeatExpanded ? "Show less" : "Read more"}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${eeatExpanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* SERVICES CATALOG + 1-OPEN-STATE FAQ */}
      <section className="py-10">
        <div className={`mx-auto max-w-[1280px] ${padClass}`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-panda-blueInk">
                SERVICES CATALOG
              </span>
              <h2 data-mask-heading className="mt-1 text-[26px] font-normal text-panda-ink">
                Every Car Detailing Service in One Place
              </h2>
            </div>

            <MirageChipRow bg="white" trackClassName="gap-1.5">
              {["All", "Detailing", "Interior", "Protection", "Specialty"].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setSvcFilter(f)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition ${
                    svcFilter === f
                      ? "bg-[#181D27] text-white"
                      : "border border-panda-line bg-panda-panel text-panda-ink2 hover:border-panda-blue"
                  }`}
                >
                  {f}
                </button>
              ))}
            </MirageChipRow>
          </div>

          <div
            data-reveal-grid
            className={`mt-5 grid gap-4 ${isMob ? "grid-cols-1" : isTab ? "grid-cols-2" : "grid-cols-3"}`}
          >
            {filteredServices.map((item) => {
              const isSelected = service === item.name;
              return (
                <div
                  key={item.name}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectCatalogService(item)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectCatalogService(item);
                    }
                  }}
                  className={`card-lift group flex cursor-pointer flex-col justify-between rounded-[16px] border bg-white p-5 text-left transition ${
                    isSelected ? "border-panda-blue ring-2 ring-panda-blue100" : "border-panda-line"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-panda-blue50 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                        {item.cat}
                      </span>
                      <span className="font-mono text-[11px] text-panda-muted">{item.duration}</span>
                    </div>
                    <h3 className="mt-3 text-[16px] font-medium text-panda-ink transition group-hover:text-panda-blueInk">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-justify text-[13px] leading-[1.6] text-panda-ink2">{item.desc}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-panda-line pt-3">
                    <div>
                      <span className="text-[18px] font-medium text-panda-ink">{item.price}</span>
                      <span className="ml-1.5 text-[11.5px] text-panda-muted">
                        | {item.pros} certified pros
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-panda-blue50 px-3 py-1 text-[12px] font-medium text-panda-blueInk transition group-hover:bg-panda-blue group-hover:text-white">
                      <Zap className="h-3.5 w-3.5" /> {isSelected ? "Selected" : "Book"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 1-Open-State Smooth FAQ Accordion */}
          <div className="mt-12">
            <h2 className="text-[26px] font-normal text-panda-ink">Frequently Asked Questions</h2>
            <div className="mt-4 space-y-2.5">
              {HOME_DATA.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-[14px] border bg-white transition-colors ${
                      isOpen ? "border-panda-blue shadow-xs" : "border-panda-line"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-[15px] font-medium text-panda-ink">{faq.q}</span>
                      <span className="font-mono text-[18px] text-panda-blueInk">{isOpen ? "-" : "+"}</span>
                    </button>
                    <div className="faq-body-grid" data-open={isOpen ? "true" : "false"}>
                      <div className="faq-body-inner">
                        <p className="px-5 pb-5 text-justify text-[14px] leading-[1.68] text-panda-ink2">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
