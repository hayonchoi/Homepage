import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, FileText, Users, Globe } from "lucide-react";
const heroBg = `${import.meta.env.BASE_URL}hero-bg-green-city.png`;
const logo = `${import.meta.env.BASE_URL}step-lab-logo-new-transparent.png`;
const BASE = import.meta.env.BASE_URL;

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
      <section className="relative h-[90vh] md:h-screen flex items-end justify-start bg-primary text-white overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="Research background"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 pb-20 md:pb-28">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-xl"
          >
            <motion.div variants={fadeInUp} className="mb-5">
              <img src={logo} alt="STEP LAB" className="h-24 w-auto" />
            </motion.div>

            <motion.div variants={fadeInUp} className="mb-3">
              <span className="inline-block py-1 px-3 border border-accent/50 bg-accent/10 text-accent rounded-full text-xs font-medium tracking-widest uppercase backdrop-blur-sm">
                KAIST
              </span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="font-serif text-2xl md:text-3xl font-semibold text-white mb-8 leading-snug drop-shadow-lg">
              Smart Transformation for <br className="hidden md:block" />
              <span className="text-accent">Environmental Public-health</span>
            </motion.h1>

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

      {/* STEP Acronym Section */}
      <section className="py-24 bg-primary text-white overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-xs font-bold tracking-widest uppercase text-accent/70 mb-3">About the name</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">
              What is <span className="text-accent">STEP</span>?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                letter: "S",
                word: "Smart",
                desc: "데이터 속에서 의미를 찾고",
                descEn: "Finding meaning within data",
                img: `${BASE}research-technology.png`
              },
              {
                letter: "T",
                word: "Transformation",
                desc: "그 결과가 사회에 실제로 활용될 수 있는 지식으로의 전환",
                descEn: "Translating findings into knowledge that society can truly use",
                img: `${BASE}research-vision.png`
              },
              {
                letter: "E",
                word: "Environmental",
                desc: "환경과",
                descEn: "The environment, and",
                img: `${BASE}research-greenspace.png`
              },
              {
                letter: "P",
                word: "Public-health",
                desc: "더 많은 사람이 더 건강한 삶을 누릴 수 있도록",
                descEn: "So that more people can live healthier lives",
                img: `${BASE}research-climate-health.jpg`
              },
            ].map(({ letter, word, desc, descEn, img }, i) => (
              <motion.div
                key={letter}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-accent/40 transition-colors group"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={img}
                    alt={word}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <span className="absolute top-3 left-4 text-5xl font-extrabold text-white/20 leading-none select-none">{letter}</span>
                </div>
                {/* Text */}
                <div className="p-5">
                  <p className="text-base font-bold text-accent mb-2">{word}</p>
                  <p className="text-white/80 text-sm leading-snug mb-1">{desc}</p>
                  <p className="text-white/35 text-xs italic">{descEn}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="border-t border-white/10 pt-10 max-w-2xl"
          >
            <p className="text-white/50 text-xs font-bold tracking-widest uppercase mb-3">STEP</p>
            <p className="text-white text-lg md:text-xl leading-relaxed font-light">
              발걸음이 아닌, 환경이 보내는 신호에서 사람을 지키는{" "}
              <span className="text-accent font-medium">과학으로의 방향</span>
            </p>
            <p className="text-white/40 text-sm mt-2 italic">
              Not just a step forward — a direction toward science that protects people from the signals the environment sends.
            </p>
          </motion.div>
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
                description: "How climate extremes — heat, hot nights, and shifting ecosystems — affect human health, and who is most vulnerable, using data from global multi-country to individual scales.",
                topics: ["Heat-related mortality across countries", "Energy access and heat vulnerability", "Hot nights and health", "Climate change and infectious disease risk"]
              },
              {
                title: "Industrial Pollution & Environmental Justice",
                description: "How living near industrial facilities shapes health across the life course, from birth outcomes to cognitive aging, and the socioeconomic disparities in pollution burden.",
                topics: ["Industrial complexes and cognitive decline", "Industrial emissions and birth outcomes", "Environmental justice", "Wildfire, industry, and financial risk"]
              },
              {
                title: "Nature, Biodiversity & Health",
                description: "Applying GIS, land-cover data, and species distribution modeling to study how greenspace, landscape, and biodiversity relate to health, alongside Green Finance and TNFD.",
                topics: ["Biodiversity and perceived stress", "Greenspace, blue space, and health", "GIS and ML for environmental exposures", "Green Finance and TNFD"]
              },
              {
                title: "Technology-Based Health Solutions",
                description: "Turning research into actionable public health tools, from early warning systems and smartphone apps to sensor-based monitoring of healthy indoor environments.",
                topics: ["Early warning systems", "Personalized risk apps", "Healthy buildings and indoor sensing", "Public health communication"]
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
