import { useEffect, useState } from 'react';
import { MapPin, ChevronDown, ShoppingBag, Menu, X, Phone } from 'lucide-react';
import { branches } from '../data/menu';

type Props = {
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (id: string) => void;
};

export default function Header({ selectedBranchId, onSelectBranch, cartCount, onOpenCart, onNavigate }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [branchOpen, setBranchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const selected = branches.find((b) => b.id === selectedBranchId) ?? branches[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'deals', label: 'Deals' },
    { id: 'branches', label: 'Branches' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass border-b border-white/5 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Logo */}
        <button onClick={() => onNavigate('home')} className="flex items-center gap-3 group shrink-0">
          <div className="w-12 h-12 rounded-xl overflow-hidden ring-2 ring-amber/40 shadow-lg shadow-amber/30 group-hover:scale-105 transition-transform shrink-0">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsEfZVVyR91BerZKkqfNeQmzXR53bNZmt6Hwc8qy3oRw&s"
              alt="4 Brothers Pizza logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-left leading-none">
            <div className="font-display text-2xl tracking-wide text-white">4 BROTHERS</div>
            <div className="text-[10px] tracking-[0.3em] text-amber uppercase">Pizza · Quetta</div>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((n) => (
            <button
              key={n.id}
              onClick={() => onNavigate(n.id)}
              className="px-4 py-2 text-sm font-medium text-silver hover:text-white transition-colors rounded-lg hover:bg-white/5"
            >
              {n.label}
            </button>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Branch selector */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setBranchOpen((v) => !v)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-card border border-white/10 hover:border-amber/50 transition-colors text-sm"
            >
              <MapPin className="w-4 h-4 text-amber" />
              <span className="hidden md:inline text-white font-medium max-w-[140px] truncate">{selected.name.replace(' Branch', '')}</span>
              <ChevronDown className={`w-4 h-4 text-silver transition-transform ${branchOpen ? 'rotate-180' : ''}`} />
            </button>
            {branchOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setBranchOpen(false)} />
                <div className="absolute right-0 mt-2 w-80 bg-card border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-20 animate-scaleIn">
                  <div className="px-4 py-3 border-b border-white/5">
                    <p className="text-xs uppercase tracking-wider text-silver">Select your branch</p>
                  </div>
                  {branches.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => {
                        onSelectBranch(b.id);
                        setBranchOpen(false);
                      }}
                      className={`w-full text-left px-4 py-3 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0 ${
                        b.id === selectedBranchId ? 'bg-amber/10' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white text-sm">{b.name}</span>
                        {b.role && <span className="text-[10px] uppercase tracking-wider text-amber">{b.role}</span>}
                      </div>
                      <p className="text-xs text-silver mt-1">{b.address}</p>
                      <p className="text-xs text-amber mt-1 flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {b.phone}
                      </p>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Cart */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-amber text-black font-semibold text-sm hover:bg-amber-light transition-colors btn-shine"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center border-2 border-canvas">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2.5 rounded-xl bg-card border border-white/10 text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-4 rounded-2xl glass border border-white/10 p-3 animate-fadeIn">
          {navItems.map((n) => (
            <button
              key={n.id}
              onClick={() => {
                onNavigate(n.id);
                setMobileOpen(false);
              }}
              className="block w-full text-left px-4 py-3 rounded-lg text-silver hover:text-white hover:bg-white/5 transition-colors"
            >
              {n.label}
            </button>
          ))}
          <div className="mt-2 pt-3 border-t border-white/5">
            <p className="text-xs uppercase tracking-wider text-silver px-4 mb-2">Branches</p>
            {branches.map((b) => (
              <button
                key={b.id}
                onClick={() => {
                  onSelectBranch(b.id);
                  setMobileOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg text-sm hover:bg-white/5 ${
                  b.id === selectedBranchId ? 'text-amber' : 'text-white'
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
