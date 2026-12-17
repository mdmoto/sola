import { useEffect, useMemo, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PrecheckWidget from "@/components/subsidy/PrecheckWidget";
import SavingsCalculator from "@/components/subsidy/SavingsCalculator";
import {
  CampaignLang,
  SUBSIDY_CAMPAIGN_COPY,
} from "@/locales/subsidyCampaign";
import {
  getOrCreateOwnRefCode,
  looksLikePhoneNumber,
  rotateOwnRefCode,
} from "@/lib/referralCode";

const COPIED_LABEL: Record<CampaignLang, string> = {
  th: "คัดลอกแล้ว",
  en: "Copied",
  zh: "已复制",
};

const RECEIPT_TITLE: Record<CampaignLang, string> = {
  th: "ใบสรุปค่าใช้จ่าย",
  en: "Cost Summary",
  zh: "费用明细",
};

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
  const [refInput, setRefInput] = useState<string>(() => getOrCreateOwnRefCode());
  const [refCopied, setRefCopied] = useState<boolean>(false);
  const [showStickyCta, setShowStickyCta] = useState<boolean>(false);
  const [heroPhotoReady, setHeroPhotoReady] = useState<boolean>(false);

  // Single allowed animation on the entire page:
  // On initial entry, count the net bill total down from 89,000 to 0 over ~1.2s (plays once).
  // Strictly respects prefers-reduced-motion.
  const [billAmount, setBillAmount] = useState<number>(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return 0;
    }
    return 89000;
  });

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setBillAmount(0);
      return;
    }

    const durationMs = 1200;
    const startValue = 89000;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = Math.min(durationMs, now - startTime);
      const t = elapsed / durationMs;
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(startValue * (1 - eased));
      setBillAmount(current);

      if (elapsed < durationMs) {
        rafId = requestAnimationFrame(step);
      } else {
        setBillAmount(0);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (location.hash === "#precheck-section") {
      setTimeout(() => {
        document
          .getElementById("precheck-section")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [location.hash]);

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

  const cleanRefCode = refInput.trim().replace(/\s+/g, "");
  const isPhoneEntered = looksLikePhoneNumber(cleanRefCode);
  const referralLink =
    cleanRefCode && !isPhoneEntered
      ? `https://www.colasola.com/?ref=${encodeURIComponent(cleanRefCode)}`
      : "";

  const handleCopyReferralLink = async () => {
    if (!referralLink) return;
    try {
      await navigator.clipboard.writeText(referralLink);
      setRefCopied(true);
      setTimeout(() => setRefCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  const lineShareHref = referralLink
    ? `https://line.me/R/msg/text/?${encodeURIComponent(`${copy.hero.h1}\n${referralLink}`)}`
    : undefined;

  const ledgerRows = copy.valueBreakdown.rows;

  return (
    <div className="flex flex-col min-h-screen bg-paper text-ink leading-[1.65] pb-20 lg:pb-0">
      {/* ================= 1. HERO ================= */}
      <section className="relative bg-cola-blue-deep text-white overflow-hidden">
        {/*
          Optional Hero Background Photo (/public/images/hero.jpg):
          - Required photo content when ready: A genuine daytime photograph of a real Thai
            residential house roof fitted with solar panels (natural lighting, authentic local
            neighborhood context; strictly NO AI-generated imagery or generic stock photos).
          - When /public/images/hero.jpg is absent (or fails image decoding), heroPhotoReady
            remains false and the Hero stays on a solid #00243F (cola-blue-deep) background.
          - When present, an 85% deep-blue overlay guarantees >= 4.5:1 WCAG text contrast.
        */}
        <img
          src="/images/hero.jpg"
          alt=""
          aria-hidden="true"
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth > 0) {
              setHeroPhotoReady(true);
            }
          }}
          onError={() => setHeroPhotoReady(false)}
          className={`pointer-events-none absolute inset-0 w-full h-full object-cover ${
            heroPhotoReady ? "block" : "hidden"
          }`}
        />
        {heroPhotoReady && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cola-blue-deep/85"
          />
        )}

        <div className="container mx-auto px-5 md:px-8 relative z-10 pt-10 pb-12 sm:pt-14 lg:pt-20 lg:pb-16 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Compliance Headline, Value Anchor & Primary Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-white/80">
                <span className="font-semibold text-cola-yellow">{copy.hero.policyTag}</span>
                <span>{copy.hero.deadlineTag}</span>
              </div>

              <h1 className="text-[2rem] leading-[1.28] sm:text-5xl lg:text-[3.1rem] lg:leading-[1.22] font-extrabold tracking-tight text-white max-w-[22ch]">
                {copy.hero.h1}
              </h1>

              <h2 className="font-sans text-base sm:text-lg leading-[1.65] text-white/85 max-w-[62ch] font-normal">
                {copy.hero.h2}
              </h2>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToPrecheck("web")}
                  className="inline-flex items-center justify-center px-7 py-4 rounded-lg bg-cola-yellow hover:bg-cola-yellow-light text-cola-blue-deep text-base sm:text-lg font-display font-bold"
                >
                  {copy.hero.ctaPrimary}
                </button>

                <button
                  type="button"
                  onClick={() => scrollToPrecheck("line")}
                  className="inline-flex items-center justify-center px-6 py-4 rounded-lg bg-cola-line hover:bg-cola-line-dark text-white text-base font-semibold"
                >
                  {copy.hero.ctaLine}
                </button>
              </div>

              <p className="text-sm text-white/70 max-w-[60ch] leading-[1.65]">
                {copy.hero.noPaperNote}
              </p>
            </div>

            {/* Right: Upright Cost Summary Bill (Single Page Animation: 89,000 -> 0) */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md lg:ml-auto lg:mr-0">
                <div className="bg-white text-ink rounded-t-xl px-6 pt-6 pb-5 sm:px-7 border-x border-t border-slate-200">
                  <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-dashed border-slate-300">
                    <div>
                      <p className="font-display text-lg font-bold text-cola-blue-deep leading-tight">
                        ColaSola
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {RECEIPT_TITLE[lang]} 3kW
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 tracking-wide">
                      PEA / MEA
                    </span>
                  </div>

                  <dl className="divide-y divide-slate-100">
                    {ledgerRows.map((row) => {
                      const isZero = row.highlight === "zero";
                      const isStrike = row.highlight === "strike";
                      if (isZero) return null;
                      return (
                        <div
                          key={row.label}
                          className="flex items-baseline justify-between gap-4 py-3.5"
                        >
                          <dt className="text-sm leading-[1.6] text-slate-700 min-w-0">
                            {row.label}
                          </dt>
                          <dd
                            className={`shrink-0 font-display font-semibold whitespace-nowrap tabular-nums ${
                              isStrike ? "text-slate-400 line-through" : "text-ink"
                            }`}
                          >
                            {row.amount}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>

                  {ledgerRows
                    .filter((r) => r.highlight === "zero")
                    .map((row) => {
                      const currencyUnit = row.amount.replace(/^[0-9,\s]+/, "");
                      const formattedAnimated = `${billAmount.toLocaleString("en-US")} ${currencyUnit}`;
                      return (
                        <div
                          key={row.label}
                          className="mt-2 pt-4 border-t-2 border-ink flex items-end justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-ink leading-[1.5]">
                              {row.label}
                            </p>
                            <p className="text-xs text-slate-500 mt-1 leading-[1.6]">
                              {row.sub}
                            </p>
                          </div>
                          {/* The ONLY green text on the entire page per design rule */}
                          <p className="shrink-0 font-display font-extrabold text-4xl sm:text-5xl leading-none text-cola-green whitespace-nowrap tabular-nums">
                            {formattedAnimated}
                          </p>
                        </div>
                      );
                    })}
                </div>
                <div className="receipt-edge rotate-180" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Three Core Facts — Plain Hairline Columns, No Icons or Cards */}
          <dl className="mt-12 lg:mt-16 grid gap-6 md:grid-cols-3 md:gap-8 border-t border-white/15 pt-8">
            {copy.hero.trustBadges.map((badge) => (
              <div key={badge.tag} className="space-y-1.5">
                <dt className="font-display text-sm font-bold text-cola-yellow">
                  {badge.tag}
                </dt>
                <dd className="text-sm text-white/85 leading-[1.65] max-w-[46ch]">
                  {badge.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= 2. PRE-CHECK ================= */}
      <section
        id="precheck-section"
        className="py-14 sm:py-20 scroll-mt-16 bg-paper border-b border-slate-200"
      >
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <div className="mb-8 sm:mb-10 space-y-2.5">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-[1.3]">
              {copy.precheck.sectionTitle}
            </h2>
            <p className="text-[15px] sm:text-base text-slate-600 leading-[1.65] max-w-[65ch]">
              {copy.precheck.sectionDesc}
            </p>
          </div>

          <PrecheckWidget copy={copy.precheck} lang={lang} requestedTab={requestedTab} />
        </div>
      </section>

      {/* ================= 2B. ELECTRICITY BILL SAVINGS CALCULATOR ================= */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <SavingsCalculator
            copy={copy.calculator}
            onJumpToPrecheck={() => scrollToPrecheck("web")}
          />
        </div>
      </section>

      {/* ================= 3. PRICING STRUCTURE & PACKAGE SCOPE ================= */}
      <section className="py-14 sm:py-24 bg-paper border-b border-slate-200">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-[1.3]">
                  {copy.valueBreakdown.title}
                </h2>
                <p className="text-[15px] sm:text-base text-slate-600 leading-[1.65] max-w-[62ch]">
                  {copy.valueBreakdown.subtitle}
                </p>
              </div>

              <div className="space-y-6 pt-2">
                {copy.valueBreakdown.policyHighlights.map((ph) => (
                  <div key={ph.title} className="border-l-2 border-cola-yellow pl-4">
                    <h3 className="font-display text-base font-bold text-ink leading-[1.4]">
                      {ph.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 leading-[1.65] max-w-[60ch]">
                      {ph.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-lg sm:text-xl font-bold text-ink pb-4 border-b-2 border-cola-blue-deep">
                {copy.valueBreakdown.includedTitle}
              </h3>
              <ul className="divide-y divide-slate-200 border-b border-slate-200">
                {copy.valueBreakdown.includedItems.map((item) => (
                  <li
                    key={item}
                    className="py-4 text-[15px] sm:text-base text-ink leading-[1.65] max-w-[65ch]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. ELIGIBILITY — SIMPLE 4-ROW LIST (NO CARDS) ================= */}
      <section className="py-14 sm:py-24 bg-white border-b border-slate-200">
        <div className="container mx-auto px-5 md:px-8 max-w-5xl">
          <div className="space-y-2.5 mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-[1.3]">
              {copy.eligibility.title}
            </h2>
            <p className="text-[15px] sm:text-base text-slate-600 leading-[1.65] max-w-[65ch]">
              {copy.eligibility.subtitle}
            </p>
          </div>

          <dl className="divide-y divide-slate-300/80 border-y border-slate-300/80">
            {copy.eligibility.items.map((item) => (
              <div
                key={item.title}
                className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
              >
                <dt className="md:col-span-4 font-display text-base sm:text-lg font-bold text-cola-blue-deep leading-[1.4]">
                  {item.title}
                </dt>
                <dd className="md:col-span-8 text-[15px] sm:text-base text-slate-700 leading-[1.65] max-w-[65ch]">
                  {item.desc}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= 5. INSTALLATION STEPS — NUMBERED TIMELINE ================= */}
      <section className="py-14 sm:py-24 bg-paper">
        <div className="container mx-auto px-5 md:px-8 max-w-5xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-[1.3] mb-10 sm:mb-12">
            {copy.stepsSection.title}
          </h2>

          <ol className="relative border-l-2 border-cola-blue-deep/20 ml-3 sm:ml-4 space-y-10">
            {copy.stepsSection.items.map((st, idx) => (
              <li key={st.step} className="relative pl-7 sm:pl-9">
                <span
                  aria-hidden="true"
                  className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-cola-yellow border-2 border-cola-blue-deep"
                />
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                  <span className="font-display text-sm font-bold text-cola-blue-deep tabular-nums tracking-wider">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-ink leading-[1.4]">
                    {st.title}
                  </h3>
                </div>
                <p className="text-[15px] sm:text-base text-slate-600 mt-1.5 leading-[1.65] max-w-[65ch]">
                  {st.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= 6. NEIGHBOR REFERRAL ================= */}
      <section className="py-14 sm:py-20 bg-cola-blue-deep text-white">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4 min-w-0">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-[1.3] max-w-[26ch]">
                {copy.referralSection.title}
              </h2>
              <p className="text-[15px] sm:text-base text-white/80 leading-[1.65] max-w-[60ch]">
                {copy.referralSection.desc}
              </p>
              <p className="text-xs text-white/60 leading-[1.65] max-w-[60ch] pt-2">
                {copy.referralSection.complianceNote}
              </p>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <div className="rounded-lg bg-white text-ink p-5 sm:p-7 space-y-4 overflow-hidden">
                <div className="flex items-baseline justify-between gap-3">
                  <label htmlFor="ref-input" className="block text-sm font-semibold text-ink">
                    {copy.referralSection.inputPlaceholder}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setRefInput(rotateOwnRefCode());
                      setRefCopied(false);
                    }}
                    className="text-xs font-semibold text-cola-blue-deep underline underline-offset-4 shrink-0"
                  >
                    {copy.referralSection.randomBtn}
                  </button>
                </div>

                <input
                  id="ref-input"
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  value={refInput}
                  onChange={(e) => setRefInput(e.target.value)}
                  placeholder="CS-8K4M9P"
                  className={`w-full px-4 py-3 rounded-lg border bg-white text-ink placeholder:text-slate-400 text-base font-mono focus:outline-none focus:ring-2 ${
                    isPhoneEntered
                      ? "border-red-500 focus:ring-red-500"
                      : "border-slate-300 focus:ring-cola-yellow focus:border-transparent"
                  }`}
                />

                {isPhoneEntered && (
                  <p
                    role="alert"
                    className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2 leading-[1.6]"
                  >
                    {copy.referralSection.phonePrivacyWarning}
                  </p>
                )}

                <div className="rounded-lg bg-paper border border-slate-200 px-4 py-3">
                  <p className="text-xs text-slate-500">{copy.referralSection.generateLabel}</p>
                  <p
                    className={`text-sm font-mono truncate mt-0.5 ${
                      referralLink ? "text-cola-blue-deep font-semibold" : "text-slate-400"
                    }`}
                  >
                    {referralLink || "colasola.com/?ref=..."}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyReferralLink}
                    disabled={!referralLink}
                    className="px-4 py-3 rounded-lg bg-cola-yellow hover:bg-cola-yellow-light text-cola-blue-deep text-sm font-display font-bold disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {refCopied ? COPIED_LABEL[lang] : copy.referralSection.copyLinkBtn}
                  </button>
                  <a
                    href={lineShareHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={!referralLink}
                    onClick={(e) => {
                      if (!referralLink) e.preventDefault();
                    }}
                    className={`inline-flex items-center justify-center px-4 py-3 rounded-lg bg-cola-line hover:bg-cola-line-dark text-white text-sm font-semibold ${
                      referralLink ? "" : "opacity-40 cursor-not-allowed pointer-events-none"
                    }`}
                  >
                    {copy.referralSection.shareLineBtn}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. FAQ — SUBTRACTIVE ACCORDION ================= */}
      <section className="py-14 sm:py-24 bg-white">
        <div className="container mx-auto px-5 md:px-8 max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-[1.3] mb-8">
            {copy.faqsSection.title}
          </h2>

          <div className="border-t border-slate-300">
            {copy.faqsSection.items.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={faq.q} className="border-b border-slate-200">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full py-5 text-left flex items-baseline justify-between gap-6"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-ink leading-[1.5] max-w-[60ch]">
                      {faq.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xl leading-none text-cola-blue-deep shrink-0 select-none"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div id={panelId} className="pb-6">
                      <p className="text-[15px] sm:text-base text-slate-600 leading-[1.65] max-w-[65ch]">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              to="/about"
              className="text-sm font-semibold text-cola-blue-deep underline underline-offset-4"
            >
              {lang === "th"
                ? "ดูข้อมูลบริษัท ทีมวิศวกร และผลงานติดตั้งของ ColaSola เพิ่มเติม"
                : lang === "zh"
                ? "了解更多关于 ColaSola 企业实力、泰北工程团队与商业别墅案例"
                : "Learn more about ColaSola company profile, local engineering team, and past projects"}
            </Link>
          </div>
        </div>
      </section>

      {/* ================= MOBILE STICKY CTA ================= */}
      {showStickyCta && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
            <div className="min-w-0">
              <div className="text-sm font-bold text-ink truncate">{copy.stickyBar.label}</div>
              <div className="text-xs text-slate-600 truncate">{copy.stickyBar.sub}</div>
            </div>
            <button
              type="button"
              onClick={() => scrollToPrecheck("web")}
              className="shrink-0 px-4 py-2.5 rounded-lg bg-cola-yellow text-cola-blue-deep text-sm font-display font-bold"
            >
              {copy.stickyBar.cta}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
