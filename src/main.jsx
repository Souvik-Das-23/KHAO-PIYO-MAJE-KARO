import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { AuthProvider } from './context/AuthContext';
import { MenuProvider } from './context/MenuContext';
import { InventoryProvider } from './context/InventoryContext';
import { OperationsProvider } from './context/OperationsContext';
import { OrderProvider } from './context/OrderContext';
import { ReservationProvider } from './context/ReservationContext';
import { LoyaltyProvider } from './context/LoyaltyContext';
import { OfferProvider } from './context/OfferContext';
import { ReviewProvider } from './context/ReviewContext';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <MenuProvider>
            <InventoryProvider>
              <OperationsProvider>
                <ReservationProvider>
                  <OrderProvider>
                    <LoyaltyProvider>
                      <OfferProvider>
                        <ReviewProvider>
                          <CartProvider>
                            <ToastProvider>
                              <App />
                            </ToastProvider>
                          </CartProvider>
                        </ReviewProvider>
                      </OfferProvider>
                    </LoyaltyProvider>
                  </OrderProvider>
                </ReservationProvider>
              </OperationsProvider>
            </InventoryProvider>
          </MenuProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
