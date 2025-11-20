import React from 'react';
import { Section } from '../types';

interface HeroProps {
    onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/id/106/1920/1080"
          alt="Tea Ceremony"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-chinese-paper/90 via-chinese-paper/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center h-full">
        <div className="flex flex-col items-start space-y-8">
          <div className="inline-block px-4 py-1 border border-chinese-teal rounded-full text-chinese-teal text-sm tracking-widest uppercase mb-2">
            Eastern Wisdom, Modern Life
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-chinese-teal leading-tight">
            调和阴阳 <br />
            <span className="text-chinese-gold">焕发本源</span>
          </h1>
          <p className="text-xl text-ink-gray md:w-3/4 leading-relaxed">
            传承千年中华养生智慧，甄选道地草本，为您在喧嚣都市中寻得一方身心宁静之地。
          </p>
          
          <div className="flex gap-4 pt-4">
            <button 
                onClick={onExplore}
                className="px-8 py-3 bg-chinese-teal text-white rounded-full hover:bg-chinese-teal-light transition-all shadow-lg hover:shadow-xl text-lg tracking-wide"
            >
              探索臻品
            </button>
            <button className="px-8 py-3 border-2 border-chinese-teal text-chinese-teal rounded-full hover:bg-chinese-teal hover:text-white transition-all text-lg tracking-wide">
              了解我们
            </button>
          </div>
        </div>

        {/* Decorative Vertical Text */}
        <div className="hidden md:flex justify-end h-full items-center pr-12 opacity-60">
            <div className="writing-vertical-rl text-6xl font-serif text-chinese-teal tracking-widest border-l border-chinese-teal pl-8 h-2/3 flex justify-center">
                道法自然 · 天人合一
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;