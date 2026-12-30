import { PageHeader, textLink } from "@/components/site";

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

export default function News() {
  return (
    <div className="pb-24">
      <PageHeader title="News">Latest publications, announcements, and updates from STEP Lab.</PageHeader>

      <ul className="wrap">
        {newsItems.map((item) => (
          <li key={item.id} id={`news-${item.id}`} className="grid scroll-mt-20 gap-3 border-t border-border py-10 md:py-14 lg:grid-cols-[180px_1fr] lg:gap-10">
            <p className="text-muted-foreground lg:pt-1.5">
              {item.date}
              <br className="hidden lg:block" />
              <span className="lg:hidden">, </span>
              {item.category}
            </p>
            <article>
              <h2 className="max-w-[26em] text-2xl md:text-3xl">{item.title}</h2>
              <p className="mt-4 max-w-[42em] text-[17px] leading-relaxed">{item.content}</p>
              {item.link && (
                <a href={item.link} target="_blank" rel="noopener noreferrer" className={`mt-4 inline-block ${textLink}`}>Read the paper</a>
              )}
              {item.images && item.images.length > 0 && (
                <div className="mt-7 grid max-w-[960px] grid-cols-2 gap-3 md:gap-4">
                  {item.images.map((src, i) => (
                    <a key={src} href={`${import.meta.env.BASE_URL}news/${src}`} target="_blank" rel="noopener noreferrer">
                      <img
                        src={`${import.meta.env.BASE_URL}news/${src}`}
                        alt={`${item.title}, photo ${i + 1}`}
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded object-cover"
                      />
                    </a>
                  ))}
                </div>
              )}
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
