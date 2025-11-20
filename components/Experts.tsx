import React from 'react';
import { EXPERTS } from '../constants';

const Experts: React.FC = () => {
  return (
    <div className="py-24 bg-chinese-teal text-chinese-paper relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-chinese-gold opacity-5 rounded-full translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">名医专家团队</h2>
          <p className="text-chinese-paper/80 max-w-2xl mx-auto">
            汇聚中医界权威专家，以仁心仁术，守护您的健康。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {EXPERTS.map((expert) => (
            <div key={expert.id} className="flex flex-col items-center text-center">
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-chinese-gold p-1 mb-6 bg-white/10">
                <img 
                    src={expert.imageUrl} 
                    alt={expert.name} 
                    className="w-full h-full object-cover rounded-full" 
                />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-1">{expert.name}</h3>
              <div className="text-chinese-gold text-sm mb-4 tracking-wider uppercase">{expert.title}</div>
              <p className="text-chinese-paper/70 leading-relaxed px-4">
                {expert.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experts;