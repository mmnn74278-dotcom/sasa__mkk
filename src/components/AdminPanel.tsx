import { useState, useRef, ChangeEvent, FormEvent } from 'react';
import { Plus, Image, AlertCircle, RefreshCw, Upload, Eye, CheckCircle, Package, Settings, Sparkles, ShoppingBag, User, Phone, MapPin, Clock, Trash2, Check, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Category, Order } from '../types';
import { CATEGORIES_LIST } from '../data';
import ProductCard from './ProductCard';
import { Language, translations } from '../translations';

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (p: Omit<Product, 'id' | 'createdAt'>) => void;
  onUpdateProduct: (id: string, p: Partial<Product>) => void;
  onDeleteProduct: (id: string) => void;
  onResetToDefaults: () => void;
  onDeleteOrder: (id: string) => void;
  onUpdateOrderStatus: (id: string, status: 'pending' | 'completed' | 'cancelled') => void;
  lang: Language;
}

const PRESET_IMAGES = [
  { nameAr: 'ساعة ذكية', nameEn: 'Smart Watch', url: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80' },
  { nameAr: 'سماعات رأس', nameEn: 'Headphones', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80' },
  { nameAr: 'عطر فاخر', nameEn: 'Premium Perfume', url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format&fit=crop&q=80' },
  { nameAr: 'نظارة شمسية', nameEn: 'Sunglasses', url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80' },
  { nameAr: 'محفظة جلدية', nameEn: 'Leather Wallet', url: 'https://images.unsplash.com/photo-1627124118123-04e401096670?w=600&auto=format&fit=crop&q=80' },
  { nameAr: 'كاميرا احترافية', nameEn: 'Pro Camera', url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80' },
];

export default function AdminPanel({
  products,
  orders = [],
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetToDefaults,
  onDeleteOrder,
  onUpdateOrderStatus,
  lang
}: AdminPanelProps) {
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const t = translations[lang];
  
  // Form State
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('electronics');
  const [imageUrl, setImageUrl] = useState('');
  
  const [uploading, setUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Stats calculation
  const totalItems = products.length;
  const avgPrice = totalItems > 0 ? Math.round(products.reduce((acc, p) => acc + p.price, 0) / totalItems) : 0;
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImageUrl(reader.result as string);
      setUploading(false);
    };
    reader.onerror = () => {
      const errAlert = lang === 'ar'
        ? 'خطأ أثناء قراءة الملف، يرجى المحاولة مجدداً.'
        : 'Error reading file, please try again.';
      alert(errAlert);
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleResetForm = () => {
    setTitle('');
    setPrice('');
    setDescription('');
    setCategory('electronics');
    setImageUrl('');
    setEditingProduct(null);
  };

  const handleEditInit = (product: Product) => {
    setEditingProduct(product);
    setTitle(product.title);
    setPrice(product.price);
    setDescription(product.description);
    setCategory(product.category as Category);
    setImageUrl(product.image);
    
    // Scroll smoothly to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !price || !description.trim()) {
      const validationAlert = lang === 'ar'
        ? 'الرجاء ملء جميع الحقول المطلوبة (الاسم، السعر، الوصف).'
        : 'Please fill in all required fields (Name, Price, Description).';
      alert(validationAlert);
      return;
    }

    const finalImage = imageUrl.trim() || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80';

    if (editingProduct) {
      // Update existing
      onUpdateProduct(editingProduct.id, {
        title,
        price: Number(price),
        description,
        category,
        image: finalImage
      });
      const updateSuccess = lang === 'ar'
        ? 'تم تعديل المنتج بنجاح وتحديثه في المتجر!'
        : 'Product edited and updated in store successfully!';
      setSuccessMsg(updateSuccess);
    } else {
      // Create new
      onAddProduct({
        title,
        price: Number(price),
        description,
        category,
        image: finalImage
      });
      const addSuccess = lang === 'ar'
        ? 'تمت إضافة المنتج الجديد بنجاح إلى كتالوج المتجر!'
        : 'New product added to catalog successfully!';
      setSuccessMsg(addSuccess);
    }

    handleResetForm();
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Mock-up temporary product object for live preview card
  const previewProduct: Product = {
    id: editingProduct?.id || 'preview-id',
    title: title || (lang === 'ar' ? 'اسم المنتج التجريبي يظهر هنا' : 'Sample Product Title'),
    description: description || (lang === 'ar' ? 'وصف المنتج يظهر هنا بالتفصيل لجذب العميل للشراء المباشر وعبر السلة.' : 'Product description will appear here in detail to attract customers.'),
    price: Number(price) || 0,
    image: imageUrl || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
    category: category,
    createdAt: Date.now()
  };

  return (
    <div className={`space-y-8 pb-16 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
      
      {/* Admin Title Banner */}
      <section className={`flex flex-col gap-4 justify-between border-b border-zinc-900 pb-6 sm:items-center ${
        lang === 'ar' ? 'sm:flex-row-reverse' : 'sm:flex-row'
      }`}>
        <div>
          <h1 className="text-2xl font-black text-white sm:text-3xl">
            {lang === 'ar' ? 'لوحة تحكم المشرف (الآدمن)' : 'Admin Control Panel'}
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            {lang === 'ar'
              ? 'أضف منتجات جديدة، عدل الأسعار والصور، أو امسح المنتجات الحالية من قاعدة البيانات المحلية.'
              : 'Add new products, modify prices and images, or remove current products from local storage catalog.'}
          </p>
        </div>
        
        <div className={`flex gap-2 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
          <button
            onClick={() => {
              const confirmMsg = lang === 'ar'
                ? 'هل ترغب حقاً في استعادة المنتجات الافتراضية الفاخرة؟ سيؤدي ذلك لمسح التعديلات الحالية.'
                : 'Do you really want to restore default luxury products? This will overwrite your current changes.';
              if (confirm(confirmMsg)) {
                onResetToDefaults();
                handleResetForm();
                const resetMsg = lang === 'ar'
                  ? 'تمت إعادة تعيين المنتجات الافتراضية للكتالوج بنجاح!'
                  : 'Default products catalog restored successfully!';
                setSuccessMsg(resetMsg);
                setTimeout(() => setSuccessMsg(''), 3000);
              }
            }}
            className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-xs font-bold text-zinc-300 hover:bg-zinc-900 hover:text-white transition-all active:scale-95 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            {lang === 'ar' ? 'استعادة المنتجات الافتراضية' : 'Restore Default Catalog'}
          </button>
        </div>
      </section>

      {/* Success Notification */}
      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-emerald-400 text-xs font-bold shadow-[0_0_15px_rgba(16,185,129,0.1)] ${
              lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <CheckCircle className="h-5 w-5 shrink-0" />
            <span>{successMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Summary Bento Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-zinc-900 bg-[#111111] p-5 flex flex-col justify-between h-32">
          <div className={`flex items-center justify-between ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{t.totalProducts}</span>
            <Package className="h-5 w-5 text-[#25D366]" />
          </div>
          <span className="font-sans text-3xl font-black text-white">{totalItems}</span>
        </div>
        
        <div className="rounded-3xl border border-zinc-900 bg-[#111111] p-5 flex flex-col justify-between h-32">
          <div className={`flex items-center justify-between ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{t.avgPrice}</span>
            <Settings className="h-5 w-5 text-[#25D366]" />
          </div>
          <span className="font-sans text-3xl font-black text-[#25D366]">
            {lang === 'ar' ? avgPrice.toLocaleString('ar-EG') : avgPrice.toLocaleString('en-US')}{' '}
            <span className="text-xs text-zinc-500">{t.currency}</span>
          </span>
        </div>

        <div className="rounded-3xl border border-zinc-900 bg-[#111111] p-5 flex flex-col justify-between h-32">
          <div className={`flex items-center justify-between ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{t.totalOrders}</span>
            <ShoppingBag className="h-5 w-5 text-yellow-500" />
          </div>
          <span className="font-sans text-3xl font-black text-white">{totalOrders}</span>
        </div>

        <div className="rounded-3xl border border-zinc-900 bg-[#111111] p-5 flex flex-col justify-between h-32">
          <div className={`flex items-center justify-between ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{t.pendingOrders}</span>
            <Clock className="h-5 w-5 text-amber-500 animate-pulse" />
          </div>
          <span className="font-sans text-3xl font-black text-amber-500">{pendingOrders}</span>
        </div>
      </section>

      {/* Main Admin Form & Live Preview Side-by-side */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        
        {/* Form Container */}
        <div className="lg:col-span-2 rounded-3xl border border-zinc-900 bg-[#111111] p-6 space-y-6">
          <h2 className={`text-lg font-bold text-white flex items-center gap-2 ${
            lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
          }`}>
            <Plus className="h-5 w-5 text-[#25D366]" />
            {editingProduct ? t.editCurrentProduct : t.addNewProduct}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Title */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-400">
                {t.productTitleLabel} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder={t.productTitlePlaceholder}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full rounded-xl border border-zinc-900 bg-black py-2.5 px-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-[#25D366]/50 ${
                  lang === 'ar' ? 'text-right' : 'text-left'
                }`}
              />
            </div>

            {/* Price & Category */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Category */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-400">
                  {t.categoryLabel} <span className="text-red-500">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className={`w-full rounded-xl border border-zinc-900 bg-black py-2.5 px-3 text-sm text-zinc-100 outline-none focus:border-[#25D366]/50 ${
                    lang === 'ar' ? 'text-right' : 'text-left'
                  }`}
                >
                  {CATEGORIES_LIST.filter(c => c.id !== 'all').map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {t.categories[cat.id as Category] || cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-400">
                  {t.priceLabel} <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder={t.pricePlaceholder}
                  value={price}
                  onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
                  className={`w-full rounded-xl border border-zinc-900 bg-black py-2.5 px-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-[#25D366]/50 font-sans ${
                    lang === 'ar' ? 'text-right' : 'text-left'
                  }`}
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-zinc-400">
                {t.descLabel} <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows={4}
                placeholder={t.descPlaceholder}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`w-full rounded-xl border border-zinc-900 bg-black py-2.5 px-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-[#25D366]/50 leading-relaxed ${
                  lang === 'ar' ? 'text-right' : 'text-left'
                }`}
              />
            </div>

            {/* Image Selector & Upload Options */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-zinc-400">{t.imageLabel}</label>
              
              {/* Preset Image Library Selection */}
              <div className="space-y-1">
                <span className="text-[10px] text-zinc-500 block">{t.presetImagesLabel}</span>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {PRESET_IMAGES.map((img, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setImageUrl(img.url)}
                      className={`relative aspect-square overflow-hidden rounded-lg border-2 bg-zinc-900 cursor-pointer ${
                        imageUrl === img.url ? 'border-[#25D366] scale-95 shadow-[0_0_10px_rgba(37,211,102,0.3)]' : 'border-transparent hover:border-zinc-700'
                      }`}
                    >
                      <img src={img.url} alt="" className="h-full w-full object-cover" />
                      <div className="absolute inset-x-0 bottom-0 bg-black/70 py-0.5 text-center text-[8px] text-zinc-300">
                        {lang === 'ar' ? img.nameAr : img.nameEn}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Upload File + Custom URL Link */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2">
                {/* Drag-and-drop / Upload Local image */}
                <div className="flex flex-col justify-center items-center border border-dashed border-zinc-900 rounded-xl bg-black/40 p-4 text-center hover:bg-black hover:border-zinc-700 transition-all cursor-pointer relative">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <Upload className="h-5 w-5 text-zinc-500 mb-1" />
                  <span className="text-xs text-zinc-300 font-bold">{t.uploadLocalLabel}</span>
                  <span className="text-[9px] text-zinc-500 mt-0.5">
                    {lang === 'ar' ? 'سيتم تحويلها وحفظها تلقائياً' : 'Will be converted and saved automatically'}
                  </span>
                </div>

                {/* Direct Image URL Paste */}
                <div className="space-y-1 flex flex-col justify-center">
                  <span className="text-[10px] text-zinc-500 block">
                    {lang === 'ar' ? 'أو الصق رابط صورة خارجي (URL):' : 'Or paste direct image link (URL):'}
                  </span>
                  <div className="relative">
                    <input
                      type="url"
                      placeholder="https://example.com/image.jpg"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="w-full rounded-xl border border-zinc-900 bg-black py-2.5 pr-8 pl-3 text-xs text-zinc-100 placeholder-zinc-700 outline-none focus:border-[#25D366]/50 text-left font-sans"
                    />
                    <Image className="absolute top-3 right-2.5 h-4 w-4 text-zinc-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className={`flex items-center gap-2 pt-4 ${lang === 'ar' ? 'justify-start' : 'justify-end'}`}>
              <button
                type="submit"
                disabled={uploading}
                className="flex rounded-xl bg-[#25D366] px-6 py-2.5 text-sm font-bold text-black transition-all hover:bg-[#20ba5a] active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
              >
                {uploading 
                  ? t.uploading 
                  : (editingProduct 
                      ? (lang === 'ar' ? 'تعديل وتحديث المنتج' : 'Update Product') 
                      : (lang === 'ar' ? 'إضافة المنتج للمتجر' : 'Add Product to Store'))}
              </button>
              
              <button
                type="button"
                onClick={handleResetForm}
                className="rounded-xl border border-zinc-800 bg-[#111111] px-4 py-2.5 text-sm font-bold text-zinc-400 hover:bg-zinc-900 hover:text-white transition-all cursor-pointer"
              >
                {lang === 'ar' ? 'إلغاء وتصفير' : 'Cancel & Reset'}
              </button>
            </div>

          </form>
        </div>

        {/* Live Preview Container */}
        <div className="flex flex-col gap-3">
          <div className={`flex items-center gap-2 text-xs font-bold text-zinc-400 ${
            lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
          }`}>
            <Eye className="h-4 w-4 text-yellow-400" />
            <span>
              {lang === 'ar' ? 'معاينة حية للمنتج أثناء الكتابة' : 'Live preview while typing'}
            </span>
          </div>
          
          <div className="pointer-events-none opacity-85 scale-[0.98] border border-dashed border-zinc-900 rounded-3xl p-2 bg-[#111111]/25">
            <ProductCard product={previewProduct} lang={lang} />
          </div>
        </div>

      </section>

      {/* Incoming Orders Section */}
      <section className="rounded-3xl border border-zinc-900 bg-[#111111] p-6 space-y-4">
        <h2 className={`text-lg font-bold text-white flex items-center gap-2 ${
          lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
        }`}>
          <ShoppingBag className="h-5 w-5 text-yellow-500" />
          <span>
            {lang === 'ar' 
              ? `الطلبات الواردة من العملاء (${orders.length})` 
              : `Incoming Orders (${orders.length})`}
          </span>
        </h2>

        {orders.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {orders.map((order) => (
              <div 
                key={order.id} 
                className="rounded-2xl border border-zinc-900 bg-black/40 p-5 space-y-4 relative overflow-hidden"
              >
                {/* Order Header / Status */}
                <div className={`flex flex-wrap items-center justify-between gap-3 border-b border-zinc-900/60 pb-3 ${
                  lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
                }`}>
                  <div className={`flex items-center gap-2 ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="text-xs text-zinc-500">{lang === 'ar' ? 'رقم الطلب:' : 'Order ID:'}</span>
                    <span className="font-sans font-bold text-white bg-zinc-900 px-2 py-0.5 rounded-md text-xs">
                      #{order.id}
                    </span>
                  </div>
                  
                  <div className={`flex items-center gap-3 ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="text-xs font-semibold text-zinc-400">{lang === 'ar' ? 'حالة الطلب:' : 'Status:'}</span>
                    {order.status === 'pending' && (
                      <span className={`rounded-full bg-amber-500/10 border border-amber-500/20 px-3 py-1 text-xs font-bold text-amber-500 flex items-center gap-1.5 ${
                        lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
                      }`}>
                        <Clock className="h-3.5 w-3.5" />
                        {lang === 'ar' ? 'قيد الانتظار' : 'Pending'}
                      </span>
                    )}
                    {order.status === 'completed' && (
                      <span className={`rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-500 flex items-center gap-1.5 ${
                        lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
                      }`}>
                        <Check className="h-3.5 w-3.5" />
                        {lang === 'ar' ? 'تم التسليم' : 'Completed'}
                      </span>
                    )}
                    {order.status === 'cancelled' && (
                      <span className={`rounded-full bg-red-500/10 border border-red-500/20 px-3 py-1 text-xs font-bold text-red-500 flex items-center gap-1.5 ${
                        lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
                      }`}>
                        <XCircle className="h-3.5 w-3.5" />
                        {lang === 'ar' ? 'ملغي' : 'Cancelled'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Customer Details Bento blocks */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="rounded-xl border border-zinc-900/60 bg-black/20 p-3 space-y-1">
                    <span className={`text-[10px] text-zinc-500 font-bold block flex items-center gap-1 ${
                      lang === 'ar' ? 'justify-end flex-row-reverse' : 'justify-start flex-row'
                    }`}>
                      <User className="h-3 w-3" /> {t.customerName}
                    </span>
                    <span className="text-sm text-zinc-100 font-bold">{order.customerName || (lang === 'ar' ? 'مجهول' : 'Unknown')}</span>
                  </div>

                  <div className="rounded-xl border border-[#25D366]/20 bg-[#25D366]/5 p-3 space-y-1">
                    <span className={`text-[10px] text-[#25D366] font-bold block flex items-center gap-1 ${
                      lang === 'ar' ? 'justify-end flex-row-reverse' : 'justify-start flex-row'
                    }`}>
                      <Phone className="h-3 w-3" /> {t.customerPhone}
                    </span>
                    <span className="text-sm text-[#25D366] font-mono font-bold select-all leading-none">
                      {order.customerPhone || '—'}
                    </span>
                  </div>

                  <div className="rounded-xl border border-zinc-900/60 bg-black/20 p-3 space-y-1">
                    <span className={`text-[10px] text-zinc-500 font-bold block flex items-center gap-1 ${
                      lang === 'ar' ? 'justify-end flex-row-reverse' : 'justify-start flex-row'
                    }`}>
                      <MapPin className="h-3 w-3" /> {t.customerAddress}
                    </span>
                    <span className="text-sm text-zinc-300 font-medium line-clamp-1">
                      {order.customerAddress || '—'}
                    </span>
                  </div>
                </div>

                {/* Ordered Items List */}
                <div className="border border-zinc-900 rounded-xl bg-black/20 p-3 space-y-2">
                  <span className={`text-[10px] text-zinc-500 font-bold block ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                    {lang === 'ar' ? 'المنتجات المطلوبة:' : 'Requested Products:'}
                  </span>
                  <div className="divide-y divide-zinc-900/40">
                    {order.items.map((item, idx) => (
                      <div key={idx} className={`flex items-center justify-between py-2 text-xs ${
                        lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
                      }`}>
                        <div className={`flex items-center gap-2 ${lang === 'ar' ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}>
                          <img 
                            src={item.product.image} 
                            alt="" 
                            className="h-8 w-8 rounded-lg object-cover bg-zinc-950 border border-zinc-900" 
                          />
                          <div>
                            <span className="font-bold text-zinc-100 block">{item.product.title}</span>
                            <span className="text-zinc-500 text-[10px] block font-sans">
                              {lang === 'ar' ? item.product.price.toLocaleString('ar-EG') : item.product.price.toLocaleString('en-US')} {t.currency} × {item.quantity}
                            </span>
                          </div>
                        </div>
                        <span className="font-sans font-bold text-[#25D366]">
                          {lang === 'ar' 
                            ? `${(item.product.price * item.quantity).toLocaleString('ar-EG')} ج.م` 
                            : `${(item.product.price * item.quantity).toLocaleString('en-US')} EGP`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total Price and Action Buttons */}
                <div className={`flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-zinc-900/40 ${
                  lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
                }`}>
                  <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                    <span className="text-xs text-zinc-500 font-medium block">
                      {lang === 'ar' ? 'إجمالي قيمة الفاتورة' : 'Invoice Total Price'}
                    </span>
                    <span className="font-sans text-xl font-black text-[#25D366]">
                      {lang === 'ar' ? order.totalPrice.toLocaleString('ar-EG') : order.totalPrice.toLocaleString('en-US')}{' '}
                      <span className="text-xs font-bold text-zinc-400">{t.currency}</span>
                    </span>
                  </div>

                  <div className="flex gap-2">
                    {order.status === 'pending' && (
                      <>
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, 'completed')}
                          className="rounded-xl bg-[#25D366] text-black px-3 py-2 text-xs font-bold hover:bg-[#20ba5a] active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                        >
                          <Check className="h-4 w-4" />
                          {lang === 'ar' ? 'توصيل الطلب' : 'Complete Delivery'}
                        </button>
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, 'cancelled')}
                          className="rounded-xl border border-zinc-800 bg-zinc-900 text-red-400 px-3 py-2 text-xs font-bold hover:bg-zinc-800 active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                        >
                          <XCircle className="h-4 w-4" />
                          {lang === 'ar' ? 'إلغاء الطلب' : 'Cancel Order'}
                        </button>
                      </>
                    )}
                    
                    <button
                      onClick={() => {
                        const confirmMsg = lang === 'ar'
                          ? 'هل أنت متأكد من حذف هذا الطلب نهائياً من الأرشيف؟'
                          : 'Are you sure you want to delete this order permanently from archive?';
                        if (confirm(confirmMsg)) {
                          onDeleteOrder(order.id);
                        }
                      }}
                      className="rounded-xl border border-red-950 bg-red-950/20 text-red-500 p-2 text-xs font-bold hover:bg-red-900 hover:text-white active:scale-95 transition-all cursor-pointer"
                      title={lang === 'ar' ? 'حذف الطلب نهائياً' : 'Delete Order'}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Order Date */}
                <div className={`absolute top-2 text-[10px] text-zinc-600 font-sans ${
                  lang === 'ar' ? 'left-4' : 'right-4'
                }`}>
                  {new Date(order.createdAt).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US', { hour12: true })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 border border-dashed border-zinc-900 rounded-2xl bg-black/10">
            <ShoppingBag className="h-10 w-10 text-zinc-700 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-zinc-400 mb-1">
              {lang === 'ar' ? 'لا توجد طلبات واردة حالياً' : 'No incoming orders yet'}
            </h3>
            <p className="text-xs text-zinc-500 max-w-xs mx-auto leading-relaxed">
              {lang === 'ar'
                ? 'بمجرد قيام أي عميل بطلب المنتجات من المتجر وتعبئة تفاصيله، ستظهر الطلبات الفاتورة هنا مباشرةً.'
                : 'Once a customer completes an order and fills their delivery info, orders will appear right here.'}
            </p>
          </div>
        )}
      </section>

      {/* List of current products to Edit or Delete */}
      <section className="rounded-3xl border border-zinc-900 bg-[#111111] p-6 space-y-4">
        <h2 className={`text-lg font-bold text-white flex items-center gap-2 ${
          lang === 'ar' ? 'flex-row-reverse' : 'flex-row'
        }`}>
          <AlertCircle className="h-5 w-5 text-yellow-400" />
          <span>
            {lang === 'ar'
              ? `قائمة المنتجات الحالية في الكتالوج (${products.length})`
              : `Current Products in Catalog (${products.length})`}
          </span>
        </h2>

        {products.length > 0 ? (
          <div className="overflow-x-auto rounded-xl border border-zinc-900">
            <table className={`w-full border-collapse text-sm ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <thead className="bg-black/60 text-zinc-400 text-xs border-b border-zinc-900">
                <tr className={lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}>
                  {lang === 'ar' ? (
                    <>
                      <th className="py-3 px-4 font-bold text-left">إجراءات التحكم</th>
                      <th className="py-3 px-4 font-bold">السعر</th>
                      <th className="py-3 px-4 font-bold">التصنيف</th>
                      <th className="py-3 px-4 font-bold">اسم المنتج</th>
                      <th className="py-3 px-4 font-bold w-16">الصورة</th>
                    </>
                  ) : (
                    <>
                      <th className="py-3 px-4 font-bold w-16">Image</th>
                      <th className="py-3 px-4 font-bold">Product Name</th>
                      <th className="py-3 px-4 font-bold">Category</th>
                      <th className="py-3 px-4 font-bold">Price</th>
                      <th className="py-3 px-4 font-bold text-right">Actions</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-zinc-900/40 transition-colors">
                    {lang === 'ar' ? (
                      <>
                        {/* Actions */}
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditInit(p)}
                              className="rounded-lg border border-zinc-800 bg-zinc-900/60 py-1 px-2 text-xs font-bold text-yellow-400 hover:bg-zinc-800 hover:text-yellow-300 cursor-pointer"
                            >
                              تعديل
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`هل أنت متأكد من حذف المنتج: ${p.title}؟`)) {
                                  onDeleteProduct(p.id);
                                }
                              }}
                              className="rounded-lg border border-red-950 bg-red-950/20 py-1 px-2 text-xs font-bold text-red-400 hover:bg-red-900 hover:text-white cursor-pointer"
                            >
                              حذف
                            </button>
                          </div>
                        </td>
                        {/* Price */}
                        <td className="py-3 px-4 font-sans font-bold text-[#25D366]">
                          {p.price.toLocaleString('ar-EG')} ج.م
                        </td>
                        {/* Category */}
                        <td className="py-3 px-4 text-xs text-zinc-400 font-bold">
                          {t.categories[p.category as Category] || CATEGORIES_LIST.find(c => c.id === p.category)?.name || 'عام'}
                        </td>
                        {/* Title */}
                        <td className="py-3 px-4 font-semibold text-white max-w-[200px] truncate">
                          {p.title}
                        </td>
                        {/* Image thumb */}
                        <td className="py-3 px-4">
                          <div className="h-10 w-10 overflow-hidden rounded-lg bg-zinc-900 border border-zinc-800">
                            <img src={p.image} alt="" className="h-full w-full object-cover" />
                          </div>
                        </td>
                      </>
                    ) : (
                      <>
                        {/* Image thumb */}
                        <td className="py-3 px-4">
                          <div className="h-10 w-10 overflow-hidden rounded-lg bg-zinc-900 border border-zinc-800">
                            <img src={p.image} alt="" className="h-full w-full object-cover" />
                          </div>
                        </td>
                        {/* Title */}
                        <td className="py-3 px-4 font-semibold text-white max-w-[200px] truncate">
                          {p.title}
                        </td>
                        {/* Category */}
                        <td className="py-3 px-4 text-xs text-zinc-400 font-bold">
                          {t.categories[p.category as Category] || CATEGORIES_LIST.find(c => c.id === p.category)?.name || 'General'}
                        </td>
                        {/* Price */}
                        <td className="py-3 px-4 font-sans font-bold text-[#25D366]">
                          {p.price.toLocaleString('en-US')} EGP
                        </td>
                        {/* Actions */}
                        <td className="py-3 px-4 text-right">
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => handleEditInit(p)}
                              className="rounded-lg border border-zinc-800 bg-zinc-900/60 py-1 px-2 text-xs font-bold text-yellow-400 hover:bg-zinc-800 hover:text-yellow-300 cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete product: ${p.title}?`)) {
                                  onDeleteProduct(p.id);
                                }
                              }}
                              className="rounded-lg border border-red-950 bg-red-950/20 py-1 px-2 text-xs font-bold text-red-400 hover:bg-red-900 hover:text-white cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-zinc-500 text-xs">
            {lang === 'ar'
              ? 'لا توجد منتجات حالية بالمتجر. انقر على "استعادة المنتجات الافتراضية" لإعادة تعبئة البيانات فوراً.'
              : 'No products in catalog. Click "Restore Default Catalog" to load initial products.'}
          </div>
        )}
      </section>

    </div>
  );
}
