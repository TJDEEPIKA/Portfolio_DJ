import { motion } from 'motion/react';
import { Users, Edit, Heart } from 'lucide-react';

export function Leadership() {
  const activities = [
    {
      role: 'Technical Executive',
      organization: 'Computer Society of India',
      icon: Users,
      color: 'from-purple-500 to-purple-600',
    },
    {
      role: 'Co-Editor',
      organization: 'IT Association',
      icon: Edit,
      color: 'from-blue-500 to-blue-600',
    },
    {
      role: 'Active Member',
      organization: 'Yoga Club',
      icon: Heart,
      color: 'from-green-500 to-green-600',
    },
  ];

  return (
    <section id="leadership" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Leadership & <span className="text-green-600 dark:text-green-400">Activities</span>
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {activities.map((activity, idx) => (
            <motion.div
              key={activity.organization}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 text-center"
            >
              <div className={`inline-flex p-4 bg-gradient-to-br ${activity.color} rounded-xl mb-6`}>
                <activity.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {activity.role}
              </h3>

              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {activity.organization}
              </p>

              <div className={`h-1 w-20 mx-auto bg-gradient-to-r ${activity.color} rounded-full`}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
