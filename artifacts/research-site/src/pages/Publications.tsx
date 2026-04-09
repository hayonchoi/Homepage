import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";

const publicationsData = [
  {
    id: "pub1",
    year: 2024,
    title: "Temperature, crime, and violence: A systematic review and meta-analysis",
    authors: "H. Choi et al.",
    venue: "Environmental Health Perspectives 132 (10)",
    type: "journal",
    tags: ["Climate-Health", "Temperature"],
    link: "https://ehp.niehs.nih.gov/doi/full/10.1289/EHP14300"
  },
  {
    id: "pub2",
    year: 2022,
    title: "Effect modification of greenness on the association between heat and mortality: A multi-city multi-country study",
    authors: "H. Choi et al.",
    venue: "eBioMedicine 84, 104251",
    type: "journal",
    tags: ["Greenspace", "Heat", "Mortality"],
    link: "https://www.thelancet.com/journals/ebiom/article/PIIS2352-3964%2822%2900433-9/fulltext"
  },
  {
    id: "pub3",
    year: 2021,
    title: "Temperature-mortality relationship in North Carolina, USA: Regional and urban-rural differences",
    authors: "H. Choi et al.",
    venue: "Science of The Total Environment 787, 147672",
    type: "journal",
    tags: ["Climate-Health", "Temperature", "Mortality"],
    link: "https://www.sciencedirect.com/science/article/abs/pii/S0048969721027431"
  }
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export default function Publications() {
  const [filter, setFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");

  const years = [...new Set(publicationsData.map(pub => pub.year))].sort((a, b) => b - a);

  const filteredPubs = publicationsData.filter(pub => {
    if (filter !== "all" && pub.type !== filter) return false;
    if (yearFilter !== "all" && pub.year.toString() !== yearFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-white pt-12 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-12"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">Publications</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Selected publications from the Choi Research Group on climate change, environmental exposures, and human health.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 md:items-center mb-12 bg-gray-50 p-4 rounded-lg border border-gray-100"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-500 mr-2">Type:</span>
            <div className="flex gap-2">
              {["all", "journal", "conference"].map(type => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    filter === type
                      ? "bg-primary text-white"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                  }`}
                  data-testid={`filter-type-${type}`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="w-px h-8 bg-gray-200 hidden md:block mx-2"></div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-500 mr-2">Year:</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setYearFilter("all")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  yearFilter === "all"
                    ? "bg-primary text-white"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                }`}
              >
                All
              </button>
              {years.map(year => (
                <button
                  key={year}
                  onClick={() => setYearFilter(year.toString())}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    yearFilter === year.toString()
                      ? "bg-primary text-white"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Publications List */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {filteredPubs.map((pub) => (
            <motion.div
              key={pub.id}
              variants={fadeInUp}
              className="group border border-gray-100 hover:border-accent/30 rounded-xl p-6 md:p-8 bg-white hover:shadow-lg transition-all relative overflow-hidden"
              data-testid={`publication-${pub.id}`}
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-accent transition-colors"></div>

              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 text-primary group-hover:bg-accent/10 group-hover:text-accent transition-colors border border-gray-100">
                  <FileText strokeWidth={1.5} size={28} />
                </div>

                <div className="flex-grow">
                  <div className="flex flex-wrap items-center gap-2 mb-2 text-xs font-mono">
                    <span className="px-2 py-1 bg-primary text-white rounded">{pub.year}</span>
                    <span className="text-gray-400">|</span>
                    <span className="text-accent font-medium">{pub.venue}</span>
                  </div>

                  <h3 className="text-xl font-bold text-primary mb-2 leading-tight">
                    {pub.link ? (
                      <a href={pub.link} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                        {pub.title}
                      </a>
                    ) : pub.title}
                  </h3>

                  <p className="text-gray-600 mb-4">{pub.authors}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {pub.tags.map(tag => (
                      <span key={tag} className="text-xs px-2.5 py-1 rounded-md bg-gray-100 text-gray-600">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {pub.link && (
                    <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-gray-100">
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-primary hover:text-accent transition-colors flex items-center"
                      >
                        <ExternalLink size={14} className="mr-1.5" /> View Paper
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {filteredPubs.length === 0 && (
            <div className="text-center py-20 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-gray-500">No publications found matching the selected filters.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
