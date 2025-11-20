import React from 'react';
import { NEWS } from '../constants';
import { Calendar, ArrowRight } from 'lucide-react';

const News: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
            <div>
                <h2 className="text-4xl font-serif text-chinese-teal font-bold mb-2">健康资讯</h2>
                <div className="w-12 h-1 bg-chinese-gold"></div>
            </div>
            <a href="#" className="hidden md:flex items-center text-chinese-teal hover:text-chinese-gold transition-colors group">
                查看更多 <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {NEWS.map((item) => (
            <div key={item.id} className="flex flex-col group cursor-pointer">
              <div className="relative overflow-hidden rounded-xl mb-4 h-56">
                <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded text-sm font-medium text-chinese-teal flex items-center shadow-sm">
                    <Calendar size={14} className="mr-2" /> {item.date}
                </div>
              </div>
              <h3 className="text-xl font-serif font-bold text-chinese-teal mb-2 group-hover:text-chinese-gold transition-colors line-clamp-1">
                {item.title}
              </h3>
              <p className="text-ink-gray line-clamp-2 text-sm leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;