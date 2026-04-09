import { motion } from "framer-motion";
import { Mail, GraduationCap, Github, Linkedin, ExternalLink, ArrowRight } from "lucide-react";
const profImage = `${import.meta.env.BASE_URL}professor-choi.png`;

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

// Fallback image generator for placeholders
const getAvatarFallback = (name: string, role: string) => {
  const initials = name.split(' ').map(n => n[0]).join('');
  const isAlumni = role.toLowerCase().includes('alumni');
  const bgClass = isAlumni ? 'bg-gray-200' : 'bg-primary/5';
  const textClass = isAlumni ? 'text-gray-400' : 'text-primary/40';
  
  return (
    <div className={`w-full h-full flex items-center justify-center ${bgClass} ${textClass} font-serif text-3xl`}>
      {initials}
    </div>
  );
};

const students = [
  {
    id: "phd1",
    name: "Jiwon Kim",
    role: "Ph.D. Student",
    research: "Out-of-Distribution Generalization",
    email: "jiwon@example.edu"
  },
  {
    id: "phd2",
    name: "Minsoo Kang",
    role: "Ph.D. Student",
    research: "Robotic Manipulation & RL",
    email: "mkang@example.edu"
  },
  {
    id: "phd3",
    name: "Yuna Park",
    role: "Ph.D. Student",
    research: "Multi-Agent Systems",
    email: "ypark@example.edu"
  },
  {
    id: "ms1",
    name: "Seungho Lee",
    role: "M.S. Student",
    research: "Edge AI & Model Compression",
    email: "slee@example.edu"
  },
  {
    id: "ms2",
    name: "Donghyun Kim",
    role: "M.S. Student",
    research: "3D Vision",
    email: "dkim@example.edu"
  },
  {
    id: "ug1",
    name: "Sojin Cho",
    role: "Undergraduate Researcher",
    research: "Visual Navigation",
    email: "scho@example.edu"
  }
];

const alumni = [
  { name: "Dr. Taekyung Lee", role: "Ph.D. 2023", current: "Research Scientist at DeepMind" },
  { name: "Dr. Jinwoo Park", role: "Ph.D. 2022", current: "Assistant Professor at KAIST" },
  { name: "Hyejin Yoon", role: "M.S. 2023", current: "Engineer at Naver AI" },
  { name: "Joonho Choi", role: "M.S. 2022", current: "Ph.D. Student at MIT" }
];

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
            Meet the researchers and students pushing the boundaries of artificial intelligence and robotics.
          </p>
        </motion.div>

        {/* Principal Investigator */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-24"
        >
          <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-6 flex items-center">
            <span className="w-8 h-px bg-accent mr-3"></span> Principal Investigator
          </h2>
          
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100 flex flex-col md:flex-row">
            <div className="w-full md:w-1/3 xl:w-1/4 relative bg-gray-100 min-h-[300px]">
              <img 
                src={profImage} 
                alt="Professor H. Choi" 
                className="w-full h-full object-cover absolute inset-0"
              />
            </div>
            
            <div className="w-full md:w-2/3 xl:w-3/4 p-8 md:p-12">
              <h3 className="font-serif text-4xl font-bold text-primary mb-2">Hyunsoo Choi</h3>
              <p className="text-accent font-medium mb-6">Associate Professor, Department of Computer Science</p>
              
              <div className="prose prose-gray max-w-none mb-8 text-gray-600">
                <p>
                  Prof. Choi directs the Hchoi Lab at Seoul National University. Prior to joining SNU, he was a postdoctoral researcher at Stanford University and received his Ph.D. from Carnegie Mellon University. 
                </p>
                <p>
                  His research interests lie in the intersection of machine learning, computer vision, and robotics, with the goal of building intelligent systems that can reliably operate in the complex physical world. He is a recipient of the NSF CAREER Award, the Google Faculty Research Award, and multiple best paper awards at top robotics conferences.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-100">
                <a href="mailto:contact@hchoilab.edu" className="flex items-center text-sm font-medium text-gray-500 hover:text-accent transition-colors">
                  <Mail size={16} className="mr-2" /> contact@hchoilab.edu
                </a>
                <a href="#" className="flex items-center text-sm font-medium text-gray-500 hover:text-accent transition-colors">
                  <GraduationCap size={16} className="mr-2" /> Google Scholar
                </a>
                <a href="#" className="flex items-center text-sm font-medium text-gray-500 hover:text-accent transition-colors">
                  <ExternalLink size={16} className="mr-2" /> Personal Website
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Current Members */}
        <div className="mb-24">
          <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-8 flex items-center">
            <span className="w-8 h-px bg-accent mr-3"></span> Current Members
          </h2>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {students.map((student) => (
              <motion.div 
                key={student.id} 
                variants={fadeInUp}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all group"
                data-testid={`member-${student.id}`}
              >
                <div className="h-48 relative overflow-hidden bg-gray-100">
                  {getAvatarFallback(student.name, student.role)}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-xl font-bold text-primary group-hover:text-accent transition-colors">{student.name}</h3>
                  </div>
                  <p className="text-sm font-medium text-gray-500 mb-4">{student.role}</p>
                  
                  <div className="mb-4">
                    <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider">Research Interest</p>
                    <p className="text-sm text-gray-700">{student.research}</p>
                  </div>
                  
                  <div className="flex gap-3 pt-4 border-t border-gray-100">
                    <a href={`mailto:${student.email}`} className="text-gray-400 hover:text-accent transition-colors" title="Email">
                      <Mail size={18} />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-accent transition-colors" title="GitHub">
                      <Github size={18} />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-accent transition-colors" title="LinkedIn">
                      <Linkedin size={18} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Alumni */}
        <div>
          <h2 className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-8 flex items-center">
            <span className="w-8 h-px bg-gray-300 mr-3"></span> Alumni
          </h2>
          
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-100">
              {alumni.map((alum, i) => (
                <div key={i} className="p-6">
                  <h4 className="font-serif text-lg font-bold text-primary mb-1">{alum.name}</h4>
                  <p className="text-xs font-mono text-gray-500 mb-3">{alum.role}</p>
                  <p className="text-sm text-gray-600 flex items-start">
                    <ArrowRight size={14} className="text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{alum.current}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
