'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const FEATURES = [
  {
    icon: '💳',
    title: 'Tak Payah Alipay / Kad Kredit Luar Negara',
    desc: 'Kami handle semua pembayaran antarabangsa. Anda bayar dalam Ringgit je.',
  },
  {
    icon: '🛡️',
    title: 'Kami Check Seller Dulu — Elak Scammer',
    desc: 'Setiap seller kami verify dulu sebelum order. Kurangkan risiko barang fake atau penipuan.',
  },
  {
    icon: '📦',
    title: 'Update Setiap Hari',
    desc: 'Dari masa order sampai barang tiba — kami update status melalui WhatsApp setiap hari.',
  },
  {
    icon: '👍',
    title: 'Kami Sendiri Pakai Barang Yang Kami Orderkan',
    desc: 'Kami bukan sekadar forwarder. Kami pengguna sendiri — sebab tu kami tahu mana yang berkualiti.',
  },
];

export default function WhyOdertrip() {
  return (
    <section id="why-odertrip" className="py-20 sm:py-28" style={{ background: '#F7F8FA' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl sm:text-4xl font-extrabold text-center tracking-tight mb-3"
          style={{ color: '#1A2B4A' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          🤔 Kenapa Odertrip?
        </motion.h2>
        <motion.p
          className="text-center text-gray-500 text-base mb-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Sebab kami faham apa yang anda risaukan.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <motion.div
            className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl order-last lg:order-first"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src="/images/unboxing.png"
              alt="Ilustrasi pembukaan parcel dalam kereta"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute top-4 right-4 bg-black/60 text-white text-[11px] font-semibold px-3 py-1.5 rounded-full">
              Ilustrasi
            </div>
            <div className="absolute -bottom-px inset-x-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-5">
            {FEATURES.map((f, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="text-base font-bold mb-2" style={{ color: '#1A2B4A' }}>
                  {f.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
