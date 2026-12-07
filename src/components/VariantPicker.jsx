import { AlertCircle } from 'lucide-react';

export default function VariantPicker({
  colors,
  sizes,
  selectedColor,
  selectedSize,
  onSelectColor,
  onSelectSize,
  outOfStockCombos,
  lowStockCombos,
}) {
  const currentComboKey = `${selectedColor.id}-${selectedSize}`;
  const isOutOfStock = outOfStockCombos.includes(currentComboKey);
  const lowStockCount = lowStockCombos[currentComboKey];

  return (
    <div className="space-y-6">
      {/* Colour Swatches */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#57544F]">
            Colour:{' '}
            <span className="text-[#111111] font-semibold">{selectedColor.name}</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          {colors.map((color) => {
            const isSelected = color.id === selectedColor.id;
            return (
              <button
                key={color.id}
                type="button"
                onClick={() => onSelectColor(color)}
                title={color.name}
                aria-label={`Select colour ${color.name}`}
                aria-pressed={isSelected}
                className={`w-9 h-9 rounded-full p-0.5 transition-all cursor-pointer ${
                  isSelected
                    ? 'ring-2 ring-[#111111] ring-offset-2 ring-offset-[#FAF9F6]'
                    : 'ring-1 ring-[#D4D0C8] hover:ring-[#8C8880]'
                }`}
              >
                <span
                  className="block w-full h-full rounded-full border border-black/10"
                  style={{ backgroundColor: color.hex }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Buttons */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#57544F]">
            Size: <span className="text-[#111111] font-semibold">{selectedSize}</span>
          </span>
          <a
            href="#details-tabs"
            className="text-xs underline underline-offset-4 text-[#57544F] hover:text-[#111111] transition-colors"
          >
            Size Guide
          </a>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {sizes.map((size) => {
            const comboKey = `${selectedColor.id}-${size}`;
            const comboOut = outOfStockCombos.includes(comboKey);
            const isSelected = size === selectedSize;

            return (
              <button
                key={size}
                type="button"
                onClick={() => onSelectSize(size)}
                aria-pressed={isSelected}
                className={`relative h-11 rounded-lg text-xs font-semibold tracking-wider uppercase border transition-all cursor-pointer ${
                  isSelected
                    ? comboOut
                      ? 'bg-[#F3F1EC] text-[#8C8880] border-[#111111] ring-1 ring-[#111111]'
                      : 'bg-[#111111] text-white border-[#111111]'
                    : comboOut
                    ? 'bg-[#F5F3EE] text-[#A8A49C] border-[#E5E2DC] line-through'
                    : 'bg-white text-[#111111] border-[#DCD8D0] hover:border-[#111111]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>

        {/* Stock Status Message */}
        <div className="mt-3 min-h-[20px]">
          {isOutOfStock ? (
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B42318]">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>
                Out of stock in {selectedColor.name} / {selectedSize}. Try another size or colour.
              </span>
            </p>
          ) : lowStockCount ? (
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9A5B13]">
              <span className="w-2 h-2 rounded-full bg-[#D97706] animate-pulse" />
              <span>Only {lowStockCount} left in {selectedSize} — ready to ship</span>
            </p>
          ) : (
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2D5A27]">
              <span className="w-2 h-2 rounded-full bg-[#2D5A27]" />
              <span>In stock — ships today</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
