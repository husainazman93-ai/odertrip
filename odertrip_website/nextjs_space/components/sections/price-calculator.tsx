'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const WA_LINK = 'https://wa.me/601112127616';

const COUNTRIES = [
  { label: 'China 🇨🇳', value: 'china' },
  { label: 'Indonesia 🇮🇩', value: 'indonesia' },
  { label: 'Jepun 🇯🇵', value: 'japan' },
  { label: 'Korea 🇰🇷', value: 'korea' },
  { label: 'US / UK 🇺🇸🇬🇧', value: 'usuk' },
] as const;

const SERVICE_FEE = 5;
const POSTAGE_RATE = 0.1;
const MIN_POSTAGE = 6;
const MAX_POSTAGE = 25;

export default function PriceCalculator() {
  const [price, setPrice] = useState('');
  const [country, setCountry] = useState('china');

  const selectedCountry = COUNTRIES.find((c) => c.value === country) ?? COUNTRIES[0];

  const productPrice = Math.max(0, parseFloat(price) || 0);
  const serviceFee = SERVICE_FEE;
  const postageValue = productPrice > 0
    ? Math.min(
        MAX_POSTAGE,
        Math.max(MIN_POSTAGE, Math.round(productPrice * POSTAGE_RATE * 100) / 100)
      )
    : 0;
  const hasPrice = productPrice > 0;

  const total = useMemo(() => {
    return productPrice + serviceFee + postageValue;
  }, [productPrice, postageValue, serviceFee]);

  const waMessage = useMemo(() => {
    const text =
      `Hi Odertrip! Saya nak order barang. Ini anggaran harga saya:\n\n` +
      `Negara: ${selectedCountry?.label ?? '-'}\n` +
      `Harga Produk: RM ${productPrice.toFixed(2)}\n` +
      `Fi Servis: RM ${serviceFee.toFixed(2)}\n` +
      `Pos Dalam Negeri: RM ${postageValue.toFixed(2)}\n` +
      `JUMLAH: RM ${(productPrice + serviceFee + postageValue).toFixed(2)}\n\n` +
      `Boleh tolong orderkan?`;
    return `${WA_LINK}?text=${encodeURIComponent(text)}`;
  }, [selectedCountry, productPrice, serviceFee, postageValue]);

  return (
    <section id="calculator" className="py-20 sm:py-28" style={{ background: '#F7F8FA' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center tracking-tight mb-3" style={{ color: '#1A2B4A' }}>
            💰 Kalkulator Harga
          </h2>
          <p className="text-center text-base text-gray-500 mb-12 max-w-xl mx-auto">
            Kira anggaran kos sebelum order — senang, pantas dan telus. Tiada caj tersembunyi.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Left: visual panel */}
          <motion.div
            className="relative rounded-3xl overflow-hidden shadow-xl min-h-[280px] hidden lg:block"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src="/images/parcels.png"
              alt="Timbunan kotak penghantaran siap untuk dihantar ke seluruh Malaysia"
              fill
              sizes="(max-width: 1024px) 0px, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B4A]/85 via-[#1A2B4A]/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <h3 className="text-white text-2xl font-extrabold leading-tight mb-2">
                Harga jelas,<br />dari awal lagi.
              </h3>
              <p className="text-white/70 text-sm max-w-xs">
                Harga Produk + Fi Servis + Pos = Jumlah. Itu sahaja.
              </p>
            </div>
          </motion.div>

          {/* Right: calculator card */}
          <motion.div
            className="bg-white rounded-3xl p-7 sm:p-10 shadow-xl border border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {/* Product Price */}
            <div className="mb-6">
              <label htmlFor="product-price" className="block text-base font-semibold mb-2" style={{ color: '#1A2B4A' }}>
                Harga Produk (RM)
              </label>
              <input
                id="product-price"
                name="productPrice"
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                value={price}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPrice(e.target.value)}
                placeholder="Contoh: 50"
                className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent transition"
              />
            </div>

            {/* Country */}
            <div className="mb-6">
              <label htmlFor="country" className="block text-base font-semibold mb-2" style={{ color: '#1A2B4A' }}>
                Negara Asal
              </label>
              <select
                id="country"
                name="country"
                value={country}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCountry(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 text-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent transition appearance-none"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-gray-400">
                Servis RM5.
              </p>
            </div>

            {/* Postage note */}
            <div className="mb-7 rounded-xl bg-[#FFF4E8] px-4 py-3 text-sm text-gray-700">
              Post: 10% daripada harga produk (min RM6, maks RM25).
            </div>

            {/* Breakdown */}
            <div className="bg-gray-50 rounded-2xl p-5 mb-7 space-y-3 text-base" aria-live="polite">
              <div className="flex justify-between">
                <span className="text-gray-500">Harga Produk</span>
                <span className="font-medium" style={{ color: '#1A2B4A' }}>RM {productPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Fi Servis</span>
                <span className="font-medium" style={{ color: '#1A2B4A' }}>RM {serviceFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Pos Dalam Negeri</span>
                <span className="font-medium" style={{ color: '#1A2B4A' }}>RM {postageValue.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-4 mt-1">
                {hasPrice ? (
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg" style={{ color: '#1A2B4A' }}>JUMLAH</span>
                    <span className="text-4xl sm:text-5xl font-extrabold leading-none" style={{ color: '#FF7A00' }}>
                      RM {total.toFixed(2)}
                    </span>
                  </div>
                ) : (
                  <p className="text-center text-sm font-medium text-gray-400 py-2">
                    Sila masukkan harga produk untuk kira total
                  </p>
                )}
              </div>
            </div>

            {/* CTA */}
            <a
                          href={hasPrice ? waMessage : WA_LINK}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center justify-center gap-2 bg-[#FF7A00] hover:bg-[#E56E00] text-white font-bold text-lg py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                        >
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.297-.01-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                          </svg>
                          {hasPrice ? 'Hantar Kehartuan ke WhatsApp' : 'Order Sekarang — WhatsApp'}
                        </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
