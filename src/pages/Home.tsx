import { useEffect, useMemo, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Coins,
  Copy,
  Gift,
  HelpCircle,
  Share2,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap,
} from "lucide-react";
import PrecheckWidget from "@/components/subsidy/PrecheckWidget";
import {
  CampaignLang,
  SUBSIDY_CAMPAIGN_COPY,
} from "@/locales/subsidyCampaign";

function LineIconSmall({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2C6.48 2 2 5.83 2 10.5c0 4.07 3.53 7.48 8.3 8.33.32.07.76.22.87.5.1.25.07.65.03.91l-.14.85c-.04.25-.2.97.85.53s5.65-3.33 7.71-5.7C21.53 13.78 22 12.2 22 10.5 22 5.83 17.52 2 12 2z" />
    </svg>
  );
}

export default function Home() {
  const { i18n } = useTranslation();
  const location = useLocation();

  const lang: CampaignLang = useMemo(() => {
    const code = (i18n.language || "th").split("-")[0];
    if (code === "en" || code === "zh" || code === "th") return code;
    return "th";
  }, [i18n.language]);

  const copy = SUBSIDY_CAMPAIGN_COPY[lang];

  const [requestedTab, setRequestedTab] = useState<"web" | "line">("web");
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [refInput, setRefInput] = useState<string>("");
  const [refCopied, setRefCopied] = useState<boolean>(false);
  const [showStickyCta, setShowStickyCta] = useState<boolean>(false);

  // Smooth scroll if navigated with #precheck-section
  useEffect(() => {
    if (location.hash === "#precheck-section") {
      setTimeout(() => {
        document
          .getElementById("precheck-section")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [location.hash]);

  // Show mobile sticky CTA bar when user is not inside the precheck form viewport
  useEffect(() => {
    const onScroll = () => {
      const precheckEl = document.getElementById("precheck-section");
      if (!precheckEl) {
        setShowStickyCta(window.scrollY > 380);
        return;
      }
      const rect = precheckEl.getBoundingClientRect();
      const inPrecheckView = rect.top < window.innerHeight * 0.75 && rect.bottom > 180;
      setShowStickyCta(window.scrollY > 320 && !inPrecheckView);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToPrecheck = (tab: "web" | "line") => {
    setRequestedTab(tab);
    const el = document.getElementById("precheck-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const referralLink = useMemo(() => {
    const cleanCode =
      refInput.trim().replace(/\s+/g, "") || "FRIEND2000";
    return `https://www.colasola.com/?ref=${encodeURIComponent(cleanCode)}`;
  }, [refInput]);

  const handleCopyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setRefCopied(true);
      setTimeout(() => setRefCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  const lineShareHref = useMemo(() => {
    const shareMsg = `${copy.hero.h1}\n${referralLink}`;
    return `https://line.me/R/msg/text/?${encodeURIComponent(shareMsg)}`;
  }, [copy.hero.h1, referralLink]);

  const badgeIcons = [
    <Coins key="coins" className="w-6 h-6 text-amber-500" />,
    <ShieldCheck key="shield" className="w-6 h-6 text-emerald-600" />,
    <Gift key="gift" className="w-6 h-6 text-cola-blue" />,
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pb-20 lg:pb-0">
      {/* ================= 1. HERO SECTION (HIGH-CONVERSION ABOVE THE FOLD) ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#002847] via-cola-blue to-[#065F46] text-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Clean Ambient Solar Glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-cola-yellow/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 -left-24 w-96 h-96 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-5 sm:space-y-6">
            {/* Official Policy & Quota Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-xs border border-white/20 text-cola-yellow-light text-xs sm:text-sm font-bold">
                <Sun className="w-4 h-4 text-cola-yellow shrink-0" />
                <span>{copy.hero.policyTag}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-300/35 text-emerald-100 text-xs sm:text-sm font-semibold">
                <Clock className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span>{copy.hero.deadlineTag}</span>
              </span>
            </div>

            {/* H1 - Strict Verbatim Compliance Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-black leading-[1.22] tracking-tight text-white drop-shadow-xs">
              {copy.hero.h1}
            </h1>

            {/* H2 - Strict Verbatim Compliance Value Anchor */}
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-blue-50/95 bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4 max-w-3xl mx-auto leading-relaxed">
              {copy.hero.h2}
            </h2>

            {/* Primary Dual CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-xl mx-auto">
              <button
                type="button"
                onClick={() => scrollToPrecheck("web")}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-cola-yellow hover:bg-cola-yellow-light text-cola-blue-dark text-lg font-black shadow-xl shadow-black/20 transition-all active:scale-98"
              >
                <Sparkles className="w-5 h-5 shrink-0" />
                <span>{copy.hero.ctaPrimary}</span>
                <ArrowDown className="w-5 h-5 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => scrollToPrecheck("line")}
                className="sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#06C755] hover:bg-[#05B04A] text-white text-base font-extrabold shadow-lg shadow-black/15 transition-all active:scale-98"
              >
                <LineIconSmall className="w-5 h-5 shrink-0" />
                <span>{copy.hero.ctaLine}</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-blue-100/85 font-medium">
              ✓ {copy.hero.noPaperNote}
            </p>
          </div>

          {/* 3 Core Trust Badges Cards */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {copy.hero.trustBadges.map((badge, index) => (
              <div
                key={badge.tag}
                className="bg-white text-gray-900 rounded-2xl p-4 sm:p-5 shadow-lg shadow-black/10 border border-white/80 flex items-start gap-3.5"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0">
                  {badgeIcons[index]}
                </div>
                <div className="min-w-0">
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-cola-blue bg-cola-blue/8 px-2.5 py-0.5 rounded-full">
                    {badge.tag}
                  </span>
                  <p className="text-sm sm:text-[15px] font-bold text-gray-900 mt-1.5 leading-snug">
                    {badge.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 2. CORE DUAL-INTERFACE 1-CLICK PRE-CHECK SECTION ================= */}
      <section
        id="precheck-section"
        className="py-10 sm:py-14 lg:py-16 scroll-mt-16 bg-slate-50"
      >
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-8 space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              <span>{copy.precheck.sectionEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight">
              {copy.precheck.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {copy.precheck.sectionDesc}
            </p>
          </div>

          <PrecheckWidget
            copy={copy.precheck}
            lang={lang}
            requestedTab={requestedTab}
          />
        </div>
      </section>

      {/* ================= 3. TRANSPARENT SUBSIDY & VALUE ANCHOR BREAKDOWN ================= */}
      <section className="py-12 sm:py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-cola-blue bg-cola-blue/10 px-3.5 py-1 rounded-full">
              {copy.valueBreakdown.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">
              {copy.valueBreakdown.title}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {copy.valueBreakdown.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Financial Subsidy Ledger Card */}
            <div className="lg:col-span-6 bg-slate-50 rounded-3xl border border-gray-200 p-5 sm:p-7 space-y-4">
              {copy.valueBreakdown.rows.map((row) => {
                const isZero = row.highlight === "zero";
                const isSubsidy = row.highlight === "subsidy";
                const isStrike = row.highlight === "strike";

                return (
                  <div
                    key={row.label}
                    className={`rounded-2xl p-4 flex items-center justify-between gap-4 ${
                      isZero
                        ? "bg-gradient-to-r from-cola-blue-dark to-cola-green text-white shadow-lg"
                        : isSubsidy
                        ? "bg-emerald-50 border border-emerald-200"
                        : "bg-white border border-gray-100"
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`text-sm sm:text-base font-extrabold ${
                          isZero
                            ? "text-white"
                            : isSubsidy
                            ? "text-emerald-900"
                            : "text-gray-900"
                        }`}
                      >
                        {row.label}
                      </div>
                      <div
                        className={`text-xs mt-0.5 leading-relaxed ${
                          isZero
                            ? "text-emerald-100"
                            : isSubsidy
                            ? "text-emerald-700"
                            : "text-gray-500"
                        }`}
                      >
                        {row.sub}
                      </div>
                    </div>
                    <div
                      className={`text-right shrink-0 font-black whitespace-nowrap ${
                        isZero
                          ? "text-2xl sm:text-3xl text-cola-yellow-light"
                          : isSubsidy
                          ? "text-lg sm:text-xl text-emerald-700"
                          : isStrike
                          ? "text-base sm:text-lg text-gray-400 line-through"
                          : "text-lg sm:text-xl text-gray-900"
                      }`}
                    >
                      {row.amount}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Turnkey Package Inclusions & Policy Highlights */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-xs">
                <h3 className="text-lg font-extrabold text-gray-900 mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-cola-blue shrink-0" />
                  <span>{copy.valueBreakdown.includedTitle}</span>
                </h3>
                <ul className="space-y-3">
                  {copy.valueBreakdown.includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {copy.valueBreakdown.policyHighlights.map((ph) => (
                  <div
                    key={ph.title}
                    className="rounded-2xl bg-blue-50/50 border border-blue-100 p-4"
                  >
                    <div className="text-sm font-extrabold text-cola-blue-dark">
                      {ph.title}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                      {ph.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. 4-POINT ELIGIBILITY QUICK CHECKLIST ================= */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3.5 py-1 rounded-full">
              {copy.eligibility.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              {copy.eligibility.title}
            </h2>
            <p className="text-sm sm:text-base text-gray-600">{copy.eligibility.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {copy.eligibility.items.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200/80 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. 4-STEP TURNKEY DELIVERY PROCESS ================= */}
      <section className="py-12 sm:py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-cola-blue bg-cola-blue/10 px-3.5 py-1 rounded-full">
              {copy.stepsSection.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              {copy.stepsSection.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {copy.stepsSection.items.map((st) => (
              <div
                key={st.step}
                className="rounded-3xl bg-slate-50 border border-gray-200/70 p-6 relative"
              >
                <span className="inline-block text-xs font-black tracking-wider text-cola-blue bg-white border border-cola-blue/20 px-3 py-1 rounded-full">
                  {st.step}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-gray-900 mt-3.5">
                  {st.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 6. NEIGHBOR REFERRAL 2,000 THB LINK GENERATOR ================= */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-cola-blue-dark via-cola-blue to-[#064E3B] text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-9 space-y-6">
            <div className="space-y-2.5 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cola-yellow text-cola-blue-dark text-xs font-black uppercase">
                <Gift className="w-3.5 h-3.5" />
                <span>{copy.referralSection.badge}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-black leading-snug">
                {copy.referralSection.title}
              </h2>
              <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
                {copy.referralSection.desc}
              </p>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                value={refInput}
                onChange={(e) => setRefInput(e.target.value)}
                placeholder={copy.referralSection.inputPlaceholder}
                className="w-full px-4 py-3.5 rounded-2xl bg-white text-gray-900 placeholder:text-gray-400 text-sm sm:text-base font-semibold focus:outline-none focus:ring-2 focus:ring-cola-yellow"
              />

              <div className="rounded-2xl bg-black/25 border border-white/15 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] text-blue-200 font-semibold">
                    {copy.referralSection.generateLabel}
                  </div>
                  <div className="text-xs sm:text-sm font-mono font-bold text-cola-yellow-light truncate mt-0.5">
                    {referralLink}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyReferralLink}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-gray-100 text-cola-blue-dark text-xs sm:text-sm font-extrabold transition-colors"
                  >
                    {refCopied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>Copied ✓</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{copy.referralSection.copyLinkBtn}</span>
                      </>
                    )}
                  </button>
                  <a
                    href={lineShareHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#06C755] hover:bg-[#05B04A] text-white text-xs sm:text-sm font-extrabold transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{copy.referralSection.shareLineBtn}</span>
                  </a>
                </div>
              </div>
            </div>

            <p className="text-xs text-blue-100/80 leading-relaxed">
              {copy.referralSection.complianceNote}
            </p>
          </div>
        </div>
      </section>

      {/* ================= 7. COMPLIANCE & POLICY FAQ ACCORDION ================= */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-8 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-cola-blue bg-cola-blue/10 px-3.5 py-1 rounded-full">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{copy.faqsSection.eyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              {copy.faqsSection.title}
            </h2>
          </div>

          <div className="space-y-3">
            {copy.faqsSection.items.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-gray-200 bg-slate-50/60 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-100/70 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-gray-900 leading-snug">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-cola-blue shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Link to Company About Page (Former Homepage) */}
          <div className="mt-10 text-center">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-bold text-cola-blue hover:text-cola-blue-dark underline-offset-4 hover:underline"
            >
              <span>
                {lang === "th"
                  ? "ดูข้อมูลบริษัท ทีมวิศวกร และผลงานติดตั้งของ ColaSola เพิ่มเติม"
                  : lang === "zh"
                  ? "了解更多关于 ColaSola 企业实力、泰北工程团队与商业/别墅案例"
                  : "Learn more about ColaSola company profile, local engineering team & past projects"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= MOBILE STICKY BOTTOM THUMB CTA BAR ================= */}
      {showStickyCta && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 px-4 py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
            <div className="min-w-0">
              <div className="text-xs font-black text-gray-900 truncate">
                {copy.stickyBar.label}
              </div>
              <div className="text-[11px] text-emerald-700 font-semibold truncate">
                {copy.stickyBar.sub}
              </div>
            </div>
            <button
              type="button"
              onClick={() => scrollToPrecheck("web")}
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cola-green to-emerald-600 text-white text-xs sm:text-sm font-extrabold shadow-md active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-cola-yellow-light" />
              <span>{copy.stickyBar.cta}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
