import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Check } from "lucide-react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState("");

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate premium boutique processing
    setTimeout(() => {
      const generatedId = `VG-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      setIsCheckingOut(false);
      setOrderComplete(true);
    }, 1500);
  };

  const resetAndClose = () => {
    onClearCart();
    setOrderComplete(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop */}
          <motion.div
            id="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            id="cart-drawer-content"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md bg-[#F8F8F8] text-black h-full shadow-2xl flex flex-col justify-between border-l border-zinc-200"
          >
            {/* Drawer Header */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-zinc-200 bg-white">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                <span className="font-sans text-[11px] font-bold tracking-[0.15em]">
                  SHOPPING BAG ({items.reduce((acc, item) => acc + item.quantity, 0)})
                </span>
              </div>
              <button
                id="close-cart-btn"
                onClick={onClose}
                className="hover:opacity-60 transition-opacity p-1 active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {orderComplete ? (
                /* ORDER COMPLETE STATE */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col justify-center items-center text-center px-4"
                >
                  <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mb-6">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>
                  <span className="font-sans text-[11px] font-bold tracking-[0.2em] text-zinc-400 uppercase">
                    ATELIER VANGUARD
                  </span>
                  <h3 className="font-serif text-3xl font-bold tracking-tight mt-2 mb-1">
                    ORDER CONFIRMED
                  </h3>
                  <p className="font-mono text-xs text-zinc-500 mb-6 font-bold">
                    {orderId}
                  </p>
                  <p className="font-serif text-sm text-zinc-600 leading-relaxed mb-8 max-w-xs">
                    Your order has been logged into our digital atelier archive. A curator will initiate the handcrafting process shortly.
                  </p>
                  <button
                    onClick={resetAndClose}
                    className="bg-black text-white px-8 py-3.5 font-sans text-xs font-bold tracking-widest uppercase hover:bg-zinc-800 transition-colors"
                  >
                    CONTINUE BROWSING
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                /* EMPTY BAG STATE */
                <div className="h-full flex flex-col justify-center items-center text-center text-zinc-400 py-12">
                  <ShoppingBag className="w-12 h-12 mb-4 stroke-[1]" />
                  <p className="font-serif text-lg italic mb-2">The bag is currently empty</p>
                  <p className="font-sans text-[11px] tracking-wider max-w-xs leading-relaxed">
                    Explore the Cover Story or tap interactive hot-spots on editorial images to curate your high-fashion selections.
                  </p>
                </div>
              ) : (
                /* ITEMS LIST */
                <div className="space-y-4 pr-1">
                  {items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white p-4 border border-zinc-200 flex gap-4 items-start"
                    >
                      {/* Item Image */}
                      <div className="w-20 h-24 bg-zinc-100 flex-shrink-0 overflow-hidden border border-zinc-100">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 flex flex-col justify-between h-24">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <span className="font-sans text-[9px] font-bold tracking-[0.1em] text-zinc-400">
                                {item.product.brand}
                              </span>
                              <h4 className="font-serif text-sm font-bold tracking-tight text-zinc-900 leading-none mt-0.5">
                                {item.product.name}
                              </h4>
                            </div>
                            <button
                              onClick={() => onRemoveItem(item.product.id)}
                              className="text-zinc-400 hover:text-black transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="font-sans text-xs text-zinc-600 mt-1 font-semibold">
                            ${item.product.price.toLocaleString()}
                          </p>
                        </div>

                        {/* Quantity controls */}
                        <div className="flex justify-between items-center">
                          <div className="flex items-center border border-zinc-200 bg-zinc-50">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, -1)}
                              className="p-1 hover:bg-zinc-100 text-zinc-600 active:scale-90"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 font-sans text-xs font-bold">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, 1)}
                              className="p-1 hover:bg-zinc-100 text-zinc-600 active:scale-90"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-sans text-xs font-bold">
                            ${(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            {!orderComplete && items.length > 0 && (
              <div className="border-t border-zinc-200 bg-white p-6 space-y-4 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
                <div className="flex justify-between items-baseline">
                  <span className="font-sans text-[11px] font-bold tracking-[0.15em] text-zinc-400">
                    ESTIMATED TOTAL
                  </span>
                  <span className="font-sans text-xl font-bold tracking-tight">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                <p className="font-sans text-[10px] text-zinc-400 leading-tight">
                  Taxes, customs and premium eco-friendly express shipping are calculated at final checkout signature block.
                </p>

                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-black text-white py-4 font-sans text-xs font-bold tracking-[0.2em] uppercase hover:bg-zinc-800 disabled:bg-zinc-300 transition-colors flex items-center justify-center gap-2 border border-black active:scale-98"
                  id="checkout-btn"
                >
                  {isCheckingOut ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                      SECURELY PROCESSING...
                    </>
                  ) : (
                    <>
                      COMPLETE ORDER
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
