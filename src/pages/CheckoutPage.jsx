import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Truck, 
  Store, 
  MapPin, 
  Phone, 
  User, 
  Mail, 
  CreditCard, 
  Wallet, 
  Banknote, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { useOffers } from '../context/OfferContext';
import { useLoyalty } from '../context/LoyaltyContext';
import { useToast } from '../context/ToastContext';

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const { recordCouponUsage } = useOffers();
  const { creditPointsForCompletedOrder } = useLoyalty();
  const { 
    cartItems, 
    orderType, 
    setOrderType, 
    subtotal, 
    totalItemCount,
    deliveryFee, 
    taxes, 
    serviceCharge, 
    appliedCoupon, 
    discount, 
    grandTotal, 
    clearCart 
  } = useCart();

  const { addresses, createOrder, addAddress } = useOrders();

  // If cart is empty, redirect to menu
  React.useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/menu');
    }
  }, [cartItems, navigate]);

  // Form State
  const [selectedAddressId, setSelectedAddressId] = useState(addresses[0]?.id || 'custom');
  const [isAddingNewAddr, setIsAddingNewAddr] = useState(false);

  const [formData, setFormData] = useState({
    name: currentUser?.name || 'Maharaja Vikramaditya',
    phone: currentUser?.phone ? currentUser.phone.replace('+91 ', '') : '9811122334',
    email: currentUser?.email || 'vikram@royaldining.com',
    street: addresses[0]?.street || '42 Heritage Lane, Civil Lines',
    landmark: addresses[0]?.landmark || 'Near Royal Clock Tower',
    city: addresses[0]?.city || 'New Delhi',
    pincode: addresses[0]?.pincode || '110054',
    deliveryInstructions: 'Kindly ring the bell once and leave with security.',
    chefNotes: ''
  });

  // Payment method: 'cod' | 'upi' | 'card'
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('vikram@okhdfcbank');
  const [cardDetails, setCardDetails] = useState({
    number: '4532 •••• •••• 8942',
    name: 'VIKRAMADITYA ROY',
    expiry: '08/29',
    cvv: '•••'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle saved address switch
  const handleSelectAddress = (addr) => {
    setSelectedAddressId(addr.id);
    setIsAddingNewAddr(false);
    setFormData(prev => ({
      ...prev,
      street: addr.street,
      landmark: addr.landmark,
      city: addr.city,
      pincode: addr.pincode
    }));
  };

  // Form Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please provide the guest name (min 2 characters).';
    }

    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      newErrors.phone = 'Please provide a valid 10-digit mobile number.';
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (orderType === 'delivery') {
      if (!formData.street.trim() || formData.street.trim().length < 5) {
        newErrors.street = 'Please provide a complete delivery street / building address.';
      }
      const cleanPincode = formData.pincode.replace(/\D/g, '');
      if (!cleanPincode || cleanPincode.length < 6) {
        newErrors.pincode = 'Please enter a valid 6-digit postal code.';
      }
    }

    if (paymentMethod === 'upi' && (!upiId.trim() || !upiId.includes('@'))) {
      newErrors.upiId = 'Please enter a valid demo VPA (e.g. name@bank).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      showToast('Please correct the highlighted fields before placing your order.', 'error');
      return;
    }

    setIsSubmitting(true);

    // Simulate order placement processing
    setTimeout(() => {
      const orderPayload = {
        orderType,
        customer: {
          name: formData.name,
          phone: `+91 ${formData.phone}`,
          email: formData.email
        },
        deliveryAddress: orderType === 'delivery' ? {
          street: formData.street,
          landmark: formData.landmark,
          city: formData.city,
          pincode: formData.pincode,
          instructions: formData.deliveryInstructions
        } : null,
        chefNotes: formData.chefNotes,
        paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'upi' ? `UPI (${upiId})` : 'Card (Demo **** 8942)',
        paymentStatus: paymentMethod === 'cod' ? 'Pay on Delivery' : 'Paid (Simulated Demo)',
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          isVeg: item.isVeg,
          portion: item.portion,
          addons: item.addons,
          customizations: item.customizations,
          instructions: item.instructions
        })),
        pricing: {
          subtotal,
          taxes,
          serviceCharge,
          deliveryFee,
          discount,
          grandTotal
        },
        coupon: appliedCoupon
      };

      const placedOrder = createOrder(orderPayload);
      if (appliedCoupon?.code) {
        recordCouponUsage(appliedCoupon.code, formData.email);
      }
      creditPointsForCompletedOrder(placedOrder);
      clearCart();
      setIsSubmitting(false);
      showToast('Your Royal Order has been accepted by the Palace Kitchen!', 'success');
      navigate(`/order-success/${placedOrder.orderId}`);
    }, 1200);
  };

  return (
    <main className="bg-ivory-100 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center gap-3">
          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-600 hover:text-terracotta-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Dastarkhwan Cart</span>
          </Link>
        </div>

        {/* Header */}
        <div className="pb-8 mb-8 border-b border-ivory-300">
          <div className="inline-flex items-center gap-1.5 text-terracotta-600 text-xs font-semibold uppercase tracking-widest mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Grand Feast Dispatch</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900 tracking-tight">
            Royal Banquet Checkout
          </h1>
        </div>

        <form onSubmit={handlePlaceOrder} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left 7 Columns: Delivery, Customer Info & Payment */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* 1. Dining Mode Selector */}
              <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-4">
                <label className="font-serif font-bold text-base text-charcoal-900 block">
                  1. Select Service Style
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2.5 text-xs font-bold uppercase tracking-wider border transition-all ${
                      orderType === 'delivery'
                        ? 'bg-charcoal-900 border-charcoal-900 text-ivory-50 shadow-soft-sm'
                        : 'bg-ivory-50 border-ivory-300 text-charcoal-600 hover:bg-ivory-100'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span>Royal Carriage Delivery</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderType('takeaway')}
                    className={`py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2.5 text-xs font-bold uppercase tracking-wider border transition-all ${
                      orderType === 'takeaway'
                        ? 'bg-charcoal-900 border-charcoal-900 text-ivory-50 shadow-soft-sm'
                        : 'bg-ivory-50 border-ivory-300 text-charcoal-600 hover:bg-ivory-100'
                    }`}
                  >
                    <Store className="w-4 h-4" />
                    <span>Palace Takeaway Pickup</span>
                  </button>
                </div>
              </div>

              {/* 2. Guest Information */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-sm space-y-5">
                <label className="font-serif font-bold text-base text-charcoal-900 block pb-2 border-b border-ivory-200">
                  2. Patron Contact Details
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-terracotta-500" />
                      Guest Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Maharaja Vikramaditya"
                      className={`w-full px-4 py-2.5 text-xs font-medium bg-ivory-50 border rounded-xl focus:outline-none ${
                        errors.name ? 'border-red-500 bg-red-50/50' : 'border-ivory-300 focus:border-terracotta-500'
                      }`}
                    />
                    {errors.name && <p className="text-[11px] text-red-600 font-medium">{errors.name}</p>}
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-terracotta-500" />
                      Phone Number (For Order OTP) *
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 text-xs font-bold bg-ivory-200 border border-r-0 border-ivory-300 rounded-l-xl text-charcoal-700">
                        +91
                      </span>
                      <input
                        type="tel"
                        maxLength={10}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                        placeholder="9876543210"
                        className={`w-full px-4 py-2.5 text-xs font-medium bg-ivory-50 border rounded-r-xl focus:outline-none ${
                          errors.phone ? 'border-red-500 bg-red-50/50' : 'border-ivory-300 focus:border-terracotta-500'
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-[11px] text-red-600 font-medium">{errors.phone}</p>}
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-terracotta-500" />
                      Email Address (For Royal E-Receipt) *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="vikram@royaldining.com"
                      className={`w-full px-4 py-2.5 text-xs font-medium bg-ivory-50 border rounded-xl focus:outline-none ${
                        errors.email ? 'border-red-500 bg-red-50/50' : 'border-ivory-300 focus:border-terracotta-500'
                      }`}
                    />
                    {errors.email && <p className="text-[11px] text-red-600 font-medium">{errors.email}</p>}
                  </div>
                </div>
              </div>

              {/* 3. Address Selection (If Delivery) */}
              {orderType === 'delivery' ? (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-sm space-y-5">
                  <div className="flex items-center justify-between pb-2 border-b border-ivory-200">
                    <label className="font-serif font-bold text-base text-charcoal-900">
                      3. Palace Delivery Location
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsAddingNewAddr(!isAddingNewAddr)}
                      className="text-xs text-terracotta-600 hover:underline font-semibold"
                    >
                      {isAddingNewAddr ? 'Select Saved Address' : '+ Add Different Address'}
                    </button>
                  </div>

                  {/* Saved Addresses list */}
                  {!isAddingNewAddr && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {addresses.map(addr => {
                        const isSelected = selectedAddressId === addr.id;
                        return (
                          <div
                            key={addr.id}
                            onClick={() => handleSelectAddress(addr)}
                            className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-1.5 ${
                              isSelected
                                ? 'bg-terracotta-50/80 border-terracotta-500 shadow-sm'
                                : 'bg-ivory-50 border-ivory-300 hover:border-ivory-400'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-charcoal-900 flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-terracotta-600" />
                                {addr.label}
                              </span>
                              {isSelected && <CheckCircle2 className="w-4 h-4 text-terracotta-600" />}
                            </div>
                            <p className="text-xs text-charcoal-600 leading-snug line-clamp-2">
                              {addr.street}, {addr.landmark}
                            </p>
                            <span className="text-[10px] text-charcoal-400 font-medium block">
                              {addr.city} • PIN: {addr.pincode}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Address Inputs */}
                  <div className="space-y-4 pt-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal-700">
                        House, Mansion or Flat No. & Street *
                      </label>
                      <input
                        type="text"
                        value={formData.street}
                        onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                        placeholder="e.g. 42 Heritage Lane, Civil Lines"
                        className={`w-full px-4 py-2.5 text-xs font-medium bg-ivory-50 border rounded-xl focus:outline-none ${
                          errors.street ? 'border-red-500 bg-red-50/50' : 'border-ivory-300 focus:border-terracotta-500'
                        }`}
                      />
                      {errors.street && <p className="text-[11px] text-red-600 font-medium">{errors.street}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-charcoal-700">
                          Landmark (Optional)
                        </label>
                        <input
                          type="text"
                          value={formData.landmark}
                          onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                          placeholder="e.g. Near Royal Clock Tower"
                          className="w-full px-4 py-2.5 text-xs font-medium bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-charcoal-700">
                          Postal Pincode *
                        </label>
                        <input
                          type="text"
                          maxLength={6}
                          value={formData.pincode}
                          onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
                          placeholder="110054"
                          className={`w-full px-4 py-2.5 text-xs font-medium bg-ivory-50 border rounded-xl focus:outline-none ${
                            errors.pincode ? 'border-red-500 bg-red-50/50' : 'border-ivory-300 focus:border-terracotta-500'
                          }`}
                        />
                        {errors.pincode && <p className="text-[11px] text-red-600 font-medium">{errors.pincode}</p>}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal-700">
                        Carriage Delivery Instructions:
                      </label>
                      <input
                        type="text"
                        value={formData.deliveryInstructions}
                        onChange={(e) => setFormData({ ...formData, deliveryInstructions: e.target.value })}
                        placeholder="e.g. Ring the royal bell, gate on the left side..."
                        className="w-full px-4 py-2.5 text-xs font-medium bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* Takeaway Location Info */
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-sm space-y-3">
                  <label className="font-serif font-bold text-base text-charcoal-900 block pb-2 border-b border-ivory-200">
                    Palace Pickup Address
                  </label>
                  <div className="flex items-start gap-3 text-xs text-charcoal-700 pt-1">
                    <Store className="w-5 h-5 text-terracotta-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-sm text-charcoal-900 font-serif">Khao Piyo Maje Karo Haveli</strong>
                      <p>Heritage Lane, 42 Civil Lines, Near Royal Clock Tower, New Delhi 110054</p>
                      <span className="text-saffron-600 font-semibold block mt-1">
                        Ready for pickup within 25–30 minutes of placing order.
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. Special Kitchen Request */}
              <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-2">
                <label className="font-serif font-bold text-sm text-charcoal-900 block">
                  Message for Executive Bawarchi (Optional)
                </label>
                <textarea
                  value={formData.chefNotes}
                  onChange={(e) => setFormData({ ...formData, chefNotes: e.target.value })}
                  placeholder="e.g. Celebrating an anniversary banquet; please ensure extra festive packaging..."
                  rows={2}
                  className="w-full px-4 py-2.5 text-xs font-medium bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                />
              </div>

              {/* 5. Simulated Payment Selection */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-sm space-y-5">
                <div className="flex items-center justify-between pb-2 border-b border-ivory-200">
                  <label className="font-serif font-bold text-base text-charcoal-900">
                    4. Simulated Demo Payment Method
                  </label>
                  <span className="text-[10px] uppercase font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300">
                    Safe Simulated Demo
                  </span>
                </div>

                {/* Simulated Payment Notice */}
                <div className="p-3.5 rounded-xl bg-saffron-50 border border-saffron-200 text-xs text-saffron-900 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-saffron-600 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    This is a simulated demo payment. No real credit card or bank account will be charged. Choose any method below to experience the complete order workflow.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* UPI */}
                  <div
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                      paymentMethod === 'upi'
                        ? 'bg-charcoal-900 border-charcoal-900 text-ivory-50 shadow-soft-sm'
                        : 'bg-ivory-50 border-ivory-300 text-charcoal-700 hover:border-ivory-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Wallet className="w-5 h-5 text-saffron-400" />
                      {paymentMethod === 'upi' && <span className="text-saffron-400 text-xs">●</span>}
                    </div>
                    <div className="mt-4">
                      <span className="font-serif font-bold text-sm block">Instant UPI</span>
                      <span className="text-[10px] opacity-75">GPay, PhonePe, Paytm</span>
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                      paymentMethod === 'card'
                        ? 'bg-charcoal-900 border-charcoal-900 text-ivory-50 shadow-soft-sm'
                        : 'bg-ivory-50 border-ivory-300 text-charcoal-700 hover:border-ivory-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <CreditCard className="w-5 h-5 text-terracotta-400" />
                      {paymentMethod === 'card' && <span className="text-saffron-400 text-xs">●</span>}
                    </div>
                    <div className="mt-4">
                      <span className="font-serif font-bold text-sm block">Debit / Credit Card</span>
                      <span className="text-[10px] opacity-75">Visa, Mastercard, RuPay</span>
                    </div>
                  </div>

                  {/* Cash on Delivery */}
                  <div
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                      paymentMethod === 'cod'
                        ? 'bg-charcoal-900 border-charcoal-900 text-ivory-50 shadow-soft-sm'
                        : 'bg-ivory-50 border-ivory-300 text-charcoal-700 hover:border-ivory-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Banknote className="w-5 h-5 text-emerald-400" />
                      {paymentMethod === 'cod' && <span className="text-saffron-400 text-xs">●</span>}
                    </div>
                    <div className="mt-4">
                      <span className="font-serif font-bold text-sm block">Cash on Delivery</span>
                      <span className="text-[10px] opacity-75">Pay upon arrival</span>
                    </div>
                  </div>
                </div>

                {/* Sub-inputs based on payment choice */}
                {paymentMethod === 'upi' && (
                  <div className="p-4 bg-ivory-50 border border-ivory-300 rounded-2xl space-y-2">
                    <label className="text-xs font-semibold text-charcoal-700 block">
                      Demo UPI Virtual Address (VPA) *
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. maharaja@okhdfcbank"
                      className="w-full px-4 py-2.5 text-xs bg-white border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                    />
                    {errors.upiId && <p className="text-[11px] text-red-600 font-medium">{errors.upiId}</p>}
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="p-4 bg-ivory-50 border border-ivory-300 rounded-2xl space-y-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-charcoal-700 block">Demo Card Number</label>
                      <input
                        type="text"
                        disabled
                        value={cardDetails.number}
                        className="w-full px-4 py-2.5 text-xs bg-white border border-ivory-300 rounded-xl font-mono text-charcoal-800"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-charcoal-700 block">Valid Thru</label>
                        <input
                          type="text"
                          disabled
                          value={cardDetails.expiry}
                          className="w-full px-4 py-2 text-xs bg-white border border-ivory-300 rounded-xl font-mono"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-charcoal-700 block">CVV</label>
                        <input
                          type="text"
                          disabled
                          value={cardDetails.cvv}
                          className="w-full px-4 py-2 text-xs bg-white border border-ivory-300 rounded-xl font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Right 5 Columns: Sticky Order Summary & Action */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-lg space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-ivory-200">
                  <h3 className="font-serif font-bold text-lg text-charcoal-900">
                    Order Items ({totalItemCount})
                  </h3>
                  <Link to="/cart" className="text-xs text-terracotta-600 font-semibold hover:underline">
                    Edit
                  </Link>
                </div>

                {/* Items scroll list */}
                <div className="max-h-60 overflow-y-auto space-y-3 pr-1 divide-y divide-ivory-100">
                  {cartItems.map((item) => {
                    const itemKey = item.cartItemId || item.id;
                    return (
                      <div key={itemKey} className="pt-2 flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 object-cover rounded-lg shrink-0"
                          />
                          <div>
                            <span className="font-semibold text-charcoal-900 block truncate max-w-[160px]">
                              {item.name}
                            </span>
                            <span className="text-[10px] text-charcoal-400">
                              Qty: {item.quantity} {item.portion ? `• ${item.portion.name.split('(')[0]}` : ''}
                            </span>
                          </div>
                        </div>
                        <span className="font-bold text-charcoal-900">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Pricing Breakup */}
                <div className="pt-4 border-t border-ivory-200 space-y-2 text-xs text-charcoal-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-charcoal-800">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes (5% GST)</span>
                    <span>₹{taxes}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hospitality & Packaging (4%)</span>
                    <span>₹{serviceCharge}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-700 font-bold uppercase">Free</span>
                    ) : (
                      <span>₹{deliveryFee}</span>
                    )}
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-terracotta-600 font-bold">
                      <span>Coupon ({appliedCoupon?.code})</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-ivory-300 flex justify-between items-baseline text-base font-serif font-bold text-charcoal-900">
                    <span>Total Payable</span>
                    <span className="text-2xl text-terracotta-600">₹{grandTotal}</span>
                  </div>
                </div>

                {/* Confirm Button */}
                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-terracotta-500 hover:bg-terracotta-600 disabled:bg-charcoal-400 text-ivory-50 text-xs font-bold uppercase tracking-widest transition-all shadow-terracotta flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Transmitting to Royal Kitchen...</span>
                    ) : (
                      <>
                        <span>Confirm & Place Royal Order • ₹{grandTotal}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-charcoal-400 text-center mt-2">
                    Instant confirmation • Live GPS tracking begins immediately
                  </p>
                </div>

              </div>

            </div>

          </div>
        </form>

      </div>
    </main>
  );
};
