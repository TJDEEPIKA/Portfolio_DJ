import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import automatedImage from '../../imports/automated.png';

export function Projects() {
  const project = {
    title: 'Automated Expense Tracker System',
    description:
      'A comprehensive expense tracking application with voice recognition, bill upload, and automated report generation capabilities.',
    technologies: ['React JS', 'Node JS', 'Express JS', 'MongoDB'],
    features: [
      'Expense Tracking',
      'Voice-to-Text Expense Entry',
      'Bill Upload',
      'PDF/Excel Report Generation',
    ],
    githubLink: 'https://github.com/TJDEEPIKA/AUTO-EXPENSE-TRACKER-SYSTEM',
    liveLink: '#',
  };

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-green-600 to-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 shadow-2xl hover:shadow-3xl border border-gray-200 dark:border-gray-700 overflow-hidden relative transition-shadow duration-300"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-green-600/10 rounded-full -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-600/10 rounded-full -ml-20 -mb-20"></div>

            <div className="relative z-10">
              <div className="grid md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-2">
                  <div className="flex items-start justify-between mb-6">
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                      {project.title}
                    </h3>
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => window.open(project.githubLink, '_blank')}
                        className="p-3 bg-white dark:bg-gray-900 rounded-lg shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                      >
                        <Github className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => window.open(project.liveLink, '_blank')}
                        className="p-3 bg-green-600 rounded-lg shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                      >
                        <ExternalLink className="w-5 h-5 text-white" />
                      </motion.button>
                    </div>
                  </div>

                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold shadow-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Key Features:
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {project.features.map((feature, idx) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center gap-2 bg-white dark:bg-gray-900 p-3 rounded-lg"
                        >
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                          <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="hidden md:block"
                >
                  <img
                    src={automatedImage}
                    alt="Automated Expense Tracker System"
                    className="w-full h-auto rounded-xl shadow-lg border-2 border-green-600/30"
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
