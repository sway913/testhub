import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

const PLANS = [
  {
    name: "Creator",
    price: { monthly: 12, yearly: 9 },
    description: "For individuals just starting out.",
    features: [
      { text: "1,300 Credits / Month", included: true },
      { text: "Nano Banana Pro", included: true },
      { text: "Image Generation", included: true },
      { text: "Script Editing", included: true },
      { text: "Audio & Video Export", included: true },
      { text: "Remove Branding", included: true },
      { text: "Voice Cloning", included: false },
      { text: "API Access", included: false },
    ]
  },
  {
    name: "Pro",
    price: { monthly: 24, yearly: 19 },
    popular: true,
    description: "Best for creators and professionals.",
    features: [
      { text: "2,700 Credits / Month", included: true },
      { text: "2 Voice Clones", included: true },
      { text: "Nano Banana Pro", included: true },
      { text: "Image Generation", included: true },
      { text: "Script Editing", included: true },
      { text: "Audio & Video Export", included: true },
      { text: "Audio API & MCP Server Access", included: true },
      { text: "Remove Branding", included: true },
    ]
  },
  {
    name: "Business",
    price: { monthly: 49, yearly: 39 },
    description: "For agencies and power users.",
    features: [
      { text: "6,300 Credits / Month", included: true },
      { text: "5 Voice Clones", included: true },
      { text: "Nano Banana Pro", included: true },
      { text: "Image Generation", included: true },
      { text: "Script Editing", included: true },
      { text: "Audio & Video Export", included: true },
      { text: "Audio API & MCP Server Access", included: true },
      { text: "Remove Branding", included: true },
    ]
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations.",
    features: [
      { text: "Everything in Business", included: true },
      { text: "Unlimited Voice Clones", included: true },
      { text: "Custom Credits", included: true },
      { text: "Custom Audio Formats", included: true },
      { text: "Priority Support", included: true },
    ]
  }
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('yearly'); // 'monthly' or 'yearly'

  return (
    <div style={{ padding: '4rem 2rem', backgroundColor: '#ffffff' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header */}
        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', color: '#111827' }}>
            Upgrade Your Plan
          </h1>
          <p style={{ fontSize: '1.125rem', color: '#6b7280', marginBottom: '2rem' }}>
            Choose the perfect plan for your podcasting needs.
          </p>

          {/* Toggle */}
          <div style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: '#f3f4f6', borderRadius: '9999px', padding: '0.25rem' }}>
            <button
              onClick={() => setBillingCycle('monthly')}
              style={{
                padding: '0.5rem 1.5rem',
                borderRadius: '9999px',
                fontWeight: '600',
                fontSize: '0.9rem',
                backgroundColor: billingCycle === 'monthly' ? 'white' : 'transparent',
                color: billingCycle === 'monthly' ? '#111827' : '#6b7280',
                boxShadow: billingCycle === 'monthly' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              style={{
                padding: '0.5rem 1.5rem',
                borderRadius: '9999px',
                fontWeight: '600',
                fontSize: '0.9rem',
                backgroundColor: billingCycle === 'yearly' ? 'white' : 'transparent',
                color: billingCycle === 'yearly' ? '#111827' : '#6b7280',
                boxShadow: billingCycle === 'yearly' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              Yearly <span style={{ fontSize: '0.75rem', color: '#10b981', backgroundColor: '#d1fae5', padding: '0.1rem 0.4rem', borderRadius: '9999px' }}>-20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-4" style={{ gap: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
          {PLANS.map((plan) => (
            <div key={plan.name} style={{
              border: plan.popular ? '2px solid #4f46e5' : '1px solid #e5e7eb',
              borderRadius: '1rem',
              padding: '2rem',
              backgroundColor: 'white',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column'
            }}>
              {plan.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-0.75rem',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#4f46e5',
                  color: 'white',
                  padding: '0.25rem 1rem',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  textTransform: 'uppercase'
                }}>
                  Most Popular
                </div>
              )}

              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>{plan.name}</h3>
              <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '1.5rem', minHeight: '40px' }}>{plan.description}</p>

              <div style={{ marginBottom: '2rem' }}>
                {typeof plan.price === 'string' ? (
                   <span style={{ fontSize: '2rem', fontWeight: '800' }}>{plan.price}</span>
                ) : (
                  <>
                    <span style={{ fontSize: '2.5rem', fontWeight: '800' }}>
                      ${billingCycle === 'yearly' ? plan.price.yearly : plan.price.monthly}
                    </span>
                    <span style={{ color: '#6b7280', fontWeight: '500' }}>/mo</span>
                  </>
                )}
                {typeof plan.price !== 'string' && billingCycle === 'yearly' && (
                  <div style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>
                    Billed ${plan.price.yearly * 12} yearly
                  </div>
                )}
              </div>

              <button style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                fontWeight: '600',
                backgroundColor: plan.popular ? '#4f46e5' : '#111827',
                color: 'white',
                marginBottom: '2rem',
                transition: 'opacity 0.2s'
              }} className="hover:opacity-90">
                {plan.name === 'Enterprise' ? 'Contact Us' : 'Get Started'}
              </button>

              <ul style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {plan.features.map((feature, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: feature.included ? '#374151' : '#9ca3af' }}>
                    {feature.included ? (
                      <Check size={18} className="text-primary" style={{ flexShrink: 0 }} />
                    ) : (
                      <X size={18} style={{ flexShrink: 0 }} />
                    )}
                    <span style={{ textDecoration: feature.included ? 'none' : 'line-through' }}>{feature.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Credits Guide */}
        <div style={{ marginTop: '6rem', maxWidth: '800px', margin: '6rem auto 0' }}>
           <h2 className="text-center font-bold" style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>ListenHub Credits Guide</h2>
           <div style={{ border: '1px solid #e5e7eb', borderRadius: '0.75rem', overflow: 'hidden' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
               <thead style={{ backgroundColor: '#f9fafb' }}>
                 <tr>
                   <th style={{ padding: '1rem', fontWeight: '600', borderBottom: '1px solid #e5e7eb' }}>Action</th>
                   <th style={{ padding: '1rem', fontWeight: '600', borderBottom: '1px solid #e5e7eb' }}>Cost</th>
                 </tr>
               </thead>
               <tbody>
                 <tr>
                   <td style={{ padding: '1rem', borderBottom: '1px solid #e5e7eb' }}>Podcast Generation (per minute)</td>
                   <td style={{ padding: '1rem', borderBottom: '1px solid #e5e7eb' }}>50 Credits</td>
                 </tr>
                 <tr>
                   <td style={{ padding: '1rem', borderBottom: '1px solid #e5e7eb' }}>Voice Cloning (per voice)</td>
                   <td style={{ padding: '1rem', borderBottom: '1px solid #e5e7eb' }}>500 Credits</td>
                 </tr>
                 <tr>
                   <td style={{ padding: '1rem' }}>Image Generation</td>
                   <td style={{ padding: '1rem' }}>10 Credits</td>
                 </tr>
               </tbody>
             </table>
           </div>
        </div>

      </div>
    </div>
  );
}
