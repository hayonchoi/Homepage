import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
const imgClimateHealth = `${import.meta.env.BASE_URL}research-climate-health.jpg`;
const imgGreenspace = `${import.meta.env.BASE_URL}research-greenspace.png`;
const imgIndustrial = `${import.meta.env.BASE_URL}research-industrial.png`;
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
    description: "The group examines how climate extremes — heat, hot nights, and shifting ecosystems — affect human health, using spatiotemporal data from global multi-country datasets to individual-level records. A central focus is identifying who is most vulnerable and why, including the role of energy access and adaptive capacity.",
    topics: [
      "Heat-related mortality across multiple countries",
      "Electricity use, energy access, and heat vulnerability",
      "Hot nights (tropical nights) and health",
      "Climate change, invasive species, and emerging infectious disease risk",
      "Early warning systems for climate-health risks"
    ]
  },
  {
    id: "industrial-pollution",
    image: imgIndustrial,
    title: "Industrial Pollution & Environmental Justice",
    description: "The group investigates how living near industrial facilities shapes health across the life course, from birth outcomes to cognitive aging. Combining nationwide surveys, cohort data, and geospatial exposure modeling, this work highlights socioeconomic disparities in pollution burden, in collaboration with Yale University.",
    topics: [
      "Industrial-complex proximity and cognitive decline",
      "Industrial sector emissions and adverse birth outcomes",
      "Socioeconomic vulnerability and environmental justice",
      "Address-linked environmental exposure in cohort studies",
      "Wildfire, industry, and financial risk"
    ]
  },
  {
    id: "greenspace",
    image: imgGreenspace,
    title: "Nature, Biodiversity & Health",
    description: "The group applies GIS, land-cover data, and species distribution modeling to explore how greenspace, landscape structure, and biodiversity relate to mental and physical health. The lab also investigates Green Finance and the Taskforce on Nature-related Financial Disclosures (TNFD) as mechanisms for addressing nature-related risks.",
    topics: [
      "Biodiversity (bird species richness) and perceived stress",
      "Landscape ecological characteristics and mental health",
      "Greenspace, blue space, and health outcomes",
      "Applying GIS and ML to environmental exposures",
      "Green Finance and TNFD"
    ]
  },
  {
    id: "technology",
    image: imgTechnology,
    title: "Technology-Based Health Solutions",
    description: "The lab develops technology-based solutions that turn research insights into actionable public health tools, from early warning systems and smartphone applications to sensor-based monitoring of healthy indoor environments.",
    topics: [
      "Early warning systems and heat action plans",
      "Smartphone applications for personalized risk",
      "Healthy buildings and multimodal indoor sensing",
      "Public health communication tools"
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
          <p className="text-xl text-gray-600 leading-relaxed">
            Our research group's goal is to improve health and promote health equity, and advance our understanding of the impacts of climate change on health. We utilize spatiotemporal data ranging from global to individual scales to examine the relationships between climate extremes and human health.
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
