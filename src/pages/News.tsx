import { motion } from "framer-motion";
import { Calendar, ExternalLink } from "lucide-react";

export type NewsItem = {
  id: number;
  date: string;
  title: string;
  category: string;
  content: string;
  link: string;
  images?: string[]; // public/news 폴더에 올린 사진 파일 이름들 (선택)
};

export const newsItems: NewsItem[] = [
  {
    id: 7,
    date: "Nov 12, 2026",
    title: "Jeong Hyeonju receives Best Poster Presentation Award at KSEH 2026 Fall Conference",
    category: "Award",
    content: "Congratulations to Ph.D. student Jeong Hyeonju (정현주), who received the Elsevier Certificate of Best Environmental Health Presentation Award for her poster presentation at the 2026 Fall Conference of the Korean Society of Environmental Health (KSEH), held in Gangneung, November 11–13, 2026.",
    link: "",
    images: ["ksehealth-2026-award-1.webp", "ksehealth-2026-award-2.webp"]
  },
  {
    id: 8,
    date: "Oct 2026",
    title: "New paper: Perinatal PM2.5 exposure and social responsiveness in children",
    category: "Publication",
    content: "Prof. Hayon Michelle Choi's first-author paper 'Association between perinatal fine particulate matter and social responsiveness in children' has been published in Environmental Advances (2026). The study examines whether perinatal PM2.5 exposure is associated with quantitatively measured autism-related traits in children with and without an autism diagnosis, and which developmental windows matter most.",
    link: "https://www.sciencedirect.com/science/article/pii/S2666765726000931"
  },
  {
    id: 6,
    date: "Oct 2026",
    title: "Research exchange visit to Yale and Harvard",
    category: "Lab News",
    content: "In mid-October 2026, Prof. Hayon Michelle Choi, Ph.D. student SeungMi Kim (김승미), and M.S. student Kim Taeyoung (김태영) visited the Yale School of the Environment and the Harvard T.H. Chan School of Public Health for a research exchange. The team presented ongoing STEP Lab research on climate, temperature, and health, and discussed future collaborations with researchers at both institutions.",
    link: "",
    images: ["us-visit-2026-yale-talk.webp", "us-visit-2026-yale-seminar.webp", "us-visit-2026-yale-room.webp", "us-visit-2026-harvard.webp"]
  },
  {
    id: 5,
    date: "Aug 2026",
    title: "New Ph.D., M.S., and intern researchers join STEP Lab",
    category: "Lab News",
    content: "We are pleased to welcome four new members to STEP Lab: SeungMi Kim (김승미) and Jeong Hyeonju (정현주) as Ph.D. students, Kim Taeyoung (김태영) as an M.S. student, and Seongyun Ku (구성윤) as an intern researcher. Their research interests span environmental health, climate impact, sustainable growth, healthy buildings, cyber-physical systems, multimodal sensing, and data-driven approaches.",
    link: ""
  },
  {
    id: 4,
    date: "Mar 2026",
    title: "New paper: Perinatal air pollution exposure and autism spectrum disorder",
    category: "Publication",
    content: "Our paper 'Perinatal exposure to gaseous pollutants and autism spectrum disorder in children: A nested case-control study in the Nurses' Health Study II cohort' has been published in Environmental Science and Pollution Research (2026). The study examines the relationship between gaseous pollutant exposure during the perinatal period and autism risk.",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xcD-PDIAAAAJ&sortby=pubdate&citation_for_view=xcD-PDIAAAAJ:ns9cj8rnVeAC"
  },
  {
    id: 3,
    date: "Feb 2026",
    title: "SeungMi Kim and Jang Eung Pyo join as Intern Researchers",
    category: "Lab News",
    content: "We are excited to welcome two new intern researchers: SeungMi Kim (김승미) from UNIST and Jang Eung Pyo (장응표) from Keimyung University. Their research will span air quality health impacts, machine learning applications, and urban ecology.",
    link: ""
  },
  {
    id: 2,
    date: "Sep 2025",
    title: "Han Soo Bin joins STEP Lab as M.S. Student",
    category: "Lab News",
    content: "We welcome Han Soo Bin (한수빈) as our first M.S. student. Soo Bin received her B.S. in Health Convergence & Biology (Double Major) from Ewha Womans University (2024). Her research will focus on climate change, invasive species dynamics, and emerging infectious disease risks.",
    link: ""
  },
  {
    id: 9,
    date: "Aug 2025",
    title: "New paper: Green space exposure and neurodevelopmental delays among Medicaid enrollees",
    category: "Publication",
    content: "Prof. Hayon Michelle Choi's first-author paper 'Preconception, prenatal and early childhood exposure to green space and risk of neurodevelopmental delays: a national cohort study among Medicaid enrollees' has been published in Environment International (2025). Using a national cohort of more than 1.8 million mother–child pairs, the study examines how green space exposure before, during, and after pregnancy relates to children's neurodevelopment in socioeconomically disadvantaged populations.",
    link: "https://www.sciencedirect.com/science/article/pii/S0160412025004179"
  },
  {
    id: 10,
    date: "Jun 2025",
    title: "New paper: Temporal trends in temperature and firearm mortality",
    category: "Publication",
    content: "Prof. Hayon Michelle Choi's first-author paper 'Temporal trends in the association between temperature and firearm mortality' has been published in Environmental Research (2025). The study analyzes firearm mortality attributable to high temperatures in Alabama and Georgia from 2000 to 2020, with a focus on differences by race/ethnicity and sex.",
    link: "https://www.sciencedirect.com/science/article/pii/S0013935125006358"
  },
  {
    id: 1,
    date: "Jun 2025",
    title: "STEP Lab officially launched at KAIST",
    category: "Lab News",
    content: "The STEP Lab (Smart Transformation for Environmental Public-health) has officially opened at the Graduate School of Green Growth & Sustainability, KAIST. Prof. Hayon Michelle Choi joins KAIST as Assistant Professor, bringing her expertise in climate change, environmental epidemiology, and public health.",
    link: ""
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
                  {item.images && item.images.length > 0 && (
                    <div className={`mt-5 grid gap-3 ${item.images.length > 1 ? "sm:grid-cols-2" : ""}`}>
                      {item.images.map((src) => (
                        <a key={src} href={`${import.meta.env.BASE_URL}news/${src}`} target="_blank" rel="noopener noreferrer">
                          <img
                            src={`${import.meta.env.BASE_URL}news/${src}`}
                            alt={item.title}
                            loading="lazy"
                            className="w-full aspect-[4/3] object-cover rounded-lg border border-gray-200"
                          />
                        </a>
                      ))}
                    </div>
                  )}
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
