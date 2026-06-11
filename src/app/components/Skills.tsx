import { motion } from 'motion/react';
import { useEffect, useState, useRef } from 'react';

interface Skill {
  name: string;
  level: number;
  category: string;
}

export function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skills: Skill[] = [
    { name: 'Java', level: 85, category: 'Programming' },
    { name: 'C++', level: 80, category: 'Programming' },
    { name: 'HTML', level: 95, category: 'Frontend' },
    { name: 'CSS', level: 90, category: 'Frontend' },
    { name: 'React JS', level: 88, category: 'Frontend' },
    { name: 'MySQL', level: 82, category: 'Database' },
    { name: 'MongoDB', level: 85, category: 'Database' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = ['Programming', 'Frontend', 'Database'];
  const categoryColors = {
    Programming: 'from-blue-500 to-blue-600',
    Frontend: 'from-green-500 to-green-600',
    Database: 'from-purple-500 to-purple-600',
  };

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            <span className="text-green-600 dark:text-green-400">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {categories.map((category, idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                {category}
              </h3>
              <div className="space-y-6">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill, skillIdx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.2 + skillIdx * 0.1 }}
                    >
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                      </div>
                      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full" />
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skill Icons Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-6"
        >
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow flex flex-col items-center justify-center"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${categoryColors[skill.category as keyof typeof categoryColors]} rounded-lg mb-3 flex items-center justify-center text-white font-bold text-xl`}>
                {skill.name.charAt(0)}
              </div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 text-center">
                {skill.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
