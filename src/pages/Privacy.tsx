import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ShieldCheck, Mail } from "lucide-react";
import { PRIVACY_POLICY_COPY } from "@/locales/legalCopy";
import { CampaignLang } from "@/locales/subsidyCampaign";

export default function Privacy() {
  const { i18n } = useTranslation();

  const lang: CampaignLang = useMemo(() => {
    const code = (i18n.language || "th").split("-")[0];
    if (code === "en" || code === "zh" || code === "th") return code;
    return "th";
  }, [i18n.language]);

  const doc = PRIVACY_POLICY_COPY[lang];

  return (
    <div className="min-h-screen bg-paper py-12 sm:py-16">
      <div className="container mx-auto px-5 md:px-8 max-w-4xl">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="bg-cola-blue-deep text-white px-6 sm:px-10 py-8 sm:py-10 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-cola-yellow-light bg-white/10 px-3.5 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{doc.badge}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {doc.title}
            </h1>
            <p className="text-xs sm:text-sm text-blue-100/80">{doc.updatedAt}</p>
          </div>

          <div className="p-6 sm:p-10 space-y-8 text-slate-700 leading-relaxed">
            <p className="text-base sm:text-lg text-ink font-medium leading-relaxed">
              {doc.intro}
            </p>

            {doc.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-ink">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-600">
                    {sec.bullets.map((b) => (
                      <li key={b} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-5 flex items-start gap-3.5">
              <Mail className="w-5 h-5 text-cola-green-dark shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-emerald-950 leading-relaxed">
                {doc.contactBoxTitle}
              </p>
            </div>

            <div className="pt-2">
              <Link
                to="/"
                className="inline-flex items-center text-sm font-bold text-cola-blue hover:text-cola-blue-dark hover:underline"
              >
                {doc.backHomeLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
