import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Storefront from './components/Storefront';
import CartDrawer from './components/CartDrawer';
import AdminPanel from './components/AdminPanel';
import { Product, CartItem, Order } from './types';
import { INITIAL_PRODUCTS } from './data';
import { Language, translations } from './translations';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const savedLang = localStorage.getItem('luxury_store_lang');
    return (savedLang === 'en' || savedLang === 'ar') ? savedLang : 'ar';
  });
  const [activeTab, setActiveTab] = useState<'store' | 'admin'>('store');
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load products, cart and orders from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('luxury_store_products');
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (e) {
        setProducts(INITIAL_PRODUCTS);
      }
    } else {
      setProducts(INITIAL_PRODUCTS);
    }

    const savedCart = localStorage.getItem('luxury_store_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        setCartItems([]);
      }
    }

    const savedOrders = localStorage.getItem('luxury_store_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        setOrders([]);
      }
    }
  }, []);

  // Sync products to localStorage
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('luxury_store_products', JSON.stringify(products));
    }
  }, [products]);

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem('luxury_store_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Sync orders to localStorage
  useEffect(() => {
    localStorage.setItem('luxury_store_orders', JSON.stringify(orders));
  }, [orders]);

  // Cart Management Functions
  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { product, quantity: 1 }];
    });
    
    // Open cart drawer so customer gets instant feedback
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Product Catalog Management Functions (Admin Actions)
  const handleAddProduct = (newProductData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...newProductData,
      id: `prod-${Date.now()}`,
      createdAt: Date.now()
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
    
    // Also update this product inside the shopping cart if it is present
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.product.id === id
          ? { ...item, product: { ...item.product, ...updatedFields } }
          : item
      )
    );
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    // Remove from cart if it was deleted from the store
    handleRemoveItem(id);
  };

  const handleResetToDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
    localStorage.setItem('luxury_store_products', JSON.stringify(INITIAL_PRODUCTS));
  };

  const handleCreateOrder = (items: CartItem[], customerName: string, customerPhone: string, customerAddress: string) => {
    const newOrder = {
      id: `ord-${Date.now().toString().slice(-6)}`,
      items: [...items],
      totalPrice: items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0),
      customerName,
      customerPhone,
      customerAddress,
      status: 'pending' as const,
      createdAt: Date.now()
    };
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  const handleUpdateOrderStatus = (orderId: string, status: 'pending' | 'completed' | 'cancelled') => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleSetLang = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem('luxury_store_lang', newLang);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div dir={translations[lang].dir} className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-[#25D366]/30 selection:text-[#25D366]">
      
      {/* Dynamic Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        lang={lang}
        onLangChange={handleSetLang}
      />

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {activeTab === 'store' ? (
            <motion.div
              key="storefront"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <Storefront
                products={products}
                onAddToCart={handleAddToCart}
                lang={lang}
              />
            </motion.div>
          ) : (
            <motion.div
              key="adminpanel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <AdminPanel
                products={products}
                orders={orders}
                onAddProduct={handleAddProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
                onResetToDefaults={handleResetToDefaults}
                onDeleteOrder={handleDeleteOrder}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                lang={lang}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Slide-over Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onCreateOrder={handleCreateOrder}
        lang={lang}
      />

      {/* Global Elegant Footer */}
      <footer className="border-t border-zinc-900 bg-black/60 py-8 text-center text-xs text-zinc-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-2">
          <p>
            {lang === 'ar' 
              ? '© 2026 المتجر الفاخر. جميع الحقوق محفوظة.' 
              : '© 2026 Premium Store. All rights reserved.'}
          </p>
          <p>
            {lang === 'ar'
              ? 'تطبيق تصفح سريع مصمم بأسلوب راقٍ مع تواصل مباشر ومزامنة فورية للكتالوج.'
              : 'Fast browsing app elegantly designed with direct communication and instant catalog sync.'}
          </p>
        </div>
      </footer>

    </div>
  );
}
