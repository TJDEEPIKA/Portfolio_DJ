import { motion } from 'motion/react';
import { GraduationCap, Code, Trophy } from 'lucide-react';

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            About <span className="text-green-600 dark:text-green-400">Me</span>
          </h2>
          <div className="mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-green-500 to-teal-500"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-12"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 p-6 rounded-xl border border-green-200 dark:border-gray-700">
              I'm a <span className="font-semibold text-green-600 dark:text-green-400">B.Tech Information Technology</span> student at 
              National Engineering College, passionate about building innovative web applications and solving complex programming problems.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex items-start gap-4 p-5 bg-white dark:bg-gray-950 border border-slate-200 dark:border-gray-800 rounded-3xl shadow-sm hover:shadow-lg transition-shadow duration-300">
                <Code className="w-7 h-7 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Passionate Developer</h4>
                  <p className="text-slate-600 dark:text-slate-400">
                    Experienced in building responsive web applications using modern technologies like React JS, Node JS, and databases.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-white dark:bg-gray-950 border border-slate-200 dark:border-gray-800 rounded-3xl shadow-sm hover:shadow-lg transition-shadow duration-300">
                <Trophy className="w-7 h-7 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Award Winner</h4>
                  <p className="text-slate-600 dark:text-slate-400">
                    Multiple project expo awards and active participation in technical events and competitions.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Quick Stats</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-lg text-white">
                  <p className="text-3xl font-bold">8.09</p>
                  <p className="text-sm text-green-100">CGPA</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-lg text-white">
                  <p className="text-3xl font-bold">2+</p>
                  <p className="text-sm text-green-100">Projects</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-lg text-white">
                  <p className="text-3xl font-bold">3+</p>
                  <p className="text-sm text-green-100">Certifications</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
