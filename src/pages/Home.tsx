import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Coins,
  Copy,
  Gift,
  RefreshCw,
  Share2,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import PrecheckWidget from "@/components/subsidy/PrecheckWidget";
import {
  CampaignLang,
  SUBSIDY_CAMPAIGN_COPY,
} from "@/locales/subsidyCampaign";
import {
  getOrCreateOwnRefCode,
  looksLikePhoneNumber,
  rotateOwnRefCode,
} from "@/lib/referralCode";

function LineIconSmall({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 5.83 2 10.5c0 4.07 3.53 7.48 8.3 8.33.32.07.76.22.87.5.1.25.07.65.03.91l-.14.85c-.04.25-.2.97.85.53s5.65-3.33 7.71-5.7C21.53 13.78 22 12.2 22 10.5 22 5.83 17.52 2 12 2z" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "left",
  tone = "light",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  desc?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <div className={`max-w-2xl space-y-3 ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p
          className={`text-sm font-semibold ${
            dark ? "text-cola-yellow-light" : "text-cola-green-dark"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-[1.65rem] sm:text-3xl md:text-[2.1rem] font-bold leading-[1.3] tracking-tight ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {desc && (
        <p
          className={`text-[15px] sm:text-base leading-relaxed ${
            dark ? "text-blue-100/85" : "text-slate-600"
          }`}
        >
          {desc}
        </p>
      )}
    </div>
  );
}

const COPIED_LABEL: Record<CampaignLang, string> = {
  th: "คัดลอกแล้ว",
  en: "Copied",
  zh: "已复制",
};

const RECEIPT_TITLE: Record<CampaignLang, string> = {
  th: "ใบสรุปค่าใช้จ่าย",
  en: "Your cost summary",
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

  // Only build a referral link once the visitor has typed their own code,
  // so nobody shares a meaningless placeholder link.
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

  const badgeIcons = [
    <Coins key="coins" className="w-5 h-5" />,
    <ShieldCheck key="shield" className="w-5 h-5" />,
    <Gift key="gift" className="w-5 h-5" />,
  ];

  const ledgerRows = copy.valueBreakdown.rows;

  return (
    <div className="flex flex-col min-h-screen bg-paper pb-20 lg:pb-0">
      {/* ================= 1. HERO ================= */}
      <section className="relative overflow-hidden bg-cola-blue-deep text-white">
        {/* Rising sun behind the receipt */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[38rem] left-1/2 lg:left-auto lg:-right-40 -translate-x-1/2 lg:translate-x-0 w-[64rem] h-[64rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, rgba(255,184,28,0.55) 0%, rgba(255,184,28,0.18) 32%, rgba(255,184,28,0.05) 52%, transparent 66%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "56px 34px",
            maskImage: "linear-gradient(to top, black 0%, transparent 55%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 55%)",
          }}
        />

        <div className="container mx-auto px-5 md:px-8 relative z-10 pt-10 pb-12 sm:pt-14 lg:pt-20 lg:pb-16 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: message + CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <span className="inline-flex items-center gap-1.5 font-semibold text-cola-yellow-light">
                  <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {copy.hero.policyTag}
                </span>
                <span className="inline-flex items-center gap-1.5 text-blue-100/80">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {copy.hero.deadlineTag}
                </span>
              </div>

              <h1 className="text-[2.15rem] leading-[1.25] sm:text-5xl lg:text-[3.2rem] lg:leading-[1.18] font-extrabold tracking-tight text-white">
                {copy.hero.h1}
              </h1>

              <h2 className="font-sans text-base sm:text-lg leading-relaxed text-blue-50/85 max-w-xl font-normal">
                {copy.hero.h2}
              </h2>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToPrecheck("web")}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-cola-yellow hover:bg-cola-yellow-light text-cola-blue-deep text-lg font-display font-bold shadow-[0_10px_30px_-10px_rgba(255,184,28,0.7)] transition-colors active:scale-98"
                >
                  <span>{copy.hero.ctaPrimary}</span>
                  <ArrowDown className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToPrecheck("line")}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/25 text-white text-base font-semibold transition-colors active:scale-98"
                >
                  <LineIconSmall className="w-5 h-5 shrink-0 text-cola-line" />
                  <span>{copy.hero.ctaLine}</span>
                </button>
              </div>

              <p className="text-sm text-blue-100/70">{copy.hero.noPaperNote}</p>
            </div>

            {/* Right: the cost summary styled as a utility bill */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:rotate-[1.2deg]">
                <div className="bg-white text-ink rounded-t-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] px-6 pt-6 pb-5 sm:px-7">
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-dashed border-slate-300">
                    <div>
                      <p className="font-display text-lg font-bold text-cola-blue leading-tight">
                        ColaSola
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{RECEIPT_TITLE[lang]} · 3kW</p>
                    </div>
                    <span className="shrink-0 rounded-md bg-cola-green/10 text-cola-green-dark text-xs font-semibold px-2 py-1">
                      PEA / MEA
                    </span>
                  </div>

                  <dl className="divide-y divide-slate-100">
                    {ledgerRows.map((row) => {
                      const isZero = row.highlight === "zero";
                      const isSubsidy = row.highlight === "subsidy";
                      const isStrike = row.highlight === "strike";
                      if (isZero) return null;
                      return (
                        <div key={row.label} className="flex items-baseline justify-between gap-4 py-3">
                          <dt className="text-sm leading-snug text-slate-700 min-w-0">{row.label}</dt>
                          <dd
                            className={`shrink-0 font-display font-semibold whitespace-nowrap tabular-nums ${
                              isSubsidy
                                ? "text-cola-green-dark"
                                : isStrike
                                ? "text-slate-400 line-through"
                                : "text-ink"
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
                    .map((row) => (
                      <div
                        key={row.label}
                        className="mt-2 pt-4 border-t-2 border-ink flex items-end justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink leading-snug">{row.label}</p>
                          <p className="text-xs text-slate-500 mt-1">{row.sub}</p>
                        </div>
                        <p className="shrink-0 font-display font-extrabold text-5xl sm:text-6xl leading-none text-cola-green whitespace-nowrap">
                          {row.amount}
                        </p>
                      </div>
                    ))}
                </div>
                <div className="receipt-edge rotate-180" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Trust points */}
          <ul className="mt-12 lg:mt-16 grid gap-5 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15 border-t border-white/15 pt-8">
            {copy.hero.trustBadges.map((badge, index) => (
              <li key={badge.tag} className="flex items-start gap-3 md:px-6 first:md:pl-0">
                <span className="mt-0.5 w-9 h-9 rounded-full bg-white/10 text-cola-yellow-light flex items-center justify-center shrink-0">
                  {badgeIcons[index]}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">{badge.tag}</p>
                  <p className="text-sm text-blue-100/75 mt-1 leading-relaxed">{badge.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= 2. PRE-CHECK ================= */}
      <section id="precheck-section" className="py-14 sm:py-20 scroll-mt-16 bg-paper">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <div className="mb-10">
            <SectionHeading
              align="center"
              eyebrow={copy.precheck.sectionEyebrow}
              title={copy.precheck.sectionTitle}
              desc={copy.precheck.sectionDesc}
            />
          </div>

          <PrecheckWidget copy={copy.precheck} lang={lang} requestedTab={requestedTab} />
        </div>
      </section>

      {/* ================= 3. WHAT'S INCLUDED ================= */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5 space-y-8">
              <SectionHeading
                eyebrow={copy.valueBreakdown.eyebrow}
                title={copy.valueBreakdown.title}
                desc={copy.valueBreakdown.subtitle}
              />

              <div className="space-y-5">
                {copy.valueBreakdown.policyHighlights.map((ph) => (
                  <div key={ph.title} className="border-l-2 border-cola-yellow pl-4">
                    <p className="font-display font-semibold text-ink">{ph.title}</p>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{ph.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-paper border border-slate-200 p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-bold text-ink mb-5">
                  {copy.valueBreakdown.includedTitle}
                </h3>
                <ul className="divide-y divide-slate-200">
                  {copy.valueBreakdown.includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
                      <CheckCircle2
                        className="w-5 h-5 text-cola-green shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] leading-relaxed text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. ELIGIBILITY ================= */}
      <section className="py-14 sm:py-20 bg-paper">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <div className="mb-10">
            <SectionHeading
              eyebrow={copy.eligibility.eyebrow}
              title={copy.eligibility.title}
              desc={copy.eligibility.subtitle}
            />
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 grid sm:grid-cols-2 overflow-hidden">
            {copy.eligibility.items.map((item, i) => (
              <div
                key={item.title}
                className={`p-6 sm:p-8 flex gap-4 border-slate-200 ${
                  i > 0 ? "border-t" : ""
                } ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""}`}
              >
                <span className="w-8 h-8 rounded-full bg-cola-green text-white flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4" strokeWidth={3} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. STEPS (a real sequence, so numbered) ================= */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <div className="mb-12">
            <SectionHeading eyebrow={copy.stepsSection.eyebrow} title={copy.stepsSection.title} />
          </div>

          <ol className="relative grid gap-8 lg:grid-cols-4 lg:gap-6">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-5 left-5 right-5 h-px bg-slate-200"
            />
            <span
              aria-hidden="true"
              className="lg:hidden absolute top-5 bottom-5 left-5 w-px bg-slate-200"
            />
            {copy.stepsSection.items.map((st, i) => {
              const last = i === copy.stepsSection.items.length - 1;
              return (
                <li key={st.step} className="relative flex lg:block gap-5">
                  <span
                    className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-display font-bold shrink-0 ring-8 ring-white ${
                      last ? "bg-cola-yellow text-cola-blue-deep" : "bg-cola-blue text-white"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="lg:mt-5 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug">
                      {st.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{st.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ================= 6. REFERRAL ================= */}
      <section className="py-14 sm:py-20 bg-cola-blue-deep text-white">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <SectionHeading
                tone="dark"
                eyebrow={copy.referralSection.badge}
                title={copy.referralSection.title}
                desc={copy.referralSection.desc}
              />
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white text-ink p-5 sm:p-7 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="ref-input" className="block text-sm font-semibold text-ink">
                    {copy.referralSection.inputPlaceholder}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setRefInput(rotateOwnRefCode());
                      setRefCopied(false);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cola-blue hover:text-cola-blue-dark shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.referralSection.randomBtn}</span>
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
                  className={`w-full px-4 py-3.5 rounded-xl border bg-white text-ink placeholder:text-slate-400 text-base font-mono focus:outline-none focus:ring-2 ${
                    isPhoneEntered
                      ? "border-amber-500 focus:ring-amber-400"
                      : "border-slate-300 focus:ring-cola-yellow focus:border-transparent"
                  }`}
                />
                {isPhoneEntered && (
                  <p role="alert" className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                    {copy.referralSection.phonePrivacyWarning}
                  </p>
                )}

                <div className="rounded-xl bg-paper border border-slate-200 px-4 py-3 min-h-[3.5rem]">
                  <p className="text-xs text-slate-500">{copy.referralSection.generateLabel}</p>
                  <p
                    className={`text-sm font-medium truncate mt-0.5 ${
                      referralLink ? "text-cola-blue" : "text-slate-400"
                    }`}
                  >
                    {referralLink || "colasola.com/?ref=…"}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyReferralLink}
                    disabled={!referralLink}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-ink text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {refCopied ? (
                      <>
                        <Check className="w-4 h-4 text-cola-green" aria-hidden="true" />
                        <span>{COPIED_LABEL[lang]}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>{copy.referralSection.copyLinkBtn}</span>
                      </>
                    )}
                  </button>
                  <a
                    href={lineShareHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={!referralLink}
                    onClick={(e) => {
                      if (!referralLink) e.preventDefault();
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-cola-line hover:bg-cola-line-dark text-white text-sm font-semibold transition-colors ${
                      referralLink ? "" : "opacity-40 cursor-not-allowed pointer-events-none"
                    }`}
                  >
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.referralSection.shareLineBtn}</span>
                  </a>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {copy.referralSection.complianceNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. FAQ ================= */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container mx-auto px-5 md:px-8 max-w-3xl">
          <div className="mb-8">
            <SectionHeading eyebrow={copy.faqsSection.eyebrow} title={copy.faqsSection.title} />
          </div>

          <div className="border-t border-slate-200">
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
                    className="w-full py-5 text-left flex items-start justify-between gap-4 group"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-ink leading-snug group-hover:text-cola-blue transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 mt-1 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-cola-blue" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows] duration-200 ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-[15px] text-slate-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cola-blue hover:text-cola-blue-dark underline underline-offset-4 decoration-cola-blue/30 hover:decoration-cola-blue"
            >
              <span>
                {lang === "th"
                  ? "ดูข้อมูลบริษัท ทีมวิศวกร และผลงานติดตั้งของ ColaSola เพิ่มเติม"
                  : lang === "zh"
                  ? "了解更多关于 ColaSola 企业实力、泰北工程团队与商业/别墅案例"
                  : "Learn more about ColaSola company profile, local engineering team & past projects"}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= MOBILE STICKY CTA ================= */}
      {showStickyCta && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-ink truncate">{copy.stickyBar.label}</div>
              <div className="text-xs text-cola-green-dark truncate">{copy.stickyBar.sub}</div>
            </div>
            <button
              type="button"
              onClick={() => scrollToPrecheck("web")}
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cola-yellow text-cola-blue-deep text-sm font-display font-bold active:scale-95"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{copy.stickyBar.cta}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
