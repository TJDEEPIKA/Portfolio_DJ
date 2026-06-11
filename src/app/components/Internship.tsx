import { motion } from 'motion/react';
import { Briefcase, CheckCircle } from 'lucide-react';

export function Internship() {
  const achievements = [
    'Worked on HRMS and EMS projects',
    'Developed responsive UI using React JS',
    'Integrated APIs and improved UI/UX',
  ];

  return (
    <section id="internship" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Work <span className="text-green-600 dark:text-green-400">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-green-600 dark:bg-green-400"></div>

            <div className="relative pl-20 pb-12">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="absolute left-4 top-0 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center"
              >
                <Briefcase className="w-4 h-4 text-white" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-xl border border-gray-200 dark:border-gray-700"
              >
                <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Web Development Intern
                    </h3>
                    <p className="text-lg text-green-600 dark:text-green-400 font-semibold">
                      YounderBots
                    </p>
                  </div>
                  <div className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg font-semibold">
                    Internship
                  </div>
                </div>

                <div className="space-y-3 mt-6">
                  {achievements.map((achievement, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                      <p className="text-gray-700 dark:text-gray-300">{achievement}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex flex-wrap gap-2">
                    {['React JS', 'UI/UX', 'API Integration', 'HRMS', 'EMS'].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
