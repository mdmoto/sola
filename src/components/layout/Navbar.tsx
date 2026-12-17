import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useTranslation } from "react-i18next";
import { LANG_STORAGE_KEY } from "@/i18n";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const languages = [
  { code: "th", name: "ไทย" },
  { code: "en", name: "EN" },
  { code: "zh", name: "中文" },
] as const;

const ctaLabelByLang: Record<string, string> = {
  th: "เช็คสิทธิ์ 0฿",
  en: "0฿ Pre-Check",
  zh: "0元资格预审",
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const currentLang = languages.some((l) => l.code === i18n.language)
    ? i18n.language
    : "th";

  const navLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.services"), path: "/services" },
    { name: t("nav.projects"), path: "/projects" },
    { name: t("nav.pricing"), path: "/pricing" },
    { name: t("nav.contact"), path: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lng);
    } catch {
      // ignore
    }
  };

  const handleJumpToPrecheck = () => {
    setIsOpen(false);
    if (location.pathname === "/") {
      const el = document.getElementById("precheck-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    navigate("/#precheck-section");
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-gray-100 py-2.5"
          : "bg-white/95 backdrop-blur-sm border-gray-100/80 py-3.5"
      )}
    >
      <div className="container mx-auto px-3 sm:px-4 md:px-6 flex items-center justify-between gap-2">
        {/* Left: Logo & Ecosystem Back-Link */}
        <div className="flex items-center gap-2.5 md:gap-4 shrink-0">
          <Link to="/" className="flex items-center group">
            <img
              src="/logo.png"
              alt="ColaSola Logo"
              className="h-8 sm:h-10 md:h-11 w-auto object-contain"
            />
          </Link>

          <div className="hidden xl:block h-6 w-px bg-gray-200" />

          <a
            href="https://lazzor.com"
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-cola-blue bg-gray-50 hover:bg-gray-100/90 px-3 py-1.5 rounded-full border border-gray-200 transition-all group/back"
            title="Chiang Mai AI Center (lazzor.com)"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{t("nav.backToCmai")}</span>
            <ArrowUpRight className="w-3 h-3 text-gray-400 group-hover/back:text-cola-blue transition-colors" />
          </a>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-cola-blue relative py-2 whitespace-nowrap",
                location.pathname === link.path
                  ? "text-cola-blue font-semibold"
                  : "text-gray-600"
              )}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-cola-blue rounded-full"
                  transition={{
                    type: "spring",
                    bounce: 0.25,
                    stiffness: 130,
                    damping: 9,
                    duration: 0.3,
                  }}
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Right: Minimalist 3-Language Pill Switcher (Always Visible on Mobile & Desktop) + CTA + Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center bg-gray-100/90 p-0.5 sm:p-1 rounded-full border border-gray-200/80"
          >
            {languages.map((lang) => {
              const active = currentLang === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => changeLanguage(lang.code)}
                  className={cn(
                    "px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-xs font-bold transition-all leading-none min-h-[28px] sm:min-h-[30px]",
                    active
                      ? "bg-cola-blue text-white shadow-xs"
                      : "text-gray-600 hover:text-cola-blue"
                  )}
                >
                  {lang.name}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleJumpToPrecheck}
            className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-r from-cola-green to-emerald-600 hover:from-cola-green-dark hover:to-emerald-700 text-white px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all shadow-sm hover:shadow-md active:scale-95 whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-cola-yellow-light" />
            <span>{ctaLabelByLang[currentLang] ?? ctaLabelByLang.th}</span>
          </button>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-xl text-gray-700 hover:text-cola-blue hover:bg-gray-100 focus:outline-none transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col px-4 py-5 gap-2.5 max-h-[82vh] overflow-y-auto">
              <button
                type="button"
                onClick={handleJumpToPrecheck}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cola-green to-emerald-600 text-white px-5 py-3.5 rounded-2xl text-base font-bold shadow-md active:scale-98 mb-1"
              >
                <Sparkles className="w-4 h-4 text-cola-yellow-light" />
                <span>{ctaLabelByLang[currentLang] ?? ctaLabelByLang.th}</span>
              </button>

              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-base font-semibold px-4 py-3 rounded-xl transition-colors",
                    location.pathname === link.path
                      ? "bg-cola-blue/8 text-cola-blue"
                      : "text-gray-700 hover:bg-gray-50"
                  )}
                >
                  {link.name}
                </Link>
              ))}

              {/* Parent Ecosystem Banner in Mobile Drawer */}
              <div className="p-3.5 bg-gray-50/90 rounded-2xl border border-gray-200/80 mt-2">
                <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    {t("nav.ecosystemTitle")}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">lazzor.com</span>
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  <a
                    href="https://lazzor.com"
                    className="flex items-center justify-between px-3 py-2 text-xs font-medium text-gray-800 bg-white rounded-xl border border-gray-100 hover:bg-gray-50 hover:text-cola-blue transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <span>🏛️</span>
                      <span>{t("nav.cmaiHome")}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
                  </a>
                  <a
                    href="https://lazzor.com/workspace"
                    className="flex items-center justify-between px-3 py-2 text-xs font-medium text-gray-800 bg-white rounded-xl border border-gray-100 hover:bg-gray-50 hover:text-cola-blue transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <span>🏢</span>
                      <span>{t("nav.cmaiWorkspace")}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
