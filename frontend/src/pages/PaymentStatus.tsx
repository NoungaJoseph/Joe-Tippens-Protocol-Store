import React, { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, ArrowRight, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import useSEO from '../utils/useSEO';

const PaymentStatus = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [status, setStatus] = useState<'success' | 'error' | 'processing' | 'unavailable'>('processing');
  const navigate = useNavigate();
  const { clearCart } = useCart();

  useSEO({
    title: 'Payment Status',
    canonical: '/payment-status',
    noIndex: true,
  });

  useEffect(() => {
    let active = true;
    const clientSecret = new URLSearchParams(window.location.search).get('payment_intent_client_secret');
    const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

    if (!clientSecret || !publishableKey) {
      setStatus('unavailable');
      setMessage('No active card payment session was found for this page.');
      return;
    }

    loadStripe(publishableKey)
      .then((stripe) => {
        if (!active) return;
        if (!stripe) {
          setStatus('unavailable');
          setMessage('Payment verification could not be initialized.');
          return;
        }
        return stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
          if (!active) return;
          switch (paymentIntent?.status) {
            case 'succeeded':
              setStatus('success');
              setMessage('Payment succeeded! Your order is being processed.');
              clearCart();
              break;
            case 'processing':
              setStatus('processing');
              setMessage('Your payment is processing.');
              break;
            case 'requires_payment_method':
              setStatus('error');
              setMessage('Your payment was not successful, please try again.');
              break;
            default:
              setStatus('error');
              setMessage('Unable to confirm payment status.');
              break;
          }
        });
      })
      .catch(() => {
        if (!active) return;
        setStatus('error');
        setMessage('Unable to verify payment status at this time.');
      });

    return () => {
      active = false;
    };
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 pt-20 pb-12">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {status === 'success' && (
          <>
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-green-600 w-12 h-12" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
            <p className="text-gray-600 mb-8">{message}</p>
            <button
              type="button"
              onClick={() => navigate('/all-pills')}
              className="w-full bg-emerald-600 text-white font-bold py-3 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
            >
              Continue Shopping <ArrowRight size={20} />
            </button>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="text-red-600 w-12 h-12" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Failed</h1>
            <p className="text-gray-600 mb-8">{message}</p>
            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="w-full bg-gray-900 text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Try Again
            </button>
          </>
        )}

        {status === 'processing' && (
          <>
            <div className="w-20 h-20 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Processing...</h1>
            <p className="text-gray-600">{message || 'Checking payment status...'}</p>
          </>
        )}

        {status === 'unavailable' && (
          <>
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Info className="text-[#165c56] w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Status</h1>
            <p className="text-gray-600 mb-8">{message}</p>
            <div className="flex flex-col gap-3">
              <Link
                to="/checkout"
                className="w-full bg-[#165c56] text-white font-bold py-3 rounded-lg hover:bg-[#123c36] transition-colors"
              >
                Go to Checkout
              </Link>
              <Link
                to="/all-pills"
                className="w-full border border-slate-300 text-slate-700 font-semibold py-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Browse Products
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentStatus;
