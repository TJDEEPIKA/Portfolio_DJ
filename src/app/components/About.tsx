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
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About <span className="text-green-600 dark:text-green-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-12"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm a <span className="font-semibold text-green-600 dark:text-green-400">B.Tech Information Technology</span> student at 
              National Engineering College, passionate about building innovative web applications and solving complex programming problems.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-green-50 dark:bg-gray-800 rounded-lg">
                <Code className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Passionate Developer</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Experienced in building responsive web applications using modern technologies like React JS, Node JS, and databases.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-green-50 dark:bg-gray-800 rounded-lg">
                <Trophy className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Award Winner</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Multiple project expo awards and active participation in technical events and competitions.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Quick Stats</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-lg text-white">
                  <p className="text-3xl font-bold">8.05</p>
                  <p className="text-sm text-green-100">CGPA</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-lg text-white">
                  <p className="text-3xl font-bold">5+</p>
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
