import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
const imgClimateHealth = `${import.meta.env.BASE_URL}research-climate-health.jpg`;
const imgGreenspace = `${import.meta.env.BASE_URL}research-greenspace.png`;
const imgTechnology = `${import.meta.env.BASE_URL}research-technology.png`;

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const researchAreas = [
  {
    id: "climate-health",
    image: imgClimateHealth,
    title: "Climate-Health Impact",
    description: "Choi's research group examines the relationships between climate extremes and human health using spatiotemporal data ranging from global to individual scales. The group focuses on identifying vulnerable populations and exploring the complex pathways between various environmental exposures and health outcomes.",
    topics: [
      "Identifying vulnerable populations",
      "Exploring various exposures and health outcomes",
      "Heat-related mortality and morbidity",
      "Extreme weather events and health",
      "Early warning systems for climate-health risks"
    ]
  },
  {
    id: "greenspace",
    image: imgGreenspace,
    title: "Greenspace & Built Environment",
    description: "The group applies GIS and machine learning skills to explore how the built environment — including greenspace, land use, and urban design — shapes environmental exposures and health. Additionally, the lab investigates Green Finance and The Taskforce on Nature-related Financial Disclosures (TNFD) as mechanisms for addressing nature-related risks.",
    topics: [
      "Applying GIS and ML to explore environmental exposures",
      "Greenspace and health outcomes",
      "Urban-rural differences in environmental exposures",
      "Green Finance",
      "The Taskforce on Nature-related Financial Disclosures (TNFD)"
    ]
  },
  {
    id: "technology",
    image: imgTechnology,
    title: "Technology-Based Health Solutions",
    description: "The lab develops technology-based solutions to translate research insights into actionable public health tools. These include smartphone applications that deliver personalized risk information and early warning systems that alert communities to impending climate-related health threats.",
    topics: [
      "Smartphone application development",
      "Early warning systems",
      "Heat action plans",
      "Public health communication tools",
      "Personalized risk assessment"
    ]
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
          <p className="text-xl text-gray-600 leading-relaxed mb-10">
            Our research group's goal is to improve health and promote health equity, and advance our understanding of the impacts of climate change on health. We utilize spatiotemporal data ranging from global to individual scales to examine the relationships between climate extremes and human health.
          </p>

          {/* STEP Acronym */}
          <div className="rounded-2xl border border-accent/20 bg-accent/5 px-8 py-7">
            <p className="text-xs font-bold tracking-widest uppercase text-accent/60 mb-4">About the name</p>
            <div className="flex flex-wrap gap-x-0 gap-y-3">
              {[
                { letter: "S", word: "Smart", desc: "data-driven, technology-enabled approaches" },
                { letter: "T", word: "Transformation", desc: "translating research into actionable public health solutions" },
                { letter: "E", word: "Environmental", desc: "climate, greenspace, air quality, and built environment" },
                { letter: "P", word: "Public-health", desc: "equity-focused outcomes for communities and populations" },
              ].map(({ letter, word, desc }) => (
                <div key={letter} className="flex items-start gap-3 w-full sm:w-auto sm:flex-1 min-w-[220px]">
                  <span className="text-3xl font-extrabold text-accent leading-none w-8 flex-shrink-0">{letter}</span>
                  <div>
                    <span className="font-bold text-primary text-base">{word}</span>
                    <p className="text-xs text-gray-500 mt-0.5 leading-snug">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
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
              className={`flex flex-col ${index % 2 !== 0 ? "lg:flex-row-reverse" : "lg:flex-row"} gap-12 lg:gap-16 items-center`}
            >
              {/* Image */}
              <div className="w-full lg:w-5/12 flex justify-center">
                <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-square w-72 md:w-80 group">
                  <img
                    src={area.image}
                    alt={area.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 border border-black/10 rounded-2xl z-10 pointer-events-none"></div>
                </div>
              </div>

              {/* Text */}
              <div className="w-full lg:w-1/2">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">{area.title}</h2>
                <div className="w-12 h-1 bg-accent mb-6"></div>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {area.description}
                </p>

                <h3 className="text-sm font-bold tracking-widest uppercase text-primary/50 mb-4">Key Topics</h3>
                <ul className="space-y-3 mb-8">
                  {area.topics.map((topic, i) => (
                    <li key={i} className="flex items-start text-gray-700">
                      <ArrowRight size={18} className="text-accent mr-3 flex-shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/publications"
                  className="text-accent font-medium hover:text-primary transition-colors flex items-center group text-sm"
                >
                  View related publications
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
