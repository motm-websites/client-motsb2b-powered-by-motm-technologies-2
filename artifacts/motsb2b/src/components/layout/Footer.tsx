import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Col */}
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="font-display font-bold text-2xl text-white tracking-tight mb-1 block">
            MOTSB2B
          </Link>
          <span className="font-sans text-[10px] text-slate-400 uppercase tracking-widest block mb-4">
            Powered by MOTM Technologies
          </span>
          <p className="font-sans text-sm text-slate-400 leading-relaxed">
            India's Search-First B2B Pipeline Generation Property. Building structured outreach and predictable sales pipelines for industrial and engineering companies.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-subheading font-bold mb-4">Services</h4>
          <ul className="space-y-3 font-sans text-sm">
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Lead Generation</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Account-Based Marketing</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Appointment Setting</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Demand Generation</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">SDR Outsourcing</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Sales Outsourcing</Link></li>
          </ul>
        </div>

        {/* Pages */}
        <div>
          <h4 className="text-white font-subheading font-bold mb-4">Company</h4>
          <ul className="space-y-3 font-sans text-sm">
            <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
            <li><Link href="/industries" className="hover:text-blue-400 transition-colors">Industries Served</Link></li>
            <li><Link href="/projects" className="hover:text-blue-400 transition-colors">Projects & Work</Link></li>
            <li><Link href="/insights" className="hover:text-blue-400 transition-colors">Insights</Link></li>
            <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Address */}
        <div>
          <h4 className="text-white font-subheading font-bold mb-4">Headquarters</h4>
          <address className="font-sans text-sm text-slate-400 not-italic leading-relaxed">
            Beside Mahindra Showroom,<br />
            First Floor, Reality Warehousing Pvt Ltd,<br />
            Gat No.-1337/1, Pune-Nagar Road,<br />
            Wagholi, Pune – 412207<br />
            Maharashtra, India
          </address>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1280px] mx-auto px-6 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-sans text-sm text-slate-500">
          © {new Date().getFullYear()} MOTM Technologies. All rights reserved.
        </p>
        <div className="flex items-center gap-6 font-sans text-sm text-slate-500">
          <a href="/sitemap.xml" className="hover:text-slate-300">Sitemap</a>
          <a href="/robots.txt" className="hover:text-slate-300">Robots</a>
        </div>
      </div>
    </footer>
  );
}
