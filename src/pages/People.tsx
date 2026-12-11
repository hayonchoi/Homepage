import { motion, AnimatePresence } from "framer-motion";
import { Mail, Linkedin, BookOpen, FileText, MapPin, User } from "lucide-react";
import { useState } from "react";
const professorPhoto = `${import.meta.env.BASE_URL}professor-choi.png`;

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const education = [
  { years: "2025 – present", role: "Assistant Professor", place: "Graduate School of Green Growth & Sustainability, KAIST" },
  { years: "2023 – 2025", role: "Postdoctoral Fellow", place: "T.H. Chan School of Public Health, Harvard University" },
  { years: "2019 – 2023", role: "Ph.D. Environmental Studies", place: "Yale University" },
  { years: "", role: "M.S. Biostatistics & Epidemiology", place: "Graduate School of Public Health, Seoul National University" },
  { years: "", role: "B.S. Education & Statistics (Double-Major)", place: "Korea University" },
];

const awards = [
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
    photo: `${BASE}student-kimseungmi.png`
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
    photo: `${BASE}student-hansubin.png`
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
    photo: `${BASE}student-kim-taeyoung.png`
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
    photo: `${BASE}student-jangeungpyo.png`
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

function StudentCard({ member }: { member: (typeof students)[number] }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300"
      data-testid={`member-${member.id}`}
    >
      {/* Photo */}
      <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
        {member.photo ? (
        <img
          src={member.photo}
          alt={member.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.currentTarget.parentElement as HTMLElement).style.background = "#e5e7eb";
            e.currentTarget.style.display = "none";
          }}
        />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <User size={72} className="text-gray-300" strokeWidth={1.25} />
          </div>
        )}
        {/* Email icon — bottom-right */}
        <a
          href={`mailto:${member.email}`}
          className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-accent flex items-center justify-center shadow-lg hover:bg-accent/80 transition-colors"
          title={member.email}
        >
          <Mail size={15} className="text-white" />
        </a>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-bold text-primary text-base leading-tight group-hover:text-accent transition-colors">
          {member.name}
        </h3>
        <p className="text-xs text-gray-400 mb-1">{member.nameKo}</p>
        <p className="text-xs font-semibold text-accent/80 tracking-wide uppercase mb-3">{member.role}</p>

        <div className="flex flex-wrap gap-1">
          {member.keywords.map(kw => (
            <span key={kw} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-medium">{kw}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

const tabs = [
  { id: "pi", label: "Principal Investigator" },
  { id: "students", label: "Students & Researchers" },
];

export default function People() {
  const [activeTab, setActiveTab] = useState<"pi" | "students">("pi");

  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">People</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Meet the researchers working to understand and address the health impacts of climate change.
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mb-12 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "pi" | "students")}
              className={`relative px-6 py-3 text-sm font-semibold transition-colors focus:outline-none ${
                activeTab === tab.id
                  ? "text-accent"
                  : "text-gray-500 hover:text-primary"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "pi" && (
            <motion.div
              key="pi"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                {/* Banner */}
                <div className="relative flex flex-col md:flex-row bg-gradient-to-r from-primary via-primary/90 to-teal-600 min-h-[320px]">
                  {/* Left — text content */}
                  <div className="flex-1 p-10 md:p-12 flex flex-col justify-center z-10">
                    <p className="text-accent text-xs font-bold tracking-widest uppercase mb-4">Principal Investigator</p>
                    <h3 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight mb-3">
                      Hayon Michelle Choi,<br />Ph.D.
                    </h3>
                    <p className="text-white/70 text-sm mb-6">
                      Assistant Professor<br />
                      Graduate School of Green Growth &amp; Sustainability, KAIST
                    </p>
                    <div className="flex flex-wrap gap-3 text-sm">
                      <a href="mailto:hayon.michelle@kaist.ac.kr" className="flex items-center gap-1.5 text-white/60 hover:text-accent transition-colors">
                        <Mail size={13} /> hayon.michelle@kaist.ac.kr
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-4">
                      <a href="https://scholar.google.co.kr/citations?user=xcD-PDIAAAAJ&hl=en" target="_blank" rel="noopener noreferrer"
                        className="px-4 py-1.5 rounded-full border border-white/30 text-white/80 text-xs hover:bg-white/10 transition-colors flex items-center gap-1.5">
                        <BookOpen size={12} /> Google Scholar
                      </a>
                      <a href="https://www.linkedin.com/in/hayon-michelle-choi-aa301819a/" target="_blank" rel="noopener noreferrer"
                        className="px-4 py-1.5 rounded-full border border-white/30 text-white/80 text-xs hover:bg-white/10 transition-colors flex items-center gap-1.5">
                        <Linkedin size={12} /> LinkedIn
                      </a>
                      <a href="https://drive.google.com/file/d/17XQtqNDbXmhuq9s6HXXl6NXMhREOMbLG/view?usp=sharing" target="_blank" rel="noopener noreferrer"
                        className="px-4 py-1.5 rounded-full border border-white/30 text-white/80 text-xs hover:bg-white/10 transition-colors flex items-center gap-1.5">
                        <FileText size={12} /> CV
                      </a>
                    </div>
                  </div>

                  {/* Right — photo */}
                  <div className="md:w-72 flex-shrink-0 relative overflow-hidden">
                    <img
                      src={professorPhoto}
                      alt="Prof. Hayon Michelle Choi"
                      className="w-full h-72 md:h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-transparent to-transparent md:bg-gradient-to-l" />
                  </div>
                </div>

                {/* Details below banner */}
                <div className="bg-white p-8 md:p-10">
                  <p className="text-gray-600 leading-relaxed mb-8">
                    Hayon is an Assistant Professor at KAIST in the Graduate School of Green Growth &amp; Sustainability. Hayon received her Ph.D. in Environmental Studies at Yale University, working with{" "}
                    <a href="https://bell-lab.yale.edu/people/michelle-bell" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Prof. Michelle L. Bell</a>.
                    At Yale, Hayon's research focused on the disparity of climate change health impacts among different environmental and social settings. Hayon worked as a Postdoctoral Fellow with{" "}
                    <a href="https://hsph.harvard.edu/research/weisskopf-lab/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Prof. Marc Weisskopf</a>{" "}
                    and Prof. Stefania Papatheodorou at Harvard University, studying the association between environmental hazards and neurodevelopmental disorders of children. At KAIST, Hayon aims to expand the work mitigating the health disparities from climate change through technology and data-driven solutions.
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-2 mb-8 text-sm text-gray-400 border-b border-gray-100 pb-8">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} /> N26-326, KAIST, 291 Daehak-ro, Yuseong, Daejeon
                    </span>
                  </div>

                  <h4 className="text-xs font-bold tracking-widest uppercase text-primary/50 mb-4">Education &amp; Experience</h4>
                  <ul className="space-y-3">
                    {education.map((e, i) => (
                      <li key={i} className="flex gap-3 text-sm">
                        {e.years ? (
                          <span className="text-accent font-mono whitespace-nowrap flex-shrink-0">{e.years}</span>
                        ) : (
                          <span className="w-[5.5rem] flex-shrink-0" />
                        )}
                        <span>
                          <span className="font-semibold text-primary">{e.role}</span>
                          <br />
                          <span className="text-gray-500">{e.place}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "students" && (
            <motion.div
              key="students"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              {studentGroups.map(group => (
                <section key={group.title} className="mb-14 last:mb-0">
                  <h2 className="font-serif text-3xl font-bold text-primary mb-6">{group.title}</h2>
                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-2 md:grid-cols-3 gap-6"
                  >
                    {group.members.map(member => (
                      <StudentCard key={member.id} member={member} />
                    ))}
                  </motion.div>
                </section>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
