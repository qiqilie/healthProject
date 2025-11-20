import React from 'react';
import { PRODUCTS } from '../constants';

const Products: React.FC = () => {
  return (
    <div className="py-24 bg-stone-50 bg-pattern-clouds">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-chinese-teal font-bold mb-4">养生臻品</h2>
          <div className="w-16 h-1 bg-chinese-gold mx-auto mb-6"></div>
          <p className="text-ink-gray max-w-2xl mx-auto">
            严选天然草本，古法今制，为您呈现最纯粹的自然滋养。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-chinese-paper/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-chinese-teal font-bold border border-chinese-teal/20">
                  {product.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-chinese-teal mb-2 group-hover:text-chinese-gold transition-colors">
                    {product.name}
                </h3>
                <p className="text-ink-gray text-sm mb-4 line-clamp-2 h-10">
                    {product.description}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-stone-100">
                  <span className="text-lg font-bold text-chinese-teal">{product.price}</span>
                  <button className="text-sm px-4 py-1 bg-chinese-teal text-white rounded-full hover:bg-chinese-gold transition-colors">
                    查看详情
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;