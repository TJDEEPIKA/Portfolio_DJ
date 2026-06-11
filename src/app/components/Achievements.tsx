import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import certificateImg from '../../imports/image.png';
import certificate2Img from '../../imports/image-1.png';

export function Achievements() {
  const [activeCertificate, setActiveCertificate] = useState<null | { src: string; title: string }>(null);

  const achievements = [
    {
      title: "First Prize – Galaxy'24 Project Expo",
      organization: 'Government College of Engineering, Erode',
      icon: '🥇',
      prize: 'First Prize',
      certificate: { src: certificateImg, title: "First Prize – Galaxy'24 Project Expo" },
    },
    
    {
      title: '3rd Prize – 400m Relay',
      organization: 'Sports Achievement',
      icon: '🥉',
      prize: 'Third Prize',
      certificate: { src: certificate2Img, title: '3rd Prize – 400m Relay' },
    },
  ];

  return (
    <section id="achievements" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            <span className="text-green-600 dark:text-green-400">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ scale: 1.05, rotate: idx % 2 === 0 ? 2 : -2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-green-500/20 rounded-2xl transform rotate-3"></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border-2 border-yellow-400 dark:border-yellow-600">
                <div className="text-6xl text-center mb-4">{achievement.icon}</div>

                <div className="inline-flex p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-full mb-4 w-full justify-center">
                  <Trophy className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 text-center">
                  {achievement.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 text-center">
                  {achievement.organization}
                </p>

                <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700 text-center flex flex-col items-center gap-3">
                  <span className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg font-semibold inline-block">
                    {achievement.prize}
                  </span>
                  {achievement.certificate && (
                    <button
                      onClick={() => setActiveCertificate(achievement.certificate)}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      View Certificate
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox */}
      <AnimatePresence>
        {activeCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCertificate(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-white">
                  {activeCertificate.title}
                </h3>
                <button
                  onClick={() => setActiveCertificate(null)}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
              <div className="p-4">
                <ImageWithFallback
                  src={activeCertificate.src}
                  alt={activeCertificate.title}
                  className="w-full h-auto rounded-lg object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
