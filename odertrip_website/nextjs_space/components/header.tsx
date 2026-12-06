'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

import { useCart } from '@/components/cart-provider';

const WA_LINK = 'https://wa.me/601112127616';

const NAV_LINKS = [
  { label: 'Barang Hot', href: '#hot-products' },
  { label: 'Kalkulator', href: '#calculator' },
  { label: 'Cara Order', href: '#how-to-order' },
  { label: 'Kenapa Kami', href: '#why-odertrip' },
  { label: 'Negara', href: '#countries' },
];

export default function Header({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || solid
          ? 'bg-[#1A2B4A]/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 flex items-center justify-between">
        {/* Logo */}
          <Link href="/#hero" className="flex items-center gap-2 group">
            <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#FF7A00] text-white font-extrabold text-lg shadow-md group-hover:scale-105 transition-transform">
              O
            </span>
            <span className="text-white font-extrabold text-lg tracking-tight">
              ODERTRIP<span className="text-[#FF7A00]">.MY</span>
            </span>
          </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/cart"
            aria-label={`Cart, ${count} item`}
            className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-all hover:bg-white/10"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2h3l2 7h8l2 13H5L6 2z" />
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#FF7A00] px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#FF7A00] hover:bg-[#E56E00] text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-105"
          >
            WhatsApp Kami
          </a>
        </nav>

        {/* Mobile actions */}
        <div className="md:hidden flex items-center gap-2">
          <Link
            href="/cart"
            aria-label={`Cart, ${count} item`}
            className="relative flex h-10 w-10 items-center justify-center rounded-lg text-white/90 transition-all hover:bg-white/10"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2h3l2 7h8l2 13H5L6 2z" />
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#FF7A00] px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.nav
          id="mobile-menu"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-[#1A2B4A]/98 backdrop-blur-md border-t border-white/10 mt-3"
        >
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-white/80 hover:text-white py-3 text-base font-medium border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/cart"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-between rounded-lg border border-white/15 px-4 py-3 text-white/90 font-medium hover:bg-white/5"
            >
              Cart
              <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#FF7A00] px-1.5 text-xs font-bold text-white">
                {count}
              </span>
            </Link>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 bg-[#FF7A00] text-white font-semibold text-center py-3 rounded-lg"
            >
              WhatsApp Kami
            </a>
          </div>
        </motion.nav>
      )}
    </motion.header>
  );
}
