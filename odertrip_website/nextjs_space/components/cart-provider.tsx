'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
  country?: string;
};

type CartState = {
  items: CartItem[];
  voucher: string;
};

type CartContextValue = {
  items: CartItem[];
  voucher: string;
  count: number;
  subtotal: number;
  discount: number;
  total: number;
  hydrated: boolean;
  addItem: (item: Omit<CartItem, 'qty'>) => void;
  removeItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  clearCart: () => void;
  applyVoucher: (code: string) => boolean;
  removeVoucher: () => void;
};

const STORAGE_KEY = 'odertrip_cart_v1';

export const VOUCHERS: Record<
  string,
  { type: 'percent' | 'fixed'; value: number; label: string }
> = {
  ODERTRIP10: { type: 'percent', value: 10, label: '10% off' },
  SAVE15: { type: 'fixed', value: 15, label: 'RM15 off' },
  WELCOME5: { type: 'fixed', value: 5, label: 'RM5 off' },
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [voucher, setVoucher] = useState('');
  const [hydrated, setHydrated] = useState(false);

  // Load the cart after mount so the server-rendered page stays in sync
  // with the client without causing a hydration mismatch.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CartState>;
        if (parsed && Array.isArray(parsed.items)) {
          const safeItems = parsed.items
            .filter(
              (item): item is CartItem =>
                !!item &&
                typeof item.id === 'string' &&
                typeof item.name === 'string' &&
                typeof item.price === 'number' &&
                Number.isFinite(item.price) &&
                Number.isFinite(Number(item.qty))
            )
            .map((item) => ({
              ...item,
              qty: Math.max(1, Math.min(99, Math.floor(item.qty))),
            }));

          // eslint-disable-next-line react-hooks/set-state-in-effect
          setItems(safeItems);
          setVoucher(
            typeof parsed.voucher === 'string'
              ? parsed.voucher.trim().toUpperCase()
              : ''
          );
        }
      }
    } catch {
      // Ignore malformed storage and start with an empty cart.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, voucher }));
    } catch {
      // Storage can be full or blocked; the cart still works for this session.
    }
  }, [items, voucher, hydrated]);

  const addItem = useCallback((item: Omit<CartItem, 'qty'>) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, qty: Math.min(99, entry.qty + 1) }
            : entry
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? { ...entry, qty: Math.max(1, Math.min(99, Math.floor(qty) || 1)) }
          : entry
      )
    );
  }, []);

  const increment = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? { ...entry, qty: Math.min(99, entry.qty + 1) }
          : entry
      )
    );
  }, []);

  const decrement = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? { ...entry, qty: Math.max(1, entry.qty - 1) }
          : entry
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setVoucher('');
  }, []);

  const applyVoucher = useCallback((code: string) => {
    const key = code.trim().toUpperCase();
    if (!VOUCHERS[key]) return false;
    setVoucher(key);
    return true;
  }, []);

  const removeVoucher = useCallback(() => {
    setVoucher('');
  }, []);

  const count = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const discount = useMemo(() => {
    if (!voucher) return 0;
    const voucherInfo = VOUCHERS[voucher];
    if (!voucherInfo) return 0;
    if (voucherInfo.type === 'percent') {
      return Math.round(subtotal * voucherInfo.value) / 100;
    }
    return Math.min(subtotal, voucherInfo.value);
  }, [subtotal, voucher]);

  const total = Math.max(0, subtotal - discount);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      voucher,
      count,
      subtotal,
      discount,
      total,
      hydrated,
      addItem,
      removeItem,
      setQty,
      increment,
      decrement,
      clearCart,
      applyVoucher,
      removeVoucher,
    }),
    [
      items,
      voucher,
      count,
      subtotal,
      discount,
      total,
      hydrated,
      addItem,
      removeItem,
      setQty,
      increment,
      decrement,
      clearCart,
      applyVoucher,
      removeVoucher,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}