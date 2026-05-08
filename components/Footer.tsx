import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1F3528] text-[#D6D2C4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Palmyra Food" className="h-10 w-auto brightness-0 invert mb-4" />
            <p className="text-sm leading-relaxed mb-4">
              Quality wholesale food products for businesses and consumers across the UK. Supplying restaurants, retailers, and caterers since 2015.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-[#284734] flex items-center justify-center hover:bg-[#DFECE1] hover:text-[#1F3528] transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full bg-[#284734] flex items-center justify-center hover:bg-[#DFECE1] hover:text-[#1F3528] transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-[#284734] flex items-center justify-center hover:bg-[#DFECE1] hover:text-[#1F3528] transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Shop</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/catalogue" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/catalogue?category=fresh-produce" className="hover:text-white transition-colors">Fresh Produce</Link></li>
              <li><Link href="/catalogue?category=dairy-eggs" className="hover:text-white transition-colors">Dairy &amp; Eggs</Link></li>
              <li><Link href="/catalogue?category=grains-pulses" className="hover:text-white transition-colors">Grains &amp; Pulses</Link></li>
              <li><Link href="/b2b" className="hover:text-white transition-colors">Wholesale / B2B</Link></li>
              <li><Link href="/cart" className="hover:text-white transition-colors">Your Cart</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms &amp; Conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns &amp; Refunds</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Delivery Information</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2.5">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-[#DFECE1]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>12 Trade Street, London, E1 6RF, United Kingdom</span>
              </li>
              <li className="flex gap-2.5">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-[#DFECE1]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <span>+44 (0) 20 7946 0321</span>
              </li>
              <li className="flex gap-2.5">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-[#DFECE1]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <span>info@palmyrafood.co.uk</span>
              </li>
              <li className="flex gap-2.5">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-[#DFECE1]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span>Mon – Fri: 8am – 6pm<br />Sat: 9am – 1pm</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#284734]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#83705C]">
          <span>© {new Date().getFullYear()} Palmyra Food Ltd. All rights reserved. Company No. 12345678</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#D6D2C4] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#D6D2C4] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#D6D2C4] transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
