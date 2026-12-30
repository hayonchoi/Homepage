import { PageHeader, textLink } from "@/components/site";
const professorPhoto = `${import.meta.env.BASE_URL}professor-choi.webp`;

const education = [
  { years: "2025 – present", role: "Assistant Professor", place: "Graduate School of Green Growth & Sustainability, KAIST" },
  { years: "2023 – 2025", role: "Postdoctoral Fellow", place: "T.H. Chan School of Public Health, Harvard University" },
  { years: "2019 – 2023", role: "Ph.D. Environmental Studies", place: "Yale University" },
  { years: "", role: "M.S. Biostatistics & Epidemiology", place: "Graduate School of Public Health, Seoul National University" },
  { years: "", role: "B.S. Education & Statistics (Double-Major)", place: "Korea University" },
];

// 지금 화면에는 나오지 않는 목록 (필요하면 아래에서 사용)
export const awards = [
  { award: "Pre-Dissertation Grants", org: "Yale Institute for Biospheric Studies", year: "2021" },
  { award: "Student Research Fellowship", org: "Hixon Center for Urban Ecology", year: "2021" },
  { award: "Student Research Fellowship", org: "Environmental Justice and Health Initiative", year: "2020" },
  { award: "Poster Presentation Award", org: "The Korean Society for Preventive Medicine", year: "2018" },
  { award: "Best Paper Competition Award", org: "The Korean Society of Epidemiology", year: "2017" },
  { award: "Poster Presentation Award", org: "The Korean Society for Preventive Medicine", year: "2017" },
  { award: "Oral Presentation Award", org: "The Korean Society of Health Informatics and Statistics", year: "2016" },
];

const BASE = import.meta.env.BASE_URL;
const students = [
  {
    id: "phd1",
    name: "SeungMi Kim",
    nameKo: "김승미",
    role: "Ph.D. student",
    education: "M.S. Graduate School of Carbon Neutrality, UNIST, 2026 / B.S. Urban Earth and Environmental Engineering, UNIST, 2024",
    research: "Understanding the health impacts of air quality and climate change through machine learning and data-driven analysis.",
    keywords: ["Climate Change", "Health Impact Assessment", "Machine-Learning Application"],
    email: "sngmi510@gmail.com",
    photo: `${BASE}student-kimseungmi.webp`
  },
  {
    id: "phd2",
    name: "Jeong Hyeonju",
    nameKo: "정현주",
    role: "Ph.D. student",
    education: "",
    research: "",
    keywords: ["Environmental health", "Sustainable growth", "Climate impact"],
    email: "hjjeong@kaist.ac.kr",
    photo: `${BASE}student-jeong-hyeonju.jpg`
  },
  {
    id: "ms1",
    name: "Soobin Han",
    nameKo: "한수빈",
    role: "M.S. Student",
    education: "B.S. Health Convergence & Biology (Double Major), Ewha Womans University, 2024",
    research: "Examining how climate change alters invasive species dynamics and exploring the potential implications for emerging infectious disease risks.",
    keywords: ["Climate Change", "Invasive Species", "Infectious Diseases"],
    email: "soobin13329@kaist.ac.kr",
    photo: `${BASE}student-hansubin.webp`
  },
  {
    id: "ms2",
    name: "Kim Taeyoung",
    nameKo: "김태영",
    role: "M.S. Student",
    education: "",
    research: "",
    keywords: ["Environmental Health", "Data-driven Platform", "GIS / ML"],
    email: "taeyoung_kim@kaist.ac.kr",
    photo: `${BASE}student-kim-taeyoung.webp`
  },
  {
    id: "intern1",
    name: "EungPyo Jang",
    nameKo: "장응표",
    role: "Intern Researcher",
    education: "B.S. Environmental Engineering & Biological Sciences (Double Major), Keimyung University, 2026",
    research: "Urban ecology and nature–health relationships, focusing on green space, blue space, and biodiversity exposure using GIS and ecological modeling approaches.",
    keywords: ["Urban Ecology", "Nature & Health", "GIS / Remote Sensing"],
    email: "yes_explorer@naver.com",
    photo: `${BASE}student-jangeungpyo.webp`
  },
  {
    id: "intern2",
    name: "Seongyun Ku",
    nameKo: "구성윤",
    role: "Intern Researcher",
    education: "",
    research: "",
    keywords: ["Healthy Buildings", "Cyber-Physical Systems", "Multimodal Sensing"],
    email: "seongyun.ku@stonybrook.edu",
    photo: `${BASE}student-ku-seongyun.jpg`
  },
  {
    id: "intern3",
    name: "Sunwoo Yu",
    nameKo: "유선우",
    role: "Intern Researcher",
    education: "B.S. Nursing, Korea University",
    research: "",
    keywords: ["Wildfire & Health", "U.S. Mortality Data", "Data Preprocessing"],
    email: "cy12331@korea.ac.kr",
    photo: ""
  },
  {
    id: "intern4",
    name: "Jihyun Yoo",
    nameKo: "유지현",
    role: "Intern Researcher",
    education: "",
    research: "",
    keywords: ["Commuting & Health", "Environmental Exposure", "Systematic Review"],
    email: "jihyn.yoo@gmail.com",
    photo: ""
  }
];

const studentGroups = [
  { title: "Ph.D. Students", members: students.filter(member => member.role === "Ph.D. student") },
  { title: "M.S. Students", members: students.filter(member => member.role === "M.S. Student") },
  { title: "Interns", members: students.filter(member => member.role === "Intern Researcher") }
];

const profileLinks = [
  { label: "Google Scholar", href: "https://scholar.google.co.kr/citations?user=xcD-PDIAAAAJ&hl=en" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hayon-michelle-choi-aa301819a/" },
  { label: "CV", href: "https://drive.google.com/file/d/17XQtqNDbXmhuq9s6HXXl6NXMhREOMbLG/view?usp=sharing" },
];

function StudentCard({ member }: { member: (typeof students)[number] }) {
  return (
    <li data-testid={`member-${member.id}`}>
      {member.photo ? (
        <img src={member.photo} alt={member.name} loading="lazy" className="aspect-[3/4] w-full rounded bg-secondary object-cover object-top" />
      ) : (
        <div aria-hidden="true" className="flex aspect-[3/4] w-full items-center justify-center rounded bg-[#dfe9e6] font-serif text-5xl font-semibold text-accent">
          {member.name.split(" ").map((n) => n[0]).join("")}
        </div>
      )}
      <h4 className="mt-4 text-xl md:text-2xl">{member.name}</h4>
      <p lang="ko" className="mt-1 text-muted-foreground">{member.nameKo}</p>
      <p className="mt-2 text-[15px] leading-relaxed">{member.keywords.join(", ")}</p>
      <a href={`mailto:${member.email}`} aria-label={`Email ${member.name}`} className={`inline-block py-2 text-[15px] ${textLink}`}>Email</a>
    </li>
  );
}

export default function People() {
  return (
    <div>
      <PageHeader title="People">
        Meet the researchers working to understand and address the health impacts of climate change.
      </PageHeader>

      <section className="bg-white py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <img src={professorPhoto} alt="Prof. Hayon Michelle Choi" width={1000} height={1202} className="aspect-[5/6] w-full max-w-[480px] self-start rounded object-cover object-top" />
          <div>
            <h2 className="text-4xl md:text-5xl">Hayon Michelle Choi, Ph.D.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Principal Investigator, Assistant Professor
              <br />
              Graduate School of Green Growth &amp; Sustainability, KAIST
            </p>
            <p className="mt-7 max-w-[42em] text-[17px] leading-relaxed">
              Hayon is an Assistant Professor at KAIST in the Graduate School of Green Growth &amp; Sustainability. Hayon received her Ph.D. in Environmental Studies at Yale University, working with{" "}
              <a href="https://bell-lab.yale.edu/people/michelle-bell" target="_blank" rel="noopener noreferrer" className={textLink}>Prof. Michelle L. Bell</a>.
              At Yale, Hayon's research focused on the disparity of climate change health impacts among different environmental and social settings. Hayon worked as a Postdoctoral Fellow with{" "}
              <a href="https://hsph.harvard.edu/research/weisskopf-lab/" target="_blank" rel="noopener noreferrer" className={textLink}>Prof. Marc Weisskopf</a>{" "}
              and Prof. Stefania Papatheodorou at Harvard University, studying the association between environmental hazards and neurodevelopmental disorders of children. At KAIST, Hayon aims to expand the work mitigating the health disparities from climate change through technology and data-driven solutions.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-1">
              <li><a href="mailto:hayon.michelle@kaist.ac.kr" className={`inline-block py-2 ${textLink}`}>hayon.michelle@kaist.ac.kr</a></li>
              {profileLinks.map((l) => (
                <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer" className={`inline-block py-2 ${textLink}`}>{l.label}</a></li>
              ))}
            </ul>
            <p className="mt-2 text-muted-foreground">N26-326, KAIST, 291 Daehak-ro, Yuseong, Daejeon</p>

            <h3 className="mt-12 text-2xl md:text-3xl">Education and experience</h3>
            <ul className="mt-5">
              {education.map((e) => (
                <li key={e.role} className="grid gap-1 border-t border-border py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                  <span className="text-muted-foreground">{e.years}</span>
                  <span><strong className="font-semibold">{e.role}</strong><br />{e.place}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <h2 className="text-4xl md:text-[52px]">Students and researchers</h2>
        {studentGroups.map((group) => (
          <div key={group.title} className="mt-12 grid gap-6 border-t border-border pt-8 lg:grid-cols-[180px_1fr] lg:gap-10">
            <h3 className="text-2xl">{group.title}</h3>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-x-8 xl:grid-cols-4">
              {group.members.map((member) => <StudentCard key={member.id} member={member} />)}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
