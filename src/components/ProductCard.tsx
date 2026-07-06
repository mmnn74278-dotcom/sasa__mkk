import { ShoppingCart, ShoppingBag, Edit2, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Product, Category } from '../types';
import { WHATSAPP_NUMBER, CATEGORIES_LIST } from '../data';
import { Language, translations } from '../translations';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart?: (product: Product) => void;
  isAdminView?: boolean;
  onEdit?: (product: Product) => void;
  onDelete?: (id: string) => void;
  lang?: Language;
}

export default function ProductCard({
  product,
  onAddToCart,
  isAdminView = false,
  onEdit,
  onDelete,
  lang = 'ar'
}: ProductCardProps) {
  const t = translations[lang];
  
  const getCategoryName = (catId: string) => {
    // Attempt to read from translations categories dictionary
    const translatedCat = t.categories[catId as Category];
    if (translatedCat) return translatedCat;
    return CATEGORIES_LIST.find(c => c.id === catId)?.name || (lang === 'ar' ? 'عام' : 'General');
  };

  const handleWhatsAppOrder = () => {
    const formattedPrice = lang === 'ar' ? product.price.toLocaleString('ar-EG') : product.price.toLocaleString('en-US');
    const message = lang === 'ar' 
      ? `السلام عليكم ورحمة الله وبركاته، أود طلب المنتج التالي من متجركم:\n*المنتج:* ${product.title}\n*السعر:* ${formattedPrice} ج.م\n*الرابط للتأكيد:* ${window.location.href}`
      : `Hello, I would like to order the following product from your store:\n*Product:* ${product.title}\n*Price:* ${formattedPrice} EGP\n*Link to confirm:* ${window.location.href}`;
    
    // Egyptian standard WhatsApp number format 2010XXXXXXXX
    const cleanedPhone = WHATSAPP_NUMBER.startsWith('0') 
      ? `2${WHATSAPP_NUMBER}` 
      : WHATSAPP_NUMBER;
      
    const url = `https://api.whatsapp.com/send?phone=${cleanedPhone}&text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-zinc-800/80 bg-[#111111] transition-all duration-300 hover:border-zinc-700 hover:shadow-[0_8px_30px_rgb(0,0,0,0.9)]"
    >
      {/* Product Image */}
      <div className="relative aspect-square w-full overflow-hidden bg-zinc-900/60">
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            // Fallback image in case the URL fails or is empty
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-70 group-hover:opacity-55 transition-opacity duration-300" />
        
        {/* Category Badge */}
        <span className={`absolute top-3 rounded-lg bg-black/85 px-2.5 py-1 text-[10px] font-bold text-[#25D366] backdrop-blur-sm border border-zinc-800/50 ${
          lang === 'ar' ? 'right-3' : 'left-3'
        }`}>
          {getCategoryName(product.category)}
        </span>

        {/* Quick Admin Actions Overlay */}
        {isAdminView && (
          <div className={`absolute top-3 flex gap-1.5 ${
            lang === 'ar' ? 'left-3' : 'right-3'
          }`}>
            {onEdit && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(product);
                }}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900/90 text-yellow-400 backdrop-blur-sm border border-zinc-850 hover:bg-zinc-800 transition-all active:scale-95 cursor-pointer"
                title={lang === 'ar' ? 'تعديل المنتج' : 'Edit Product'}
              >
                <Edit2 className="h-4 w-4" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const confirmMsg = lang === 'ar' 
                    ? `هل أنت متأكد من حذف منتج: ${product.title}؟`
                    : `Are you sure you want to delete product: ${product.title}?`;
                  if (confirm(confirmMsg)) {
                    onDelete(product.id);
                  }
                }}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-950/90 text-red-400 backdrop-blur-sm border border-red-900/50 hover:bg-red-900 hover:text-white transition-all active:scale-95 cursor-pointer"
                title={lang === 'ar' ? 'حذف المنتج' : 'Delete Product'}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className={`flex flex-1 flex-col p-5 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
        <h3 className="line-clamp-1 font-bold text-white text-base sm:text-lg mb-1.5 group-hover:text-[#25D366] transition-colors">
          {product.title}
        </h3>
        
        <p className="line-clamp-2 text-xs text-zinc-400 font-medium leading-relaxed mb-4 flex-1">
          {product.description}
        </p>

        {/* Price & Actions Row */}
        <div className="mt-auto flex flex-col gap-3">
          <div className={`flex items-baseline justify-between ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
            <span className="text-xs text-zinc-500 font-bold">
              {lang === 'ar' ? 'السعر' : 'Price'}
            </span>
            <span className="text-xl font-extrabold text-[#25D366] font-sans tracking-wide">
              {lang === 'ar' ? product.price.toLocaleString('ar-EG') : product.price.toLocaleString('en-US')}{' '}
              <span className="text-xs font-semibold text-zinc-400">{t.currency}</span>
            </span>
          </div>

          {!isAdminView && (
            <div className="grid grid-cols-2 gap-2 mt-1">
              {/* Direct Order - Add and Open Cart */}
              {onAddToCart && (
                <button
                  onClick={() => onAddToCart(product)}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2.5 px-3 text-xs font-bold text-black transition-all hover:bg-[#20ba5a] active:scale-95 cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {t.orderProduct}
                </button>
              )}

              {/* Add to Cart */}
              {onAddToCart && (
                <button
                  onClick={() => onAddToCart(product)}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-zinc-900/80 border border-zinc-800 py-2.5 px-3 text-xs font-bold text-zinc-100 transition-all hover:bg-zinc-800 hover:text-white hover:border-zinc-700 active:scale-95 cursor-pointer"
                >
                  <ShoppingCart className="h-4 w-4" />
                  {t.addToCart}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
