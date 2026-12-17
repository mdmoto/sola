import { motion } from "framer-motion";
import { MapPin, Zap, Home as HomeIcon, Building2, ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";

function ProjectIllustration({ seed }: { seed: number }) {
  const rows = 3 + (seed % 2);
  const cols = 5 + (seed % 3);
  const skies = ["#0B3B66", "#00243F", "#0E4A7A"];
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full group-hover:scale-105 transition-transform duration-700"
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="300" fill={skies[seed % skies.length]} />
      <circle cx={300 - (seed % 3) * 60} cy="70" r="90" fill="#FFB81C" opacity="0.18" />
      <circle cx={300 - (seed % 3) * 60} cy="70" r="36" fill="#FFCB4F" />
      <polygon points="60,300 110,170 290,170 340,300" fill="#DDE6EF" />
      <polygon points="60,300 110,170 96,170 40,300" fill="#B9C8D6" />
      {Array.from({ length: rows }).map((_, r) => {
        const yt = 184 + r * 28;
        const left = 110 - (50 * (yt - 170)) / 130 + 14;
        const right = 290 + (50 * (yt - 170)) / 130 - 14;
        const w = (right - left) / cols;
        return Array.from({ length: cols }).map((__, c) => (
          <rect
            key={`${r}-${c}`}
            x={left + c * w + 1.5}
            y={yt}
            width={w - 3}
            height={24}
            rx={1.5}
            fill="#123A63"
            stroke="#6E9CC4"
            strokeWidth="0.8"
          />
        ));
      })}
    </svg>
  );
}

export default function Projects() {
  const { t } = useTranslation();

  const projectCopy = t("projects.items", { returnObjects: true }) as Array<{ title: string; type: "residential" | "commercial" }>;

  const projects = [
    {
      id: 1,
      title: projectCopy[0]?.title,
      location: "Mahidol Road, Chiang Mai",
      type: t(`projects.types.${projectCopy[0]?.type ?? "commercial"}`),
      capacity: "45 kW",
      link: "https://lazzor.com",
      icon: <Building2 className="w-5 h-5" />
    },
    {
      id: 2,
      title: projectCopy[1]?.title,
      location: "Mae Rim, Chiang Mai",
      type: t(`projects.types.${projectCopy[1]?.type ?? "residential"}`),
      capacity: "8 kW",
      icon: <HomeIcon className="w-5 h-5" />
    },
    {
      id: 3,
      title: projectCopy[2]?.title,
      location: "Chiang Rai, Thailand",
      type: t(`projects.types.${projectCopy[2]?.type ?? "commercial"}`),
      capacity: "20 kW",
      icon: <Building2 className="w-5 h-5" />
    },
    {
      id: 4,
      title: projectCopy[3]?.title,
      location: "Hang Dong, Chiang Mai",
      type: t(`projects.types.${projectCopy[3]?.type ?? "residential"}`),
      capacity: "12 kW",
      icon: <HomeIcon className="w-5 h-5" />
    },
    {
      id: 5,
      title: projectCopy[4]?.title,
      location: "Lamphun, Thailand",
      type: t(`projects.types.${projectCopy[4]?.type ?? "commercial"}`),
      capacity: "30 kW",
      icon: <Building2 className="w-5 h-5" />
    },
    {
      id: 6,
      title: projectCopy[5]?.title,
      location: "Lampang, Thailand",
      type: t(`projects.types.${projectCopy[5]?.type ?? "commercial"}`),
      capacity: "18 kW",
      icon: <Building2 className="w-5 h-5" />
    },
    {
      id: 7,
      title: projectCopy[6]?.title,
      location: "Rawai, Phuket",
      type: t(`projects.types.${projectCopy[6]?.type ?? "residential"}`),
      capacity: "8 kW",
      icon: <HomeIcon className="w-5 h-5" />
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Header */}
      <section className="bg-gray-900 text-white py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl space-y-6 text-center mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold">{t("projects.headerTitle")}</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              {t("projects.headerDesc")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-cola-blue-dark/10 transition-all duration-300 border border-transparent hover:border-cola-blue/10"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* Illustration placeholder: swap for a real install photo (e.g. /projects/<id>.jpg) when available */}
                  <ProjectIllustration seed={index} />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-cola-blue-dark px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5 shadow-sm">
                    <Zap className="w-4 h-4" />
                    {project.capacity}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-2 text-sm text-cola-blue font-semibold uppercase tracking-wider mb-3">
                    {project.icon}
                    {project.type}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-cola-blue transition-colors">{project.title}</h3>
                  <div className="flex items-center gap-2 text-gray-500">
                    <MapPin className="w-5 h-5 shrink-0" />
                    <span>{project.location}</span>
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cola-blue hover:text-cola-blue-dark mt-4 transition-colors"
                    >
                      <span>Chiang Mai AI Center (lazzor.com)</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
