/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WorkGallery from "./components/WorkGallery";
import { HomeView, AboutView, ServicesView, ContactView } from "./components/Views";

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>("/");

  // Sync with browser path and hash changes
  useEffect(() => {
    const handleLocationChange = () => {
      // Prioritize clean pathname, fallback or match hash redirects (e.g. from gallery lightbox)
      let path = window.location.pathname;
      const hash = window.location.hash;
      
      if (hash && hash.startsWith("#/")) {
        path = hash.replace("#", "");
      }
      
      setCurrentPath(path || "/");
    };

    // Initial check
    handleLocationChange();

    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);
    
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, []);

  const navigateTo = (path: string) => {
    // Clean up window hash if navigating normally
    if (window.location.hash) {
      window.history.replaceState(null, "", path);
    } else {
      window.history.pushState(null, "", path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Switch content based on current path
  const renderContent = () => {
    switch (currentPath) {
      case "/":
        return <HomeView onNavigate={navigateTo} />;
      case "/about":
        return <AboutView />;
      case "/work":
        return <WorkGallery onNavigate={navigateTo} />;
      case "/services":
        return <ServicesView />;
      case "/contact":
        return <ContactView />;
      default:
        // Graceful 404 handler that redirects back home or offers navigation
        return (
          <div className="bg-black py-24 text-center min-h-screen flex flex-col items-center justify-center px-4">
            <h2 className="text-4xl font-sans font-bold text-white mb-2">404 — Blueprint Missing</h2>
            <p className="text-slate-400 text-sm mb-6">The design path you requested does not exist in our system.</p>
            <button
              onClick={() => navigateTo("/")}
              className="px-6 py-2.5 bg-brand text-black font-sans text-xs font-bold rounded-xl shadow-lg hover:bg-brand-hover transition-all"
            >
              Return to Control Panel
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-slate-100 font-sans antialiased">
      {/* Universal Header */}
      <Header currentPath={currentPath} onNavigate={navigateTo} />

      {/* Main Dynamic Viewport */}
      <main className="flex-1">
        {renderContent()}
      </main>

      {/* Universal Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
}

