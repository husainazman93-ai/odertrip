'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import Header from '@/components/header';
import Footer from '@/components/sections/footer';
import FloatingWhatsApp from '@/components/floating-whatsapp';
import {
  VOUCHERS,
  useCart,
  type CartItem,
} from '@/components/cart-provider';
import { Checkbox } from '@/components/ui/checkbox';

const WA_LINK = 'https://wa.me/601112127616';
const CURRENCY = 'RM';

function money(value: number) {
  return `${CURRENCY} ${value.toFixed(2)}`;
}

function getVoucherInfo(code: string) {
  return code ? VOUCHERS[code.toUpperCase()] : undefined;
}

export default function CartPage() {
  const {
    items,
    voucher,
    hydrated,
    removeItem,
    increment,
    decrement,
    clearCart,
    applyVoucher,
    removeVoucher,
  } = useCart();

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [voucherInput, setVoucherInput] = useState('');
  const [voucherError, setVoucherError] = useState('');
  const [details, setDetails] = useState({ name: '', address: '', note: '' });
  const [detailsError, setDetailsError] = useState('');
  const initialized = useRef(false);

  useEffect(() => {
    if (!hydrated || initialized.current) return;
    initialized.current = true;
    setSelectedIds(new Set(items.map((item) => item.id)));
  }, [hydrated, items]);

  const selectedItems = items.filter((item) => selectedIds.has(item.id));
  const selectedSubtotal = selectedItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const voucherInfo = getVoucherInfo(voucher);
  const selectedDiscount = voucherInfo
    ? voucherInfo.type === 'percent'
      ? Math.round(selectedSubtotal * voucherInfo.value) / 100
      : Math.min(selectedSubtotal, voucherInfo.value)
    : 0;
  const selectedTotal = Math.max(0, selectedSubtotal - selectedDiscount);
  const allSelected = items.length > 0 && items.every((item) => selectedIds.has(item.id));

  function toggleItem(id: string, checked: boolean) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function toggleAll() {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(items.map((item) => item.id)));
    }
  }

  function handleVoucherSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (applyVoucher(voucherInput)) {
      setVoucherError('');
      setVoucherInput('');
    } else {
      setVoucherError('Kod voucher tidak sah. Cuba ODERTRIP10, SAVE15 atau WELCOME5.');
    }
  }

  function handleCheckout() {
    if (!details.name.trim() || !details.address.trim()) {
      setDetailsError('Sila isi nama dan alamat.');
      return;
    }
    setDetailsError('');
    const lines = selectedItems.map((item) => {
      const lineTotal = item.price * item.qty;
      return `- ${item.name} x${item.qty} = ${money(lineTotal)}`;
    });
    const message = [
      `Nama: ${details.name.trim()}`,
      `Alamat: ${details.address.trim()}`,
      `Catatan: ${details.note.trim() || '-'}`,
      '',
      'Hari ini saya nak check out:',
      '',
      ...lines,
      '',
      `Subtotal: ${money(selectedSubtotal)}`,
      voucher ? `Voucher (${voucher}): -${money(selectedDiscount)}` : null,
      `Jumlah: ${money(selectedTotal)}`,
      '',
      'Tolong teruskan order saya.',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(`${WA_LINK}?text=${encodeURIComponent(message)}`, '_blank');
  }

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[#F7F8FA]">
        <Header solid />
        <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
          <div className="h-10 w-52 animate-pulse rounded bg-gray-200" />
          <div className="mt-8 h-40 animate-pulse rounded-2xl bg-gray-200" />
        </main>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F7F8FA]">
        <Header solid />
        <main className="pt-32 pb-20 px-6 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl shadow-sm">
              🛒
            </div>
            <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold" style={{ color: '#1A2B4A' }}>
              Shopping Cart
            </h1>
            <p className="mt-3 text-gray-500">Belum ada barang dalam cart.</p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center justify-center bg-[#FF7A00] hover:bg-[#E56E00] text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              Beliansari produk
            </Link>
          </div>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Header solid />
      <main className="pt-32 pb-44 px-5 sm:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Odertrip
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold" style={{ color: '#1A2B4A' }}>
              Shopping Cart
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">
              {items.length} barang · {items.reduce((sum, item) => sum + item.qty, 0)} unit
            </span>
            <button
              type="button"
              onClick={clearCart}
              className="text-sm font-semibold text-red-500 hover:text-red-600"
            >
              Kosongkan cart
            </button>
          </div>
        </div>

        <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-extrabold" style={{ color: '#1A2B4A' }}>
                Details Order
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Maklumat ini akan dimasukkan ke dalam mesej WhatsApp.
              </p>
            </div>
            <span className="text-xs text-gray-400">Nama & alamat wajib</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-gray-600">Nama *</span>
              <input
                value={details.name}
                onChange={(event) =>
                  setDetails((prev) => ({ ...prev, name: event.target.value }))
                }
                placeholder="Nama penuh"
                autoComplete="name"
                className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-gray-600">
                Catatan (pilihan)
              </span>
              <textarea
                value={details.note}
                onChange={(event) =>
                  setDetails((prev) => ({ ...prev, note: event.target.value }))
                }
                rows={2}
                placeholder="cth: titip ke rakan, nota khas"
                className="mt-1 w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20"
              />
            </label>

            <label className="block md:col-span-2">
              <span className="text-xs font-semibold text-gray-600">Alamat *</span>
              <textarea
                value={details.address}
                onChange={(event) =>
                  setDetails((prev) => ({ ...prev, address: event.target.value }))
                }
                rows={2}
                placeholder="Alamat penghantaran"
                autoComplete="street-address"
                className="mt-1 w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20"
              />
            </label>
          </div>

          {detailsError && (
            <p className="mt-2 text-xs text-red-500">{detailsError}</p>
          )}
        </section>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-8 items-start">
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-sm">
              <label className="flex items-center gap-3 text-sm font-semibold text-[#1A2B4A] cursor-pointer">
                <Checkbox
                  checked={allSelected}
                  onCheckedChange={toggleAll}
                  aria-label="Pilih semua barang"
                />
                Pilih semua
              </label>
              <span className="text-xs text-gray-400">
                {selectedItems.length} daripada {items.length} dipilih
              </span>
            </div>

            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                selected={selectedIds.has(item.id)}
                onToggle={toggleItem}
                onIncrement={increment}
                onDecrement={decrement}
                onRemove={removeItem}
              />
            ))}
          </div>

          <aside className="lg:sticky lg:top-28 space-y-4">
            <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-extrabold" style={{ color: '#1A2B4A' }}>
                Voucher / Discount
              </h2>
              <form onSubmit={handleVoucherSubmit} className="mt-3 flex gap-2">
                <input
                  value={voucherInput}
                  onChange={(event) => setVoucherInput(event.target.value)}
                  placeholder="Kod voucher"
                  className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-2.5 text-sm uppercase outline-none focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20"
                  aria-label="Kod voucher"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-[#1A2B4A] px-4 text-sm font-bold text-white hover:bg-[#13213B] transition-colors"
                >
                  Guna
                </button>
              </form>
              {voucherError && <p className="mt-2 text-xs text-red-500">{voucherError}</p>}
              {voucher && (
                <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-[#FFF4E8] px-3 py-2 text-sm">
                  <span className="font-semibold text-[#1A2B4A]">
                    {voucher} · {VOUCHERS[voucher]?.label}
                  </span>
                  <button
                    type="button"
                    onClick={removeVoucher}
                    className="text-xs font-bold text-[#FF7A00] hover:underline"
                  >
                    Buang
                  </button>
                </div>
              )}
              <p className="mt-3 text-[11px] leading-relaxed text-gray-400">
                Contoh kod: ODERTRIP10 (10% off), SAVE15 (RM15 off), WELCOME5 (RM5 off).
              </p>
            </div>

            <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
              <h2 className="text-lg font-extrabold" style={{ color: '#1A2B4A' }}>
                Ringkasan
              </h2>
              <div className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">{money(selectedSubtotal)}</span>
                </div>
                {voucher && (
                  <div className="flex items-center justify-between text-[#FF7A00]">
                    <span>Discount ({voucher})</span>
                    <span className="font-semibold">-{money(selectedDiscount)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-base">
                  <span className="font-extrabold" style={{ color: '#1A2B4A' }}>
                    Jumlah
                  </span>
                  <span className="text-xl font-extrabold" style={{ color: '#FF7A00' }}>
                    {money(selectedTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                disabled={selectedItems.length === 0}
                className="mt-5 w-full rounded-xl bg-[#FF7A00] hover:bg-[#E56E00] disabled:bg-gray-200 disabled:text-gray-400 text-white font-extrabold py-3.5 shadow-md shadow-orange-100 transition-all hover:shadow-lg disabled:shadow-none"
              >
                Check Out
              </button>
              <p className="mt-3 text-center text-[11px] text-gray-400">
                Check Out akan membuka WhatsApp untuk konfirmasi pesanan.
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function CartItemRow({
  item,
  selected,
  onToggle,
  onIncrement,
  onDecrement,
  onRemove,
}: {
  item: CartItem;
  selected: boolean;
  onToggle: (id: string, checked: boolean) => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <div
      className={`rounded-2xl bg-white p-4 shadow-sm border transition-colors sm:p-5 ${
        selected ? 'border-[#FF7A00]/40' : 'border-gray-100'
      }`}
    >
      <div className="flex items-start gap-4">
        <label
          className={`mt-1 flex cursor-pointer items-center ${
            selected ? 'opacity-100' : 'opacity-40'
          }`}
        >
          <Checkbox
            checked={selected}
            onCheckedChange={(checked) => onToggle(item.id, checked === true)}
            aria-label={`Pilih ${item.name}`}
          />
        </label>

        <Image
          src={item.image || '/images/prod-moka.png'}
          alt={item.name}
          width={96}
          height={96}
          className="h-20 w-20 shrink-0 rounded-xl object-cover bg-gray-50"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#1A2B4A]">{item.name}</p>
              <p className="mt-0.5 text-xs text-gray-400">
                {item.country || 'Luar negara'} · {money(item.price)}
              </p>
            </div>
            <p className="shrink-0 text-sm font-extrabold text-gray-900 sm:pl-4">
              {money(item.price * item.qty)}
            </p>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center rounded-lg border border-gray-200 bg-white">
              <button
                type="button"
                onClick={() => onDecrement(item.id)}
                disabled={item.qty <= 1}
                aria-label="Kurangkan kuantiti"
                className="flex h-8 w-8 items-center justify-center rounded-l-lg text-gray-600 hover:bg-gray-50 disabled:opacity-30"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-bold" aria-live="polite">
                {item.qty}
              </span>
              <button
                type="button"
                onClick={() => onIncrement(item.id)}
                aria-label="Tambah kuantiti"
                className="flex h-8 w-8 items-center justify-center rounded-r-lg text-gray-600 hover:bg-gray-50"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => onRemove(item.id)}
              className="text-xs font-semibold text-red-500 hover:text-red-600"
            >
              Buang barang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}