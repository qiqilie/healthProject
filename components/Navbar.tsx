import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';
import { Section } from '../types';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentSection: Section;
  onNavigate: (section: Section) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-chinese-paper/95 shadow-md py-2' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate(Section.HOME)}>
            <div className="w-10 h-10 bg-chinese-teal rounded-full flex items-center justify-center text-chinese-gold border-2 border-chinese-gold">
                <span className="font-serif font-bold text-2xl">元</span>
            </div>
            <span className={`font-serif text-2xl font-bold tracking-widest ${isScrolled ? 'text-chinese-teal' : 'text-chinese-teal'}`}>
                元气养生
            </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.value}
              onClick={() => onNavigate(item.value as Section)}
              className={`text-base tracking-wide transition-colors duration-300 font-medium ${
                currentSection === item.value
                  ? 'text-chinese-teal font-bold border-b-2 border-chinese-gold'
                  : 'text-ink-gray hover:text-chinese-teal'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-chinese-teal"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-chinese-paper shadow-xl border-t border-stone-200">
          <div className="flex flex-col py-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  onNavigate(item.value as Section);
                  setMobileMenuOpen(false);
                }}
                className={`py-3 px-6 text-left text-lg ${
                  currentSection === item.value
                    ? 'text-chinese-teal bg-stone-100 font-bold'
                    : 'text-ink-gray'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;