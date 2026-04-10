import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";

const publicationsData = [
  {
    id: "pub2026a",
    year: 2026,
    title: "Perinatal exposure to gaseous pollutants and autism spectrum disorder in children: A nested case-control study in the Nurses' Health Study II cohort",
    authors: "HM Choi, B Cardona, MA Kioumourtzoglou, F Laden, J Hart, et al.",
    venue: "Environmental Science and Pollution Research",
    type: "journal",
    tags: ["Air Pollution", "Neurodevelopment"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:ns9cj8rnVeAC"
  },
  {
    id: "pub2026b",
    year: 2026,
    title: "Temporal variation in the association between short-term exposure to fine particulate matter and mortality across subpopulations in North Carolina and Michigan, US",
    authors: "RK Stewart, H Kim, Y Song, HM Choi, C Chen, Y Choi, ML Bell",
    venue: "Epidemiology",
    type: "journal",
    tags: ["Air Pollution", "Mortality", "Health Disparities"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:RGFaLdJalmkC"
  },
  {
    id: "pub2025a",
    year: 2025,
    title: "Preconception, prenatal and early childhood exposure to green space and risk of neurodevelopmental delays: a national cohort study among Medicaid enrollees",
    authors: "HM Choi, KF Huybrechts, S Hernandez-Diaz, X Qiu, M Leung, P James, et al.",
    venue: "Environment International 202, 109666",
    type: "journal",
    tags: ["Greenspace", "Neurodevelopment", "Environmental Exposure"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:JV2RwH3_ST0C"
  },
  {
    id: "pub2025b",
    year: 2025,
    title: "Temporal trends in the association between temperature and firearm mortality",
    authors: "HM Choi, S Heo, ML Bell",
    venue: "Environmental Research 275, 121384",
    type: "journal",
    tags: ["Temperature", "Mortality", "Climate-Health"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:maZDTaKrznsC"
  },
  {
    id: "pub2025c",
    year: 2025,
    title: "Does greenspace influence the associations between ambient temperature and violent crime? An observational study",
    authors: "S Heo, HM Choi, SW Delaney, P James, ML Bell",
    venue: "Environmental Research Letters 20 (8), 084064",
    type: "journal",
    tags: ["Greenspace", "Temperature", "Crime & Violence"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:blknAaTinKkC"
  },
  {
    id: "pub2025d",
    year: 2025,
    title: "Association between exposure to particulate matter and heart rate variability in vulnerable and susceptible individuals",
    authors: "YW Jeong, HM Choi, Y Park, Y Lee, JY Jung, DR Kang",
    venue: "NPJ Digital Medicine 8 (1), 52",
    type: "journal",
    tags: ["Air Pollution", "Cardiovascular", "Digital Health"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:bEWYMUwI8FkC"
  },
  {
    id: "pub2025e",
    year: 2025,
    title: "Human Health Impacts of Energy Transitions across the United States among Sociodemographic Subpopulations for the Year 2050",
    authors: "RK Stewart, H Kim, HM Choi, Y Song, Y Zhang, KT Gillingham, DC Esty, et al.",
    venue: "Environmental Science & Technology 59 (24), 11995–12007",
    type: "journal",
    tags: ["Energy Transition", "Health Disparities", "Climate"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:R3hNpaxXUhUC"
  },
  {
    id: "pub2025f",
    year: 2025,
    title: "A scoping review on the impact of ambient temperature on human infertility",
    authors: "S Heo, G Byun, Y Choi, Y Song, M Bravo, T Ma, R Stewart, HM Choi, et al.",
    venue: "Environmental Research, 123641",
    type: "journal",
    tags: ["Temperature", "Reproductive Health", "Scoping Review"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:YFjsv_pBGBYC"
  },
  {
    id: "pub2025g",
    year: 2025,
    title: "Metrics of Urbanicity and Rurality in US-Based Epidemiologic Studies of Ambient Temperature and Health: A Scoping Review",
    authors: "NP Johnson, A Del Favero-Campbell, A Nori-Sarma, A Amezcua-Smith, HM Choi, et al.",
    venue: "Current Environmental Health Reports 12 (1), 30",
    type: "journal",
    tags: ["Urban-Rural", "Temperature", "Epidemiology"],
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:hMod-77fHWUC"
  },
  {
    id: "pub2024a",
    year: 2024,
    title: "Temperature, crime, and violence: A systematic review and meta-analysis",
    authors: "HM Choi, S Heo, D Foo, Y Song, R Stewart, J Son, ML Bell",
    venue: "Environmental Health Perspectives 132 (10)",
    type: "journal",
    tags: ["Temperature", "Crime & Violence", "Meta-analysis"],
    link: "https://ehp.niehs.nih.gov/doi/full/10.1289/EHP14300"
  },
  {
    id: "pub2022a",
    year: 2022,
    title: "Effect modification of greenness on the association between heat and mortality: A multi-city multi-country study",
    authors: "HM Choi et al.",
    venue: "eBioMedicine 84, 104251",
    type: "journal",
    tags: ["Greenspace", "Heat", "Mortality"],
    link: "https://www.thelancet.com/journals/ebiom/article/PIIS2352-3964%2822%2900433-9/fulltext"
  },
  {
    id: "pub2021a",
    year: 2021,
    title: "Temperature-mortality relationship in North Carolina, USA: Regional and urban-rural differences",
    authors: "HM Choi et al.",
    venue: "Science of The Total Environment 787, 147672",
    type: "journal",
    tags: ["Temperature", "Mortality", "Urban-Rural"],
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
  const [yearFilter, setYearFilter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");

  const years = [...new Set(publicationsData.map(pub => pub.year))].sort((a, b) => b - a);
  const allTags = [...new Set(publicationsData.flatMap(pub => pub.tags))].sort();

  const filteredPubs = publicationsData.filter(pub => {
    if (yearFilter !== "all" && pub.year.toString() !== yearFilter) return false;
    if (tagFilter !== "all" && !pub.tags.includes(tagFilter)) return false;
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
            Publications from the STEP Lab on climate change, environmental exposures, and human health.{" "}
            <a
              href="https://scholar.google.com/citations?user=xcD-PDIAAAAJ&hl=en&sortby=pubdate"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-medium"
            >
              View full list on Google Scholar
            </a>
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-4 mb-12 bg-gray-50 p-4 rounded-lg border border-gray-100"
        >
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-gray-500 mr-2 flex-shrink-0">Year:</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setYearFilter("all")}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${yearFilter === "all" ? "bg-primary text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"}`}
              >All</button>
              {years.map(year => (
                <button
                  key={year}
                  onClick={() => setYearFilter(year.toString())}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${yearFilter === year.toString() ? "bg-primary text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"}`}
                  data-testid={`filter-type-${year}`}
                >{year}</button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-gray-500 mr-2 flex-shrink-0">Topic:</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setTagFilter("all")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${tagFilter === "all" ? "bg-accent text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"}`}
              >All</button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setTagFilter(tag)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${tagFilter === tag ? "bg-accent text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"}`}
                >{tag}</button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Publications List */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-5"
        >
          {filteredPubs.map((pub) => (
            <motion.div
              key={pub.id}
              variants={fadeInUp}
              className="group border border-gray-100 hover:border-accent/30 rounded-xl p-6 md:p-8 bg-white hover:shadow-lg transition-all relative overflow-hidden"
              data-testid={`publication-${pub.id}`}
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-accent transition-colors"></div>

              <div className="flex flex-col md:flex-row md:items-start gap-5">
                <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-full bg-gray-50 text-primary group-hover:bg-accent/10 group-hover:text-accent transition-colors border border-gray-100">
                  <FileText strokeWidth={1.5} size={24} />
                </div>

                <div className="flex-grow">
                  <div className="flex flex-wrap items-center gap-2 mb-2 text-xs font-mono">
                    <span className="px-2 py-1 bg-primary text-white rounded">{pub.year}</span>
                    <span className="text-accent font-medium">{pub.venue}</span>
                  </div>

                  <h3 className="text-lg font-bold text-primary mb-1.5 leading-snug">
                    {pub.link ? (
                      <a href={pub.link} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                        {pub.title}
                      </a>
                    ) : pub.title}
                  </h3>

                  <p className="text-gray-500 text-sm mb-3">{pub.authors}</p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {pub.tags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => setTagFilter(tag)}
                        className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-white transition-colors cursor-pointer font-medium"
                      >{tag}</button>
                    ))}
                  </div>

                  {pub.link && (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-gray-400 hover:text-accent transition-colors flex items-center mt-2"
                    >
                      <ExternalLink size={13} className="mr-1.5" /> View Paper
                    </a>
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
