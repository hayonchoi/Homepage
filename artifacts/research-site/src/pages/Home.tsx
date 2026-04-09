import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, FileText, Users, Cpu } from "lucide-react";
const heroBg = `${import.meta.env.BASE_URL}hero-bg.png`;
const aiVisual = `${import.meta.env.BASE_URL}research-ai.png`;

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] md:h-screen flex items-center justify-center bg-primary text-white overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Laboratory background" 
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary"></div>
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="inline-block py-1 px-3 border border-accent/50 bg-accent/10 text-accent rounded-full text-xs font-medium tracking-widest uppercase backdrop-blur-sm">
                Seoul National University
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
              Engineering <span className="text-accent italic">Intelligent</span> <br />
              Systems for Tomorrow.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed font-light">
              We are a research group at SNU directed by Prof. H. Choi. Our lab focuses on the intersection of deep learning, computer vision, and autonomous robotics to build robust AI systems.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link 
                href="/research" 
                className="bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-md font-medium transition-all flex items-center gap-2 group"
                data-testid="btn-explore-research"
              >
                Explore Our Research
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/publications" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-md font-medium transition-all"
                data-testid="btn-view-publications"
              >
                Recent Publications
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats / Highlights */}
      <section className="py-12 bg-white relative z-20 -mt-10 mx-6 md:mx-12 rounded-xl shadow-xl border border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="flex flex-col items-center text-center p-4">
              <Cpu className="w-10 h-10 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl font-bold text-primary mb-2">3 Core Areas</h3>
              <p className="text-gray-500 text-sm">Computer Vision, Robotics, Systems</p>
            </div>
            <div className="flex flex-col items-center text-center p-4 pt-8 md:pt-4">
              <FileText className="w-10 h-10 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl font-bold text-primary mb-2">80+ Papers</h3>
              <p className="text-gray-500 text-sm">Published in top-tier conferences</p>
            </div>
            <div className="flex flex-col items-center text-center p-4 pt-8 md:pt-4">
              <Users className="w-10 h-10 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl font-bold text-primary mb-2">24 Members</h3>
              <p className="text-gray-500 text-sm">PhDs, Masters, and Undergrads</p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-3">About The Lab</h2>
              <h3 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
                Bridging the gap between <span className="italic text-accent">theory</span> and <span className="italic text-accent">practice</span>.
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                The Hchoi Lab is dedicated to advancing the fundamental capabilities of artificial intelligence. We believe that true intelligence emerges when systems can not only recognize patterns in data, but reason about their environment and take physical action.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our research spans fundamental machine learning algorithms to applied robotics systems, with a strong emphasis on robustness, interpretability, and real-world deployment.
              </p>
              <Link 
                href="/people" 
                className="inline-flex items-center font-medium text-primary hover:text-accent transition-colors group"
              >
                Meet the Director <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform ml-1" />
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative">
                <img src={aiVisual} alt="AI visualization" className="w-full h-full object-cover" />
                <div className="absolute inset-0 border border-black/10 rounded-2xl"></div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/10 rounded-full blur-2xl -z-10"></div>
              <div className="absolute -top-6 -right-6 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Recent News */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-3">Updates</h2>
              <h3 className="font-serif text-4xl font-bold text-primary">Latest News</h3>
            </div>
            <Link 
              href="/news" 
              className="mt-4 md:mt-0 text-gray-500 hover:text-accent transition-colors font-medium flex items-center"
            >
              View all news <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                date: "Nov 2024",
                title: "Two papers accepted to NeurIPS 2024",
                excerpt: "Congratulations to Jiwon and Minsoo for their accepted papers on self-supervised learning and robotic manipulation.",
                tag: "Publication"
              },
              {
                date: "Sep 2024",
                title: "Welcome to new PhD students",
                excerpt: "The lab welcomes three new PhD students joining us this fall semester. Looking forward to great research together!",
                tag: "Lab News"
              },
              {
                date: "Jul 2024",
                title: "Prof. Choi awarded the National Science Grant",
                excerpt: "Our proposal on 'Robust Perception for Autonomous Systems' has been selected for funding by the NRF.",
                tag: "Award"
              }
            ].map((news, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group border border-gray-200 rounded-xl p-8 hover:shadow-lg hover:border-accent/30 transition-all cursor-pointer"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-mono text-gray-400">{news.date}</span>
                  <span className="text-xs font-medium px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md group-hover:bg-accent/10 group-hover:text-accent transition-colors">{news.tag}</span>
                </div>
                <h4 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2">{news.title}</h4>
                <p className="text-gray-600 line-clamp-3">{news.excerpt}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
          {/* Abstract geometric background elements */}
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full border-[40px] border-white/20 blur-3xl"></div>
          <div className="absolute top-[60%] -right-[10%] w-[60%] h-[60%] rounded-full bg-accent/40 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center max-w-3xl">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Interested in joining us?</h2>
          <p className="text-lg text-gray-300 mb-10 leading-relaxed font-light">
            We are always looking for passionate PhD students and postdocs. If you are interested in pushing the boundaries of AI and robotics, we'd love to hear from you.
          </p>
          <Link 
            href="/contact" 
            className="inline-block bg-accent hover:bg-white hover:text-primary text-white px-10 py-4 rounded-md font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Application Guidelines
          </Link>
        </div>
      </section>
    </div>
  );
}
