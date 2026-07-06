import { ShoppingCart, LayoutDashboard, Store, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, translations } from '../translations';

interface NavbarProps {
  activeTab: 'store' | 'admin';
  setActiveTab: (tab: 'store' | 'admin') => void;
  cartCount: number;
  onOpenCart: () => void;
  lang: Language;
  onLangChange: (lang: Language) => void;
}

export default function Navbar({ activeTab, setActiveTab, cartCount, onOpenCart, lang, onLangChange }: NavbarProps) {
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-900 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand / Logo removed as per user request */}
        <div className="w-10 h-10 sm:block hidden" />

        {/* Tab Swapper */}
        <div className="flex items-center gap-1 rounded-full border border-zinc-900 bg-[#111111] p-1">
          <button
            onClick={() => setActiveTab('store')}
            className={`relative flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-300 md:text-sm ${
              activeTab === 'store'
                ? 'text-white'
                : 'text-zinc-500 hover:text-white'
            }`}
          >
            {activeTab === 'store' && (
              <motion.div
                layoutId="activeNavBackground"
                className="absolute inset-0 rounded-full bg-zinc-900 border border-zinc-800"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <Store className="h-3.5 w-3.5" />
              {t.storeTab}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('admin')}
            className={`relative flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-300 md:text-sm ${
              activeTab === 'admin'
                ? 'text-white'
                : 'text-zinc-500 hover:text-white'
            }`}
          >
            {activeTab === 'admin' && (
              <motion.div
                layoutId="activeNavBackground"
                className="absolute inset-0 rounded-full bg-zinc-900 border border-zinc-800"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <LayoutDashboard className="h-3.5 w-3.5" />
              {t.adminTab}
            </span>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <button
            onClick={() => onLangChange(lang === 'ar' ? 'en' : 'ar')}
            className="flex items-center gap-1.5 rounded-xl border border-zinc-900 bg-[#111111] px-2.5 py-2 text-xs font-bold text-zinc-400 hover:bg-zinc-900 hover:text-white transition-all active:scale-95 cursor-pointer"
            title={lang === 'ar' ? 'Change language to English' : 'تغيير اللغة إلى العربية'}
          >
            <Globe className="h-3.5 w-3.5 text-[#25D366]" />
            <span className="hidden sm:inline">{lang === 'ar' ? 'English' : 'العربية'}</span>
            <span className="sm:hidden font-mono uppercase text-[10px]">{lang === 'ar' ? 'EN' : 'AR'}</span>
          </button>

          {/* Shopping Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-900 bg-[#111111] text-zinc-400 transition-all hover:bg-zinc-900 hover:text-white active:scale-95 cursor-pointer"
            aria-label={t.cartTitle}
          >
            <ShoppingCart className="h-4.5 w-4.5" />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                key={cartCount}
                className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#25D366] font-sans text-[10px] font-black text-black ring-2 ring-[#050505]"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
