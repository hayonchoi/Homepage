import { motion } from "framer-motion";
import { MapPin, Mail, Phone, ArrowRight, BookOpen, GraduationCap, Users } from "lucide-react";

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
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">Join Us</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We are actively looking for highly motivated students to join our mission of building robust and intelligent robotic systems.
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
                    Ph.D. / M.S. Programs
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    If you are interested in joining the lab for graduate studies, please apply through the SNU Department of Computer Science and Engineering admission process. 
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Before applying, it is highly recommended to email Prof. Choi with your CV, transcripts, and a brief description of your research interests. Please use the subject line <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm text-primary">[Prospective Student] Your Name</code>.
                  </p>
                </div>
                
                <div>
                  <h3 className="flex items-center text-lg font-bold text-primary mb-3">
                    <Users size={20} className="text-accent mr-2" /> 
                    Undergraduate Research
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    We welcome passionate SNU undergraduates who want to gain hands-on research experience. We expect a commitment of at least 15 hours per week. Strong programming skills (Python, PyTorch) are required. Please email your CV and transcript.
                  </p>
                </div>
                
                <div>
                  <h3 className="flex items-center text-lg font-bold text-primary mb-3">
                    <BookOpen size={20} className="text-accent mr-2" /> 
                    What We Look For
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600 marker:text-accent">
                    <li>Strong mathematical foundation (linear algebra, probability, optimization)</li>
                    <li>Proficiency in Python, C++, and deep learning frameworks (PyTorch)</li>
                    <li>Passion for building real systems that work</li>
                    <li>Self-motivated and independent problem solvers</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-10 pt-6 border-t border-gray-100">
                <a 
                  href="mailto:contact@hchoilab.edu" 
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
              
              <h2 className="font-serif text-3xl font-bold mb-8 relative z-10">Contact Info</h2>
              
              <div className="space-y-6 relative z-10">
                <div className="flex items-start">
                  <MapPin size={24} className="text-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1">Location</h4>
                    <p className="text-primary-foreground/80 leading-relaxed">
                      Building 301, Room 412<br />
                      College of Engineering<br />
                      Seoul National University<br />
                      1 Gwanak-ro, Gwanak-gu<br />
                      Seoul, South Korea 08826
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail size={24} className="text-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1">Email</h4>
                    <a href="mailto:contact@hchoilab.edu" className="text-accent hover:underline transition-colors block mb-1">contact@hchoilab.edu</a>
                    <a href="mailto:admin@hchoilab.edu" className="text-accent hover:underline transition-colors block text-sm">admin@hchoilab.edu (Lab Manager)</a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone size={24} className="text-accent mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1">Phone</h4>
                    <p className="text-primary-foreground/80">+82-2-880-XXXX</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Map placeholder */}
            <div className="bg-gray-200 rounded-2xl overflow-hidden aspect-video relative flex items-center justify-center">
              <div className="absolute inset-0 bg-gray-300 pattern-grid opacity-50"></div>
              <div className="bg-white p-4 rounded-lg shadow-lg relative z-10 flex flex-col items-center">
                <MapPin size={32} className="text-accent mb-2" />
                <span className="font-bold text-primary">SNU Bldg 301</span>
                <span className="text-xs text-gray-500 mt-1">Interactive Map Placeholder</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
