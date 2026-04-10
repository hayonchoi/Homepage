import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, FileText, Users, Globe } from "lucide-react";
const heroBg = `${import.meta.env.BASE_URL}hero-bg.png`;
const logo = `${import.meta.env.BASE_URL}step-lab-logo-transparent.png`;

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
            alt="Research background"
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
            <motion.div variants={fadeInUp} className="mb-6">
              <img src={logo} alt="STEP LAB" className="h-20 w-auto" />
            </motion.div>

            <motion.div variants={fadeInUp} className="mb-4">
              <span className="inline-block py-1 px-3 border border-accent/50 bg-accent/10 text-accent rounded-full text-xs font-medium tracking-widest uppercase backdrop-blur-sm">
                KAIST
              </span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Smart Transformation for <span className="text-accent italic">Environmental Public-health</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed font-light">
              Pioneering the Smart Transformation of Environmental Data into Public Health Protection. We utilize spatiotemporal data to examine the relationships between climate extremes and human health, developing technology-based solutions including smartphone applications and early warning systems.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link
                href="/research"
                className="bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-md font-medium transition-all flex items-center gap-2 group"
                data-testid="btn-explore-research"
              >
                Research Interests
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/publications"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-md font-medium transition-all"
                data-testid="btn-view-publications"
              >
                Selected Publications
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
              <Globe className="w-10 h-10 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl font-bold text-primary mb-2">Climate-Health</h3>
              <p className="text-gray-500 text-sm">Identifying vulnerable populations and health outcomes</p>
            </div>
            <div className="flex flex-col items-center text-center p-4 pt-8 md:pt-4">
              <FileText className="w-10 h-10 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl font-bold text-primary mb-2">Greenspace</h3>
              <p className="text-gray-500 text-sm">GIS and ML to explore environmental exposures</p>
            </div>
            <div className="flex flex-col items-center text-center p-4 pt-8 md:pt-4">
              <Users className="w-10 h-10 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl font-bold text-primary mb-2">Health Equity</h3>
              <p className="text-gray-500 text-sm">Technology-based early warning systems</p>
            </div>
          </div>
        </div>
      </section>

      {/* Research Areas Preview */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-12">
            <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-3">Focus Areas</h2>
            <h3 className="font-serif text-4xl md:text-5xl font-bold text-primary leading-tight">
              Research Interests
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {[
              {
                title: "Climate-Health Impact",
                description: "Identifying vulnerable populations and exploring various exposures and health outcomes. The group uses spatiotemporal data ranging from global to individual scales to examine the relationships between climate extremes and human health.",
                topics: ["Heat and mortality", "Vulnerable population identification", "Extreme weather health outcomes", "Early warning systems"]
              },
              {
                title: "Greenspace & Built Environment",
                description: "Applying GIS and machine learning skills to explore environmental exposures and their health effects. We also study Green Finance and The Taskforce on Nature-related Financial Disclosures (TNFD).",
                topics: ["GIS and ML for environmental exposures", "Green Finance", "Nature-related Financial Disclosures (TNFD)", "Built environment and health"]
              }
            ].map((area, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white rounded-2xl border border-gray-200 p-8 md:p-10 hover:shadow-lg hover:border-accent/30 transition-all"
              >
                <h4 className="font-serif text-2xl font-bold text-primary mb-4">{area.title}</h4>
                <div className="w-10 h-1 bg-accent mb-5"></div>
                <p className="text-gray-600 mb-6 leading-relaxed">{area.description}</p>
                <ul className="space-y-2">
                  {area.topics.map((t, j) => (
                    <li key={j} className="flex items-start text-gray-700 text-sm">
                      <ArrowRight size={16} className="text-accent mr-2 flex-shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/research" className="inline-flex items-center font-medium text-primary hover:text-accent transition-colors group">
              View all research <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Selected Publications */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-sm font-bold tracking-widest uppercase text-accent mb-3">Recent Work</h2>
              <h3 className="font-serif text-4xl font-bold text-primary">Selected Publications</h3>
            </div>
            <Link
              href="/publications"
              className="mt-4 md:mt-0 text-gray-500 hover:text-accent transition-colors font-medium flex items-center"
            >
              View all publications <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "Effect modification of greenness on the association between heat and mortality: A multi-city multi-country study",
                venue: "eBioMedicine 84, 104251",
                year: "2022",
                link: "https://www.thelancet.com/journals/ebiom/article/PIIS2352-3964%2822%2900433-9/fulltext"
              },
              {
                title: "Temperature, crime, and violence: A systematic review and meta-analysis",
                venue: "Environmental Health Perspectives 132 (10)",
                year: "2024",
                link: "https://ehp.niehs.nih.gov/doi/full/10.1289/EHP14300"
              },
              {
                title: "Temperature-mortality relationship in North Carolina, USA: Regional and urban-rural differences",
                venue: "Science of The Total Environment 787, 147672",
                year: "2021",
                link: "https://www.sciencedirect.com/science/article/abs/pii/S0048969721027431"
              }
            ].map((pub, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group border border-gray-100 hover:border-accent/30 rounded-xl p-6 md:p-8 bg-white hover:shadow-md transition-all relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-accent transition-colors"></div>
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="flex-grow">
                    <div className="flex flex-wrap items-center gap-2 mb-2 text-xs font-mono">
                      <span className="px-2 py-1 bg-primary text-white rounded">{pub.year}</span>
                      <span className="text-accent font-medium">{pub.venue}</span>
                    </div>
                    <a href={pub.link} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-primary group-hover:text-accent transition-colors leading-snug block">
                      {pub.title}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full border-[40px] border-white/20 blur-3xl"></div>
          <div className="absolute top-[60%] -right-[10%] w-[60%] h-[60%] rounded-full bg-accent/40 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center max-w-3xl">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Interested in joining STEP Lab?</h2>
          <p className="text-lg text-gray-300 mb-10 leading-relaxed font-light">
            We are looking for motivated students and researchers passionate about climate change, environmental health, and developing technology-based health solutions.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent hover:bg-white hover:text-primary text-white px-10 py-4 rounded-md font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Join the Lab
          </Link>
        </div>
      </section>
    </div>
  );
}
