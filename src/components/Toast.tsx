import { motion, AnimatePresence } from "motion/react";
import { X, Check } from "lucide-react";

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
  type?: "success" | "info";
}

export default function Toast({ message, isVisible, onClose, type = "success" }: ToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="global-toast"
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="fixed top-20 right-4 md:right-8 z-[100] bg-black text-white px-6 py-4 flex items-center gap-4 border border-zinc-800 shadow-2xl max-w-sm"
        >
          {type === "success" && (
            <div className="w-5 h-5 bg-white text-black flex items-center justify-center">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
          )}
          <span className="font-sans text-[11px] font-bold tracking-[0.15em] uppercase text-zinc-100">
            {message}
          </span>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white transition-colors ml-auto active:scale-95"
            id="close-toast-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
