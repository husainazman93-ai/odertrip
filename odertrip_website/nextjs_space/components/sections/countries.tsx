'use client';

import { motion } from 'framer-motion';

const COUNTRY_DATA = [
  {
    flag: '🇨🇳',
    name: 'China',
    platforms: 'Pinduoduo, Taobao, 1688',
    popular: 'Elektronik, barangan dapur, fesyen, kosmetik',
    color: '#E53935',
  },
  {
    flag: '🇮🇩',
    name: 'Indonesia',
    platforms: 'Shopee ID, Tokopedia',
    popular: 'Fesyen batik, makanan, aksesori',
    color: '#D32F2F',
  },
  {
    flag: '🇯🇵',
    name: 'Jepun',
    platforms: 'Mercari, Rakuten',
    popular: 'Skincare, barangan vintage, elektronik, figurin',
    color: '#C62828',
  },
  {
    flag: '🇰🇷',
    name: 'Korea',
    platforms: 'Olive Young',
    popular: 'Skincare K-beauty, makeup, patch kecantikan',
    color: '#1565C0',
  },
  {
    flag: '🇺🇸',
    name: 'United States',
    platforms: 'Amazon, eBay',
    popular: 'Elektronik, pakaian, produk hiasan',
    color: '#1E88E5',
  },
  {
    flag: '🇬🇧',
    name: 'United Kingdom',
    platforms: 'Amazon UK, eBay',
    popular: 'Fesyen, skincare, barangan hiasan',
    color: '#1E88E5',
  },
];

export default function Countries() {
  return (
    <section id="countries" className="py-16 sm:py-24" style={{ background: '#F7F8FA' }}>
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          className="text-2xl sm:text-3xl font-bold text-center tracking-tight mb-4"
          style={{ color: '#1A2B4A' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          🌍 Negara Yang Kami Cover
        </motion.h2>
        <motion.p
          className="text-center text-gray-400 text-sm mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          China, Indonesia, Jepun, Korea — dan US/UK untuk pilihan barang.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {COUNTRY_DATA.map((c, i) => (
            <motion.div
              key={c.name}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Color top bar */}
              <div className="h-1.5" style={{ background: c.color }} />
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl">{c.flag}</span>
                  <h3 className="text-xl font-bold" style={{ color: '#1A2B4A' }}>
                    {c.name}
                  </h3>
                </div>
                <div className="mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#FF7A00]">Platform</span>
                  <p className="text-sm text-gray-600 mt-0.5">{c.platforms}</p>
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#FF7A00]">Popular</span>
                  <p className="text-sm text-gray-600 mt-0.5">{c.popular}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
