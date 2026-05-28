import { Activity, MapPin } from "lucide-react";

const footerLinks = {
  Product: [
    { name: "Features", href: "#features" },
    { name: "Security", href: "#security" },
    { name: "Pricing", href: "#pricing" },
    { name: "Integrations", href: "#integrations" },
  ],
  Company: [
    { name: "About", href: "#about" },
    { name: "Careers", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Contact", href: "mailto:hello@medsys.healthcare" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Data Processing", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <Activity className="w-6 h-6 text-teal-400" strokeWidth={2.5} />
              <span className="text-lg font-bold text-white tracking-tight">
                MedSys
              </span>
            </a>
            <p className="text-sm text-slate-500 leading-relaxed mb-4">
              The complete EMR platform for modern clinics. Built in Ghana, for
              Africa, ready for the world.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-teal-400 font-medium bg-teal-500/10 px-3 py-1.5 rounded-full w-fit">
              <MapPin className="w-3 h-3" />
              Built in Ghana
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-500 hover:text-teal-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} MedSys Healthcare. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="mailto:hello@medsys.healthcare"
              className="text-xs text-slate-500 hover:text-teal-400 transition-colors"
            >
              hello@medsys.healthcare
            </a>
            <span className="text-slate-700">|</span>
            <a
              href="tel:+233000000000"
              className="text-xs text-slate-500 hover:text-teal-400 transition-colors"
            >
              +233 (0) 00 000 0000
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
