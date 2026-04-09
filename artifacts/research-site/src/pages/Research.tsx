import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
const aiVisual = `${import.meta.env.BASE_URL}research-ai.png`;
const roboticsVisual = `${import.meta.env.BASE_URL}research-robotics.png`;
const visionVisual = `${import.meta.env.BASE_URL}research-vision.png`;

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const researchAreas = [
  {
    id: "vision",
    title: "Robust Computer Vision",
    description: "Developing visual perception systems that perform reliably in the wild, beyond closed-world datasets. Our work focuses on out-of-distribution generalization, robust representation learning, and multi-modal perception for autonomous agents operating in dynamic, unstructured environments.",
    image: visionVisual,
    topics: ["Out-of-Distribution Generalization", "Multi-modal Perception", "Self-supervised Learning"]
  },
  {
    id: "robotics",
    title: "Embodied AI & Robotics",
    description: "Bridging the gap between perception and action. We develop algorithms that allow robotic systems to learn complex manipulation and navigation tasks through interaction. Our approach combines reinforcement learning with geometric priors to achieve sample-efficient and safe learning.",
    image: roboticsVisual,
    topics: ["Deep Reinforcement Learning", "Sim-to-Real Transfer", "Dexterous Manipulation"]
  },
  {
    id: "systems",
    title: "Efficient AI Systems",
    description: "Co-designing algorithms and systems to deploy massive models on resource-constrained edge devices. We investigate novel architectures, quantization techniques, and hardware-aware neural architecture search to make deep learning practical for real-time robotic applications.",
    image: aiVisual,
    topics: ["Model Compression", "Edge AI", "Hardware-aware NAS"]
  }
];

export default function Research() {
  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">Research</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Our lab focuses on the intersection of deep learning, computer vision, and autonomous robotics to build robust AI systems that can perceive, reason, and act in the physical world.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-24"
        >
          {researchAreas.map((area, index) => (
            <motion.div 
              key={area.id} 
              variants={fadeInUp}
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
            >
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group">
                  <img 
                    src={area.image} 
                    alt={area.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 border border-black/10 rounded-2xl z-10"></div>
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
              </div>
              
              <div className="w-full lg:w-1/2">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">{area.title}</h2>
                <div className="w-12 h-1 bg-accent mb-6"></div>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {area.description}
                </p>
                
                <h3 className="text-sm font-bold tracking-widest uppercase text-primary/60 mb-4">Key Topics</h3>
                <ul className="space-y-3 mb-8">
                  {area.topics.map((topic, i) => (
                    <li key={i} className="flex items-start text-gray-700">
                      <ArrowRight size={18} className="text-accent mr-3 flex-shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="text-accent font-medium hover:text-primary transition-colors flex items-center group">
                  View related publications 
                  <ExternalLink size={16} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
