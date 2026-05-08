import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1F3528] text-[#D6D2C4] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#DFECE1] flex items-center justify-center">
                <span className="text-[#1F3528] font-bold text-sm">P</span>
              </div>
              <span className="text-white text-xl font-bold">Palmyra</span>
            </div>
            <p className="text-sm leading-relaxed text-[#D6D2C4]">
              Quality wholesale food products for businesses and consumers across the UK.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/catalogue" className="hover:text-white transition-colors">Shop</Link></li>
              <li><Link href="/cart" className="hover:text-white transition-colors">Cart</Link></li>
              <li><Link href="/b2b" className="hover:text-white transition-colors">Wholesale / B2B</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>info@palmyra.co.uk</li>
              <li>+44 (0) 000 000 0000</li>
              <li>Mon – Fri: 8am – 6pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#284734] mt-8 pt-6 text-xs text-[#83705C] flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Palmyra Wholesale. All rights reserved.</span>
          <span>Built with care in the UK</span>
        </div>
      </div>
    </footer>
  );
}
