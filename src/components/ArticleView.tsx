import { useState, useRef, useEffect, FormEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Share2, Bookmark, Heart, ShoppingBag, Send, ArrowLeft } from "lucide-react";
import { Article, Product } from "../types";

interface ArticleViewProps {
  article: Article;
  onBackClick: () => void;
  onProductClick: (product: Product) => void;
  onTriggerToast: (message: string) => void;
}

export default function ArticleView({
  article,
  onBackClick,
  onProductClick,
  onTriggerToast,
}: ArticleViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Custom parallax scroll animations
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 600], [1.05, 1.15]);
  const heroOpacity = useTransform(scrollY, [0, 600], [0.9, 0.4]);

  // Social reaction states
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(148);
  const [isSaved, setIsSaved] = useState(false);
  const [saveCount, setSaveCount] = useState(32);

  // Guestbook comments
  const [comments, setComments] = useState([
    { name: "SOPHIE L.", text: "The architectural drape of the wool trousers is incredible in person." },
    { name: "MARCUS G.", text: "Finally, a publication that prioritizes the structural cut rather than ephemeral trend cycles." },
  ]);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");

  const handleLike = () => {
    if (isLiked) {
      setLikeCount(likeCount - 1);
      onTriggerToast("REMOVED FROM FAVORITES");
    } else {
      setLikeCount(likeCount + 1);
      onTriggerToast("SAVED TO FAVORITES");
    }
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    if (isSaved) {
      setSaveCount(saveCount - 1);
      onTriggerToast("REMOVED FROM ARCHIVES");
    } else {
      setSaveCount(saveCount + 1);
      onTriggerToast("ADDED TO ARCHIVE COLLECTION");
    }
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "VANGUARD | The New Minimal",
        text: "Read our latest Cover Story on architectural fashion precision.",
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      onTriggerToast("EDITORIAL LINK COPIED TO CLIPBOARD");
    }
  };

  const submitComment = (e: FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;
    setComments([{ name: commentName.toUpperCase(), text: commentText }, ...comments]);
    setCommentName("");
    setCommentText("");
    onTriggerToast("COMMENT PUBLISHED TO EDITORIAL BOARD");
  };

  // Scroll to top upon load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [article.id]);

  return (
    <div ref={containerRef} className="relative w-full bg-white text-black min-h-screen">
      {/* Floating Back Button */}
      <button
        onClick={onBackClick}
        className="fixed top-20 left-4 md:left-8 z-40 bg-white/95 backdrop-blur-sm border border-black hover:bg-black hover:text-white text-black text-xs font-bold tracking-[0.2em] px-4 py-2.5 transition-colors uppercase flex items-center gap-1.5 shadow-md active:scale-95"
        id="article-back-btn"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        BACK
      </button>

      {/* Hero Cover section (Scroll-to-reveal) */}
      <section className="relative w-full h-[95vh] overflow-hidden bg-black flex flex-col justify-center items-center">
        <motion.div
          style={{
            scale: heroScale,
            opacity: heroOpacity,
            backgroundImage: `url('${article.image}')`,
          }}
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        />

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 bg-black/25 z-10">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-sans text-[11px] font-bold text-white tracking-[0.3em] uppercase mb-4"
          >
            {article.category}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="font-serif text-5xl md:text-[90px] xl:text-[110px] text-white leading-none tracking-tight font-black uppercase max-w-5xl select-none"
          >
            {article.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-sans text-xs md:text-sm italic text-zinc-100 tracking-wider mt-6 max-w-xl opacity-90"
          >
            {article.author}
          </motion.p>
        </div>

        {/* Bouncing Chevron down */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5">
          <span className="font-sans text-[10px] text-zinc-300 font-bold tracking-[0.25em] animate-pulse">SCROLL TO REVEAL</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="w-1.5 h-6 bg-white rounded-full opacity-60"
          />
        </div>
      </section>

      {/* Article Content Area */}
      <div className="relative bg-white z-20 py-16 md:py-24 shadow-[0_-30px_60px_rgba(0,0,0,0.15)]">
        <article className="max-w-4xl mx-auto px-6 md:px-12">
          {/* Section Introduction */}
          <div className="mb-20">
            <span className="font-sans text-[11px] font-bold text-zinc-400 tracking-[0.15em] uppercase mb-2 block">
              The Evolution of Silence
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-black mb-10 leading-[1.15] italic">
              {article.subtitle}
            </h2>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-black pt-8">
              {article.paragraphs && article.paragraphs.length > 0 && (
                <>
                  <div className="font-sans text-sm md:text-base leading-relaxed text-zinc-800 text-justify">
                    {/* Big DROP CAP Letter */}
                    <span className="font-serif text-7xl font-bold float-left mr-3.5 mt-1 text-black leading-none uppercase select-none">
                      {article.paragraphs[0].charAt(0)}
                    </span>
                    {article.paragraphs[0].slice(1)}
                  </div>
                  <div className="font-sans text-sm md:text-base leading-relaxed text-zinc-800 text-justify">
                    {article.paragraphs[1]}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Immersive Photo 1 with shop interactive hotspot */}
          <div className="w-full relative group mb-20 overflow-hidden">
            <div className="aspect-[4/5] md:aspect-[16/10] w-full overflow-hidden bg-zinc-100 border border-zinc-200">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuApHq3zu_mWLES9yBbcZxtMd-y2h6ad7m8t8HWM-PvuPYO63J0yMa8vWDp_kTwoVVF1e3DUQ6q-K_63n1uo-NFPNOGnYQg9SI7VfedfCj1fPF7qK8RWrpL6Kqq1_WITYsqEfNWxcbUKIHDkVuTHZAFbhJyRwLV7suTa0pH1aNGCmMpi7ZPp-3toai-XLMv67jAl4oFUu_mTyYcMKRSE07P0Ko8CYN4qEr1bnjndGdy_4tusyiB3185TISN_c1BfDJGuzKfNGrUTp3c"
                alt="Sculptural Blazer representation"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-102"
              />
            </div>

            {/* Shopping trigger */}
            <button
              onClick={() => {
                if (article.products && article.products.length > 0) {
                  onProductClick(article.products[0]); // Primary item blazer
                }
              }}
              className="absolute bottom-6 right-6 bg-black text-white w-14 h-14 rounded-full flex items-center justify-center hover:bg-zinc-800 hover:scale-110 active:scale-90 transition-all shadow-xl z-30"
              title="Shop the Look"
              id="shop-editorial-floating-btn"
            >
              <ShoppingBag className="w-6 h-6 stroke-[1.8]" />
            </button>
            <p className="font-sans text-[10px] text-zinc-400 font-bold tracking-widest mt-3 uppercase text-center md:text-left">
              SCULPTURAL BLAZER BY VANGUARD ATELIER
            </p>
          </div>

          {/* Secondary Text Paragraphs */}
          <div className="mb-20 max-w-2xl mx-auto text-center md:text-left">
            <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-6">
              The Architecture of the Void
            </h3>
            {article.paragraphs && article.paragraphs.length > 2 && (
              <div className="space-y-6 font-sans text-sm md:text-base leading-relaxed text-zinc-700">
                <p>{article.paragraphs[2]}</p>
                <p>{article.paragraphs[3]}</p>
              </div>
            )}
          </div>

          {/* Full Bleed parallax-looking Quote Section */}
          <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mb-20 h-[480px] bg-black">
            <div
              style={{
                backgroundImage: `url('${article.quoteImage}')`,
              }}
              className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-40 select-none"
            />
            <div className="absolute inset-0 flex items-center justify-center px-6">
              <div className="text-center max-w-2xl">
                <blockquote className="font-serif text-3xl md:text-5xl text-white italic leading-tight mb-4">
                  &ldquo;{article.quote}&rdquo;
                </blockquote>
                <p className="font-sans text-[11px] font-bold text-zinc-300 tracking-[0.2em] uppercase">
                  &mdash; {article.quoteAuthor}
                </p>
              </div>
            </div>
          </div>

          {/* Final Editorial Conclusion */}
          <div className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 font-sans text-base leading-relaxed text-black italic border-l-4 border-black pl-6 py-1 select-none font-medium">
              Sustainability is the hidden engine of this movement. By stripping away the seasonal gimmicks, we are left with garments that possess an archival quality from the moment they are born.
            </div>
            <div className="md:col-span-7 font-sans text-sm md:text-base leading-relaxed text-zinc-700">
              {article.paragraphs && article.paragraphs.length > 4 && (
                <p>{article.paragraphs[4]}</p>
              )}
            </div>
          </div>

          {/* Section: Shop the Editorial Pieces */}
          {article.products && article.products.length > 0 && (
            <div className="border-t border-b border-black py-12 mb-20">
              <h3 className="font-sans text-[11px] font-bold tracking-[0.25em] text-zinc-400 uppercase text-center mb-8">
                SHOP THE EDITORIAL PIECES
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {article.products.map((prod) => (
                  <div
                    key={prod.id}
                    onClick={() => onProductClick(prod)}
                    className="group cursor-pointer bg-zinc-50 p-4 border border-zinc-100 hover:border-black transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[3/4] overflow-hidden mb-4 bg-white border border-zinc-200">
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
                      <h4 className="font-serif text-sm font-bold mt-0.5 group-hover:underline">
                        {prod.name}
                      </h4>
                    </div>
                    <p className="font-sans text-xs font-semibold mt-2 text-zinc-800">
                      ${prod.price.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Floating-style Action Bar (Haptic Feedback Simulation) */}
          <div className="flex justify-center gap-8 md:gap-12 py-6 border-b border-zinc-200 mb-16">
            <button
              onClick={handleShare}
              className="flex flex-col items-center gap-2 group active:scale-95 text-black"
              id="article-share-action"
            >
              <div className="w-14 h-14 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                <Share2 className="w-5 h-5 stroke-[1.8]" />
              </div>
              <span className="font-sans text-[9px] font-bold tracking-widest text-zinc-500 group-hover:text-black">
                SHARE
              </span>
            </button>

            <button
              onClick={handleSave}
              className={`flex flex-col items-center gap-2 group active:scale-95 ${isSaved ? "text-black" : "text-zinc-400"}`}
              id="article-save-action"
            >
              <div className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all ${isSaved ? "bg-black border-black text-white" : "border-black text-black group-hover:bg-zinc-50"}`}>
                <Bookmark className="w-5 h-5 stroke-[1.8]" />
              </div>
              <span className="font-sans text-[9px] font-bold tracking-widest text-zinc-500 group-hover:text-black uppercase">
                SAVE ({saveCount})
              </span>
            </button>

            <button
              onClick={handleLike}
              className={`flex flex-col items-center gap-2 group active:scale-95 ${isLiked ? "text-black" : "text-zinc-400"}`}
              id="article-like-action"
            >
              <div className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all ${isLiked ? "bg-black border-black text-white" : "border-black text-black group-hover:bg-zinc-50"}`}>
                <Heart className={`w-5 h-5 stroke-[1.8] ${isLiked ? "fill-white" : ""}`} />
              </div>
              <span className="font-sans text-[9px] font-bold tracking-widest text-zinc-500 group-hover:text-black uppercase">
                LIKE ({likeCount})
              </span>
            </button>
          </div>

          {/* Guestbook Live Discussion Board */}
          <div className="max-w-2xl mx-auto pt-4 pb-12">
            <h3 className="font-serif text-xl md:text-2xl font-bold tracking-tight mb-2 text-center md:text-left">
              ATELIER REACTIONS
            </h3>
            <p className="font-sans text-xs text-zinc-400 mb-8 tracking-wide text-center md:text-left">
              Join the live discussion on high-fashion architectural silence.
            </p>

            <form onSubmit={submitComment} className="space-y-4 mb-10">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <input
                  type="text"
                  placeholder="NAME (e.g., SOPHIE L.)"
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  className="sm:col-span-1 border border-black px-4 py-3 font-sans text-xs font-bold tracking-widest placeholder-zinc-300 outline-none focus:bg-zinc-50 uppercase"
                  required
                />
                <input
                  type="text"
                  placeholder="WRITE YOUR COMMENT HERE..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="sm:col-span-3 border border-black px-4 py-3 font-sans text-xs font-medium tracking-wide placeholder-zinc-300 outline-none focus:bg-zinc-50"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-black text-white px-6 py-3 font-sans text-[10px] font-bold tracking-widest uppercase hover:bg-zinc-800 transition-colors flex items-center gap-2 ml-auto active:scale-95"
              >
                POST <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Comment List */}
            <div className="space-y-4">
              {comments.map((comment, index) => (
                <div key={index} className="border-b border-zinc-100 pb-4">
                  <span className="font-sans text-[9px] font-bold tracking-[0.15em] text-zinc-400 block">
                    {comment.name}
                  </span>
                  <p className="font-sans text-sm text-zinc-700 leading-relaxed mt-1">
                    {comment.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
