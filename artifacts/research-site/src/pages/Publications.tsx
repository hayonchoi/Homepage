import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, ExternalLink, Download } from "lucide-react";

// Mock data for publications
const publicationsData = [
  {
    id: "pub1",
    year: 2024,
    title: "Robust Representation Learning via Cross-modal Alignment for Autonomous Navigation",
    authors: "Jiwon Kim, Minsoo Kang, H. Choi",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "conference",
    tags: ["Vision", "Robotics"],
    links: { pdf: "#", code: "#", project: "#" }
  },
  {
    id: "pub2",
    year: 2024,
    title: "Sample-Efficient Sim-to-Real Transfer for Dexterous Manipulation",
    authors: "Minsoo Kang, Y. Park, H. Choi",
    venue: "IEEE International Conference on Robotics and Automation (ICRA)",
    type: "conference",
    tags: ["Robotics", "Reinforcement Learning"],
    links: { pdf: "#", code: "#", video: "#" }
  },
  {
    id: "pub3",
    year: 2023,
    title: "Quantization-Aware Architecture Search for Edge Vision Systems",
    authors: "S. Lee, H. Choi",
    venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
    type: "conference",
    tags: ["Systems", "Vision"],
    links: { pdf: "#", code: "#" }
  },
  {
    id: "pub4",
    year: 2023,
    title: "Out-of-Distribution Detection using Generative Flows",
    authors: "Jiwon Kim, H. Choi",
    venue: "International Conference on Machine Learning (ICML)",
    type: "conference",
    tags: ["Vision", "Machine Learning"],
    links: { pdf: "#", code: "#", project: "#" }
  },
  {
    id: "pub5",
    year: 2022,
    title: "A Survey on Robust Perception for Autonomous Driving",
    authors: "H. Choi, Minsoo Kang, S. Lee, J. Kim",
    venue: "IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)",
    type: "journal",
    tags: ["Vision", "Survey"],
    links: { pdf: "#" }
  },
  {
    id: "pub6",
    year: 2022,
    title: "Efficient Multi-Agent Reinforcement Learning via Attention Mechanisms",
    authors: "Y. Park, H. Choi",
    venue: "International Conference on Learning Representations (ICLR)",
    type: "conference",
    tags: ["Reinforcement Learning", "Systems"],
    links: { pdf: "#", code: "#" }
  }
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export default function Publications() {
  const [filter, setFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");

  const years = [...new Set(publicationsData.map(pub => pub.year))].sort((a, b) => b - a);

  const filteredPubs = publicationsData.filter(pub => {
    if (filter !== "all" && pub.type !== filter) return false;
    if (yearFilter !== "all" && pub.year.toString() !== yearFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-white pt-12 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-12"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">Publications</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Our latest research papers published in top-tier conferences and journals.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 md:items-center mb-12 bg-gray-50 p-4 rounded-lg border border-gray-100"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-500 mr-2">Type:</span>
            <div className="flex gap-2">
              {["all", "conference", "journal"].map(type => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    filter === type 
                      ? "bg-primary text-white" 
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                  }`}
                  data-testid={`filter-type-${type}`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
          
          <div className="w-px h-8 bg-gray-200 hidden md:block mx-2"></div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-500 mr-2">Year:</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setYearFilter("all")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  yearFilter === "all" 
                    ? "bg-primary text-white" 
                    : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                }`}
              >
                All
              </button>
              {years.map(year => (
                <button
                  key={year}
                  onClick={() => setYearFilter(year.toString())}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    yearFilter === year.toString() 
                      ? "bg-primary text-white" 
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Publications List */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {filteredPubs.map((pub) => (
            <motion.div 
              key={pub.id} 
              variants={fadeInUp}
              className="group border border-gray-100 hover:border-accent/30 rounded-xl p-6 md:p-8 bg-white hover:shadow-lg transition-all relative overflow-hidden"
              data-testid={`publication-${pub.id}`}
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-accent transition-colors"></div>
              
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 text-primary group-hover:bg-accent/10 group-hover:text-accent transition-colors border border-gray-100">
                  <FileText strokeWidth={1.5} size={28} />
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-wrap items-center gap-2 mb-2 text-xs font-mono">
                    <span className="px-2 py-1 bg-primary text-white rounded">{pub.year}</span>
                    <span className="text-gray-400">|</span>
                    <span className="text-accent font-medium">{pub.venue}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-primary mb-2 leading-tight">
                    {pub.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {pub.authors.split(', ').map((author, i, arr) => (
                      <span key={i}>
                        {author.includes('H. Choi') ? <span className="font-bold border-b border-gray-300">{author}</span> : author}
                        {i < arr.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {pub.tags.map(tag => (
                      <span key={tag} className="text-xs px-2.5 py-1 rounded-md bg-gray-100 text-gray-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-gray-100">
                    {pub.links.pdf && (
                      <a href={pub.links.pdf} className="text-sm font-medium text-primary hover:text-accent transition-colors flex items-center">
                        <Download size={14} className="mr-1.5" /> PDF
                      </a>
                    )}
                    {pub.links.code && (
                      <a href={pub.links.code} className="text-sm font-medium text-primary hover:text-accent transition-colors flex items-center">
                        <ExternalLink size={14} className="mr-1.5" /> Code
                      </a>
                    )}
                    {pub.links.project && (
                      <a href={pub.links.project} className="text-sm font-medium text-primary hover:text-accent transition-colors flex items-center">
                        <ExternalLink size={14} className="mr-1.5" /> Project Page
                      </a>
                    )}
                    {pub.links.video && (
                      <a href={pub.links.video} className="text-sm font-medium text-primary hover:text-accent transition-colors flex items-center">
                        <ExternalLink size={14} className="mr-1.5" /> Video
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          
          {filteredPubs.length === 0 && (
            <div className="text-center py-20 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-gray-500">No publications found matching the selected filters.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
