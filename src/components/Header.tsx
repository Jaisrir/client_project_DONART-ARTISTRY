import React from "react";
import { Compass, Layers, Mail, ExternalLink, Menu, X } from "lucide-react";
import Logo from "./Logo";

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "My Work", path: "/work" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" }
  ];

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand */}
          <div 
            onClick={() => handleNavClick("/")} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <Logo size={40} className="w-10 h-10 object-contain" />
            </div>
            <div>
              <span className="font-sans font-bold tracking-tight text-white block text-base md:text-lg">
                DONART<span className="text-brand"> ARTISTRY</span>
              </span>
              <span className="font-mono text-[9px] tracking-widest text-slate-400 uppercase block -mt-1">
                Comic & Pencil Artistry by Parichith
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`px-4 py-2 rounded-md font-sans text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-brand bg-brand/10"
                      : "text-slate-300 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => handleNavClick("/contact")}
              className="px-4 py-2 rounded-lg bg-brand hover:bg-brand-hover text-black font-sans text-xs font-bold shadow-lg shadow-brand/10 hover:shadow-brand/20 active:scale-[0.98] transition-all duration-150"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-950 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black border-b border-slate-900">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`block w-full text-left px-4 py-3 rounded-md font-sans text-base font-medium transition-colors ${
                    isActive
                      ? "text-brand bg-brand/10"
                      : "text-slate-300 hover:text-white hover:bg-slate-950"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
            <div className="pt-4 pb-2 border-t border-slate-900 px-4 flex flex-col space-y-3">
              <button
                onClick={() => handleNavClick("/contact")}
                className="w-full py-2.5 rounded-lg bg-brand text-black font-sans text-sm font-bold text-center shadow-md hover:bg-brand-hover transition-all"
              >
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
