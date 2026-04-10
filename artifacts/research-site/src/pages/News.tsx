import { motion } from "framer-motion";
import { Calendar, ExternalLink } from "lucide-react";

const newsItems = [
  {
    id: 1,
    date: "Mar 2025",
    title: "STEP Lab officially launched at KAIST",
    category: "Lab News",
    content: "The STEP Lab (Smart Transformation for Environmental Public-health) has officially opened at the Graduate School of Green Growth & Sustainability, KAIST. Prof. Hayon Michelle Choi joins KAIST as Assistant Professor, bringing her expertise in climate change, environmental epidemiology, and public health.",
    link: ""
  },
  {
    id: 2,
    date: "Mar 2025",
    title: "Han Soo Bin joins STEP Lab as M.S. Student",
    category: "Lab News",
    content: "We welcome Han Soo Bin (한수빈) as our first M.S. student. Soo Bin received her B.S. in Health Convergence & Biology (Double Major) from Ewha Womans University (2024). Her research will focus on climate change, invasive species dynamics, and emerging infectious disease risks.",
    link: ""
  },
  {
    id: 3,
    date: "Mar 2025",
    title: "SeungMi Kim and Jang Eung Pyo join as Intern Researchers",
    category: "Lab News",
    content: "We are excited to welcome two new intern researchers: SeungMi Kim (김승미) from UNIST and Jang Eung Pyo (장응표) from Keimyung University. Their research will span air quality health impacts, machine learning applications, and urban ecology.",
    link: ""
  },
  {
    id: 4,
    date: "2026",
    title: "New paper: Perinatal air pollution exposure and autism spectrum disorder",
    category: "Publication",
    content: "Our paper 'Perinatal exposure to gaseous pollutants and autism spectrum disorder in children: A nested case-control study in the Nurses' Health Study II cohort' has been published in Environmental Science and Pollution Research (2026). The study examines the relationship between gaseous pollutant exposure during the perinatal period and autism risk.",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:ns9cj8rnVeAC"
  },
  {
    id: 5,
    date: "2026",
    title: "New paper: Fine particulate matter and mortality across subpopulations",
    category: "Publication",
    content: "Our paper 'Temporal variation in the association between short-term exposure to fine particulate matter and mortality across subpopulations in North Carolina and Michigan, US' is published in Epidemiology (2026). Co-authored with RK Stewart, H Kim, Y Song, ML Bell, and others.",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:RGFaLdJalmkC"
  },
  {
    id: 6,
    date: "2025",
    title: "Presentation at ISEE 2025",
    category: "Presentation",
    content: "Prof. Choi presented research on climate change and environmental health disparities at the International Society for Environmental Epidemiology (ISEE) Annual Conference 2025.",
    link: ""
  },
  {
    id: 7,
    date: "2025",
    title: "New paper: Early childhood greenspace exposure and neurodevelopmental delays",
    category: "Publication",
    content: "Our study 'Preconception, prenatal and early childhood exposure to green space and risk of neurodevelopmental delays: a national cohort study among Medicaid enrollees' is published in Environment International (2025). The paper investigates how green space access during early life stages affects child neurodevelopment.",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:JV2RwH3_ST0C"
  },
  {
    id: 8,
    date: "2025",
    title: "New paper: Temperature and firearm mortality trends",
    category: "Publication",
    content: "Our paper 'Temporal trends in the association between temperature and firearm mortality' is published in Environmental Research (2025). Co-authored with S Heo and ML Bell, this study examines how rising temperatures relate to firearm mortality over time.",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:maZDTaKrznsC"
  },
  {
    id: 9,
    date: "2025",
    title: "New paper: Does greenspace reduce the temperature-crime link?",
    category: "Publication",
    content: "Our observational study 'Does greenspace influence the associations between ambient temperature and violent crime?' is published in Environmental Research Letters (2025). Co-authored with S Heo, SW Delaney, P James, ML Bell, it investigates how urban greenspace may modify the temperature-violent crime relationship.",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:blknAaTinKkC"
  },
  {
    id: 10,
    date: "2025",
    title: "New paper: Particulate matter and heart rate variability — NPJ Digital Medicine",
    category: "Publication",
    content: "Our paper 'Association between exposure to particulate matter and heart rate variability in vulnerable and susceptible individuals' is published in NPJ Digital Medicine (2025). Co-authored with YW Jeong, Y Park, Y Lee, JY Jung, DR Kang, the study uses wearable digital health data to assess cardiovascular effects of air pollution.",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:bEWYMUwI8FkC"
  },
  {
    id: 11,
    date: "2025",
    title: "New paper: Health impacts of US energy transitions by 2050",
    category: "Publication",
    content: "Our paper 'Human Health Impacts of Energy Transitions across the United States among Sociodemographic Subpopulations for the Year 2050' is published in Environmental Science & Technology (2025). Co-authored with RK Stewart, H Kim, Y Song, ML Bell and others, it models how energy transitions affect health across communities.",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:R3hNpaxXUhUC"
  },
  {
    id: 12,
    date: "2024",
    title: "Paper published: Temperature, crime, and violence — EHP",
    category: "Publication",
    content: "Our systematic review and meta-analysis 'Temperature, crime, and violence: A systematic review and meta-analysis' has been published in Environmental Health Perspectives 132(10) (2024). Co-authored with S Heo, D Foo, Y Song, R Stewart, J Son, ML Bell.",
    link: "https://ehp.niehs.nih.gov/doi/full/10.1289/EHP14300"
  },
  {
    id: 13,
    date: "2022",
    title: "Paper published: Greenness, heat, and mortality — eBioMedicine",
    category: "Publication",
    content: "Our multi-city multi-country study 'Effect modification of greenness on the association between heat and mortality' has been published in eBioMedicine 84, 104251 (2022). The study demonstrates how urban greenspace can buffer the deadly effects of extreme heat.",
    link: "https://www.thelancet.com/journals/ebiom/article/PIIS2352-3964%2822%2900433-9/fulltext"
  },
  {
    id: 14,
    date: "2021",
    title: "Paper published: Temperature-mortality in North Carolina — Science of The Total Environment",
    category: "Publication",
    content: "Our study 'Temperature-mortality relationship in North Carolina, USA: Regional and urban-rural differences' has been published in Science of The Total Environment 787, 147672 (2021).",
    link: "https://www.sciencedirect.com/science/article/abs/pii/S0048969721027431"
  }
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const categoryColors: Record<string, string> = {
  "Publication": "bg-accent/10 text-accent border-accent/20",
  "Award": "bg-amber-50 text-amber-700 border-amber-200",
  "Lab News": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Presentation": "bg-blue-50 text-blue-700 border-blue-200",
};

export default function News() {
  return (
    <div className="min-h-screen bg-white pt-12 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">News</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Latest publications, announcements, and updates from STEP Lab.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-10 max-w-4xl"
        >
          {newsItems.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              className="relative pl-8 md:pl-0"
            >
              <div className="hidden md:block absolute left-[72px] top-0 bottom-0 w-px bg-gray-200 -z-10"></div>
              <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-gray-200 -z-10"></div>

              <div className="flex flex-col md:flex-row gap-4 md:gap-10">
                <div className="md:w-[72px] flex-shrink-0 pt-1 relative">
                  <div className="absolute left-[-32.5px] md:left-[68.5px] top-2.5 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-white"></div>
                  <div className="flex items-center text-sm font-mono text-gray-400">
                    <Calendar size={13} className="mr-1.5" />
                    {item.date}
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-xl p-6 md:p-8 hover:shadow-md transition-shadow group w-full">
                  <span className={`inline-block px-2.5 py-0.5 border rounded text-xs font-medium mb-3 ${categoryColors[item.category] ?? "bg-gray-100 text-gray-600 border-gray-200"}`}>
                    {item.category}
                  </span>
                  <h2 className="font-serif text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {item.content}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center text-sm font-medium text-accent hover:text-primary transition-colors"
                    >
                      <ExternalLink size={14} className="mr-1.5" /> View Paper
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
