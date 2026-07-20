import { MapPin, Phone, Navigation, Crown } from 'lucide-react';
import { branches } from '../data/menu';

type Props = {
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
};

export default function Branches({ selectedBranchId, onSelectBranch }: Props) {
  return (
    <section id="branches" className="py-20 bg-gradient-to-b from-canvas to-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-amber text-sm uppercase tracking-[0.3em] mb-3">Find Us</p>
          <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wide">4 BRANCHES IN QUETTA</h2>
          <p className="mt-3 text-silver max-w-xl mx-auto">Pick your nearest 4 Brothers Pizza branch for the fastest delivery.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {branches.map((b, i) => (
            <button
              key={b.id}
              onClick={() => onSelectBranch(b.id)}
              className={`text-left p-5 rounded-2xl border transition-all card-hover ${
                selectedBranchId === b.id
                  ? 'bg-amber/10 border-amber/50'
                  : 'bg-card border-white/5 hover:border-amber/30'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-amber/15 flex items-center justify-center">
                  <span className="font-display text-xl text-amber">{i + 1}</span>
                </div>
                {b.role && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber/20 text-amber text-[10px] font-bold uppercase tracking-wide">
                    {b.role === 'Flagship' && <Crown className="w-3 h-3" />}
                    {b.role}
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-white text-lg leading-tight">{b.name}</h3>
              <p className="mt-2 text-sm text-silver flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber shrink-0 mt-0.5" />
                {b.address}
              </p>
              <p className="mt-2 text-sm text-white flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber" />
                {b.phone}
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-amber font-medium">
                <Navigation className="w-3.5 h-3.5" />
                {selectedBranchId === b.id ? 'Selected Branch' : 'Tap to select'}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
