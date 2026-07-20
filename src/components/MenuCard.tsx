import { useState } from 'react';
import { Plus, Check, Flame, Star } from 'lucide-react';
import type { MenuItem } from '../data/menu';
import type { AddToCartPayload, CartTopping } from '../types';

type Props = {
  item: MenuItem;
  onAdd: (payload: AddToCartPayload) => void;
};

export default function MenuCard({ item, onAdd }: Props) {
  const [selectedSize, setSelectedSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const price = item.prices[selectedSize] ?? item.prices[0];

  const handleAdd = () => {
    onAdd({
      item,
      sizeLabel: price.label,
      unitPrice: price.price,
      quantity: qty,
      toppings: [],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="group relative bg-card rounded-2xl overflow-hidden border border-white/5 card-hover flex flex-col">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
        {item.badge && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber text-black text-[11px] font-bold uppercase tracking-wide">
            {item.badge === 'Spicy' && <Flame className="w-3 h-3" />}
            {item.badge === 'Signature' && <Star className="w-3 h-3" />}
            {item.badge}
          </span>
        )}
        <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg glass text-amber font-bold text-sm">
          Rs. {price.price}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-white leading-tight">{item.name}</h3>
        {item.description && (
          <p className="mt-1.5 text-xs text-silver line-clamp-2 leading-relaxed">{item.description}</p>
        )}

        {/* Sizes */}
        {item.prices.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.prices.map((p, i) => (
              <button
                key={p.label}
                onClick={() => setSelectedSize(i)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  i === selectedSize
                    ? 'bg-amber text-black'
                    : 'bg-card2 text-silver hover:text-white border border-white/5'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-white/5">
          <div className="flex items-center gap-1 bg-card2 rounded-lg p-0.5">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-7 h-7 rounded-md text-silver hover:text-white hover:bg-white/10 text-base leading-none"
            >
              −
            </button>
            <span className="w-6 text-center text-sm font-semibold text-white">{qty}</span>
            <button
              onClick={() => setQty((q) => Math.min(20, q + 1))}
              className="w-7 h-7 rounded-md text-silver hover:text-white hover:bg-white/10 text-base leading-none"
            >
              +
            </button>
          </div>
          <button
            onClick={handleAdd}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg font-semibold text-sm transition-all btn-shine ${
              added ? 'bg-green-500 text-white' : 'bg-amber text-black hover:bg-amber-light'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" /> Added
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
