import { motion, AnimatePresence } from "framer-motion";
import { Mail, Linkedin, BookOpen, FileText, MapPin } from "lucide-react";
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
  { years: "2016 – 2018", role: "M.S. Biostatistics & Epidemiology", place: "Graduate School of Public Health, Seoul National University" },
  { years: "2012 – 2016", role: "B.S. Education & Statistics (Double-Major)", place: "Korea University" },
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

const students = [
  {
    id: "ms1",
    name: "Han Soo Bin",
    nameKo: "한수빈",
    role: "M.S. Student",
    education: "B.S. Health Convergence & Biology (Double Major), Ewha Womans University, 2024",
    research: "Examining how climate change alters invasive species dynamics and exploring the potential implications for emerging infectious disease risks.",
    keywords: ["Climate Change", "Invasive Species", "Infectious Diseases"],
    email: "soobin13329@kaist.ac.kr"
  },
  {
    id: "intern1",
    name: "SeungMi Kim",
    nameKo: "김승미",
    role: "Intern Researcher",
    education: "M.S. Graduate School of Carbon Neutrality, UNIST, 2026 / B.S. Urban Earth and Environmental Engineering, UNIST, 2024",
    research: "Understanding the health impacts of air quality and climate change through machine learning and data-driven analysis.",
    keywords: ["Climate Change", "Health Impact Assessment", "Machine-Learning Application"],
    email: "sngmi510@gmail.com"
  },
  {
    id: "intern2",
    name: "Jang Eung Pyo",
    nameKo: "장응표",
    role: "Intern Researcher",
    education: "B.S. Environmental Engineering & Biological Sciences (Double Major), Keimyung University, 2026",
    research: "Urban ecology and nature–health relationships, focusing on green space, blue space, and biodiversity exposure using GIS and ecological modeling approaches.",
    keywords: ["Urban Ecology", "Nature & Health", "GIS / Remote Sensing"],
    email: "yes_explorer@naver.com"
  }
];

function StudentCard({ member }: { member: typeof students[0] }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all group"
      data-testid={`member-${member.id}`}
    >
      <div className="h-2 bg-accent/30 group-hover:bg-accent transition-colors"></div>
      <div className="p-6">
        <div className="mb-1">
          <span className="text-xs font-bold tracking-widest uppercase text-accent/70">{member.role}</span>
        </div>
        <h3 className="font-serif text-xl font-bold text-primary group-hover:text-accent transition-colors">
          {member.name}
        </h3>
        <p className="text-sm text-gray-400 mb-4">{member.nameKo}</p>

        <div className="mb-3">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Education</p>
          <p className="text-sm text-gray-600 leading-relaxed">{member.education}</p>
        </div>

        <div className="mb-4">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Research Interest</p>
          <p className="text-sm text-gray-700 leading-relaxed">{member.research}</p>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {member.keywords.map(kw => (
            <span key={kw} className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent font-medium">{kw}</span>
          ))}
        </div>

        <div className="pt-4 border-t border-gray-100">
          <a
            href={`mailto:${member.email}`}
            className="flex items-center text-sm text-gray-500 hover:text-accent transition-colors"
          >
            <Mail size={14} className="mr-2" />
            {member.email}
          </a>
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
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <div className="flex flex-col lg:flex-row">
                  {/* Photo */}
                  <div className="lg:w-72 flex-shrink-0">
                    <img
                      src={professorPhoto}
                      alt="Prof. Hayon Michelle Choi"
                      className="w-full h-72 lg:h-full object-cover object-top"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 p-8 md:p-10">
                    <h3 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-1">
                      Hayon Michelle Choi, Ph.D.
                    </h3>
                    <p className="text-accent font-medium mb-1">Assistant Professor</p>
                    <p className="text-gray-500 text-sm mb-5">Graduate School of Green Growth &amp; Sustainability, KAIST</p>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 mb-6 text-sm text-gray-500">
                      <a href="mailto:hayon.michelle@kaist.ac.kr" className="flex items-center hover:text-accent transition-colors">
                        <Mail size={14} className="mr-1.5" /> hayon.michelle@kaist.ac.kr
                      </a>
                      <a href="https://scholar.google.co.kr/citations?user=xcD-PDIAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-accent transition-colors">
                        <BookOpen size={14} className="mr-1.5" /> Google Scholar
                      </a>
                      <a href="https://www.linkedin.com/in/hayon-michelle-choi-aa301819a/" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-accent transition-colors">
                        <Linkedin size={14} className="mr-1.5" /> LinkedIn
                      </a>
                      <a href="https://drive.google.com/file/d/17XQtqNDbXmhuq9s6HXXl6NXMhREOMbLG/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-accent transition-colors">
                        <FileText size={14} className="mr-1.5" /> CV
                      </a>
                      <span className="flex items-center text-gray-400">
                        <MapPin size={14} className="mr-1.5" /> N26-326, KAIST, 291 Daehak-ro, Yuseong, Daejeon
                      </span>
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-8">
                      Hayon is an Assistant Professor at KAIST in the Graduate School of Green Growth &amp; Sustainability. Hayon received her Ph.D. in Environmental Studies at Yale University, working with{" "}
                      <a href="https://bell-lab.yale.edu/people/michelle-bell" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Prof. Michelle L. Bell</a>.
                      At Yale, Hayon's research focused on the disparity of climate change health impacts among different environmental and social settings. Hayon worked as a Postdoctoral Fellow with{" "}
                      <a href="https://hsph.harvard.edu/research/weisskopf-lab/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Prof. Marc Weisskopf</a>{" "}
                      and Prof. Stefania Papatheodorou at Harvard University, studying the association between environmental hazards and neurodevelopmental disorders of children. At KAIST, Hayon aims to expand the work mitigating the health disparities from climate change through technology and data-driven solutions.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-xs font-bold tracking-widest uppercase text-primary/50 mb-4">Education &amp; Experience</h4>
                        <ul className="space-y-3">
                          {education.map((e, i) => (
                            <li key={i} className="flex gap-3 text-sm">
                              <span className="text-accent font-mono whitespace-nowrap flex-shrink-0">{e.years}</span>
                              <span>
                                <span className="font-semibold text-primary">{e.role}</span>
                                <br />
                                <span className="text-gray-500">{e.place}</span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold tracking-widest uppercase text-primary/50 mb-4">Honors &amp; Awards</h4>
                        <ul className="space-y-3">
                          {awards.map((a, i) => (
                            <li key={i} className="flex gap-3 text-sm">
                              <span className="text-accent font-mono flex-shrink-0">{a.year}</span>
                              <span>
                                <span className="font-semibold text-primary">{a.award}</span>
                                <br />
                                <span className="text-gray-500">{a.org}</span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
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
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {students.map(member => (
                  <StudentCard key={member.id} member={member} />
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
