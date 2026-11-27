import React, { useState } from 'react';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { FoodDetailPage } from './pages/FoodDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderSuccessPage } from './pages/OrderSuccessPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { CustomerProfilePage } from './pages/profile/CustomerProfilePage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminForgotPasswordPage } from './pages/admin/AdminForgotPasswordPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminKitchenPage } from './pages/admin/AdminKitchenPage';
import { AdminTablesPage } from './pages/admin/AdminTablesPage';
import { AdminReservationsPage } from './pages/admin/AdminReservationsPage';
import { AdminCustomersPage } from './pages/admin/AdminCustomersPage';
import { AdminLoyaltyPage } from './pages/admin/AdminLoyaltyPage';
import { AdminOffersPage } from './pages/admin/AdminOffersPage';
import { AdminReviewsPage } from './pages/admin/AdminReviewsPage';
import { AdminMenuManagementPage } from './pages/admin/AdminMenuManagementPage';
import { AdminInventoryPage } from './pages/admin/AdminInventoryPage';
import { AdminSuppliersPage } from './pages/admin/AdminSuppliersPage';
import { AdminPurchasesPage } from './pages/admin/AdminPurchasesPage';
import { AdminExpensesPage } from './pages/admin/AdminExpensesPage';
import { CustomerReservationPage } from './pages/CustomerReservationPage';
import { 
  AdminCategoriesView, 
  AdminSettingsView 
} from './pages/admin/AdminSubViews';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { AdminRoute } from './components/auth/AdminRoute';
import { Sparkles, ArrowLeft } from 'lucide-react';

const PhasePlaceholder = ({ title, description, badge = "Coming Soon" }) => (
  <div className="min-h-[70vh] flex items-center justify-center py-20 px-4 bg-ivory-100">
    <div className="max-w-lg w-full text-center p-8 bg-white rounded-3xl border border-ivory-300 shadow-soft-xl space-y-5">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-50 text-terracotta-700 text-xs font-semibold tracking-wider uppercase">
        <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
        <span>{badge}</span>
      </div>
      <h2 className="font-serif font-bold text-3xl text-charcoal-900">{title}</h2>
      <p className="text-sm text-charcoal-600 leading-relaxed">{description}</p>
      <div className="pt-2">
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal-900 hover:bg-charcoal-800 text-ivory-50 text-xs font-semibold uppercase tracking-wider transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Explore Royal Menu</span>
        </Link>
      </div>
    </div>
  </div>
);

export const App = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-ivory-100 selection:bg-terracotta-500 selection:text-ivory-50">
      {/* Hide Customer Navbar on Admin portal */}
      {!isAdminRoute && <Navbar onOpenCart={() => setIsCartOpen(true)} />}

      <div className="flex-1">
        <Routes>
          {/* Phase 1: Customer Homepage */}
          <Route 
            path="/" 
            element={<HomePage isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />} 
          />

          {/* Phase 2: Full Menu Experience */}
          <Route 
            path="/menu" 
            element={<MenuPage />} 
          />

          {/* Phase 2: Dynamic Food Detail & Customization Page */}
          <Route 
            path="/menu/:id" 
            element={<FoodDetailPage />} 
          />

          {/* Phase 3: Dedicated Shopping Cart Page */}
          <Route 
            path="/cart" 
            element={<CartPage />} 
          />

          {/* Phase 3: Checkout Page */}
          <Route 
            path="/checkout" 
            element={<CheckoutPage />} 
          />

          {/* Phase 3: Order Confirmation */}
          <Route 
            path="/order-success/:orderId" 
            element={<OrderSuccessPage />} 
          />

          {/* Phase 3: Interactive Order Tracking */}
          <Route 
            path="/track-order/:orderId" 
            element={<OrderTrackingPage />} 
          />

          {/* Phase 4: Customer Authentication */}
          <Route 
            path="/login" 
            element={<LoginPage />} 
          />
          <Route 
            path="/register" 
            element={<RegisterPage />} 
          />
          <Route 
            path="/forgot-password" 
            element={<ForgotPasswordPage />} 
          />

          {/* Phase 4: Protected Customer Profile Dashboard */}
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <CustomerProfilePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile/rewards" 
            element={
              <ProtectedRoute>
                <CustomerProfilePage initialTab="rewards" />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile/reviews" 
            element={
              <ProtectedRoute>
                <CustomerProfilePage initialTab="reviews" />
              </ProtectedRoute>
            } 
          />

          {/* Phase 4 & 5: Admin Login and Password Recovery */}
          <Route 
            path="/admin/login" 
            element={<AdminLoginPage />} 
          />
          <Route 
            path="/admin/forgot-password" 
            element={<AdminForgotPasswordPage />} 
          />

          {/* Phase 5: Protected Admin Management Console */}
          <Route 
            path="/admin" 
            element={<Navigate to="/admin/dashboard" replace />} 
          />
          <Route 
            path="/admin/dashboard" 
            element={
              <AdminRoute>
                <AdminDashboardPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/orders" 
            element={
              <AdminRoute>
                <AdminOrdersPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/kitchen" 
            element={
              <AdminRoute>
                <AdminKitchenPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/menu" 
            element={
              <AdminRoute>
                <AdminMenuManagementPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/inventory" 
            element={
              <AdminRoute>
                <AdminInventoryPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/suppliers" 
            element={
              <AdminRoute>
                <AdminSuppliersPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/purchases" 
            element={
              <AdminRoute>
                <AdminPurchasesPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/expenses" 
            element={
              <AdminRoute>
                <AdminExpensesPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/categories" 
            element={
              <AdminRoute>
                <AdminCategoriesView />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/tables" 
            element={
              <AdminRoute>
                <AdminTablesPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/reservations" 
            element={
              <AdminRoute>
                <AdminReservationsPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/customers" 
            element={
              <AdminRoute>
                <AdminCustomersPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/loyalty" 
            element={
              <AdminRoute>
                <AdminLoyaltyPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/offers" 
            element={
              <AdminRoute>
                <AdminOffersPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/reviews" 
            element={
              <AdminRoute>
                <AdminReviewsPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/reports" 
            element={
              <AdminRoute>
                <AdminDashboardPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/settings" 
            element={
              <AdminRoute>
                <AdminSettingsView />
              </AdminRoute>
            } 
          />

          {/* General Customer Information Pages */}
          <Route 
            path="/about" 
            element={
              <PhasePlaceholder 
                title="Our Lineage & Philosophy" 
                description="The journey of Nawabi khansamas, 200-year-old brass vessels, and Vedic Bilona ghee." 
              />
            } 
          />

          <Route 
            path="/contact" 
            element={
              <PhasePlaceholder 
                title="Concierge & Catering" 
                description="Connect with our banquet planners for private events, royal weddings, and corporate gatherings." 
              />
            } 
          />

          <Route 
            path="/reservation" 
            element={<CustomerReservationPage />} 
          />
          <Route 
            path="/reservations" 
            element={<CustomerReservationPage />} 
          />

          {/* Fallback */}
          <Route path="*" element={<HomePage isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />} />
        </Routes>
      </div>

      {/* Hide Customer Footer on Admin portal */}
      {!isAdminRoute && <Footer />}

      {/* Global Slide-over Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};
