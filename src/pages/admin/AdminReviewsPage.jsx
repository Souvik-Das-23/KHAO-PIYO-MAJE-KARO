import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useReviews } from '../../context/ReviewContext';
import { useToast } from '../../context/ToastContext';
import { 
  Star, 
  Search, 
  MessageSquare, 
  CheckCircle2, 
  XCircle, 
  EyeOff, 
  Trash2, 
  CornerDownRight, 
  X,
  Send
} from 'lucide-react';

export const AdminReviewsPage = () => {
  const { reviews, averageRating, setReviewStatus, replyToReview, deleteReview } = useReviews();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Reply Modal
  const [replyModal, setReplyModal] = useState({ open: false, review: null });
  const [replyText, setReplyText] = useState('');

  const filteredReviews = useMemo(() => {
    return reviews.filter(rev => {
      const q = searchTerm.toLowerCase();
      const matchSearch =
        !q ||
        rev.customerName.toLowerCase().includes(q) ||
        rev.dishName.toLowerCase().includes(q) ||
        rev.comment.toLowerCase().includes(q);

      const matchRating = ratingFilter === 'All' || rev.rating === Number(ratingFilter);
      const matchStatus = statusFilter === 'All' || rev.status === statusFilter;

      return matchSearch && matchRating && matchStatus;
    });
  }, [reviews, searchTerm, ratingFilter, statusFilter]);

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    replyToReview(replyModal.review.id, replyText);
    showToast(`Published official response to ${replyModal.review.customerName}`, 'success');
    setReplyModal({ open: false, review: null });
    setReplyText('');
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Patron Reviews & Dish Moderation
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Appraise guest testimonials, publish official responses, and moderate public chronicle visibility
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white border border-ivory-300 rounded-2xl px-4 py-2 flex items-center gap-2">
              <Star className="w-5 h-5 text-saffron-500 fill-saffron-500" />
              <div>
                <span className="text-[10px] text-charcoal-500 uppercase tracking-widest font-bold block">Average Score</span>
                <span className="font-serif font-bold text-lg text-charcoal-900">{averageRating} / 5.0</span>
              </div>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by patron, dish, or review text..."
              className="w-full pl-10 pr-4 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-terracotta-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs font-medium text-charcoal-800 focus:outline-none"
            >
              <option value="All">All Star Ratings</option>
              <option value="5">5 Stars Only</option>
              <option value="4">4 Stars Only</option>
              <option value="3">3 Stars & Below</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs font-medium text-charcoal-800 focus:outline-none"
            >
              <option value="All">All Moderation Status</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Hidden">Hidden</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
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
                    </div>
                    <span className="font-bold text-sm text-charcoal-900">{rev.dishName}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      rev.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                      rev.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                      'bg-rose-100 text-rose-800'
                    }`}>
                      {rev.status}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-base text-charcoal-900 mt-1">{rev.title}</h3>
                  <div className="text-xs text-charcoal-500 mt-0.5">
                    By <strong>{rev.customerName}</strong> ({rev.customerEmail}) • Order #{rev.orderId || 'Direct Dine'}
                  </div>
                </div>

                <span className="text-xs font-mono text-charcoal-400">{rev.date}</span>
              </div>

              <p className="text-xs text-charcoal-700 leading-relaxed bg-ivory-50 p-4 rounded-2xl border border-ivory-200">
                "{rev.comment}"
              </p>

              {/* Admin Reply */}
              {rev.adminReply ? (
                <div className="p-3.5 bg-terracotta-50/50 rounded-2xl border border-terracotta-200 flex items-start gap-2.5 text-xs">
                  <CornerDownRight className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-terracotta-800 block">Published Official Response:</span>
                    <p className="text-charcoal-800 italic mt-0.5">{rev.adminReply}</p>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setReplyModal({ open: true, review: rev });
                    setReplyText('Thank you so much for your gracious appraisal. Our team is honored to serve you!');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-terracotta-600 hover:text-terracotta-700"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Reply to this patron</span>
                </button>
              )}

              {/* Action Buttons */}
              <div className="pt-2 border-t border-ivory-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-charcoal-500 font-semibold">Moderation:</span>
                  {rev.status !== 'Approved' && (
                    <button
                      onClick={() => {
                        setReviewStatus(rev.id, 'Approved');
                        showToast('Review approved for public showcase', 'success');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-100"
                    >
                      Approve
                    </button>
                  )}
                  {rev.status !== 'Hidden' && (
                    <button
                      onClick={() => {
                        setReviewStatus(rev.id, 'Hidden');
                        showToast('Review hidden from chronicle', 'info');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-ivory-200 text-charcoal-700 font-bold hover:bg-ivory-300"
                    >
                      Hide
                    </button>
                  )}
                  {rev.status !== 'Rejected' && (
                    <button
                      onClick={() => {
                        setReviewStatus(rev.id, 'Rejected');
                        showToast('Review rejected', 'info');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 font-bold hover:bg-rose-100"
                    >
                      Reject
                    </button>
                  )}
                </div>

                <button
                  onClick={() => {
                    if (window.confirm(`Delete review from ${rev.customerName}?`)) {
                      deleteReview(rev.id);
                      showToast('Review deleted permanently', 'info');
                    }
                  }}
                  className="p-1.5 rounded-lg text-charcoal-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Reply Modal */}
        {replyModal.open && replyModal.review && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-ivory-300 shadow-soft-2xl space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-ivory-300">
                <h3 className="font-serif font-bold text-lg text-charcoal-900">
                  Respond to {replyModal.review.customerName}
                </h3>
                <button
                  onClick={() => setReplyModal({ open: false, review: null })}
                  className="p-1 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleReplySubmit} className="space-y-4">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">
                    Official Khansama / Concierge Response *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-ivory-200">
                  <button
                    type="button"
                    onClick={() => setReplyModal({ open: false, review: null })}
                    className="px-4 py-2 rounded-full bg-ivory-200 text-charcoal-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold uppercase tracking-wider"
                  >
                    Post Response
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
