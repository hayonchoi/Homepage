import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const BASE = import.meta.env.BASE_URL;
const collaborators = [
  {
    id: "yale-bell",
    institution: "Yale University",
    lab: "Bell Lab",
    department: "School of Public Health",
    pi: "Prof. Michelle L. Bell",
    description:
      "The Bell Lab at Yale School of Public Health studies how environmental exposures — including air pollution, heat, and climate change — affect human health. The lab uses large epidemiological datasets and advanced statistical methods to understand population-level health risks and inform public health policy. Prof. Choi completed her Ph.D. under the mentorship of Prof. Bell, and continues to collaborate on projects examining climate-health disparities and the role of green space in modifying heat and pollution-related outcomes.",
    url: "https://bell-lab.yale.edu/",
    logo: `${BASE}yale-logo.png`,
    topics: ["Air Pollution", "Climate & Health", "Epidemiology", "Environmental Exposure", "Green Space"],
    location: "New Haven, CT, USA"
  },
  {
    id: "harvard-weisskopf",
    institution: "Harvard University",
    lab: "Weisskopf Lab",
    department: "Harvard T.H. Chan School of Public Health",
    pi: "Prof. Marc G. Weisskopf",
    description:
      "The Weisskopf Lab at Harvard T.H. Chan School of Public Health focuses on the epidemiology of neurological and developmental outcomes in relation to environmental exposures. Research in the lab investigates how factors such as air pollution, metals, and other environmental agents affect the nervous system across the lifespan. Prof. Choi worked as a Postdoctoral Fellow in the Weisskopf Lab, where she studied the associations between perinatal environmental exposures and neurodevelopmental outcomes including autism spectrum disorder.",
    url: "https://hsph.harvard.edu/research/weisskopf-lab/",
    logo: `${BASE}harvard-logo.svg`,
    topics: ["Neurodevelopment", "Environmental Neurotoxicology", "Air Pollution", "Epidemiology", "Autism"],
    location: "Boston, MA, USA"
  }
];

export default function Collaborations() {
  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">Collaborations</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            STEP Lab collaborates with leading research groups around the world to advance our understanding of environmental exposures and their impacts on public health.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-10"
        >
          {collaborators.map((collab) => (
            <motion.div
              key={collab.id}
              variants={fadeInUp}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden"
            >
              <div className="flex flex-col md:flex-row">
                {/* Left logo panel */}
                <div className="md:w-64 bg-primary/5 flex flex-col items-center justify-center p-10 gap-6 border-b md:border-b-0 md:border-r border-gray-100 min-h-[220px]">
                  <img
                    src={collab.logo}
                    alt={collab.institution}
                    className="h-20 w-auto max-w-[160px] object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div className="text-center">
                    <p className="text-xs font-semibold text-primary/60 mb-1">{collab.institution}</p>
                    <span className="text-xs text-gray-400 font-medium">{collab.location}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-8 md:p-12">
                  <div className="mb-1">
                    <span className="text-xs font-bold tracking-widest uppercase text-accent">{collab.department}</span>
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-1">{collab.lab}</h2>
                  <p className="text-sm text-gray-400 mb-1">Principal Investigator: <span className="font-medium text-gray-600">{collab.pi}</span></p>
                  <div className="w-12 h-0.5 bg-accent/40 my-5"></div>

                  <p className="text-gray-600 leading-relaxed mb-6">{collab.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {collab.topics.map((topic) => (
                      <span
                        key={topic}
                        className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent font-medium"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <a
                    href={collab.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition-colors group"
                  >
                    Visit Lab Website
                    <ExternalLink size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
