import { motion } from "framer-motion";
import { MapPin, Zap, Home as HomeIcon, Building2, ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Projects() {
  const { t } = useTranslation();

  const projectCopy = t("projects.items", { returnObjects: true }) as Array<{
    title: string;
    type: "residential" | "commercial";
  }>;

  const projects = [
    {
      id: 1,
      title: projectCopy[0]?.title,
      location: "Mahidol Road, Chiang Mai",
      type: t(`projects.types.${projectCopy[0]?.type ?? "commercial"}`),
      capacity: "45 kW",
      image: "/images/projects/chiang-mai-commercial-45kw.jpg",
      link: "https://lazzor.com",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      id: 2,
      title: projectCopy[1]?.title,
      location: "Mae Rim, Chiang Mai",
      type: t(`projects.types.${projectCopy[1]?.type ?? "residential"}`),
      capacity: "8 kW",
      image: "/images/projects/mae-rim-villa-8kw.jpg",
      icon: <HomeIcon className="w-5 h-5" />,
    },
    {
      id: 3,
      title: projectCopy[2]?.title,
      location: "Chiang Rai, Thailand",
      type: t(`projects.types.${projectCopy[2]?.type ?? "commercial"}`),
      capacity: "20 kW",
      image: "/images/projects/chiang-rai-resort-20kw.jpg",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      id: 4,
      title: projectCopy[3]?.title,
      location: "Hang Dong, Chiang Mai",
      type: t(`projects.types.${projectCopy[3]?.type ?? "residential"}`),
      capacity: "12 kW",
      image: "/images/projects/hang-dong-install.jpg",
      icon: <HomeIcon className="w-5 h-5" />,
    },
    {
      id: 5,
      title: projectCopy[4]?.title,
      location: "Lamphun, Thailand",
      type: t(`projects.types.${projectCopy[4]?.type ?? "commercial"}`),
      capacity: "30 kW",
      image: "/images/projects/panel-cleaning-om.jpg",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      id: 6,
      title: projectCopy[5]?.title,
      location: "Lampang, Thailand",
      type: t(`projects.types.${projectCopy[5]?.type ?? "commercial"}`),
      capacity: "18 kW",
      image: "/images/projects/engineer-inspection.jpg",
      icon: <Building2 className="w-5 h-5" />,
    },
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
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-cola-blue-dark/10 transition-all duration-300 border border-transparent hover:border-cola-blue/10"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-cola-blue-dark px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5 shadow-sm">
                    <Zap className="w-4 h-4 text-cola-yellow-dark" />
                    {project.capacity}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-2 text-sm text-cola-blue font-semibold uppercase tracking-wider mb-3">
                    {project.icon}
                    {project.type}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-cola-blue transition-colors">
                    {project.title}
                  </h3>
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
