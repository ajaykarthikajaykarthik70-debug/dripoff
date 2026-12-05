import React, { useState } from 'react';
import { X, Ruler, Info } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CategorySlug } from '../data/sampleProducts';

interface SizeGuideModalProps {
  initialCategory?: CategorySlug;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = () => {
  const { isSizeGuideOpen, setIsSizeGuideOpen } = useShop();
  const [unit, setUnit] = useState<'cm' | 'inches'>('cm');
  const [activeTab, setActiveTab] = useState<CategorySlug>('oversized-t-shirts');

  if (!isSizeGuideOpen) return null;

  // Measurement charts for all 5 requested categories
  const charts: Record<
    CategorySlug,
    {
      title: string;
      notes: string;
      headers: string[];
      rows: { size: string; col1: string; col2: string; col3: string; col4?: string }[];
    }
  > = {
    'oversized-t-shirts': {
      title: 'OVERSIZED T-SHIRTS SPECIFICATION',
      notes: 'Intentional horizontal volume with dropped shoulders. Order your true size for intended drape.',
      headers: ['SIZE', `CHEST (${unit})`, `LENGTH (${unit})`, `SHOULDER (${unit})`, `SLEEVE (${unit})`],
      rows: [
        { size: 'XS', col1: unit === 'cm' ? '118' : '46.5', col2: unit === 'cm' ? '72' : '28.3', col3: unit === 'cm' ? '56' : '22.0', col4: unit === 'cm' ? '25' : '9.8' },
        { size: 'S', col1: unit === 'cm' ? '124' : '48.8', col2: unit === 'cm' ? '74' : '29.1', col3: unit === 'cm' ? '58' : '22.8', col4: unit === 'cm' ? '26' : '10.2' },
        { size: 'M', col1: unit === 'cm' ? '130' : '51.2', col2: unit === 'cm' ? '76' : '29.9', col3: unit === 'cm' ? '60' : '23.6', col4: unit === 'cm' ? '27' : '10.6' },
        { size: 'L', col1: unit === 'cm' ? '136' : '53.5', col2: unit === 'cm' ? '78' : '30.7', col3: unit === 'cm' ? '62' : '24.4', col4: unit === 'cm' ? '28' : '11.0' },
        { size: 'XL', col1: unit === 'cm' ? '142' : '55.9', col2: unit === 'cm' ? '80' : '31.5', col3: unit === 'cm' ? '64' : '25.2', col4: unit === 'cm' ? '29' : '11.4' },
      ],
    },
    'regular-t-shirts': {
      title: 'REGULAR T-SHIRTS SPECIFICATION',
      notes: 'Structured daily foundation. Sits cleanly at natural shoulder point without bunching.',
      headers: ['SIZE', `CHEST (${unit})`, `LENGTH (${unit})`, `SHOULDER (${unit})`],
      rows: [
        { size: 'XS', col1: unit === 'cm' ? '98' : '38.6', col2: unit === 'cm' ? '68' : '26.8', col3: unit === 'cm' ? '45' : '17.7' },
        { size: 'S', col1: unit === 'cm' ? '104' : '40.9', col2: unit === 'cm' ? '70' : '27.5', col3: unit === 'cm' ? '47' : '18.5' },
        { size: 'M', col1: unit === 'cm' ? '110' : '43.3', col2: unit === 'cm' ? '72' : '28.3', col3: unit === 'cm' ? '49' : '19.3' },
        { size: 'L', col1: unit === 'cm' ? '116' : '45.7', col2: unit === 'cm' ? '74' : '29.1', col3: unit === 'cm' ? '51' : '20.1' },
        { size: 'XL', col1: unit === 'cm' ? '122' : '48.0', col2: unit === 'cm' ? '76' : '29.9', col3: unit === 'cm' ? '53' : '20.9' },
      ],
    },
    'shirts': {
      title: 'SHIRTS & OVERSHIRTS SPECIFICATION',
      notes: 'Tailored for versatile layering over tees or standalone wear. Heavy twill retains crisp contour.',
      headers: ['SIZE', `CHEST (${unit})`, `LENGTH (${unit})`, `SHOULDER (${unit})`, `SLEEVE (${unit})`],
      rows: [
        { size: 'S', col1: unit === 'cm' ? '114' : '44.9', col2: unit === 'cm' ? '75' : '29.5', col3: unit === 'cm' ? '50' : '19.7', col4: unit === 'cm' ? '64' : '25.2' },
        { size: 'M', col1: unit === 'cm' ? '120' : '47.2', col2: unit === 'cm' ? '77' : '30.3', col3: unit === 'cm' ? '52' : '20.5', col4: unit === 'cm' ? '65' : '25.6' },
        { size: 'L', col1: unit === 'cm' ? '126' : '49.6', col2: unit === 'cm' ? '79' : '31.1', col3: unit === 'cm' ? '54' : '21.3', col4: unit === 'cm' ? '66' : '26.0' },
        { size: 'XL', col1: unit === 'cm' ? '132' : '52.0', col2: unit === 'cm' ? '81' : '31.9', col3: unit === 'cm' ? '56' : '22.0', col4: unit === 'cm' ? '67' : '26.4' },
      ],
    },
    'baggy-pants': {
      title: 'BAGGY PANTS & CARGOS SPECIFICATION',
      notes: 'Voluminous wide leg designed to pool cleanly over platform footwear. Hem cinches allow tapered styling.',
      headers: ['SIZE', `WAIST (${unit})`, `INSEAM (${unit})`, `THIGH (${unit})`, `HEM OPENING (${unit})`],
      rows: [
        { size: 'S (30)', col1: unit === 'cm' ? '76-80' : '30-31.5', col2: unit === 'cm' ? '78' : '30.7', col3: unit === 'cm' ? '70' : '27.5', col4: unit === 'cm' ? '28' : '11.0' },
        { size: 'M (32)', col1: unit === 'cm' ? '81-85' : '32-33.5', col2: unit === 'cm' ? '80' : '31.5', col3: unit === 'cm' ? '73' : '28.7', col4: unit === 'cm' ? '29' : '11.4' },
        { size: 'L (34)', col1: unit === 'cm' ? '86-90' : '34-35.4', col2: unit === 'cm' ? '81' : '31.9', col3: unit === 'cm' ? '76' : '29.9', col4: unit === 'cm' ? '30' : '11.8' },
        { size: 'XL (36)', col1: unit === 'cm' ? '91-96' : '35.8-37.8', col2: unit === 'cm' ? '82' : '32.3', col3: unit === 'cm' ? '79' : '31.1', col4: unit === 'cm' ? '31' : '12.2' },
      ],
    },
    'jackets': {
      title: 'JACKETS & TRENCH COATS SPECIFICATION',
      notes: 'Constructed with substantial interior chest clearance to accommodate heavy knitwear beneath.',
      headers: ['SIZE', `CHEST (${unit})`, `LENGTH (${unit})`, `SHOULDER (${unit})`, `SLEEVE (${unit})`],
      rows: [
        { size: 'S', col1: unit === 'cm' ? '122' : '48.0', col2: unit === 'cm' ? '118' : '46.5', col3: unit === 'cm' ? '54' : '21.3', col4: unit === 'cm' ? '65' : '25.6' },
        { size: 'M', col1: unit === 'cm' ? '128' : '50.4', col2: unit === 'cm' ? '120' : '47.2', col3: unit === 'cm' ? '56' : '22.0', col4: unit === 'cm' ? '66' : '26.0' },
        { size: 'L', col1: unit === 'cm' ? '134' : '52.8', col2: unit === 'cm' ? '122' : '48.0', col3: unit === 'cm' ? '58' : '22.8', col4: unit === 'cm' ? '67' : '26.4' },
        { size: 'XL', col1: unit === 'cm' ? '140' : '55.1', col2: unit === 'cm' ? '124' : '48.8', col3: unit === 'cm' ? '60' : '23.6', col4: unit === 'cm' ? '68' : '26.8' },
      ],
    },
  };

  const currentChart = charts[activeTab];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        onClick={() => setIsSizeGuideOpen(false)}
        className="fixed inset-0 bg-black/85 backdrop-blur-sm transition-opacity"
      />

      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 p-6 sm:p-8 shadow-2xl space-y-6 text-white animate-in fade-in">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <Ruler className="w-4 h-4 text-zinc-400" />
              <h3 className="font-display text-sm font-bold uppercase tracking-widest">
                GARMENT PROPORTIONS & SIZING MATRIX
              </h3>
            </div>
            <button
              onClick={() => setIsSizeGuideOpen(false)}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex bg-zinc-900 p-1 border border-zinc-800 overflow-x-auto scrollbar-none">
              {(
                [
                  { slug: 'oversized-t-shirts', label: 'OVERSIZED TEES' },
                  { slug: 'regular-t-shirts', label: 'REGULAR TEES' },
                  { slug: 'shirts', label: 'SHIRTS' },
                  { slug: 'baggy-pants', label: 'BAGGY PANTS' },
                  { slug: 'jackets', label: 'JACKETS' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.slug}
                  onClick={() => setActiveTab(tab.slug)}
                  className={`px-3 py-1.5 text-xs font-mono-num uppercase whitespace-nowrap transition-colors cursor-pointer ${
                    activeTab === tab.slug
                      ? 'bg-white text-black font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Unit Switcher */}
            <div className="flex bg-zinc-900 p-1 border border-zinc-800">
              <button
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 text-xs font-mono-num font-bold transition-colors cursor-pointer ${
                  unit === 'cm' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                CM
              </button>
              <button
                onClick={() => setUnit('inches')}
                className={`px-3 py-1 text-xs font-mono-num font-bold transition-colors cursor-pointer ${
                  unit === 'inches' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                INCHES
              </button>
            </div>
          </div>

          {/* Chart Info */}
          <div className="p-3 bg-zinc-900/60 border border-zinc-900 text-xs font-mono-num text-zinc-300 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block uppercase">{currentChart.title}</span>
              <p className="text-zinc-400 mt-0.5">{currentChart.notes}</p>
            </div>
          </div>

          {/* Sizing Table */}
          <div className="overflow-x-auto border border-zinc-800">
            <table className="w-full text-xs font-mono-num text-left">
              <thead className="bg-zinc-900 text-zinc-400 uppercase border-b border-zinc-800">
                <tr>
                  {currentChart.headers.map((h, i) => (
                    <th key={i} className="py-2.5 px-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900 text-zinc-200">
                {currentChart.rows.map((row) => (
                  <tr key={row.size} className="hover:bg-zinc-900/40">
                    <td className="py-2.5 px-3 font-bold text-white">{row.size}</td>
                    <td className="py-2.5 px-3">{row.col1}</td>
                    <td className="py-2.5 px-3">{row.col2}</td>
                    <td className="py-2.5 px-3">{row.col3}</td>
                    {row.col4 && <td className="py-2.5 px-3">{row.col4}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Measuring Guide Footer */}
          <div className="text-[11px] font-mono-num text-zinc-500 space-y-1 pt-1 border-t border-zinc-900">
            <p>• <strong>CHEST:</strong> Measure horizontally around the fullest part of the chest, keeping tape level.</p>
            <p>• <strong>WAIST:</strong> Measure around natural waistline above hip bones where waistband sits.</p>
            <p>• <strong>INSEAM:</strong> Measure from the lowest point of crotch down to bottom hem.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
