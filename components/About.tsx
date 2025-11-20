import React from 'react';

const About: React.FC = () => {
  return (
    <div className="py-20 bg-chinese-paper">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* Image Grid */}
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
            <img 
                src="https://picsum.photos/id/215/300/400" 
                alt="Mountain" 
                className="rounded-tr-3xl w-full h-full object-cover shadow-lg mt-12" 
            />
            <img 
                src="https://picsum.photos/id/364/300/400" 
                alt="Tea preparation" 
                className="rounded-bl-3xl w-full h-full object-cover shadow-lg mb-12" 
            />
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif text-chinese-teal font-bold border-l-4 border-chinese-gold pl-6">
              关于元气
            </h2>
            <p className="text-lg text-ink-gray leading-loose">
              “元气”创立于2010年，致力于将传统中医养生理念融入现代生活方式。我们深信，真正的健康不仅仅是身体无疾，更是身、心、灵的和谐统一。
            </p>
            <p className="text-lg text-ink-gray leading-loose">
              我们的团队走访全国道地药材产区，从长白山的人参到宁夏的枸杞，坚持原产地直采。结合现代科技萃取技术，保留草本精华，让传统滋补变得简单、高效。
            </p>
            <div className="grid grid-cols-3 gap-4 pt-8 text-center">
                <div className="p-4 border border-stone-200 rounded-xl bg-white">
                    <div className="text-3xl font-serif text-chinese-gold mb-2">10+</div>
                    <div className="text-sm text-chinese-teal">年品牌沉淀</div>
                </div>
                <div className="p-4 border border-stone-200 rounded-xl bg-white">
                    <div className="text-3xl font-serif text-chinese-gold mb-2">500+</div>
                    <div className="text-sm text-chinese-teal">道地基地</div>
                </div>
                <div className="p-4 border border-stone-200 rounded-xl bg-white">
                    <div className="text-3xl font-serif text-chinese-gold mb-2">100W+</div>
                    <div className="text-sm text-chinese-teal">用户信赖</div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;