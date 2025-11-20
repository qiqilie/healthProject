import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-chinese-paper pt-20 pb-10">
      <div className="container mx-auto px-6">
        
        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* Info */}
          <div>
            <h2 className="text-4xl font-serif text-chinese-teal font-bold mb-6">联系我们</h2>
            <p className="text-ink-gray mb-10 leading-loose">
              无论是产品咨询、商务合作，还是养生建议，我们都期待您的来信。元气团队将竭诚为您服务。
            </p>
            
            <div className="space-y-6">
                <div className="flex items-start">
                    <div className="w-12 h-12 bg-chinese-teal/10 rounded-full flex items-center justify-center text-chinese-teal mr-4 shrink-0">
                        <MapPin size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-chinese-teal">公司地址</h4>
                        <p className="text-ink-gray">北京市朝阳区建国路88号现代城A座</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <div className="w-12 h-12 bg-chinese-teal/10 rounded-full flex items-center justify-center text-chinese-teal mr-4 shrink-0">
                        <Phone size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-chinese-teal">服务热线</h4>
                        <p className="text-ink-gray">400-888-6666</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <div className="w-12 h-12 bg-chinese-teal/10 rounded-full flex items-center justify-center text-chinese-teal mr-4 shrink-0">
                        <Mail size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-chinese-teal">电子邮箱</h4>
                        <p className="text-ink-gray">contact@yuanqi-wellness.com</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-stone-100">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-chinese-teal mb-2">您的姓名</label>
                        <input type="text" className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-chinese-teal focus:ring-1 focus:ring-chinese-teal outline-none transition-all" placeholder="请输入姓名" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-chinese-teal mb-2">联系电话</label>
                        <input type="tel" className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-chinese-teal focus:ring-1 focus:ring-chinese-teal outline-none transition-all" placeholder="请输入手机号" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-chinese-teal mb-2">咨询内容</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-chinese-teal focus:ring-1 focus:ring-chinese-teal outline-none transition-all" placeholder="请输入您想咨询的内容..." />
                </div>
                <button className="w-full bg-chinese-teal text-white font-bold py-4 rounded-lg hover:bg-chinese-teal-light transition-colors shadow-md">
                    发送留言
                </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-stone-300 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-ink-gray">
            <p>&copy; 2024 元气养生 YuanQi Wellness. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-chinese-teal">隐私政策</a>
                <a href="#" className="hover:text-chinese-teal">服务条款</a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;