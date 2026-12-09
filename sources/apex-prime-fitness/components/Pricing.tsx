import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../constants';
import { Button } from './ui/Button';
import { Section } from './ui/Section';

export const Pricing: React.FC = () => {
  return (
    <Section id="pricing" className="bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-brand font-semibold tracking-wider uppercase">Membership</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-2">Invest In Yourself</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border ${
                plan.isPopular 
                  ? 'bg-white/10 border-brand z-10 scale-105 shadow-2xl shadow-brand/10' 
                  : 'bg-slate-950 border-white/5'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand text-slate-950 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-white">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="bg-brand/20 p-1 rounded-full text-brand">
                        <Check className="w-3 h-3" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.isPopular ? 'primary' : 'outline'} 
                className="w-full"
              >
                Choose Plan
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
