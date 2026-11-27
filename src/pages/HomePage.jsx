import React, { useState } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { SignatureDishes } from '../components/home/SignatureDishes';
import { HeritageStory } from '../components/home/HeritageStory';
import { ExperienceHighlights } from '../components/home/ExperienceHighlights';
import { AmbianceSection } from '../components/home/AmbianceSection';
import { GuestReviews } from '../components/home/GuestReviews';
import { ReservationBanner } from '../components/home/ReservationBanner';
import { CartDrawer } from '../components/cart/CartDrawer';

export const HomePage = ({ isCartOpen, setIsCartOpen }) => {
  return (
    <main className="w-full">
      {/* Cinematic Hero */}
      <HeroSection onOpenReservation={() => {
        const el = document.getElementById('reservation');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }} />

      {/* Signature Delicacies & Chef's Picks */}
      <SignatureDishes />

      {/* Heritage Story & Dum Cooking Philosophy */}
      <HeritageStory />

      {/* Four Noble Pillars / Highlights */}
      <ExperienceHighlights />

      {/* Ambiance & Haveli Courtyard Showcase */}
      <AmbianceSection />

      {/* Critic Reviews & Guest Acclaim */}
      <GuestReviews />

      {/* Live Table Reservation Section */}
      <ReservationBanner />

      {/* Slide-over Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </main>
  );
};
