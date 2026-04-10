import { motion } from "framer-motion";
import { MapPin, Mail, BookOpen, GraduationCap, Users } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">Join STEP Lab</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We are looking for motivated students and researchers who are passionate about climate change, environmental health, and public health equity at KAIST.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12 mb-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-accent"></div>

              <h2 className="font-serif text-3xl font-bold text-primary mb-6">Prospective Students</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="flex items-center text-lg font-bold text-primary mb-3">
                    <GraduationCap size={20} className="text-accent mr-2" />
                    Graduate Students (Ph.D. / M.S.)
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    If you are interested in pursuing graduate studies with the STEP Lab, please apply through the KAIST admissions process. We encourage you to reach out to Prof. Choi in advance to discuss your research interests.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Please email your CV, transcripts, and a brief description of your research interests with the subject line <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm text-primary">[Prospective Student] Your Name</code>.
                  </p>
                </div>

                <div>
                  <h3 className="flex items-center text-lg font-bold text-primary mb-3">
                    <Users size={20} className="text-accent mr-2" />
                    Undergraduate Research
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Undergraduate students interested in gaining hands-on research experience in environmental health and climate science are welcome to apply. Please send your CV and a brief statement of interest to Prof. Choi.
                  </p>
                </div>

                <div>
                  <h3 className="flex items-center text-lg font-bold text-primary mb-3">
                    <BookOpen size={20} className="text-accent mr-2" />
                    What We Look For
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600 marker:text-accent">
                    <li>Background in public health, epidemiology, environmental science, or related fields</li>
                    <li>Interest in climate change and its impacts on human health</li>
                    <li>Experience or interest in spatiotemporal data analysis, GIS, or machine learning</li>
                    <li>Self-motivated and passionate about health equity</li>
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-gray-100">
                <a
                  href="mailto:hayon.michelle@kaist.ac.kr"
                  className="inline-flex items-center justify-center bg-primary hover:bg-accent text-white px-6 py-3 rounded-md font-medium transition-colors w-full sm:w-auto"
                  data-testid="btn-contact-email"
                >
                  <Mail size={18} className="mr-2" /> Email Prof. Choi
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="bg-primary text-white rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute -right-20 -bottom-20 w-64 h-64 border-[40px] border-white/10 rounded-full blur-xl"></div>

              <h2 className="font-serif text-3xl font-bold mb-8 relative z-10">Contact Information</h2>

              <div className="space-y-6 relative z-10">
                <div className="flex items-start">
                  <MapPin size={24} className="text-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1">Location</h4>
                    <p className="text-white/80 leading-relaxed">
                      KAIST<br />
                      Korea Advanced Institute of Science and Technology<br />
                      Daejeon, South Korea
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail size={24} className="text-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1">Email</h4>
                    <a href="mailto:hayon.michelle@kaist.ac.kr" className="text-accent hover:underline transition-colors block">
                      hayon.michelle@kaist.ac.kr
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <h3 className="font-serif text-xl font-bold text-primary mb-4">About the Lab</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                The Choi Research Group is part of the Gillings School of Global Public Health at the University of North Carolina at Chapel Hill. Our work spans multiple disciplines including epidemiology, environmental health, data science, and geospatial analysis.
              </p>
              <div className="mt-6">
                <a
                  href="https://sites.google.com/view/hchoi-lab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent font-medium hover:text-primary transition-colors text-sm"
                >
                  Visit the original lab page
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
