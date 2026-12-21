import React from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../components/PublicNavbar';

export const FutureRevenueCheckoutPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <PublicNavbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 animate-fade-slide-in">
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900 flex items-start gap-3">
          <span aria-hidden="true" className="material-symbols-outlined text-amber-700 mt-0.5">block</span>
          <div>
            <strong>Inactive Checkout &amp; Receipt Preview:</strong> No payment gateway is connected, no charges can occur, and all payment controls are disabled.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <section className="md:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="font-headline-md text-headline-md text-on-surface">Course Checkout (Inactive)</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-xs font-semibold text-on-surface-variant">
                Disabled
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-on-surface-variant mb-1" htmlFor="Cardholder">Cardholder Name</label>
                <input id="Cardholder"
                  type="text"
                  disabled
                  value="Payments not available"
                  className="w-full px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-low text-sm text-on-surface-variant cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-on-surface-variant mb-1" htmlFor="Payment">Payment Method</label>
                <input id="Payment"
                  type="text"
                  disabled
                  value="No payment processor connected"
                  className="w-full px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-low text-sm text-on-surface-variant cursor-not-allowed"
                />
              </div>
            </div>

            <button
              type="button"
              disabled
              className="w-full py-2.5 rounded-lg bg-surface-container text-on-surface-variant text-sm font-semibold cursor-not-allowed"
            >
              Payment Disabled (Future Feature)
            </button>
          </section>

          <section className="md:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4">
            <h2 className="font-title-sm text-title-sm text-on-surface">Order Summary (Preview)</h2>
            <div className="space-y-2 text-sm border-b border-outline-variant pb-4">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Selected Plan</span>
                <span className="font-medium text-on-surface">Pro Studio (Inactive)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Price</span>
                <span className="text-on-surface-variant">Price not set yet</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Status</span>
                <span className="font-semibold text-amber-700">Not Active</span>
              </div>
            </div>
            <Link
              to="/courses"
              className="block w-full text-center py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary"
            >
              Return to Free Courses
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
};
