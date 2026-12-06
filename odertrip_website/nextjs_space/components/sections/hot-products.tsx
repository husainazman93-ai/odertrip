'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { toast } from 'sonner';

import { useCart } from '@/components/cart-provider';

const WA_LINK = 'https://wa.me/601112127616';

const PRODUCTS = [
  {
    id: 'moka-pot',
    name: 'Moka Pot Aluminium',
    country: 'China 🇨🇳',
    price: 85,
    image: '/images/prod-moka.png',
  },
  {
    id: 'vintage-glasses',
    name: 'Kacamata Vintage Bulat Matte Black',
    country: 'China 🇨🇳',
    // Harga produk RM10; servis fee & pos dikira dalam kalkulator
    price: 10,
    image: '/images/prod-glasses.jpg',
  },
  {
    id: 'tumbler',
    name: 'Tumbler Insulated 40oz',
    country: 'China 🇨🇳',
    price: 65,
    image: '/images/prod-tumbler.png',
  },
  {
    id: 'skincare-set',
    name: 'Skincare Set',
    country: 'Korea 🇰🇷',
    price: 120,
    image: '/images/prod-skincare.png',
  },
  {
    id: 'kemeja',
    name: 'Baju Kemeja Oversize',
    country: 'Indonesia 🇮🇩',
    price: 55,
    image: '/images/prod-kemeja.png',
  },
];

export default function HotProducts() {
  const { addItem } = useCart();

  return (
    <section id="hot-products" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl sm:text-4xl font-extrabold text-center tracking-tight mb-3"
          style={{ color: '#1A2B4A' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          🔥 Barang Hot
        </motion.h2>
        <motion.p
          className="text-center text-gray-500 text-base mb-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Barang paling laris yang pelanggan kami order.
        </motion.p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PRODUCTS.map((p, i) => {
            const waHref = `${WA_LINK}?text=${encodeURIComponent(
              `Hi Odertrip! Saya berminat nak order: ${p.name} (${p.country}) — RM${p.price}. Boleh tolong orderkan?`
            )}`;
            return (
              <motion.div
                key={p.name}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex flex-col"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Image */}
                <div className="relative aspect-square bg-gray-50 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={`${p.name} dari ${p.country}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Info */}
                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                    {p.country}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold mb-3 leading-snug" style={{ color: '#1A2B4A' }}>
                    {p.name}
                  </h3>
                  <div className="mt-auto">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <p className="text-2xl sm:text-3xl font-extrabold" style={{ color: '#FF7A00' }}>
                        RM{p.price}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          addItem({
                            id: p.id,
                            name: p.name,
                            price: p.price,
                            image: p.image,
                            country: p.country,
                          });
                          toast.success('Ditambah ke cart');
                        }}
                        className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#1A2B4A] px-3 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#13213B] hover:shadow-md sm:text-sm"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M6 2h3l2 7h8l2 13H5L6 2z" />
                          <circle cx="9" cy="20" r="1.5" />
                          <circle cx="18" cy="20" r="1.5" />
                        </svg>
                        Add to Cart
                      </button>
                    </div>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-1.5 bg-[#FF7A00] hover:bg-[#E56E00] text-white font-bold text-sm py-3 rounded-xl transition-all duration-300 hover:shadow-lg"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      Order Barang Ni
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
