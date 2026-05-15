import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CreditCard, Lock, ShieldCheck, CheckCircle2 } from 'lucide-react';
export function Checkout() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const plan = searchParams.get('plan') || 'pro';
  const billing = searchParams.get('billing') || 'monthly';
  const [isProcessing, setIsProcessing] = useState(false);
  const price =
  plan === 'pro' ?
  billing === 'yearly' ?
  276 :
  29 :
  billing === 'yearly' ?
  948 :
  99;
  const planName = plan === 'pro' ? 'Pro Plan' : 'Premium Plan';
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      navigate('/subscribe/success');
    }, 1500);
  };
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Order Summary */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Order Summary
            </h2>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <div className="flex justify-between items-start mb-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    {planName}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {billing === 'yearly' ?
                    'Billed annually' :
                    'Billed monthly'}
                  </p>
                </div>
                <div className="text-lg font-bold text-slate-900 dark:text-white">
                  ${price.toFixed(2)}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">
                    Subtotal
                  </span>
                  <span className="text-slate-900 dark:text-white font-medium">
                    ${price.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">
                    Tax
                  </span>
                  <span className="text-slate-900 dark:text-white font-medium">
                    $0.00
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-900 dark:text-white">
                  Total due today
                </span>
                <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  ${price.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700 flex gap-4">
            <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white text-sm">
                Money-back guarantee
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                If you're not satisfied within 7 days, we'll refund your payment
                in full. No questions asked.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Payment Form */}
        <div className="lg:col-span-7">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Payment Details
          </h2>
          <form
            onSubmit={handleCheckout}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Card Information
                </label>
                <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-colors">
                  <div className="relative border-b border-slate-200 dark:border-slate-700">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Card number"
                      required
                      className="w-full pl-10 pr-4 py-3 bg-transparent focus:outline-none dark:text-white placeholder:text-slate-400" />
                    
                  </div>
                  <div className="flex">
                    <input
                      type="text"
                      placeholder="MM / YY"
                      required
                      className="w-1/2 px-4 py-3 bg-transparent border-r border-slate-200 dark:border-slate-700 focus:outline-none dark:text-white placeholder:text-slate-400" />
                    
                    <input
                      type="text"
                      placeholder="CVC"
                      required
                      className="w-1/2 px-4 py-3 bg-transparent focus:outline-none dark:text-white placeholder:text-slate-400" />
                    
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Name on card
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white" />
                
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Country or region
                </label>
                <select className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white">
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Canada</option>
                  <option>Australia</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
                
                {isProcessing ?
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" /> :

                <>
                    <Lock className="w-5 h-5" /> Pay ${price.toFixed(2)}
                  </>
                }
              </button>

              <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" /> Payments are secure and encrypted
                by Stripe
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>);

}