'use client';

import { motion } from 'framer-motion';

const STEPS = [
  {
    num: 1,
    icon: '📸',
    title: 'Screenshot Barang',
    desc: 'Screenshot barang yang anda nak dari Pinduoduo, Taobao, Shopee ID, Mercari, Olive Young atau mana-mana platform.',
  },
  {
    num: 2,
    icon: '📲',
    title: 'Hantar ke WhatsApp Odertrip',
    desc: 'Hantar screenshot tersebut ke WhatsApp kami. Kami akan bagi quotation lengkap.',
  },
  {
    num: 3,
    icon: '✅',
    title: 'Bayar Deposit 50%',
    desc: 'Bayar deposit 50%, kami terus orderkan. Kami update status setiap hari sampai barang sampai ke tangan anda.',
  },
];

export default function HowToOrder() {
  return (
    <section id="how-to-order" className="py-16 sm:py-24" style={{ background: '#1A2B4A' }}>
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          className="text-2xl sm:text-3xl font-bold text-center text-white tracking-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          📋 Cara Order
        </motion.h2>
        <motion.p
          className="text-center text-white/50 text-sm mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          3 langkah mudah — siap!
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              className="relative bg-white/[0.06] backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="w-12 h-12 rounded-full bg-[#FF7A00] flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                {step.num}
              </div>
              <div className="text-3xl mb-3">{step.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
