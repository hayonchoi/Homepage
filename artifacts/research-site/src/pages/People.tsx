import { motion } from "framer-motion";
import { Mail, GraduationCap, ExternalLink } from "lucide-react";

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
          className="mb-24"
        >
          <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-6 flex items-center">
            <span className="w-8 h-px bg-accent mr-3"></span> Principal Investigator
          </h2>

          <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <div className="p-8 md:p-12">
              <h3 className="font-serif text-4xl font-bold text-primary mb-2">Hayon Michelle Choi</h3>
              <p className="text-accent font-medium mb-6">Assistant Professor, Gillings School of Global Public Health</p>

              <div className="prose prose-gray max-w-none mb-8 text-gray-600 space-y-4">
                <p>
                  Prof. Hayon Michelle Choi leads the Climate and Environmental Health research group. Her research aims to improve health and promote health equity by advancing our understanding of the impacts of climate change on health.
                </p>
                <p>
                  The group utilizes spatiotemporal data ranging from global to individual scales to examine the relationships between climate extremes and human health. These insights are applied to develop technology-based solutions, such as smartphone applications and early warning systems.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-100">
                <a href="mailto:hchoi@unc.edu" className="flex items-center text-sm font-medium text-gray-500 hover:text-accent transition-colors">
                  <Mail size={16} className="mr-2" /> hchoi@unc.edu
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
        </motion.div>

        {/* Join the Team */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-8 flex items-center">
            <span className="w-8 h-px bg-accent mr-3"></span> Join the Team
          </h2>

          <motion.div variants={fadeInUp} className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We are actively recruiting motivated students and researchers interested in climate change, environmental health, and public health. If you are passionate about using data science and geospatial methods to understand how climate impacts human health, we would love to hear from you.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center bg-primary hover:bg-accent text-white px-6 py-3 rounded-md font-medium transition-colors"
            >
              <Mail size={18} className="mr-2" /> Contact Prof. Choi
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
