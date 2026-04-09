import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

const newsItems = [
  {
    id: 1,
    date: "2024",
    title: "New paper published in Environmental Health Perspectives",
    category: "Publication",
    content: "Our systematic review and meta-analysis on temperature, crime, and violence has been published in Environmental Health Perspectives (132(10), 2024). This work synthesizes evidence on how rising temperatures relate to violent outcomes and criminal activity."
  },
  {
    id: 2,
    date: "2022",
    title: "Paper published in eBioMedicine on greenness and heat mortality",
    category: "Publication",
    content: "Our multi-city multi-country study examining the effect modification of greenness on the association between heat and mortality has been published in eBioMedicine (84, 104251). This work demonstrates how urban greenspace can buffer the deadly effects of extreme heat."
  },
  {
    id: 3,
    date: "2021",
    title: "Paper published in Science of The Total Environment",
    category: "Publication",
    content: "We published a study examining the temperature-mortality relationship in North Carolina, finding important regional and urban-rural differences. The work appears in Science of The Total Environment (787, 147672)."
  }
];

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
            Latest announcements, paper acceptances, and updates from the Choi Research Group.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-12 max-w-4xl"
        >
          {newsItems.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              className="relative pl-8 md:pl-0"
            >
              <div className="hidden md:block absolute left-[80px] top-0 bottom-0 w-px bg-gray-200 -z-10"></div>
              <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-gray-200 -z-10"></div>

              <div className="flex flex-col md:flex-row gap-4 md:gap-12">
                <div className="md:w-[80px] flex-shrink-0 pt-1 relative">
                  <div className="absolute left-[-32.5px] md:left-[76.5px] top-2.5 w-2 h-2 rounded-full bg-accent ring-4 ring-white"></div>
                  <div className="flex items-center text-sm font-mono text-gray-400">
                    <Calendar size={14} className="mr-1.5" />
                    {item.date}
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-xl p-6 md:p-8 hover:shadow-md transition-shadow group w-full">
                  <span className="inline-block px-2.5 py-1 bg-white text-gray-600 border border-gray-200 rounded text-xs font-medium mb-4 group-hover:border-accent/30 group-hover:text-accent transition-colors">
                    {item.category}
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    {item.content}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
