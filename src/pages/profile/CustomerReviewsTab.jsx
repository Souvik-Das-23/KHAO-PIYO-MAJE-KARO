import React, { useState } from 'react';
import { useReviews } from '../../context/ReviewContext';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { 
  Star, 
  MessageSquare, 
  CheckCircle2, 
  Sparkles, 
  CornerDownRight, 
  Send,
  Plus
} from 'lucide-react';

export const CustomerReviewsTab = () => {
  const { reviews, submitReview } = useReviews();
  const { orders } = useOrders();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const [formOpen, setFormOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [selectedOrder, setSelectedOrder] = useState(orders[0]?.orderId || 'KPMK-2026-8942');
  const [selectedDish, setSelectedDish] = useState('Galouti Kebab E-Khas');
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');

  // Filter completed orders that customer can review
  const eligibleOrders = orders.filter(o => o.status === 'Delivered' || o.status === 'Completed' || o.status === 'Ready');

  const myReviews = reviews.filter(
    r => r.customerEmail === currentUser?.email || r.customerName === currentUser?.name
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !comment.trim()) {
      showToast('Please provide both review headline and feedback.', 'error');
      return;
    }

    submitReview({
      customerName: currentUser?.name || 'Maharaja Vikramaditya',
      customerEmail: currentUser?.email || 'vikram@royaldining.com',
      dishName: selectedDish,
      rating: Number(rating),
      title,
      comment,
      orderId: selectedOrder
    });

    showToast('Your culinary appraisal has been published to the Royal Chronicle!', 'success');
    setFormOpen(false);
    setTitle('');
    setComment('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
        <div>
          <h2 className="font-serif font-bold text-2xl text-charcoal-900">
            Patron Appraisals & Dish Reviews
          </h2>
          <p className="text-xs text-charcoal-600 mt-0.5">
            Share your candid feedback on culinary seasonings, meat tenderness, and royal courier timeliness
          </p>
        </div>
        <button
          onClick={() => setFormOpen(!formOpen)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Write a Review</span>
        </button>
      </div>

      {/* Review Form */}
      {formOpen && (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-md space-y-4 text-xs">
          <h3 className="font-serif font-bold text-lg text-charcoal-900">Share Your Gastronomic Experience</h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Select Feast Order</label>
              <select
                value={selectedOrder}
                onChange={(e) => setSelectedOrder(e.target.value)}
                className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl"
              >
                {orders.map(o => (
                  <option key={o.orderId} value={o.orderId}>
                    {o.orderId} ({o.items?.length || 1} items)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Signature Dish</label>
              <input
                type="text"
                required
                value={selectedDish}
                onChange={(e) => setSelectedDish(e.target.value)}
                placeholder="e.g. Awadhi Dum Murgh Biryani"
                className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl"
              />
            </div>

            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Star Rating (1-5)</label>
              <div className="flex items-center gap-1.5 py-1.5">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? 'text-saffron-500 fill-saffron-500'
                          : 'text-charcoal-200'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Review Headline *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sublime melting kebabs and authentic Lucknowi dum!"
              className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl"
            />
          </div>

          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Detailed Review *</label>
            <textarea
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Describe flavors, aromas, temperature packaging, and experience..."
              className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="px-4 py-2 rounded-full bg-ivory-200 text-charcoal-700 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold uppercase tracking-wider"
            >
              Publish Review
            </button>
          </div>
        </form>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.filter(r => r.status === 'Approved').map((rev) => (
          <div key={rev.id} className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating
                          ? 'text-saffron-500 fill-saffron-500'
                          : 'text-charcoal-200'
                      }`}
                    />
                  ))}
                  <span className="text-xs font-bold text-charcoal-900 ml-1.5">{rev.dishName}</span>
                </div>
                <h4 className="font-serif font-bold text-base text-charcoal-900 mt-1">{rev.title}</h4>
              </div>
              <span className="text-[11px] font-mono text-charcoal-400">{rev.date}</span>
            </div>

            <p className="text-xs text-charcoal-700 leading-relaxed">{rev.comment}</p>

            <div className="text-[11px] text-charcoal-500 flex items-center gap-2">
              <span>By: <strong>{rev.customerName}</strong></span>
              {rev.orderId && <span>• Order: <strong className="font-mono text-terracotta-600">{rev.orderId}</strong></span>}
            </div>

            {/* Admin Response */}
            {rev.adminReply && (
              <div className="mt-3 p-3.5 bg-ivory-50 border border-ivory-200 rounded-2xl flex items-start gap-2.5 text-xs text-charcoal-800">
                <CornerDownRight className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-terracotta-700 block mb-0.5">Response from Royal Khansama:</span>
                  <p className="italic text-charcoal-700">{rev.adminReply}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
