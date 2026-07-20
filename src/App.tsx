import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import CartDrawer from './components/CartDrawer';
import Branches from './components/Branches';
import Footer from './components/Footer';
import type { AddToCartPayload, CartItem } from './types';

const STORAGE_KEY = '4b-cart-v1';
const BRANCH_KEY = '4b-branch-v1';

function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [branchId, setBranchId] = useState<string>(() => localStorage.getItem(BRANCH_KEY) ?? 'prince-road');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(BRANCH_KEY, branchId);
  }, [branchId]);

  const addToCart = useCallback((payload: AddToCartPayload) => {
    setCart((prev) => {
      const key = `${payload.item.id}-${payload.sizeLabel}`;
      const existing = prev.find((c) => c.key === key);
      if (existing) {
        return prev.map((c) => (c.key === key ? { ...c, quantity: c.quantity + payload.quantity } : c));
      }
      return [
        ...prev,
        {
          key,
          itemId: payload.item.id,
          name: payload.item.name,
          image: payload.item.image,
          sizeLabel: payload.sizeLabel,
          unitPrice: payload.unitPrice,
          quantity: payload.quantity,
          toppings: payload.toppings,
        },
      ];
    });
    setCartOpen(true);
  }, []);

  const increment = useCallback((key: string) => {
    setCart((prev) => prev.map((c) => (c.key === key ? { ...c, quantity: Math.min(50, c.quantity + 1) } : c)));
  }, []);

  const decrement = useCallback((key: string) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, quantity: c.quantity - 1 } : c))
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const remove = useCallback((key: string) => {
    setCart((prev) => prev.filter((c) => c.key !== key));
  }, []);

  const navigate = useCallback((id: string) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-canvas">
      <Header
        selectedBranchId={branchId}
        onSelectBranch={setBranchId}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onNavigate={navigate}
      />
      <main>
        <Hero onOrderNow={() => navigate('menu')} onExploreDeals={() => navigate('deals')} />
        <MenuSection onAdd={addToCart} />
        <Branches selectedBranchId={branchId} onSelectBranch={setBranchId} />
      </main>
      <Footer onNavigate={navigate} />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onIncrement={increment}
        onDecrement={decrement}
        onRemove={remove}
        selectedBranchId={branchId}
        onSelectBranch={setBranchId}
      />
    </div>
  );
}

export default App;
