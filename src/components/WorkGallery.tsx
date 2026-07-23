import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal, Eye, Play, X, Calendar, Settings, FileText, Sparkles, ChevronRight } from "lucide-react";
import { PortfolioItem, PortfolioCategory } from "../types";
import { PORTFOLIO_ITEMS, getAllSketches } from "../data";

export default function WorkGallery({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [visibleCount, setVisibleCount] = useState(12);

  const getYouTubeThumbnail = (youtubeId: string) => {
    return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const fallbacks = [
      "/assets-art/PENCIL SKETCH/KRATOS.jpg",
      "/assets-art/PENCIL SKETCH/TOM HOLLAND.jpg",
      "/assets-art/PENCIL SKETCH/IMG_20231023_080525_870.jpg",
      "/assets-art/PENCIL SKETCH/TOM HW.jpg"
    ];
    const imgElement = e.currentTarget;
    if (!fallbacks.some(f => imgElement.src.endsWith(encodeURI(f)) || imgElement.src.endsWith(f))) {
      // Pick a stable fallback based on title length or character code sum
      const hash = Math.abs(imgElement.alt.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0));
      imgElement.src = fallbacks[hash % fallbacks.length];
    }
  };

  // Full dataset (curates traditional 105 sketches and regular 3D/video items)
  const allItems = useMemo(() => {
    // Merge standard items with the procedural 105 sketches
    const nonSketches = PORTFOLIO_ITEMS.filter(item => item.category !== "sketch");
    const sketches = getAllSketches();
    return [...nonSketches, ...sketches];
  }, []);

  // Filter & Search Logic
  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.details.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [allItems, activeCategory, searchQuery]);

  // Reset pagination when filter or search changes
  React.useEffect(() => {
    setVisibleCount(12);
  }, [activeCategory, searchQuery]);

  const displayedItems = filteredItems.slice(0, visibleCount);

  const categories: { id: PortfolioCategory; label: string; count: number }[] = [
    { id: "all", label: "All Works", count: allItems.length },
    { id: "sketch", label: "Pencil Sketch", count: allItems.filter(i => i.category === "sketch").length },
    { id: "engineering", label: "Engineering Works", count: allItems.filter(i => i.category === "engineering").length },
    { id: "animation", label: "Animations", count: allItems.filter(i => i.category === "animation").length },
    { id: "twod", label: "2D Works", count: allItems.filter(i => i.category === "twod").length },
    { id: "threed", label: "3D Modelling", count: allItems.filter(i => i.category === "threed").length }
  ];

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 12, filteredItems.length));
  };

  return (
    <section className="bg-black py-16 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-semibold text-brand tracking-widest uppercase bg-brand/5 px-3 py-1 rounded-full border border-brand/10 inline-block mb-3">
            Creative Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4">
            Where Science Meets Drawing
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            Explore Parichith's curated collection of hand-drawn pencil sketches, professional engineering works, 2D/3D modeling designs, and custom animations.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-900 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center overflow-x-auto space-x-1 py-1 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-lg font-sans text-xs md:text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? "bg-brand text-black shadow-lg shadow-brand/15"
                    : "text-slate-400 hover:text-white hover:bg-slate-850"
                }`}
              >
                {cat.label} <span className="opacity-60 ml-1">({cat.count})</span>
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search specifications, tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm font-sans placeholder-slate-500 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")} 
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Items Counter */}
        <div className="flex items-center justify-between text-xs text-slate-400 mb-6 font-mono">
          <span>
            Showing <strong className="text-white">{displayedItems.length}</strong> of{" "}
            <strong className="text-brand">{filteredItems.length}</strong> items found
          </span>
          {activeCategory === "sketch" && (
            <span className="text-slate-500 bg-slate-900 px-2 py-1 rounded">
              Hand-drawn Graphite & Charcoal Art
            </span>
          )}
        </div>

        {/* Gallery Grid */}
        {displayedItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden hover:border-brand/40 hover:shadow-2xl hover:shadow-brand/10 transition-all duration-300 flex flex-col h-full"
              >
                {/* Media Container */}
                <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
                  <img
                    src={item.youtubeId ? getYouTubeThumbnail(item.youtubeId) : item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      const imgElement = e.currentTarget;
                      if (item.youtubeId && !imgElement.src.includes("hqdefault.jpg")) {
                        imgElement.src = `https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`;
                      } else {
                        handleImageError(e);
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <div className="w-12 h-12 rounded-full bg-brand text-black flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      {item.category === "animation" || item.category === "youtube" || item.category === "threed" ? (
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </div>
                  </div>

                  {/* Category Tag */}
                  <span className="absolute top-4 left-4 font-mono text-[10px] font-bold uppercase tracking-wider bg-slate-900/95 border border-slate-700 text-brand px-2.5 py-1 rounded-md">
                    {item.category === "sketch" ? "Pencil Sketch" : 
                     item.category === "engineering" ? "Engineering Works" :
                     item.category === "animation" ? "Animations" :
                     item.category === "twod" ? "2D Works" :
                     "3D Modelling"}
                  </span>
                </div>

                {/* Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-sans font-bold text-lg text-white group-hover:text-brand transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Footer Stats */}
                  <div className="mt-4 pt-4 border-t border-slate-850 flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span className="flex items-center space-x-1.5">
                      <Settings className="w-3.5 h-3.5 text-slate-500" />
                      <span className="truncate max-w-[150px]">{item.details}</span>
                    </span>
                    <span className="flex items-center space-x-1 shrink-0 text-slate-400 bg-slate-950 px-2 py-0.5 rounded">
                      <Calendar className="w-3 h-3 text-brand" />
                      <span>{item.year}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-slate-900/10 rounded-2xl border border-dashed border-slate-800">
            <p className="text-slate-400 text-lg">No work items found matching that request.</p>
            <p className="text-slate-500 text-sm mt-1">Try modifying your search term or filtering categories.</p>
            <button 
              onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}
              className="mt-4 inline-flex items-center space-x-2 text-xs text-brand bg-brand/5 hover:bg-brand/15 border border-brand/20 px-4 py-2 rounded-lg font-mono"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Load More Trigger */}
        {filteredItems.length > displayedItems.length && (
          <div className="text-center mt-12">
            <button
              onClick={handleLoadMore}
              className="px-6 py-3 border border-slate-800 bg-slate-900 hover:border-slate-700 text-slate-200 hover:text-white rounded-xl font-sans text-sm font-semibold hover:shadow-xl transition-all inline-flex items-center space-x-2 active:scale-[0.98]"
            >
              <span>Load Next 12 Masterpieces</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 overflow-y-auto backdrop-blur-md"
          style={{
            minHeight: "100dvh",
            paddingTop: "env(safe-area-inset-top, 1rem)",
            paddingBottom: "env(safe-area-inset-bottom, 1rem)",
          }}
        >
          <div 
            onClick={() => setSelectedItem(null)} 
            className="absolute inset-0 cursor-zoom-out"
          />

          <button
            onClick={() => setSelectedItem(null)}
            aria-label="Close image viewer"
            className="absolute right-4 z-[60] inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-950/90 border border-slate-800 text-slate-200 shadow-xl transition-all hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            style={{ top: "env(safe-area-inset-top, 1rem)" }}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden w-full max-w-4xl shadow-2xl z-10 my-8">

            {/* Lightbox Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              
              {/* Media Block (Left/Top) */}
              <div className="md:col-span-7 bg-slate-950 flex items-center justify-center min-h-[300px] md:min-h-[450px]">
                {selectedItem.youtubeId ? (
                  // YouTube Responsive Player
                  <div className="w-full aspect-video">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${selectedItem.youtubeId}?autoplay=1&rel=0`}
                      title={selectedItem.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                  </div>
                ) : selectedItem.videoUrl ? (
                  // Standard MP4 Loop Player
                  <video
                    src={selectedItem.videoUrl}
                    controls
                    autoPlay
                    loop
                    className="w-full max-h-[450px] object-contain"
                  />
                ) : (
                  // Static Drawing / Render Image
                  <img
                    src={selectedItem.imageUrl}
                    alt={selectedItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[450px] object-contain"
                    onError={handleImageError}
                  />
                )}
              </div>

              {/* Data Block (Right/Bottom) */}
              <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-800">
                <div className="space-y-6">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-brand bg-brand/5 border border-brand/10 px-2.5 py-1 rounded-md uppercase">
                      {selectedItem.category === "sketch" ? "Pencil Sketch" : 
                       selectedItem.category === "engineering" ? "Engineering Works" :
                       selectedItem.category === "animation" ? "Animations" :
                       selectedItem.category === "twod" ? "2D Works" :
                       "3D Modelling"}
                    </span>
                    <h3 className="font-sans font-bold text-2xl text-white mt-3 leading-tight">
                      {selectedItem.title}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Project Description</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {selectedItem.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                    <div>
                      <span className="font-mono text-[10px] text-slate-500 uppercase block">Engineered / Created</span>
                      <span className="text-sm font-semibold text-white mt-1 block">{selectedItem.year}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-slate-500 uppercase block">Media & Tools</span>
                      <span className="text-sm font-semibold text-brand mt-1 block truncate" title={selectedItem.details}>
                        {selectedItem.details}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Call to Action Inside Lightbox */}
                <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Interested in this style?</span>
                  <button
                    onClick={() => {
                      setSelectedItem(null);
                      if (onNavigate) {
                        onNavigate("/contact");
                      } else {
                        window.location.hash = "/contact";
                        window.dispatchEvent(new HashChangeEvent("hashchange"));
                      }
                    }}
                    className="text-xs font-semibold text-brand hover:text-brand-hover flex items-center space-x-1"
                  >
                    <span>Request Similar Project</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
