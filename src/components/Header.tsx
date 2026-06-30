import { useState, ChangeEvent } from "react";
import { Menu, Search, ShoppingBag, X, Check } from "lucide-react";
import { Product } from "../types";

interface HeaderProps {
  onMenuClick: () => void;
  onCartClick: () => void;
  cartCount: number;
  onLogoClick: () => void;
  onSearchChange?: (query: string) => void;
  onSubscribe: () => void;
}

export default function Header({
  onMenuClick,
  onCartClick,
  cartCount,
  onLogoClick,
  onSearchChange,
  onSubscribe,
}: HeaderProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (onSearchChange) {
      onSearchChange(val);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    if (onSearchChange) {
      onSearchChange("");
    }
    setShowSearch(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white/95 border-b border-black z-50 flex flex-col justify-center">
      {/* Top Main Bar */}
      <div className="h-16 flex items-center justify-between px-6 md:px-12 relative">
        {/* Left: Hamburger menu */}
        <button
          id="header-menu-btn"
          onClick={onMenuClick}
          className="flex items-center gap-2 hover:opacity-60 transition-opacity active:scale-95 duration-150 py-2 text-black"
        >
          <Menu className="w-5 h-5 stroke-[1.8]" />
          <span className="hidden md:inline font-sans text-[11px] font-bold tracking-[0.15em] uppercase">
            MENU
          </span>
        </button>

        {/* Center: Brand Masthead Logo */}
        <button
          onClick={onLogoClick}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-black active:scale-98"
          id="header-logo"
        >
          <h1 className="font-serif text-[28px] md:text-3xl font-black tracking-[-0.04em] uppercase select-none">
            VANGUARD
          </h1>
        </button>

        {/* Right: Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          {/* Search Toggle */}
          <button
            onClick={() => setShowSearch(!showSearch)}
            className={`hover:opacity-60 transition-opacity p-2 rounded-full ${showSearch ? "text-zinc-400" : "text-black"}`}
            id="header-search-btn"
          >
            <Search className="w-5 h-5 stroke-[1.8]" />
          </button>

          {/* Subscribe Button (Desktop) */}
          <button
            onClick={onSubscribe}
            className="hidden md:block font-sans text-[11px] font-bold tracking-[0.15em] uppercase border-b border-black pb-0.5 hover:text-zinc-500 hover:border-zinc-500 transition-all active:scale-95"
            id="header-subscribe-btn"
          >
            SUBSCRIBE
          </button>

          {/* Shopping Bag Trigger */}
          <button
            onClick={onCartClick}
            className="flex items-center justify-center p-2 relative active:scale-95 group text-black"
            id="header-cart-btn"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.8] group-hover:scale-105 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-black text-white font-sans font-bold text-[8px] md:text-[9px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Search Input Slide-down */}
      {showSearch && (
        <div className="absolute top-16 left-0 right-0 bg-white border-b border-zinc-200 px-6 md:px-12 py-3 flex items-center gap-4 z-40 shadow-sm animate-fade-in">
          <Search className="w-4 h-4 text-zinc-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="SEARCH THE MONOLITH ARCHIVES..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full font-sans text-xs md:text-sm font-bold tracking-widest text-black bg-transparent outline-none uppercase placeholder-zinc-300 border-none focus:ring-0 focus:outline-none"
            autoFocus
            id="header-search-input"
          />
          <button
            onClick={clearSearch}
            className="text-zinc-400 hover:text-black transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
