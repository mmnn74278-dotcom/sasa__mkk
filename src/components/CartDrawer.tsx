import { X, Plus, Minus, Trash2, ShoppingBag, ShoppingCart, MapPin, User, Phone, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { CartItem } from '../types';
import { WHATSAPP_NUMBER } from '../data';
import { Language, translations } from '../translations';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onCreateOrder: (items: CartItem[], customerName: string, customerPhone: string, customerAddress: string) => void;
  lang: Language;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCreateOrder,
  lang
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const t = translations[lang];

  const totalPrice = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleSendOrder = () => {
    if (cartItems.length === 0) return;

    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      const validationAlert = lang === 'ar'
        ? 'الرجاء إدخال الاسم، رقم الهاتف، وعنوان التوصيل لتأكيد الطلب.'
        : 'Please enter your name, phone number, and delivery address to confirm the order.';
      alert(validationAlert);
      return;
    }

    // Call onCreateOrder to save order to the system so it appears in the Admin Control Panel
    onCreateOrder(cartItems, customerName.trim(), customerPhone.trim(), customerAddress.trim());

    // Show beautiful success screen
    setIsSuccess(true);
    
    // Clear cart items
    onClearCart();
  };

  const handleCloseSuccess = () => {
    setIsSuccess(false);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    onClose();
  };

  const drawerSlideInit = lang === 'ar' ? { x: '100%' } : { x: '-100%' };
  const drawerSlideExit = lang === 'ar' ? { x: '100%' } : { x: '-100%' };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseSuccess}
            className="fixed inset-0 z-50 bg-black backdrop-blur-sm cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={drawerSlideInit}
            animate={{ x: 0 }}
            exit={drawerSlideExit}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className={`fixed inset-y-0 z-50 flex h-full w-full flex-col bg-[#0f0f12] border-zinc-900 shadow-2xl sm:max-w-md ${
              lang === 'ar' ? 'right-0 border-l' : 'left-0 border-r'
            } ${lang === 'ar' ? 'text-right' : 'text-left'}`}
          >
            {/* Header */}
            <div className={`flex items-center justify-between border-b border-zinc-900 p-4 ${
              lang === 'ar' ? 'flex-row' : 'flex-row-reverse'
            }`}>
              <button
                onClick={handleCloseSuccess}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-white transition-all active:scale-95 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                <ShoppingBag className="h-5 w-5 text-[#25D366]" />
                {t.cartTitle}
              </h2>
            </div>

            {/* Cart Contents / Success View */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full text-center p-6 space-y-6"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] animate-bounce">
                    <CheckCircle className="h-10 w-10" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-white">{t.orderSuccessTitle}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed max-w-[280px]">
                      {t.orderSuccessDesc}
                    </p>
                    <p className="text-xs text-[#25D366] font-medium leading-relaxed max-w-[280px]">
                      {t.orderSuccessSub}
                    </p>
                  </div>

                  <div className="w-full pt-4">
                    <button
                      onClick={handleCloseSuccess}
                      className="w-full rounded-xl bg-[#25D366] py-3 text-sm font-bold text-black hover:bg-[#20ba5a] transition-all cursor-pointer shadow-md"
                    >
                      {t.backToStore}
                    </button>
                  </div>
                </motion.div>
              ) : cartItems.length > 0 ? (
                <>
                  <div className={`flex justify-between items-center pb-2 border-b border-zinc-900/60 ${
                    lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
                  }`}>
                    <span className="text-xs text-zinc-400">
                      {lang === 'ar' ? `المنتجات المضافة (${cartItems.length})` : `Added Products (${cartItems.length})`}
                    </span>
                    <button
                      onClick={onClearCart}
                      className="text-xs text-red-400 hover:text-red-300 font-semibold cursor-pointer"
                    >
                      {t.clearCart}
                    </button>
                  </div>

                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex items-center gap-3 rounded-xl border border-zinc-900 bg-[#111111] p-3 ${
                          lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
                        }`}
                      >
                        {/* Image */}
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-900">
                          <img
                            src={item.product.image}
                            alt={item.product.title}
                            className="h-full w-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80';
                            }}
                          />
                        </div>

                        {/* Title, Price, Controls */}
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <h4 className="truncate text-sm font-bold text-white">
                            {item.product.title}
                          </h4>
                          
                          <div className={`flex items-center justify-between ${
                            lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
                          }`}>
                            <span className="font-sans text-sm font-bold text-[#25D366]">
                              {lang === 'ar' 
                                ? `${(item.product.price * item.quantity).toLocaleString('ar-EG')} ج.م` 
                                : `${(item.product.price * item.quantity).toLocaleString('en-US')} EGP`}
                            </span>
                            
                            {/* Quantity controls */}
                            <div className="flex items-center gap-2 rounded-lg border border-zinc-900 bg-black px-1.5 py-0.5">
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="text-zinc-400 hover:text-white cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                              <span className="font-sans text-xs font-bold text-white w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                className="text-zinc-400 hover:text-white cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Remove item button */}
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-zinc-500 hover:text-red-400 p-1 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </motion.div>
                    ))}
                  </div>

                  {/* Customer Information Form */}
                  <div className="pt-4 border-t border-zinc-900 space-y-3">
                    <h3 className="text-xs font-bold text-zinc-400">{t.customerInfo}</h3>
                    
                    {/* Customer Name */}
                    <div className="space-y-1">
                      <label className="block text-xs text-zinc-500 font-medium">{t.customerName}</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder={t.customerNamePlaceholder}
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className={`w-full rounded-xl border border-zinc-900 bg-black py-2.5 text-xs text-zinc-100 placeholder-zinc-600 outline-none focus:border-[#25D366]/50 ${
                            lang === 'ar' ? 'pr-9 pl-3 text-right' : 'pl-9 pr-3 text-left'
                          }`}
                        />
                        <User className={`absolute top-3 h-4 w-4 text-zinc-600 ${
                          lang === 'ar' ? 'right-3' : 'left-3'
                        }`} />
                      </div>
                    </div>

                    {/* Customer Phone */}
                    <div className="space-y-1">
                      <label className="block text-xs text-zinc-500 font-medium">{t.customerPhone}</label>
                      <div className="relative">
                        <input
                          type="tel"
                          placeholder={t.customerPhonePlaceholder}
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className={`w-full rounded-xl border border-zinc-900 bg-black py-2.5 text-xs text-zinc-100 placeholder-zinc-600 outline-none focus:border-[#25D366]/50 font-sans ${
                            lang === 'ar' ? 'pr-9 pl-3 text-right' : 'pl-9 pr-3 text-left'
                          }`}
                        />
                        <Phone className={`absolute top-3 h-4 w-4 text-zinc-600 ${
                          lang === 'ar' ? 'right-3' : 'left-3'
                        }`} />
                      </div>
                    </div>

                    {/* Customer Address */}
                    <div className="space-y-1">
                      <label className="block text-xs text-zinc-500 font-medium">{t.customerAddress}</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder={t.customerAddressPlaceholder}
                          value={customerAddress}
                          onChange={(e) => setCustomerAddress(e.target.value)}
                          className={`w-full rounded-xl border border-zinc-900 bg-black py-2.5 text-xs text-zinc-100 placeholder-zinc-600 outline-none focus:border-[#25D366]/50 ${
                            lang === 'ar' ? 'pr-9 pl-3 text-right' : 'pl-9 pr-3 text-left'
                          }`}
                        />
                        <MapPin className={`absolute top-3 h-4 w-4 text-zinc-600 ${
                          lang === 'ar' ? 'right-3' : 'left-3'
                        }`} />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-80 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-900 border border-zinc-850 text-zinc-600">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">{t.cartEmpty}</h3>
                  <p className="text-xs text-zinc-500 max-w-[240px] leading-relaxed">
                    {t.cartEmptySub}
                  </p>
                </div>
              )}
            </div>

            {/* Footer containing Total and Checkout button */}
            {!isSuccess && cartItems.length > 0 && (
              <div className="border-t border-zinc-900 bg-[#111111] p-4 space-y-4">
                <div className={`flex items-baseline justify-between text-sm ${
                  lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
                }`}>
                  <span className="font-bold text-zinc-400">{t.orderTotal}</span>
                  <span className="font-sans text-2xl font-black text-[#25D366]">
                    {lang === 'ar' ? totalPrice.toLocaleString('ar-EG') : totalPrice.toLocaleString('en-US')}{' '}
                    <span className="text-xs font-semibold text-zinc-400">{t.currency}</span>
                  </span>
                </div>

                <button
                  onClick={handleSendOrder}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 px-4 text-sm font-bold text-black transition-all hover:bg-[#20ba5a] hover:shadow-[0_4px_15px_rgba(37,211,102,0.3)] active:scale-[0.98] cursor-pointer"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {t.orderSubmit}
                </button>
                <p className="text-[10px] text-center text-zinc-500 font-medium">
                  {lang === 'ar'
                    ? 'سيتم حفظ الطلب فوراً وعرضه في لوحة تحكم المتجر لتأكيده وتجهيز الشحن'
                    : 'The order will be saved instantly and shown in the dashboard to confirm and prepare shipping.'}
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
