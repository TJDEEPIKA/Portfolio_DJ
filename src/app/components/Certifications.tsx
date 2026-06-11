import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import ciscoCert from '../../imports/naukri.png.jpeg';
import naukriCert from '../../imports/imagess.png';
import youngCert from '../../imports/young.png';

export function Certifications() {
  const [activeCertificate, setActiveCertificate] = useState<null | { src: string; title: string }>(null);
  const certifications = [
    {
      title: 'Young Turks',
      issuer: 'Young Turks',
      icon: '🔥',
      certificate: { src: youngCert, title: 'Young Turks Certificate' },
    },
    {
      title: 'Cisco Networking',
      issuer: 'Cisco',
      icon: '🌐',
      certificate: { src: ciscoCert, title: 'Cisco Networking Certificate' },
    },
    {
      title: 'Naukri Campus AINCAT 2025',
      issuer: 'Naukri Campus',
      icon: '🎯',
      certificate: { src: naukriCert, title: 'Naukri Campus AINCAT 2025' },
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            <span className="text-green-600 dark:text-green-400">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 text-center"
            >
              <div className="text-5xl mb-4">{cert.icon}</div>
              
              <div className="inline-flex p-3 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
                <Award className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {cert.title}
              </h3>

              <p className="text-green-600 dark:text-green-400 font-semibold">
                {cert.issuer}
              </p>

              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                {cert.certificate ? (
                  <button
                    onClick={() => setActiveCertificate(cert.certificate)}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    View Certificate
                  </button>
                ) : null}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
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
              className="relative max-w-2xl w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-white">{activeCertificate.title}</h3>
                <button
                  onClick={() => setActiveCertificate(null)}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
              <div className="p-4">
                <ImageWithFallback src={activeCertificate.src} alt={activeCertificate.title} className="w-full h-auto rounded-lg object-contain" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
