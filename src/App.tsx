import { useEffect, useMemo, useState } from 'react';
import { INITIAL_ORDERS, PRODUCTS } from './data/products';
import {
  AdminTab,
  AppView,
  Category,
  CustomerTab,
  OrderRecord,
  OrderStatus,
  OwnerTab,
  PaymentConfirmation,
  Product,
  User,
  UserRole,
} from './types';
import { AuthScreen } from './components/AuthScreen';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { CatalogView } from './components/CatalogView';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { PaymentConfirmationView } from './components/PaymentConfirmationView';
import { OrderSuccessView } from './components/OrderSuccessView';
import { CustomerOrdersView } from './components/CustomerOrdersView';
import { AccountRoleView } from './components/AccountRoleView';
import { ProductManagementView } from './components/ProductManagementView';
import { OrderManagementView } from './components/OrderManagementView';
import { OwnerOverviewView } from './components/OwnerOverviewView';
import { BrandMark } from './components/BrandMark';

const STORAGE_KEYS = {
  user: 'selene_closet_user_v2',
  products: 'selene_closet_products_v2',
  orders: 'selene_closet_orders_v2',
  wishlist: 'selene_closet_wishlist_v2',
  cart: 'selene_closet_cart_v2',
};

const DEFAULT_TAB_BY_ROLE: Record<UserRole, string> = {
  owner: 'overview',
  admin: 'products',
  customer: 'home',
};

export default function App() {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.user);
      return saved ? (JSON.parse(saved) as User) : null;
    } catch {
      return null;
    }
  });

  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.products);
      return saved ? (JSON.parse(saved) as Product[]) : PRODUCTS;
    } catch {
      return PRODUCTS;
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.orders);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [view, setView] = useState<AppView>(() => (user ? 'main' : 'auth'));
  const [activeTab, setActiveTab] = useState<string>(() =>
    user ? DEFAULT_TAB_BY_ROLE[user.role] : 'home'
  );
  const [selectedCategory, setSelectedCategory] = useState<Category>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.wishlist);
      return saved ? (JSON.parse(saved) as string[]) : ['sln-001', 'sln-003'];
    } catch {
      return ['sln-001', 'sln-003'];
    }
  });

  const [cartIds, setCartIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.cart);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [pendingPaymentOrder, setPendingPaymentOrder] = useState<OrderRecord | null>(null);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEYS.user);
    } catch {
      // Ignore storage error
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // Ignore storage error
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage error
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage error
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartIds));
    } catch {
      // Ignore storage error
    }
  }, [cartIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setActiveTab(DEFAULT_TAB_BY_ROLE[loggedInUser.role]);
    setView('main');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchRole = (targetUser: User) => {
    setUser(targetUser);
    setActiveTab(DEFAULT_TAB_BY_ROLE[targetUser.role]);
    setView('main');
    setIsCartOpen(false);
    setSelectedProduct(null);
    showToast(
      `Beralih ke mode ${
        targetUser.role === 'owner'
          ? 'Owner'
          : targetUser.role === 'admin'
            ? 'Admin'
            : 'Pengguna'
      }.`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
    setView('auth');
    setIsCartOpen(false);
    setSelectedProduct(null);
  };

  const handleSelectTab = (tab: string) => {
    setActiveTab(tab);
    setView('main');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Dihapus dari Wishlist.' : 'Disimpan ke Wishlist.');
      return next;
    });
  };

  const handleAddToCart = (product: Product) => {
    if (product.status === 'Terjual') return;
    setCartIds((prev) => (prev.includes(product.id) ? prev : [...prev, product.id]));
    showToast(`"${product.name}" ditambahkan ke keranjang.`);
  };

  const handleBuyNow = (product: Product) => {
    if (product.status === 'Terjual') return;
    setCartIds((prev) => (prev.includes(product.id) ? prev : [...prev, product.id]));
    setSelectedProduct(null);
    setIsCartOpen(false);
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartIds((prev) => prev.filter((id) => id !== productId));
  };

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateOrderForPayment = (newOrder: OrderRecord) => {
    const purchasedIds = new Set(newOrder.items.map((i) => i.id));
    setOrders((prev) => [newOrder, ...prev]);
    setProducts((prev) =>
      prev.map((p) => (purchasedIds.has(p.id) ? { ...p, status: 'Terjual' } : p))
    );
    setCartIds([]);
    setPendingPaymentOrder(newOrder);
    setView('payment-confirm');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitPaymentConfirmation = (
    orderNumber: string,
    confirmation: PaymentConfirmation
  ) => {
    let updatedOrder: OrderRecord | null = null;
    setOrders((prev) =>
      prev.map((order) => {
        if (order.orderNumber !== orderNumber) return order;
        updatedOrder = {
          ...order,
          status: 'Menunggu Verifikasi',
          paymentConfirmation: confirmation,
        };
        return updatedOrder;
      })
    );

    if (updatedOrder) {
      setLastOrder(updatedOrder);
    } else if (pendingPaymentOrder) {
      setLastOrder({
        ...pendingPaymentOrder,
        status: 'Menunggu Verifikasi',
        paymentConfirmation: confirmation,
      });
    }
    setPendingPaymentOrder(null);
    setView('success');
    showToast('Konfirmasi pembayaran berhasil dikirim.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePayLater = () => {
    setPendingPaymentOrder(null);
    setActiveTab('orders');
    setView('main');
    showToast('Pesanan disimpan. Kamu bisa konfirmasi pembayaran kapan saja di menu Pesanan.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConfirmPaymentFromOrder = (order: OrderRecord) => {
    setPendingPaymentOrder(order);
    setView('payment-confirm');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnToStore = () => {
    setCartIds([]);
    setSelectedCategory('Semua');
    setSearchQuery('');
    setActiveTab('home');
    setView('main');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Admin & Owner Product Handlers
  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`"${newProduct.name}" ditambahkan ke etalase.`);
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    showToast(`"${updated.name}" berhasil diperbarui.`);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCartIds((prev) => prev.filter((cid) => cid !== id));
    setWishlistIds((prev) => prev.filter((wid) => wid !== id));
    showToast('Produk dihapus dari katalog.');
  };

  const handleUpdateOrderStatus = (orderNumber: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderNumber === orderNumber ? { ...o, status } : o))
    );
    showToast(`Status ${orderNumber} diubah menjadi ${status}.`);
  };

  const cartItems = useMemo(
    () => products.filter((p) => cartIds.includes(p.id) && p.status === 'Tersedia'),
    [products, cartIds]
  );

  const wishlistOnly = user?.role === 'customer' && activeTab === 'wishlist';

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (wishlistOnly && !wishlistIds.includes(product.id)) {
        return false;
      }
      if (!wishlistOnly && selectedCategory !== 'Semua' && product.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q)
      );
    });
  }, [products, selectedCategory, searchQuery, wishlistOnly, wishlistIds]);

  const pendingOrdersCount = useMemo(
    () =>
      orders.filter(
        (o) =>
          o.status === 'Menunggu Pembayaran' ||
          o.status === 'Menunggu Verifikasi' ||
          o.status === 'Dikemas'
      ).length,
    [orders]
  );

  const customerOrders = useMemo(() => {
    if (!user) return [];
    return orders.filter(
      (o) =>
        o.customerEmail === user.email ||
        (user.isDemo && o.customerEmail === 'nadia@selenecloset.id')
    );
  }, [orders, user]);

  if (!user || view === 'auth') {
    return <AuthScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F8] text-[#2B2B2B] pb-16 md:pb-0">
      <Navbar
        user={user}
        currentView={view}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (user.role === 'customer') {
            setActiveTab('home');
            setView('main');
          }
        }}
        wishlistCount={wishlistIds.length}
        cartCount={cartItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        onSwitchRole={handleSwitchRole}
        onLogout={handleLogout}
      />

      <div className="flex-1">
        {view === 'main' && user.role === 'customer' && (
          <>
            {(activeTab as CustomerTab) === 'home' || (activeTab as CustomerTab) === 'wishlist' ? (
              <CatalogView
                products={filteredProducts}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                wishlistOnly={wishlistOnly}
                onClearWishlistFilter={() => setActiveTab('home')}
                wishlistIds={wishlistIds}
                cartIds={cartIds}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onOpenCart={() => setIsCartOpen(true)}
                onSelectProduct={setSelectedProduct}
              />
            ) : (activeTab as CustomerTab) === 'orders' ? (
              <CustomerOrdersView
                orders={customerOrders}
                onExploreCatalog={() => handleSelectTab('home')}
                onConfirmPayment={handleOpenConfirmPaymentFromOrder}
              />
            ) : (
              <AccountRoleView
                user={user}
                onSwitchRole={handleSwitchRole}
                onLogout={handleLogout}
              />
            )}
          </>
        )}

        {view === 'main' && user.role === 'admin' && (
          <>
            {(activeTab as AdminTab) === 'products' && (
              <ProductManagementView
                products={products}
                onAddProduct={handleAddProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
              />
            )}
            {(activeTab as AdminTab) === 'orders' && (
              <OrderManagementView
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
              />
            )}
            {(activeTab as AdminTab) === 'preview' && (
              <CatalogView
                products={filteredProducts}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                wishlistOnly={false}
                onClearWishlistFilter={() => {}}
                wishlistIds={[]}
                cartIds={[]}
                readOnly
                onToggleWishlist={() => {}}
                onAddToCart={() => {}}
                onOpenCart={() => {}}
                onSelectProduct={setSelectedProduct}
              />
            )}
            {(activeTab as AdminTab) === 'account' && (
              <AccountRoleView
                user={user}
                onSwitchRole={handleSwitchRole}
                onLogout={handleLogout}
              />
            )}
          </>
        )}

        {view === 'main' && user.role === 'owner' && (
          <>
            {(activeTab as OwnerTab) === 'overview' && (
              <OwnerOverviewView
                products={products}
                orders={orders}
                onNavigateTab={(tab) => handleSelectTab(tab)}
              />
            )}
            {(activeTab as OwnerTab) === 'products' && (
              <ProductManagementView
                products={products}
                onAddProduct={handleAddProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
              />
            )}
            {(activeTab as OwnerTab) === 'orders' && (
              <OrderManagementView
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
              />
            )}
            {(activeTab as OwnerTab) === 'account' && (
              <AccountRoleView
                user={user}
                onSwitchRole={handleSwitchRole}
                onLogout={handleLogout}
              />
            )}
          </>
        )}

        {view === 'checkout' && (
          <CheckoutView
            user={user}
            items={cartItems}
            onBackToCatalog={() => setView('main')}
            onCompleteOrder={handleCreateOrderForPayment}
          />
        )}

        {view === 'payment-confirm' && pendingPaymentOrder && (
          <PaymentConfirmationView
            order={pendingPaymentOrder}
            onBack={() => {
              setActiveTab('orders');
              setView('main');
            }}
            onSubmitConfirmation={handleSubmitPaymentConfirmation}
            onPayLater={handlePayLater}
            onNotify={showToast}
          />
        )}

        {view === 'success' && lastOrder && (
          <OrderSuccessView
            order={lastOrder}
            onReturnToStore={handleReturnToStore}
          />
        )}
      </div>

      {/* Desktop Footer */}
      <footer className="hidden md:block border-t border-[#EADCDC] bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <BrandMark variant="dark" size="sm" showTagline />
          <p className="text-xs text-[#2B2B2B]/60">
            © 2026 Selene Closet. Aplikasi Butik Preloved Pilihan Wanita.
          </p>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation Bar */}
      {view === 'main' && (
        <MobileBottomNav
          role={user.role}
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          wishlistCount={wishlistIds.length}
          pendingOrdersCount={pendingOrdersCount}
        />
      )}

      {/* Product Detail Bottom Sheet / Modal */}
      <ProductModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        isInCart={selectedProduct ? cartIds.includes(selectedProduct.id) : false}
        readOnly={user.role !== 'customer'}
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      {/* Shopping Cart Bottom Sheet / Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveFromCart}
        onProceedCheckout={handleProceedCheckout}
      />

      {/* Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-5 left-4 right-4 md:left-auto md:right-5 z-50 rounded-xl bg-[#6B0F1A] text-white px-4 py-3 text-sm font-medium shadow-lg border border-[#D4AF37]/40 text-center md:text-left"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
