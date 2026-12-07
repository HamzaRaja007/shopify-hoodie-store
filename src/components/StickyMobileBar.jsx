export default function StickyMobileBar({
  title,
  price,
  selectedColor,
  selectedSize,
  isOutOfStock,
  onAddToCart,
}) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E5E2DC] px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#111111] truncate">{title}</p>
          <p className="text-[11px] text-[#6B6965] truncate">
            {selectedColor.name} · {selectedSize} · ${price}
          </p>
        </div>

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={onAddToCart}
          className={`shrink-0 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
            isOutOfStock
              ? 'bg-[#E5E2DC] text-[#8C8880] cursor-not-allowed'
              : 'bg-[#111111] text-white active:scale-[0.98]'
          }`}
        >
          {isOutOfStock ? 'Out of Stock' : `Add · $${price}`}
        </button>
      </div>
    </div>
  );
}
