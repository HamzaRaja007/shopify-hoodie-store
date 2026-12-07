import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function RelatedProducts({ products }) {
  const sliderRef = useRef(null);
  const { addItem } = useCart();

  const scrollByAmount = (direction) => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.clientWidth * 0.75;
    sliderRef.current.scrollBy({
      left: direction === 'next' ? width : -width,
      behavior: 'smooth',
    });
  };

  return (
    <section id="related" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#E5E2DC]">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7C7871] mb-1.5">
            Complete the Uniform
          </p>
          <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#111111]">
            You May Also Like
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount('prev')}
            aria-label="Scroll previous products"
            className="w-10 h-10 rounded-full border border-[#DCD8D0] bg-white flex items-center justify-center text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('next')}
            aria-label="Scroll next products"
            className="w-10 h-10 rounded-full border border-[#DCD8D0] bg-white flex items-center justify-center text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
      >
        {products.map((item) => (
          <div
            key={item.id}
            className="w-[72%] sm:w-[44%] md:w-[30%] lg:w-[23.5%] shrink-0 snap-start group"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#EFECE6] border border-[#E5E2DC] mb-3">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <button
                type="button"
                onClick={() =>
                  addItem({
                    productId: item.id,
                    title: item.title,
                    price: item.price,
                    color: item.color,
                    size: 'One Size',
                    quantity: 1,
                    image: item.image,
                  })
                }
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-sm text-[#111111] text-[11px] font-semibold uppercase tracking-[0.1em] shadow-sm opacity-95 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity hover:bg-[#111111] hover:text-white cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Quick Add</span>
              </button>
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C8880]">
              {item.category}
            </p>
            <h3 className="text-sm font-medium text-[#111111] mt-0.5 truncate">{item.title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-semibold text-[#111111]">${item.price}</span>
              {item.compareAtPrice && (
                <span className="text-xs text-[#8C8880] line-through">
                  ${item.compareAtPrice}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
