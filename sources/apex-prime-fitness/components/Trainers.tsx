import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter } from '../brandIcons';
import { TRAINERS } from '../constants';
import { Section } from './ui/Section';

export const Trainers: React.FC = () => {
  return (
    <Section id="trainers" className="bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-brand font-semibold tracking-wider uppercase">Team</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-2">World-Class Coaches</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAINERS.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900 rounded-2xl overflow-hidden group hover:shadow-2xl hover:shadow-brand/10 transition-shadow"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 flex gap-2">
                   {trainer.socials.instagram && (
                     <a href={trainer.socials.instagram} className="p-2 bg-white/10 hover:bg-brand hover:text-slate-950 rounded-full text-white transition-colors">
                       <Instagram className="w-4 h-4" />
                     </a>
                   )}
                   {trainer.socials.twitter && (
                     <a href={trainer.socials.twitter} className="p-2 bg-white/10 hover:bg-brand hover:text-slate-950 rounded-full text-white transition-colors">
                       <Twitter className="w-4 h-4" />
                     </a>
                   )}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">{trainer.name}</h3>
                <p className="text-brand text-sm font-medium mb-4">{trainer.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{trainer.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
