import { useState } from 'react';
import { Ruler, Package, FileText } from 'lucide-react';

const TABS = [
  { id: 'description', label: 'Description', icon: FileText },
  { id: 'size-guide', label: 'Size Guide', icon: Ruler },
  { id: 'shipping', label: 'Shipping & Returns', icon: Package },
];

export default function ProductTabs({ description, sizeGuide, shippingReturns }) {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <section id="details-tabs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#E5E2DC]">
      {/* Tab Triggers */}
      <div className="flex items-center gap-2 sm:gap-6 border-b border-[#E5E2DC] overflow-x-auto no-scrollbar">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 pb-3.5 px-1 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-[#111111] text-[#111111]'
                  : 'border-transparent text-[#7C7871] hover:text-[#111111]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="pt-8">
        {activeTab === 'description' && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <h3 className="font-serif-editorial text-2xl text-[#111111] mb-3">
                Built for daily permanence.
              </h3>
              <p className="text-sm sm:text-base text-[#57544F] leading-relaxed">
                {description.lead}
              </p>
            </div>
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E2DC] divide-y divide-[#E5E2DC]">
              {description.details.map((row) => (
                <div
                  key={row.label}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6"
                >
                  <span className="w-32 shrink-0 text-xs font-semibold uppercase tracking-[0.1em] text-[#7C7871]">
                    {row.label}
                  </span>
                  <span className="text-sm text-[#111111]">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'size-guide' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-[#111111]">
                  Garment Measurements (Inches)
                </h3>
                <p className="text-xs text-[#6B6965] mt-0.5">
                  Relaxed boxy fit. Model is 6&apos;1&quot; (185 cm) wearing size L.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#E5E2DC] bg-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F3F1EC] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#57544F]">
                    <th className="py-3.5 px-5">Size</th>
                    <th className="py-3.5 px-5">Chest</th>
                    <th className="py-3.5 px-5">Body Length</th>
                    <th className="py-3.5 px-5">Sleeve</th>
                    <th className="py-3.5 px-5">Shoulder</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E2DC]">
                  {sizeGuide.map((row) => (
                    <tr key={row.size} className="hover:bg-[#FAF9F6] transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-[#111111]">{row.size}</td>
                      <td className="py-3.5 px-5 text-[#57544F]">{row.chest}</td>
                      <td className="py-3.5 px-5 text-[#57544F]">{row.length}</td>
                      <td className="py-3.5 px-5 text-[#57544F]">{row.sleeve}</td>
                      <td className="py-3.5 px-5 text-[#57544F]">{row.shoulder}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'shipping' && (
          <div className="grid md:grid-cols-3 gap-5">
            {shippingReturns.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white border border-[#E5E2DC] space-y-2"
              >
                <h4 className="text-sm font-semibold text-[#111111]">{item.title}</h4>
                <p className="text-sm text-[#57544F] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
