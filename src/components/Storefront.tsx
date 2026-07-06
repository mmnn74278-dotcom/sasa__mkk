import { useState } from 'react';
import { Search, ShoppingBag, X, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Category } from '../types';
import { CATEGORIES_LIST } from '../data';
import ProductCard from './ProductCard';
import { Language, translations } from '../translations';

interface StorefrontProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  lang: Language;
}

export default function Storefront({ products, onAddToCart, lang }: StorefrontProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const t = translations[lang];

  // Filter products based on search query and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 pb-16">
      
      {/* Luxury Dark Hero Banner */}
      <section className={`relative overflow-hidden rounded-3xl border border-zinc-850 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] px-6 py-12 md:px-12 md:py-20 shadow-[0_4px_30px_rgba(0,0,0,0.6)] ${
        lang === 'ar' ? 'text-right' : 'text-left'
      }`}>
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-[#25D366]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-green-500/10 blur-[120px]" />
        
        <div className={`relative z-10 max-w-2xl ${lang === 'ar' ? 'ml-auto' : 'mr-auto'}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/10 px-3 py-1 text-xs font-semibold text-[#25D366] border border-[#25D366]/20 mb-4">
            <span className="h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
            {t.heroBadge}
          </span>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl md:leading-tight mb-4">
            {lang === 'ar' ? (
              <>
                اكتشف تشكيلة <span className="text-gradient bg-gradient-to-l from-[#25D366] to-green-400 bg-clip-text text-transparent">المنتجات الفاخرة</span> الجديدة
              </>
            ) : (
              <>
                Discover Our New <span className="text-gradient bg-gradient-to-r from-[#25D366] to-green-400 bg-clip-text text-transparent">Premium Collection</span>
              </>
            )}
          </h1>
          <p className="text-sm text-zinc-400 md:text-base leading-relaxed mb-6 font-medium">
            {t.heroDesc}
          </p>
          <div className={`flex items-center gap-3 text-xs text-zinc-500 ${
            lang === 'ar' ? 'justify-end' : 'justify-start'
          }`}>
            <span>{t.support}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
            <span>{t.shipping}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
            <span>{t.approved}</span>
          </div>
        </div>
      </section>

      {/* Filter and Search Section */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Search input */}
        <div className="relative w-full max-w-md sm:w-80 md:w-96">
          <div className={`pointer-events-none absolute inset-y-0 flex items-center text-zinc-500 ${
            lang === 'ar' ? 'right-0 pr-3.5' : 'left-0 pl-3.5'
          }`}>
            <Search className="h-5 w-5" />
          </div>
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full rounded-2xl border border-zinc-800 bg-[#111111] py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition-all duration-300 focus:border-[#25D366]/50 focus:ring-1 focus:ring-[#25D366]/20 ${
              lang === 'ar' ? 'pr-11 pl-4 text-right' : 'pl-11 pr-4 text-left'
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className={`absolute inset-y-0 flex items-center text-zinc-500 hover:text-zinc-300 ${
                lang === 'ar' ? 'left-0 pl-3.5' : 'right-0 pr-3.5'
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Categories slider */}
        <div className="scrollbar-none flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES_LIST.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as Category)}
              className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#25D366] text-black shadow-[0_4px_12px_rgba(37,211,102,0.25)]'
                  : 'border border-zinc-800 bg-[#111111] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              {t.categories[cat.id as Category] || cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Info notification */}
      <div className={`flex items-start gap-2.5 rounded-2xl border border-zinc-850 bg-[#111111] p-4 text-xs text-zinc-400 ${
        lang === 'ar' ? 'flex-row-reverse text-right' : 'flex-row text-left'
      }`}>
        <Info className="h-5 w-5 shrink-0 text-[#25D366]" />
        <p className="leading-relaxed">
          {t.infoBox}
        </p>
      </div>

      {/* Products Grid */}
      <div className="relative">
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  lang={lang}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-800 bg-zinc-950/40 py-16 px-4 text-center"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-500">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1.5">{t.noProducts}</h3>
              <p className="text-xs text-zinc-500 max-w-sm mb-6 leading-relaxed">
                {t.noProductsSub}
              </p>
              {(searchQuery || selectedCategory !== 'all') && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition-all hover:bg-zinc-800 hover:text-white cursor-pointer"
                >
                  {t.resetFilters}
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
