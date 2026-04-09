import { motion } from "framer-motion";
import { Calendar, ChevronRight } from "lucide-react";

const newsItems = [
  {
    id: 1,
    date: "November 15, 2024",
    title: "Two papers accepted to NeurIPS 2024",
    category: "Publication",
    content: "We are thrilled to announce that two of our papers have been accepted to NeurIPS 2024 in Vancouver. Jiwon Kim will present her work on robust representation learning, and Minsoo Kang will present his research on sample-efficient sim-to-real transfer. Congratulations to the team!"
  },
  {
    id: 2,
    date: "September 1, 2024",
    title: "Welcome to new lab members",
    category: "Lab News",
    content: "The lab welcomes three new members joining us this fall semester. Yuna Park (Ph.D.), Seungho Lee (M.S.), and Donghyun Kim (M.S.) have officially started their journey with Hchoi Lab. We are looking forward to great research together!"
  },
  {
    id: 3,
    date: "July 20, 2024",
    title: "Prof. Choi awarded the National Science Grant",
    category: "Award",
    content: "Our proposal on 'Robust Perception for Autonomous Systems in Unstructured Environments' has been selected for funding by the National Research Foundation (NRF). This 3-year grant will support our ongoing efforts in developing reliable vision-based navigation systems."
  },
  {
    id: 4,
    date: "May 12, 2024",
    title: "ICRA 2024 Best Paper Finalist",
    category: "Award",
    content: "Minsoo's paper on dexterous manipulation was selected as a finalist for the Best Cognitive Robotics Paper Award at ICRA 2024 in Yokohama. Great job representing the lab on the international stage!"
  },
  {
    id: 5,
    date: "March 5, 2024",
    title: "Lab retreat to Jeju Island",
    category: "Lab News",
    content: "We took a break from research to visit Jeju Island for our annual spring retreat. It was a great time of bonding, hiking Hallasan, and brainstorming wild new research ideas away from the monitors."
  },
  {
    id: 6,
    date: "January 10, 2024",
    title: "New robotics equipment arrived",
    category: "Infrastructure",
    content: "Our lab's capabilities have expanded with the arrival of two new Franka Emika Panda arms and a Boston Dynamics Spot quadruped. These will be crucial for our upcoming embodied AI projects."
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
            Latest announcements, paper acceptances, awards, and events from the Hchoi Lab.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-3 space-y-12"
          >
            {newsItems.map((item, index) => (
              <motion.div 
                key={item.id} 
                variants={fadeInUp}
                className="relative pl-8 md:pl-0"
              >
                {/* Timeline line for desktop */}
                <div className="hidden md:block absolute left-[120px] top-0 bottom-0 w-px bg-gray-200 -z-10"></div>
                
                {/* Timeline line for mobile */}
                <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-gray-200 -z-10"></div>
                
                <div className="flex flex-col md:flex-row gap-4 md:gap-12">
                  <div className="md:w-[120px] flex-shrink-0 pt-1 relative">
                    {/* Dot */}
                    <div className="absolute left-[-32.5px] md:left-[116.5px] top-2.5 w-2 h-2 rounded-full bg-accent ring-4 ring-white"></div>
                    
                    <div className="flex items-center text-sm font-mono text-gray-400">
                      <Calendar size={14} className="mr-1.5" />
                      {item.date.split(',')[0]}
                    </div>
                    <div className="text-xs font-mono text-gray-400 pl-5">
                      {item.date.split(',')[1]}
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
                    <button className="mt-6 text-sm font-medium text-accent flex items-center hover:text-primary transition-colors opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transform duration-300">
                      Read full story <ChevronRight size={16} className="ml-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-28 bg-primary text-white rounded-xl p-8 overflow-hidden relative">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl"></div>
              
              <h3 className="font-serif text-xl font-bold mb-4 relative z-10">Subscribe to Updates</h3>
              <p className="text-gray-300 text-sm mb-6 relative z-10">
                Get notified when we publish new papers or open new student positions.
              </p>
              
              <form className="relative z-10" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-2.5 text-sm text-white placeholder:text-gray-400 mb-3 focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button 
                  type="button" 
                  className="w-full bg-accent hover:bg-white hover:text-primary transition-colors text-white font-medium rounded-md px-4 py-2.5 text-sm shadow-sm"
                >
                  Subscribe
                </button>
              </form>
              
              <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  <a href="#" className="text-white hover:text-accent transition-colors">Twitter</a>
                  <a href="#" className="text-white hover:text-accent transition-colors">GitHub</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
