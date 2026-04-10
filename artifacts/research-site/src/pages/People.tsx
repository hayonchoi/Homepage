import { motion } from "framer-motion";
import { Mail, GraduationCap, ExternalLink } from "lucide-react";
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

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
};

const mastersStudents = [
  {
    id: "ms1",
    name: "Han Soo Bin",
    nameKo: "한수빈",
    education: "B.S. Health Convergence & Biology (Double Major), Ewha Womans University, 2024",
    research: "Examining how climate change alters invasive species dynamics and exploring the potential implications for emerging infectious disease risks.",
    keywords: ["Climate Change", "Invasive Species", "Infectious Diseases"],
    email: "soobin13329@kaist.ac.kr"
  }
];

const interns = [
  {
    id: "intern1",
    name: "SeungMi Kim",
    nameKo: "김승미",
    education: "M.S. Graduate School of Carbon Neutrality, UNIST, 2026 / B.S. Urban Earth and Environmental Engineering, UNIST, 2024",
    research: "Understanding the health impacts of air quality and climate change through machine learning and data-driven analysis.",
    keywords: ["Climate Change", "Health Impact Assessment", "Machine-Learning Application"],
    email: "sngmi510@gmail.com"
  },
  {
    id: "intern2",
    name: "Jang Eung Pyo",
    nameKo: "장응표",
    education: "B.S. Environmental Engineering & Biological Sciences (Double Major), Keimyung University, 2026",
    research: "Urban ecology and nature–health relationships, focusing on green space, blue space, and biodiversity exposure using GIS and ecological modeling approaches.",
    keywords: ["Urban Ecology", "Nature & Health", "GIS / Remote Sensing"],
    email: "yes_explorer@naver.com"
  }
];

function MemberCard({ member }: { member: typeof mastersStudents[0] }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all group"
      data-testid={`member-${member.id}`}
    >
      <div className="h-36 flex items-center justify-center bg-primary/5 group-hover:bg-accent/5 transition-colors">
        <span className="font-serif text-4xl font-bold text-primary/30 group-hover:text-accent/40 transition-colors">
          {getInitials(member.name)}
        </span>
      </div>
      <div className="p-6">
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

export default function People() {
  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">People</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Meet the researchers working to understand and address the health impacts of climate change.
          </p>
        </motion.div>

        {/* Principal Investigator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-6 flex items-center">
            <span className="w-8 h-px bg-accent mr-3"></span> Principal Investigator
          </h2>

          <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-64 md:flex-shrink-0">
                <img
                  src={professorPhoto}
                  alt="Prof. Hayon Michelle Choi"
                  className="w-full h-64 md:h-full object-cover object-top"
                />
              </div>
            <div className="p-8 md:p-12 flex-1">
              <h3 className="font-serif text-4xl font-bold text-primary mb-2">Hayon Michelle Choi</h3>
              <p className="text-accent font-medium mb-6">Principal Investigator, STEP Lab, KAIST</p>

              <div className="prose prose-gray max-w-none mb-8 text-gray-600 space-y-4">
                <p>
                  Prof. Hayon Michelle Choi leads the STEP Lab (Smart Transformation for Environmental Public-health) at KAIST. Her research aims to improve health and promote health equity by advancing our understanding of the impacts of climate change on health.
                </p>
                <p>
                  The group utilizes spatiotemporal data ranging from global to individual scales to examine the relationships between climate extremes and human health. These insights are applied to develop technology-based solutions, such as smartphone applications and early warning systems.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-100">
                <a href="mailto:hayon.michelle@kaist.ac.kr" className="flex items-center text-sm font-medium text-gray-500 hover:text-accent transition-colors">
                  <Mail size={16} className="mr-2" /> hayon.michelle@kaist.ac.kr
                </a>
                <a
                  href="https://sites.google.com/view/hchoi-lab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-sm font-medium text-gray-500 hover:text-accent transition-colors"
                >
                  <GraduationCap size={16} className="mr-2" /> Lab Website
                </a>
                <a
                  href="https://sites.google.com/view/hchoi-lab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-sm font-medium text-gray-500 hover:text-accent transition-colors"
                >
                  <ExternalLink size={16} className="mr-2" /> Google Scholar
                </a>
              </div>
            </div>
            </div>
          </div>
        </motion.div>

        {/* Master's Students */}
        <div className="mb-20">
          <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-8 flex items-center">
            <span className="w-8 h-px bg-accent mr-3"></span> Master's Student
          </h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {mastersStudents.map(member => (
              <MemberCard key={member.id} member={member} />
            ))}
          </motion.div>
        </div>

        {/* Intern Researchers */}
        <div className="mb-20">
          <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-8 flex items-center">
            <span className="w-8 h-px bg-accent mr-3"></span> Intern Researchers
          </h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {interns.map(member => (
              <MemberCard key={member.id} member={member} />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
