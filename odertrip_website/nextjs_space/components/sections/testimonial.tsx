'use client';

import { motion } from 'framer-motion';

export default function Testimonial() {
  return (
    <section id="testimonial" className="py-20 sm:py-28" style={{ background: '#1A2B4A' }}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          className="rounded-3xl overflow-hidden shadow-2xl bg-white/[0.06] backdrop-blur-sm border border-white/10 p-8 sm:p-14 text-center"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-white/50 text-xs sm:text-sm uppercase tracking-[0.2em] mb-4">
            Nota Founder
          </p>
          <div className="text-[#FF7A00] text-6xl leading-none mb-4">&ldquo;</div>
          <p className="text-white text-xl sm:text-3xl font-medium leading-snug mb-8">
            Kami order dan testikan barang sebelum ditawarkan, supaya anda dapat barang yang
            sesuai — bukan sekadar forwarder.
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#FF7A00] flex items-center justify-center text-white font-bold">
              A
            </div>
            <div className="text-left">
              <p className="text-white font-semibold">Am</p>
              <p className="text-white/50 text-sm">Founder, ODERTRIP.MY</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}