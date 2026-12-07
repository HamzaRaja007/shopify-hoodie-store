export default function Footer() {
  return (
    <footer className="border-t border-[#E5E2DC] bg-white pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold tracking-[0.22em] uppercase text-[#111111]">
            ATELIER NOIR
          </p>
          <p className="text-xs text-[#7C7871] mt-1">
            Architectural essentials knitted in Barcelos, Portugal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#57544F]">
          <a href="#product-top" className="hover:text-[#111111] transition-colors">
            Heavyweight Hoodie
          </a>
          <a href="#details-tabs" className="hover:text-[#111111] transition-colors">
            Size Guide
          </a>
          <a href="#reviews" className="hover:text-[#111111] transition-colors">
            Reviews
          </a>
          <span className="text-[#A8A49C]">© {new Date().getFullYear()} ATELIER NOIR</span>
        </div>
      </div>
    </footer>
  );
}
