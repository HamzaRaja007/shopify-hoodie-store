import { useEffect, useState } from 'react';
import { X, Minus, Plus, Trash2, Truck, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD } from '../data/productData';

export default function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, clearCart, subtotal, totalCount } =
    useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isDrawerOpen) closeDrawer();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const amountRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const unlockedFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
      setCheckedOut(false);
      closeDrawer();
    }, 2200);
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isDrawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isDrawerOpen}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={closeDrawer}
      />

      {/* Slide-in Panel */}
      <aside
        role="dialog"
        aria-label="Shopping Bag"
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-[#FAF9F6] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5E2DC] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#111111]">
              Your Bag
            </h2>
            <span className="text-xs font-medium text-[#6B6965]">({totalCount})</span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#57544F] hover:bg-[#F3F1EC] hover:text-[#111111] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-6 py-3.5 bg-[#F3F1EC] border-b border-[#E5E2DC]">
          <div className="flex items-center gap-2 text-xs font-medium text-[#111111] mb-2">
            <Truck className="w-4 h-4 text-[#111111] shrink-0" />
            {unlockedFreeShipping ? (
              <span>You&apos;ve unlocked complimentary express shipping!</span>
            ) : (
              <span>
                Add <strong>${amountRemaining.toFixed(2)}</strong> more for free shipping over $
                {FREE_SHIPPING_THRESHOLD}
              </span>
            )}
          </div>
          <div className="w-full h-1.5 bg-[#DCD8D0] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                unlockedFreeShipping ? 'bg-[#2D5A27]' : 'bg-[#111111]'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="w-12 h-12 text-[#2D5A27] mb-3" />
              <h3 className="text-base font-semibold text-[#111111]">Order Confirmed (Demo)</h3>
              <p className="text-sm text-[#6B6965] mt-1 max-w-xs">
                Thank you for shopping with ATELIER NOIR. Your bag has been cleared.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#EFECE6] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#6B6965]" />
              </div>
              <p className="text-sm font-medium text-[#111111]">Your bag is currently empty.</p>
              <p className="text-xs text-[#6B6965] mt-1">
                Select a colorway and size to get started.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-5 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#2A2A2A] transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.cartItemId}
                className="flex gap-4 pb-5 border-b border-[#E5E2DC] last:border-b-0"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-24 rounded-lg object-cover bg-[#EFECE6] border border-[#E5E2DC] shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-medium text-[#111111] leading-snug truncate">
                        {item.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeItem(item.cartItemId)}
                        aria-label={`Remove ${item.title}`}
                        className="text-[#8C8880] hover:text-[#B42318] transition-colors p-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#6B6965] mt-0.5">
                      {item.color}
                      {item.size ? ` · Size ${item.size}` : ''}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#DCD8D0] rounded-full bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#57544F] hover:text-[#111111] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold text-[#111111]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#57544F] hover:text-[#111111] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-sm font-semibold text-[#111111]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="p-6 bg-white border-t border-[#E5E2DC] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#6B6965]">
                <span>Shipping</span>
                <span>{unlockedFreeShipping ? 'Free' : '$8.00'}</span>
              </div>
              <div className="flex items-center justify-between text-base font-semibold text-[#111111]">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-full bg-[#111111] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#2A2A2A] transition-colors cursor-pointer"
            >
              Checkout · ${subtotal.toFixed(2)}
            </button>
            <p className="text-[11px] text-center text-[#8C8880]">
              Taxes and discount codes calculated at checkout.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
