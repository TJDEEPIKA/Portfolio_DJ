import { motion } from 'motion/react';
import { GraduationCap, Award } from 'lucide-react';

export function Education() {
  const education = [
    {
      institution: 'National Engineering College',
      degree: 'B.Tech Information Technology',
      grade: 'CGPA: 8.05',
      date: '2023-Present',
      icon: GraduationCap,
      color: 'from-green-500 to-green-600',
    },
    {
      institution: 'Sri Ramakrishna Higher Secondary School',
      degree: 'Higher Secondary Certificate (HSC)',
      grade: '89.5%',
      date: '2022-2023',
      icon: Award,
      color: 'from-blue-500 to-blue-600',
    },
  ];

  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            <span className="text-green-600 dark:text-green-400">Education</span>
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-2xl transform rotate-3"></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
                <div className={`inline-flex p-4 bg-gradient-to-br ${edu.color} rounded-xl mb-6`}>
                  <edu.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {edu.institution}
                </h3>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                  {edu.degree}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-3xl font-bold text-green-600 dark:text-green-400">
                    {edu.grade}
                  </span>
                  <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                    {edu.date}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
