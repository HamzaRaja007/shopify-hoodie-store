import { useState } from 'react';
import { Check, Minus, Plus, ShieldCheck, Star, Truck, RefreshCw } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import { MAIN_PRODUCT, RELATED_PRODUCTS } from './data/productData';
import Navbar from './components/Navbar';
import ProductGallery from './components/ProductGallery';
import VariantPicker from './components/VariantPicker';
import CartDrawer from './components/CartDrawer';
import ProductTabs from './components/ProductTabs';
import ReviewsSection from './components/ReviewsSection';
import RelatedProducts from './components/RelatedProducts';
import StickyMobileBar from './components/StickyMobileBar';
import Footer from './components/Footer';

function ProductPageContent() {
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState(MAIN_PRODUCT.colors[0]);
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  const comboKey = `${selectedColor.id}-${selectedSize}`;
  const isOutOfStock = MAIN_PRODUCT.outOfStockCombos.includes(comboKey);

  const savingsPercent = Math.round(
    ((MAIN_PRODUCT.compareAtPrice - MAIN_PRODUCT.price) / MAIN_PRODUCT.compareAtPrice) * 100
  );

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addItem({
      productId: MAIN_PRODUCT.id,
      title: MAIN_PRODUCT.title,
      price: MAIN_PRODUCT.price,
      color: selectedColor.name,
      size: selectedSize,
      quantity,
      image: selectedColor.images[0],
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#111111]">
      <Navbar />
      <CartDrawer />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div
          id="product-top"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2 text-xs text-[#7C7871] flex items-center gap-2"
        >
          <a href="#product-top" className="hover:text-[#111111]">
            Home
          </a>
          <span>/</span>
          <a href="#product-top" className="hover:text-[#111111]">
            Fleece
          </a>
          <span>/</span>
          <span className="text-[#111111] font-medium">{MAIN_PRODUCT.title}</span>
        </div>

        {/* Main Product Split */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Gallery */}
            <div className="lg:col-span-7 lg:sticky lg:top-28">
              <ProductGallery
                images={selectedColor.images}
                colorName={selectedColor.name}
              />
            </div>

            {/* Right: Product Info & Buy Box */}
            <div className="lg:col-span-5 space-y-6">
              {/* Brand & Rating */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7C7871]">
                  {MAIN_PRODUCT.brand}
                </span>
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] hover:underline underline-offset-4"
                >
                  <Star className="w-3.5 h-3.5 fill-[#111111] text-[#111111]" />
                  <span>{MAIN_PRODUCT.rating}</span>
                  <span className="text-[#7C7871]">({MAIN_PRODUCT.reviewCount} reviews)</span>
                </a>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h1 className="font-serif-editorial text-3xl sm:text-4xl text-[#111111] tracking-tight">
                  {MAIN_PRODUCT.title}
                </h1>
                <p className="text-sm text-[#57544F] mt-2">{MAIN_PRODUCT.subtitle}</p>
              </div>

              {/* Price, Compare-At & Save Badge */}
              <div className="flex items-center gap-3 pb-4 border-b border-[#E5E2DC]">
                <span className="text-2xl font-semibold text-[#111111]">
                  ${MAIN_PRODUCT.price}
                </span>
                <span className="text-base text-[#8C8880] line-through">
                  ${MAIN_PRODUCT.compareAtPrice}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#8C3B2B]/10 text-[#8C3B2B] text-xs font-semibold uppercase tracking-wider">
                  Save {savingsPercent}%
                </span>
              </div>

              {/* Variant Picker */}
              <VariantPicker
                colors={MAIN_PRODUCT.colors}
                sizes={MAIN_PRODUCT.sizes}
                selectedColor={selectedColor}
                selectedSize={selectedSize}
                onSelectColor={setSelectedColor}
                onSelectSize={setSelectedSize}
                outOfStockCombos={MAIN_PRODUCT.outOfStockCombos}
                lowStockCombos={MAIN_PRODUCT.lowStockCombos}
              />

              {/* Quantity & Add to Cart */}
              <div className="flex items-center gap-3 pt-2">
                <div className="inline-flex items-center h-12 border border-[#DCD8D0] rounded-full bg-white px-1.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 flex items-center justify-center text-[#57544F] hover:text-[#111111] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold text-[#111111]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-9 h-9 flex items-center justify-center text-[#57544F] hover:text-[#111111] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                  className={`flex-1 h-12 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                    isOutOfStock
                      ? 'bg-[#E5E2DC] text-[#8C8880] cursor-not-allowed'
                      : 'bg-[#111111] text-white hover:bg-[#2A2A2A] active:scale-[0.99] cursor-pointer'
                  }`}
                >
                  {isOutOfStock
                    ? 'Out of Stock'
                    : `Add to Bag — $${(MAIN_PRODUCT.price * quantity).toFixed(2)}`}
                </button>
              </div>

              {/* Key Highlights */}
              <ul className="space-y-2.5 pt-4 border-t border-[#E5E2DC]">
                {MAIN_PRODUCT.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#4A4742]">
                    <Check className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#E5E2DC]">
                <div className="p-3 rounded-xl bg-white border border-[#E5E2DC] text-center space-y-1">
                  <Truck className="w-4 h-4 mx-auto text-[#111111]" />
                  <p className="text-[11px] font-medium text-[#111111]">Free Ship $75+</p>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#E5E2DC] text-center space-y-1">
                  <RefreshCw className="w-4 h-4 mx-auto text-[#111111]" />
                  <p className="text-[11px] font-medium text-[#111111]">30-Day Returns</p>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#E5E2DC] text-center space-y-1">
                  <ShieldCheck className="w-4 h-4 mx-auto text-[#111111]" />
                  <p className="text-[11px] font-medium text-[#111111]">2-Yr Guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs: Description, Size Guide, Shipping & Returns */}
        <ProductTabs
          description={MAIN_PRODUCT.description}
          sizeGuide={MAIN_PRODUCT.sizeGuide}
          shippingReturns={MAIN_PRODUCT.shippingReturns}
        />

        {/* Customer Reviews */}
        <ReviewsSection colors={MAIN_PRODUCT.colors} sizes={MAIN_PRODUCT.sizes} />

        {/* You May Also Like Slider */}
        <RelatedProducts products={RELATED_PRODUCTS} />
      </main>

      <Footer />

      {/* Mobile Sticky Add to Cart Bar */}
      <StickyMobileBar
        title={MAIN_PRODUCT.title}
        price={MAIN_PRODUCT.price}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        isOutOfStock={isOutOfStock}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <ProductPageContent />
    </CartProvider>
  );
}
