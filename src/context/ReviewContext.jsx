import React, { createContext, useContext, useState, useEffect } from 'react';

const ReviewContext = createContext(null);

export const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    customerName: 'Maharaja Vikramaditya',
    customerEmail: 'vikram@royaldining.com',
    dishId: 'item-1',
    dishName: 'Galouti Kebab E-Khas',
    rating: 5,
    title: 'Melt-in-mouth Awadhi perfection',
    comment: 'The 160-spice blend and pure smoked ghee aroma transported our family straight to the royal court of Lucknow. Truly unparalleled hospitality!',
    date: '2026-03-22',
    orderId: 'KPMK-2026-8942',
    status: 'Approved', // 'Approved' | 'Pending' | 'Rejected' | 'Hidden'
    adminReply: 'We are profoundly honored, Your Highness. Ustad Farooq tenders his warmest regards.'
  },
  {
    id: 'rev-2',
    customerName: 'Rani Gayatri Devi',
    customerEmail: 'gayatri@heritage.com',
    dishId: 'item-6',
    dishName: 'Nalli Gosht Shahi Nihari',
    rating: 5,
    title: 'Slow-simmered culinary gold',
    comment: 'The shank was fork-tender and the saffron gravy was rich yet balanced. Accompanied with warm Sheermaal, it was the crowning jewel of our evening.',
    date: '2026-03-20',
    orderId: 'KPMK-2026-8941',
    status: 'Approved',
    adminReply: 'Warm gratitude, Rani Sahiba! It is our constant endeavor to keep the centuries-old dum pukht heritage alive.'
  },
  {
    id: 'rev-3',
    customerName: 'Ananya Singhania',
    customerEmail: 'ananya@singhania.org',
    dishId: 'item-7',
    dishName: 'Dal Makhani Kohinoor',
    rating: 4,
    title: 'Rich & buttery dal handi',
    comment: 'Cooked on slow charcoal embers for 24 hours. Exceptionally creamy. Slight delay on the courier arrival during peak weekend rush, but worth the wait.',
    date: '2026-03-18',
    orderId: 'KPMK-2026-8940',
    status: 'Approved',
    adminReply: null
  },
  {
    id: 'rev-4',
    customerName: 'Devendra Nath',
    customerEmail: 'devendra@nathholdings.in',
    dishId: 'item-12',
    dishName: 'Gosht Dum Biryani E-Khas',
    rating: 5,
    title: 'Authentic clay pot sealing',
    comment: 'Aroma of pure saffron and aged basmati wafted through the room when the dough seal was cracked open. Masterful.',
    date: '2026-03-15',
    orderId: 'KPMK-2026-8939',
    status: 'Approved',
    adminReply: null
  }
];

export const ReviewProvider = ({ children }) => {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch (e) {
      return INITIAL_REVIEWS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_reviews', JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  /**
   * Submit Review (Only for patrons who completed an eligible order)
   */
  const submitReview = (reviewData) => {
    const newRev = {
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Approved', // Auto-approves or sets to Pending for moderation
      adminReply: null,
      ...reviewData
    };
    setReviews(prev => [newRev, ...prev]);
    return newRev;
  };

  /**
   * Admin moderate review status: 'Approved' | 'Rejected' | 'Hidden'
   */
  const setReviewStatus = (id, status) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  /**
   * Admin respond to review
   */
  const replyToReview = (id, replyText) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, adminReply: replyText } : r));
  };

  /**
   * Delete review
   */
  const deleteReview = (id) => {
    setReviews(prev => prev.filter(r => r.id !== id));
  };

  // Helper stats
  const approvedReviews = reviews.filter(r => r.status === 'Approved');
  const averageRating = approvedReviews.length > 0
    ? Number((approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length).toFixed(1))
    : 5.0;

  return (
    <ReviewContext.Provider
      value={{
        reviews,
        approvedReviews,
        averageRating,
        submitReview,
        setReviewStatus,
        replyToReview,
        deleteReview
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
};

export const useReviews = () => {
  const context = useContext(ReviewContext);
  if (!context) {
    throw new Error('useReviews must be used within a ReviewProvider');
  }
  return context;
};
