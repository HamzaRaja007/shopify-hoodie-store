import { ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD } from '../data/productData';

export default function Navbar() {
  const { totalCount, openDrawer } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E5E2DC]">
      {/* Announcement Bar */}
      <div className="bg-[#111111] text-[#FAF9F6] text-[11px] sm:text-xs tracking-[0.12em] uppercase py-2 px-4 text-center flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#D4C5A9] shrink-0" />
        <span>Complimentary Express Shipping on Orders Over ${FREE_SHIPPING_THRESHOLD}</span>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.14em] text-[#57544F]">
          <a href="#product-top" className="hover:text-[#111111] transition-colors">
            Shop
          </a>
          <a href="#details-tabs" className="hover:text-[#111111] transition-colors">
            Size Guide
          </a>
          <a href="#reviews" className="hover:text-[#111111] transition-colors">
            Reviews
          </a>
          <a href="#related" className="hover:text-[#111111] transition-colors">
            Lookbook
          </a>
        </nav>

        <a
          href="#product-top"
          className="text-lg sm:text-xl font-semibold tracking-[0.22em] uppercase text-[#111111]"
        >
          ATELIER NOIR
        </a>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open shopping bag"
            className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#DCD8D0] bg-white hover:border-[#111111] transition-colors text-xs font-medium uppercase tracking-[0.1em] cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#111111] text-white text-[11px] font-semibold">
              {totalCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
