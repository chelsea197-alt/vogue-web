import { motion, AnimatePresence } from "motion/react";
import { X, ShoppingBag } from "lucide-react";
import { Product } from "../types";

interface BottomSheetProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToBag: (product: Product) => void;
}

export default function BottomSheet({ product, isOpen, onClose, onAddToBag }: BottomSheetProps) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center">
          {/* Backdrop */}
          <motion.div
            id="bottom-sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Sheet Container */}
          <motion.div
            id="bottom-sheet-content"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="relative w-full bg-white text-black border-t border-black p-6 md:px-12 md:py-8 z-10 max-w-4xl mx-auto shadow-[0_-15px_30px_rgba(0,0,0,0.15)]"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="font-sans text-[11px] font-bold tracking-[0.15em] text-zinc-400">
                SHOPPING SELECTION
              </span>
              <button
                id="close-sheet-btn"
                onClick={onClose}
                className="hover:opacity-60 transition-opacity active:scale-95 text-black p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
              {/* Product Image */}
              <div className="w-full md:w-1/3 aspect-[3/4] bg-zinc-100 overflow-hidden relative group">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Product Details */}
              <div className="w-full md:w-2/3 flex flex-col justify-between h-full min-h-[160px] md:min-h-[240px]">
                <div>
                  <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase">
                    {product.brand}
                  </span>
                  <h4 className="font-serif text-2xl md:text-3xl font-bold tracking-tight mt-1 mb-2">
                    {product.name}
                  </h4>
                  <p className="font-serif text-lg md:text-xl text-zinc-800 mb-4">
                    ${product.price.toLocaleString()}
                  </p>
                  <p className="font-sans text-xs md:text-sm text-zinc-500 leading-relaxed max-w-md">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 md:mt-8">
                  <button
                    onClick={() => onAddToBag(product)}
                    className="w-full md:w-auto bg-black text-white px-10 py-4 font-sans text-xs font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black border border-black transition-colors duration-300 flex items-center justify-center gap-2.5 active:scale-98"
                    id="add-to-bag-btn"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    ADD TO BAG
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
