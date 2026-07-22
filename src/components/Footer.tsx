import React from "react";
import { Mail, Phone, ExternalLink } from "lucide-react";
import Logo from "./Logo";

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-black border-t border-slate-900 text-slate-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => onNavigate("/")}>
              <div className="w-8 h-8 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <Logo size={32} className="w-8 h-8 object-contain" />
              </div>
              <span className="font-sans font-bold tracking-tight text-white text-base">
                DONART<span className="text-brand"> ARTISTRY</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 max-w-sm">
              I'm a self taught artist who inspired more artistic skills from comics book from my childhood days. Providing professional handmade fine art, vintage comic book art, pencil sketches, and parametric 2D/3D modeling services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate("/")} className="hover:text-white transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => onNavigate("/about")} className="hover:text-white transition-colors">About the Artist</button>
              </li>
              <li>
                <button onClick={() => onNavigate("/work")} className="hover:text-white transition-colors">Portfolio Gallery</button>
              </li>
              <li>
                <button onClick={() => onNavigate("/services")} className="hover:text-white transition-colors">Offered Services</button>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Contact & Socials</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2 text-slate-400">
                <Mail className="w-4 h-4 text-brand" />
                <a href="mailto:donartartistry@gmail.com" className="hover:text-white transition-colors">donartartistry@gmail.com</a>
              </li>
              <li className="flex items-center space-x-2 text-slate-400">
                <Phone className="w-4 h-4 text-brand" />
                <a href="tel:+918438418187" className="hover:text-white transition-colors">+91 84384 18187</a>
              </li>
              <li className="pt-2 border-t border-slate-900 grid grid-cols-2 gap-2">
                <a 
                  href="https://in.pinterest.com/DONARTARTISTRY/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center justify-between hover:text-white text-[11px] bg-slate-900 border border-slate-800 px-2 py-1 rounded transition-colors"
                >
                  <span>Pinterest</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                </a>
                <a 
                  href="https://www.behance.net/parichinataraj" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center justify-between hover:text-white text-[11px] bg-slate-900 border border-slate-800 px-2 py-1 rounded transition-colors"
                >
                  <span>Behance</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                </a>
                <a 
                  href="https://www.freelancer.in/u/Parichith" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center justify-between hover:text-white text-[11px] bg-slate-900 border border-slate-800 px-2 py-1 rounded transition-colors"
                >
                  <span>Freelancer</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                </a>
                <a 
                  href="https://wa.me/918438418187" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center justify-between hover:text-white text-[11px] bg-emerald-950/20 border border-emerald-500/20 px-2 py-1 rounded text-emerald-400 transition-colors"
                >
                  <span>WhatsApp</span>
                  <ExternalLink className="w-2.5 h-2.5 text-emerald-500" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>© 2026 Donart Artistry. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
