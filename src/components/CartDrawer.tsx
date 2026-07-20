import { useMemo, useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, MapPin, Check, ArrowRight } from 'lucide-react';
import type { CartItem } from '../types';
import { branches, DELIVERY_FEE } from '../data/menu';

type Props = {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onIncrement: (key: string) => void;
  onDecrement: (key: string) => void;
  onRemove: (key: string) => void;
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
};

export default function CartDrawer({
  open,
  onClose,
  items,
  onIncrement,
  onDecrement,
  onRemove,
  selectedBranchId,
  onSelectBranch,
}: Props) {
  const [checkout, setCheckout] = useState(false);
  const [placed, setPlaced] = useState(false);

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + (i.unitPrice + i.toppings.reduce((t, x) => t + x.price, 0)) * i.quantity, 0),
    [items]
  );
  const total = subtotal + (items.length > 0 ? DELIVERY_FEE : 0);
  const branch = branches.find((b) => b.id === selectedBranchId) ?? branches[0];

  if (!open) return null;

  const handlePlace = () => {
    setPlaced(true);
    setTimeout(() => {
      setPlaced(false);
      setCheckout(false);
      items.forEach((i) => onRemove(i.key));
      onClose();
    }, 2200);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 animate-fadeIn" onClick={onClose} />
      <aside className="fixed top-0 right-0 bottom-0 w-full sm:w-[440px] bg-canvas z-50 flex flex-col animate-slideIn shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber" />
            <h2 className="font-display text-2xl tracking-wide text-white">YOUR ORDER</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 text-silver hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {placed ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-5">
              <Check className="w-10 h-10 text-green-400" />
            </div>
            <h3 className="font-display text-3xl text-white mb-2">ORDER PLACED!</h3>
            <p className="text-silver text-sm">Your delicious order is being prepared at {branch.name}. We'll call you shortly.</p>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <div className="w-20 h-20 rounded-full bg-card flex items-center justify-center mb-5">
              <ShoppingBag className="w-10 h-10 text-silver" />
            </div>
            <h3 className="font-semibold text-white text-lg">Your cart is empty</h3>
            <p className="text-silver text-sm mt-2">Add some delicious items from the menu to get started.</p>
            <button onClick={onClose} className="mt-6 px-5 py-2.5 rounded-xl bg-amber text-black font-semibold text-sm">
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            {/* Branch */}
            <div className="px-5 py-3 border-b border-white/10 bg-card/50">
              <p className="text-xs uppercase tracking-wider text-silver mb-2 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Delivering from
              </p>
              <select
                value={selectedBranchId}
                onChange={(e) => onSelectBranch(e.target.value)}
                className="w-full bg-card2 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber/50"
              >
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} — {b.phone}
                  </option>
                ))}
              </select>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {items.map((i) => {
                const lineTotal = (i.unitPrice + i.toppings.reduce((t, x) => t + x.price, 0)) * i.quantity;
                return (
                  <div key={i.key} className="flex gap-3 bg-card rounded-xl p-3 border border-white/5">
                    <img src={i.image} alt={i.name} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-white leading-tight">{i.name}</h4>
                        <button onClick={() => onRemove(i.key)} className="text-silver hover:text-red-400 shrink-0">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-amber mt-0.5">{i.sizeLabel}</p>
                      {i.toppings.length > 0 && (
                        <p className="text-[11px] text-silver mt-0.5">+ {i.toppings.map((t) => t.name).join(', ')}</p>
                      )}
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1 bg-card2 rounded-lg p-0.5">
                          <button onClick={() => onDecrement(i.key)} className="w-6 h-6 rounded-md text-silver hover:text-white hover:bg-white/10">
                            <Minus className="w-3 h-3 mx-auto" />
                          </button>
                          <span className="w-5 text-center text-xs font-semibold text-white">{i.quantity}</span>
                          <button onClick={() => onIncrement(i.key)} className="w-6 h-6 rounded-md text-silver hover:text-white hover:bg-white/10">
                            <Plus className="w-3 h-3 mx-auto" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-white">Rs. {lineTotal}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="border-t border-white/10 px-5 py-4 bg-card/30">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-silver">
                  <span>Subtotal</span>
                  <span className="text-white">Rs. {subtotal}</span>
                </div>
                <div className="flex justify-between text-silver">
                  <span>Delivery Fee</span>
                  <span className="text-white">Rs. {DELIVERY_FEE}</span>
                </div>
                <div className="flex justify-between font-bold text-base pt-2 border-t border-white/10 mt-2">
                  <span className="text-white">Total</span>
                  <span className="text-amber">Rs. {total}</span>
                </div>
              </div>
              <button
                onClick={handlePlace}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-amber text-black font-bold hover:bg-amber-light transition-colors btn-shine"
              >
                Place Order · Rs. {total}
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="mt-2 text-center text-[11px] text-silver">
                {checkout ? '' : `Order will be confirmed via call to ${branch.phone}`}
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
