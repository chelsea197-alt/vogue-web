import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ChevronLeft, X } from "lucide-react";

import Header from "./components/Header";
import NavigationDrawer from "./components/NavigationDrawer";
import BottomSheet from "./components/BottomSheet";
import CartDrawer from "./components/CartDrawer";
import ArticleView from "./components/ArticleView";
import Toast from "./components/Toast";

import { STORY_CIRCLES, ARTICLES, HOME_HOTSPOTS, BLAZER_PRODUCT, TRENCH_PRODUCT, BOOTS_PRODUCT, BAG_PRODUCT } from "./data";
import { Product, CartItem, StoryCircle, Article } from "./types";

export default function App() {
  // Navigation & View States
  const [activeView, setActiveView] = useState<"home" | "the-new-minimal">("home");
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Shopping Bag / Product State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [bottomSheetOpen, setBottomSheetOpen] = useState(false);

  // Stories Interactive Reader
  const [activeStory, setActiveStory] = useState<StoryCircle | null>(null);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  // Toast alerts
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  // Memoized cart quantity count
  const cartCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  // Helper: Trigger toast
  const triggerToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    // Auto-dismiss
    setTimeout(() => {
      setToastVisible(false);
    }, 4000);
  };

  // Cart Actions
  const handleAddToBag = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    setBottomSheetOpen(false);
    triggerToast(`"${product.name.toUpperCase()}" ADDED TO BAG`);
    // Briefly delay and slide out the cart drawer for a highly responsive premium feel
    setTimeout(() => {
      setCartDrawerOpen(true);
    }, 450);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
    triggerToast("PRODUCT REMOVED FROM BAG");
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Subscribe Action
  const handleSubscribe = () => {
    triggerToast("SUBSCRIBED TO VANGUARD ATELIER WEEKLY");
  };

  // Navigation handlers
  const handleNavigation = (destination: string) => {
    if (destination === "home") {
      setActiveView("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (destination === "the-new-minimal") {
      setActiveView("the-new-minimal");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (destination === "collections") {
      setActiveView("home");
      setTimeout(() => {
        const el = document.getElementById("collections-section");
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else if (destination === "culture") {
      setActiveView("home");
      setTimeout(() => {
        const el = document.getElementById("culture-section");
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else if (destination === "beauty") {
      setActiveView("home");
      setTimeout(() => {
        const el = document.getElementById("beauty-section");
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  // Story Reader Nav
  const handleNextStory = () => {
    if (activeStoryIndex < STORY_CIRCLES.length - 1) {
      setActiveStoryIndex(activeStoryIndex + 1);
      setActiveStory(STORY_CIRCLES[activeStoryIndex + 1]);
    } else {
      setActiveStory(null);
    }
  };

  const handlePrevStory = () => {
    if (activeStoryIndex > 0) {
      setActiveStoryIndex(activeStoryIndex - 1);
      setActiveStory(STORY_CIRCLES[activeStoryIndex - 1]);
    }
  };

  // Filter content based on active search queries
  const filteredProductsAndArticles = useMemo(() => {
    if (!searchQuery) return null;
    const query = searchQuery.toUpperCase();

    const matchedArticles = ARTICLES.filter(
      (art) =>
        art.title.toUpperCase().includes(query) ||
        art.category.toUpperCase().includes(query) ||
        (art.summary && art.summary.toUpperCase().includes(query))
    );

    const products = [TRENCH_PRODUCT, BOOTS_PRODUCT, BLAZER_PRODUCT, BAG_PRODUCT];
    const matchedProducts = products.filter(
      (prod) =>
        prod.name.toUpperCase().includes(query) ||
        prod.brand.toUpperCase().includes(query) ||
        prod.description.toUpperCase().includes(query)
    );

    return { articles: matchedArticles, products: matchedProducts };
  }, [searchQuery]);

  // Find article details of 'The New Minimal'
  const minimalArticle = useMemo(() => {
    return ARTICLES.find((art) => art.id === "cover-new-minimal")!;
  }, []);

  return (
    <div className="font-sans bg-white text-black min-h-screen pb-16 antialiased">
      {/* Dynamic Top Header */}
      <Header
        onMenuClick={() => setNavDrawerOpen(true)}
        onCartClick={() => setCartDrawerOpen(true)}
        cartCount={cartCount}
        onLogoClick={() => handleNavigation("home")}
        onSearchChange={(q) => setSearchQuery(q)}
        onSubscribe={handleSubscribe}
      />

      {/* Main Container */}
      <main className="pt-20">
        <AnimatePresence mode="wait">
          {searchQuery ? (
            /* SEARCH PANEL VIEW */
            <motion.div
              key="search-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="px-6 md:px-24 py-12 max-w-7xl mx-auto"
            >
              <h2 className="font-sans text-[11px] font-bold tracking-[0.2em] text-zinc-400 mb-8 uppercase">
                SEARCH RESULTS FOR: &ldquo;{searchQuery}&rdquo;
              </h2>

              {filteredProductsAndArticles &&
              filteredProductsAndArticles.articles.length === 0 &&
              filteredProductsAndArticles.products.length === 0 ? (
                <div className="text-center py-24 text-zinc-400">
                  <p className="font-serif text-xl italic mb-1">No archives match your inquiry</p>
                  <p className="font-sans text-xs">Verify your spelling or search another keyword.</p>
                </div>
              ) : (
                <div className="space-y-16">
                  {/* Matched Articles */}
                  {filteredProductsAndArticles && filteredProductsAndArticles.articles.length > 0 && (
                    <div>
                      <h3 className="font-serif text-2xl font-bold tracking-tight mb-6 border-b border-black pb-2">
                        Matched Editorial Pieces
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {filteredProductsAndArticles.articles.map((art) => (
                          <div
                            key={art.id}
                            onClick={() => {
                              if (art.id === "cover-new-minimal" || art.hasArticleView) {
                                handleNavigation("the-new-minimal");
                              } else {
                                handleNavigation("the-new-minimal"); // Default fallback to explore
                              }
                              setSearchQuery("");
                            }}
                            className="group cursor-pointer flex flex-col gap-3"
                          >
                            <div className="aspect-video overflow-hidden bg-zinc-50 border border-zinc-100">
                              <img
                                src={art.image}
                                alt={art.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                              />
                            </div>
                            <span className="font-sans text-[10px] font-bold tracking-widest text-zinc-400">
                              {art.category}
                            </span>
                            <h4 className="font-serif text-xl font-bold group-hover:underline">
                              {art.title}
                            </h4>
                            <p className="font-sans text-xs text-zinc-500 leading-relaxed">
                              {art.summary}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matched Products */}
                  {filteredProductsAndArticles && filteredProductsAndArticles.products.length > 0 && (
                    <div>
                      <h3 className="font-serif text-2xl font-bold tracking-tight mb-6 border-b border-black pb-2">
                        Matched Atelier Garments
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                        {filteredProductsAndArticles.products.map((prod) => (
                          <div
                            key={prod.id}
                            onClick={() => {
                              setActiveProduct(prod);
                              setBottomSheetOpen(true);
                            }}
                            className="group cursor-pointer bg-zinc-50 p-4 border border-zinc-100 flex flex-col justify-between"
                          >
                            <div>
                              <div className="aspect-[3/4] overflow-hidden mb-3 bg-white border border-zinc-200">
                                <img
                                  src={prod.image}
                                  alt={prod.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                              </div>
                              <span className="font-sans text-[9px] font-bold tracking-widest text-zinc-400">
                                {prod.brand}
                              </span>
                              <h4 className="font-serif text-sm font-bold group-hover:underline leading-tight mt-0.5">
                                {prod.name}
                              </h4>
                            </div>
                            <p className="font-sans text-xs font-bold text-zinc-800 mt-2">
                              ${prod.price.toLocaleString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ) : activeView === "the-new-minimal" ? (
            /* IMMERSIVE COVER ARTICLE DEEP VIEW */
            <motion.div
              key="the-new-minimal-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ArticleView
                article={minimalArticle}
                onBackClick={() => handleNavigation("home")}
                onProductClick={(p) => {
                  setActiveProduct(p);
                  setBottomSheetOpen(true);
                }}
                onTriggerToast={triggerToast}
              />
            </motion.div>
          ) : (
            /* STANDARD HOMEPAGE INDEX FEED */
            <motion.div
              key="home-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-16 md:space-y-32"
            >
              {/* 1. Circular Story Highlights Bar */}
              <section className="px-6 md:px-12 flex items-center gap-6 overflow-x-auto no-scrollbar py-4 border-b border-zinc-100">
                {STORY_CIRCLES.map((story, i) => (
                  <button
                    key={story.id}
                    onClick={() => {
                      setActiveStory(story);
                      setActiveStoryIndex(i);
                    }}
                    className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer group focus:outline-none"
                    id={`story-trigger-${story.id}`}
                  >
                    <div className="w-18 h-18 md:w-22 md:h-22 rounded-full p-[2px] border border-black group-hover:scale-105 active:scale-95 transition-all duration-300">
                      <div className="w-full h-full rounded-full overflow-hidden border border-white">
                        <img
                          src={story.image}
                          alt={story.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <span className="font-sans text-[10px] font-bold tracking-wider text-black">
                      {story.title}
                    </span>
                  </button>
                ))}
              </section>

              {/* 2. Main Large Editorial Feature Cover section */}
              <section className="px-6 md:px-12 max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-end">
                  {/* Voluminous gown image */}
                  <div className="w-full lg:w-3/5 aspect-[4/5] bg-zinc-50 overflow-hidden relative group border border-zinc-200">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbRUwke3XYF59BQaQt8WD7-1sYJ1T0hOYnzoLZc8FthWpPP6sXs2F1TdruN5_K5Xw5qiuYkXt4wzvse15ycmqEVZiGBQcn3yx8c9A_ZfL49ItHYWo_2S2KjkDI2zyoApZ5K6DJ2NjXWMYBCDzsLMmFIhS012wvEU30VXJcggFj1Ms9aA4YaUQs7D0paRL2IgKTfSxAx3XkngIuYexIjhjvhV36x_lMZElDMkB_lira8PEJeb5MpGYG2a0rWkaBM1zozW67VAPil8E"
                      alt="The Monolith of Modernity Gown"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-[1500ms]"
                    />
                  </div>

                  {/* Story summary & call to action */}
                  <div className="w-full lg:w-2/5 flex flex-col items-start pb-4">
                    <span className="font-sans text-[11px] font-bold tracking-[0.15em] text-zinc-400 mb-3 uppercase">
                      COVER STORY / SEPT 2024
                    </span>
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-[60px] font-bold leading-[1.08] tracking-tight text-black mb-6">
                      THE MONOLITH OF MODERNITY.
                    </h2>
                    <p className="font-sans text-sm md:text-base text-zinc-500 leading-relaxed mb-8 max-w-md">
                      An exploration into the architectural silhouettes defining the new season, where structure meets the surreal in a monochromatic landscape.
                    </p>
                    <button
                      onClick={() => handleNavigation("the-new-minimal")}
                      className="bg-black text-white px-8 py-4 font-sans text-xs font-bold tracking-[0.2em] uppercase border border-black hover:bg-white hover:text-black transition-colors duration-300 active:scale-98 shadow-sm"
                      id="read-editorial-main-btn"
                    >
                      READ THE EDITORIAL
                    </button>
                  </div>
                </div>
              </section>

              {/* 3. Infinite Scroll Columns Section (Asymmetric Feed) */}
              <section className="px-6 md:px-12 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
                  {/* Item 1: Metallic Murmurs (Beauty) */}
                  <div id="beauty-section" className="flex flex-col gap-4">
                    <div className="aspect-square bg-zinc-50 overflow-hidden relative group border border-zinc-100">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFE1lzzamCiL6mBSxRoHD_I2U_LJWN-xEso_YlkvqaDpItplE3S0NSnqbTpaQl07XyGIVc3RNMqELz7I3JcMmf8u1lrGr7ggEZ4w8IgSeyTq5RHuhBESbvLA8dNFrRTzLMjgrdvcWWJyJ04yT_nWSwpIzksuGMUrDq_x7OaDX2zCw35kiYVBgIHUQOObNrAeJ2c7c8Bl7ZBlThJvRXbQNIq5YZGMkmwNFkif5rRdvv-1zsalpvMI5vQmadkv93tsM0ofBuuo6iAms"
                        alt="Metallic Murmurs Makeup"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-[1200ms] group-hover:grayscale grayscale"
                      />
                    </div>
                    <span className="font-sans text-[11px] font-bold tracking-[0.15em] text-zinc-400 mt-2 uppercase">
                      BEAUTY
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 leading-none">
                      METALLIC MURMURS
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-zinc-500 leading-relaxed max-w-md">
                      Redefining the gaze with liquid silver and obsidian pigments.
                    </p>
                  </div>

                  {/* Item 2: The Dusk Chronicles (Culture) - Offset Downwards */}
                  <div id="culture-section" className="flex flex-col gap-4 md:mt-32">
                    <div className="aspect-square bg-zinc-50 overflow-hidden relative group border border-zinc-100">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiEr2WoqxHIIXZ6JE1eEXB8W06a-P84SjSFD0xu3sVp1smmuk01ZoXx0izLxZv3MxmOL1JxuGopsoITd194iPlSDgLmwDbRWf1SdYH8DM6L9yroqDG6BpJV_ldwNwmZtKxn984_1h22m3PygxvmW38429ah-BLFeozP4Thv9343a-3mLKh7RFQwVK0K1GWjkx_A6_cpJ_OLPCh6lOrwGqfDUDJTezoTC3tcYFOPout4soc-O0SsrlO_tndqbsht0m4tJat0crkppY"
                        alt="The Dusk Chronicles Grass dusk"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-[1200ms]"
                      />
                    </div>
                    <span className="font-sans text-[11px] font-bold tracking-[0.15em] text-zinc-400 mt-2 uppercase">
                      CULTURE
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 leading-none">
                      THE DUSK CHRONICLES
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-zinc-500 leading-relaxed max-w-md">
                      A cinematic journey through the rural landscapes of the avant-garde.
                    </p>
                  </div>
                </div>
              </section>

              {/* 4. Shop the Look: Dark Interactive Interstitial with pulsing hotspots */}
              <section className="w-full bg-black py-24 md:py-32 text-white">
                <div className="px-6 md:px-12 max-w-7xl mx-auto">
                  <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
                    {/* Hotspot Image Container */}
                    <div className="relative w-full lg:w-1/2 aspect-[4/5] bg-zinc-900 overflow-hidden group border border-zinc-800">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDH_UzT67wSqwn_ZerT_Z_uocjO_n8B5GnKCPdSXiYK7IBFzdGR1TMvjz-DC7ALQy9Yt3wBaxDpVqZEMtVxJ0J4NcQmTuosv-hZZHyxURVA82lYX9i6zWVvGNyCpUDiS7aTbGhNM_LJSbw99T6ILbVOyICRgKjO9Ra-GB1t6iW2CJhX_oCZCiZVFVveWI8QLMZN4Tx9gpNoYh0BnuAZboVQtW7ow7yHgyFJvmKY1JqQdWecnTDkn3KhHVeE63DAXwFXhr9ksLSOQWs"
                        alt="Model complete outfit look"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity duration-700 select-none"
                      />

                      {/* Hotspots */}
                      {HOME_HOTSPOTS.map((hotspot) => (
                        <button
                          key={hotspot.id}
                          style={{ top: hotspot.top, left: hotspot.left }}
                          onClick={() => {
                            setActiveProduct(hotspot.product);
                            setBottomSheetOpen(true);
                          }}
                          className="absolute w-6 h-6 -ml-3 -mt-3 z-30 group/pulse cursor-pointer focus:outline-none"
                          title={`Reveal ${hotspot.product.name}`}
                          id={`hotspot-${hotspot.id}`}
                        >
                          {/* Pulsing rings */}
                          <span className="absolute inset-0 bg-white rounded-full animate-ping opacity-60 scale-120" />
                          <span className="absolute inset-1.5 bg-white border border-black rounded-full z-10 scale-95 transition-transform group-hover/pulse:scale-110" />
                        </button>
                      ))}
                    </div>

                    {/* Description and full CTA */}
                    <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
                      <span className="font-sans text-[11px] font-bold tracking-[0.2em] text-zinc-500 mb-4 uppercase">
                        INTERACTIVE SHOPPING
                      </span>
                      <h2 className="font-serif text-4xl md:text-5xl lg:text-60px leading-none font-bold italic mb-6">
                        SHOP THE LOOK.
                      </h2>
                      <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed mb-8 max-w-sm">
                        Explore the curated pieces from our 'Monolith' editorial. Tap the pulsing markers on the photograph to reveal garment details and boutique purchase links.
                      </p>
                      <button
                        onClick={() => {
                          setActiveProduct(TRENCH_PRODUCT);
                          setBottomSheetOpen(true);
                        }}
                        className="border border-white hover:bg-white hover:text-black font-sans text-xs font-bold tracking-[0.2em] px-10 py-5 transition-all uppercase active:scale-98"
                        id="view-collection-btn"
                      >
                        VIEW SELECTION
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* 5. Asymmetric Collections Gallery Row */}
              <section className="px-6 md:px-12 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
                  {/* Left Block: Reflections in the Void */}
                  <div id="collections-section" className="md:col-span-8 flex flex-col gap-4">
                    <div className="aspect-video bg-zinc-50 overflow-hidden relative group border border-zinc-100">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWzlxFdqXYocATUs78jtTHsoNN2VJhqK9PHW3WGQ4EWZaUCVKcwKMIQspO70nSCpeNmJGad2C6MR_w_xkO_47K6NIU8YGkVbc_5vcwdeUnA89KPf1w6NHEZna8xtgYSHsGmtP7hUYTCSmiC4eYHIdIoq-iTRELLlOPteSz31VJecXEYs0fKktJlXSX8ectlmCK3cjb9e_liMGg38mDVL33EJcq4FN4Dd7R62EGQww9-ylEWFuwEzioH0z1cB8Mo7qC0ELbs2TTQwA"
                        alt="Desert mirrors"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-[1200ms]"
                      />
                    </div>
                    <span className="font-sans text-[11px] font-bold tracking-[0.15em] text-zinc-400 mt-2 uppercase">
                      COLLECTIONS
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 leading-none">
                      REFLECTIONS IN THE VOID
                    </h3>
                  </div>

                  {/* Right Block: Objects of Desire (Accessory bag) */}
                  <div
                    onClick={() => {
                      setActiveProduct(BAG_PRODUCT);
                      setBottomSheetOpen(true);
                    }}
                    className="md:col-span-4 flex flex-col gap-4 cursor-pointer group"
                    id="desire-section"
                  >
                    <div className="aspect-[3/4] bg-zinc-50 overflow-hidden relative border border-zinc-100">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH_LQOz6jOlNh6Reanxe9TnjOLbEBgC4ukYCeqAfvVWPjXNAacVk76-LMVPGboqxDTWMvbW0NNm0GnBfuzlqhhMu8W2wSh_oapn-QffGJ-Z9QnVSr5m6Cq2A4M6AY_6FTZAsixmVpOv99sApMXmMkldbrKJUf_6hVNxL7kbLXV5JdLNjxqsJgVeDjiXrgT0EhkUWhD7Y9vC5-QhgSiysaMcS89Cs-4WfXm3vjAiuCW4tilSysqTgmIUzJ7FsbpLqU1E7g7D9lTkYQ"
                        alt="Desire Bag accessory"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-[1200ms]"
                      />
                    </div>
                    <span className="font-sans text-[11px] font-bold tracking-[0.15em] text-zinc-400 mt-2 uppercase">
                      SHOP
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 leading-none group-hover:underline">
                      OBJECTS OF DESIRE
                    </h3>
                  </div>
                </div>
              </section>

              {/* 6. Footer section */}
              <footer className="bg-zinc-50 border-t border-black w-full py-16 flex flex-col items-center gap-8 px-6 text-center">
                <h2 className="font-serif text-[42px] md:text-5xl font-black tracking-[-0.04em] uppercase select-none">
                  VANGUARD
                </h2>
                <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-sans text-xs font-bold tracking-widest text-zinc-500 uppercase">
                  <button
                    onClick={() => handleNavigation("the-new-minimal")}
                    className="hover:text-black hover:underline transition-all"
                  >
                    EDITORIAL
                  </button>
                  <button
                    onClick={() => triggerToast("ARCHIVE BOARD IS CURRENTLY UNDER LOCK")}
                    className="hover:text-black transition-all"
                  >
                    ARCHIVE
                  </button>
                  <button
                    onClick={() => {
                      setActiveProduct(TRENCH_PRODUCT);
                      setBottomSheetOpen(true);
                    }}
                    className="hover:text-black transition-all"
                  >
                    SHOP
                  </button>
                  <button
                    onClick={() => triggerToast("PRIVACY CHARTER LOGGED")}
                    className="hover:text-black transition-all"
                  >
                    PRIVACY
                  </button>
                </nav>
                <p className="font-sans text-[10px] tracking-[0.2em] text-zinc-400 uppercase mt-4">
                  © 2024 VANGUARD MAGAZINE. ALL RIGHTS RESERVED.
                </p>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating full-screen Navigation overlay */}
      <NavigationDrawer
        isOpen={navDrawerOpen}
        onClose={() => setNavDrawerOpen(false)}
        onNavigate={handleNavigation}
        activeView={activeView}
      />

      {/* Slide-out Product details popup bottom sheet */}
      <BottomSheet
        product={activeProduct}
        isOpen={bottomSheetOpen}
        onClose={() => {
          setBottomSheetOpen(false);
          setActiveProduct(null);
        }}
        onAddToBag={handleAddToBag}
      />

      {/* Shopping Cart sliding drawer */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Floating Toast Notification alerts */}
      <Toast
        message={toastMessage}
        isVisible={toastVisible}
        onClose={() => setToastVisible(false)}
      />

      {/* Instagram-style Story Slideshow Reader overlay modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            id="story-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black text-white flex flex-col justify-between"
          >
            {/* Top Interactive Progress Indicators */}
            <div className="absolute top-4 left-0 right-0 z-50 px-6 flex gap-2">
              {STORY_CIRCLES.map((_, index) => (
                <div key={index} className="flex-1 h-1 bg-white/20 overflow-hidden rounded-full">
                  <div
                    className={`h-full bg-white transition-all ${
                      index < activeStoryIndex
                        ? "w-full"
                        : index === activeStoryIndex
                        ? "w-full duration-[6000ms] ease-linear animate-slide-progress"
                        : "w-0"
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Story Header */}
            <div className="absolute top-8 left-0 right-0 z-50 px-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-white/40 overflow-hidden p-0.5">
                  <img
                    src={activeStory.image}
                    alt={activeStory.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold tracking-widest text-white uppercase leading-none">
                    {activeStory.title}
                  </h4>
                  <span className="font-sans text-[8px] text-zinc-400 font-bold tracking-wider leading-none mt-1 block">
                    VANGUARD ATELIER • 4H AGO
                  </span>
                </div>
              </div>

              <button
                onClick={() => setActiveStory(null)}
                className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black transition-colors active:scale-90"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Story image view container with tap navigation */}
            <div className="flex-1 flex justify-center items-center relative h-full">
              {/* Tap zones for left/right */}
              <button
                onClick={handlePrevStory}
                disabled={activeStoryIndex === 0}
                className="absolute left-0 top-0 bottom-0 w-[40%] cursor-w-resize z-20 focus:outline-none"
                title="Previous Slide"
              />
              <button
                onClick={handleNextStory}
                className="absolute right-0 top-0 bottom-0 w-[60%] cursor-e-resize z-20 focus:outline-none"
                title="Next Slide"
              />

              {/* Central high resolution story visual */}
              <div className="w-full max-w-lg aspect-[9/16] md:max-h-[85vh] overflow-hidden bg-zinc-950 flex items-center">
                <img
                  src={activeStory.image}
                  alt={activeStory.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Slider Controls visible on desktop */}
              <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 justify-between items-center hidden md:flex pointer-events-none">
                <button
                  onClick={handlePrevStory}
                  disabled={activeStoryIndex === 0}
                  className={`w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center pointer-events-auto active:scale-90 disabled:opacity-0 transition-all`}
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNextStory}
                  className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center pointer-events-auto active:scale-90 transition-all"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Story Bottom Description Card overlay */}
            <div className="absolute bottom-12 inset-x-6 z-40 bg-gradient-to-t from-black/85 via-black/40 to-transparent pt-12 pb-6 px-6 text-center max-w-xl mx-auto rounded-b-xl">
              <span className="font-sans text-[9px] font-bold text-zinc-400 tracking-[0.25em] uppercase mb-1 block">
                ATELIER LOGS
              </span>
              <h3 className="font-serif text-2xl font-bold italic tracking-tight mb-2">
                {activeStory.title === "BTS: PARIS"
                  ? "Backstage Paris debut"
                  : activeStory.title === "RUNWAY"
                  ? "Flowing luxury silks"
                  : activeStory.title === "ARCHIVE"
                  ? "Atelier Planning Wall"
                  : "Charcoal Velvet Jewelry"}
              </h3>
              <p className="font-sans text-xs text-zinc-300 leading-relaxed max-w-sm mx-auto">
                {activeStory.title === "BTS: PARIS"
                  ? "Exclusive backstage captures revealing the architectural structures and tailored elegance shaping the Paris Autumn collection."
                  : activeStory.title === "RUNWAY"
                  ? "A sharp, high-speed captures demonstrating the dynamic emerald silks cascading seamlessly on the Vanguard luxury runway."
                  : activeStory.title === "ARCHIVE"
                  ? "An aerial print board display of high resolution editorial mockups and custom monochrome layout planning files in our atelier."
                  : "A macro photography look highlighting our latest bespoke fine gold and solid diamond necklaces, resting on deep velvet."}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
