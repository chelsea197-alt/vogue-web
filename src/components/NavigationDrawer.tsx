import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string | "home" | "the-new-minimal") => void;
  activeView: "home" | "the-new-minimal";
}

export default function NavigationDrawer({
  isOpen,
  onClose,
  onNavigate,
  activeView,
}: NavigationDrawerProps) {
  const menuItems = [
    { label: "LATEST / HOME", action: "home" },
    { label: "THE NEW MINIMAL", action: "the-new-minimal" },
    { label: "COLLECTIONS", action: "collections" },
    { label: "CULTURE", action: "culture" },
    { label: "BEAUTY", action: "beauty" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="navigation-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[80] bg-white text-black flex flex-col justify-between"
        >
          {/* Drawer Header */}
          <div className="h-16 flex items-center justify-between px-6 md:px-12 border-b border-black">
            <span className="font-serif text-xl font-bold tracking-tighter uppercase">VANGUARD</span>
            <button
              id="close-drawer-btn"
              onClick={onClose}
              className="hover:opacity-60 transition-opacity active:scale-95 flex items-center gap-1.5"
            >
              <X className="w-5 h-5" />
              <span className="font-sans text-[11px] font-bold tracking-widest uppercase hidden md:inline">CLOSE</span>
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <div className="flex-1 flex flex-col justify-center items-start px-8 md:px-24 space-y-6 md:space-y-8 max-w-4xl">
            {menuItems.map((item, index) => {
              const isCurrent =
                (item.action === "home" && activeView === "home") ||
                (item.action === "the-new-minimal" && activeView === "the-new-minimal");

              return (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.08, duration: 0.6, cubicBezier: [0.16, 1, 0.3, 1] }}
                  onClick={() => {
                    onNavigate(item.action as any);
                    onClose();
                  }}
                  className={`text-left font-serif text-4xl md:text-6xl tracking-tight leading-none hover:italic hover:pl-4 transition-all duration-300 relative group flex items-center ${
                    isCurrent ? "font-bold text-black italic" : "text-zinc-400 hover:text-black"
                  }`}
                  id={`nav-link-${item.action}`}
                >
                  <span className="absolute -left-6 opacity-0 group-hover:opacity-100 transition-opacity font-sans text-sm tracking-widest font-bold text-black top-1/2 -translate-y-1/2">
                    →
                  </span>
                  {item.label}
                </motion.button>
              );
            })}
          </div>

          {/* Drawer Footer */}
          <div className="px-8 md:px-24 pb-12 border-t border-zinc-100 pt-8 w-full max-w-4xl flex flex-col gap-4">
            <span className="font-sans text-[11px] font-bold tracking-[0.15em] text-zinc-400">FOLLOW US</span>
            <div className="flex gap-8">
              {["INSTAGRAM", "TIKTOK", "YOUTUBE"].map((social) => (
                <a
                  key={social}
                  href={`#${social.toLowerCase()}`}
                  className="font-sans text-xs font-bold tracking-wider hover:underline hover:text-zinc-500 transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
