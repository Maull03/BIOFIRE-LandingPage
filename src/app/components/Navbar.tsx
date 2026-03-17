import { motion } from 'motion/react';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Product', href: '#product' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Partners', href: '#partners' },
  { label: 'Team', href: '#team' }
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-[#1A1A1A]/5"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-4 group">
            <img
              src="/Logo111.png"
              alt="Bio Fire"
              className="h-9 w-auto object-contain"
            />

            <div>
              <div className="text-xl font-semibold text-[#1A1A1A]">BIO FIRE</div>
              <div className="text-xs font-medium text-[#F6B800] tracking-wider">
                BRIKAM
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-[#1A1A1A]/70 hover:text-[#F6B800] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#F6B800] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          {/* <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-3 bg-[#F6B800] text-[#1A1A1A] rounded-full hover:shadow-lg hover:shadow-[#F6B800]/20 transition-all duration-300">
              Get Started
            </button>
          </div> */}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#F5F5F5] transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-[#1A1A1A]" />
            ) : (
              <Menu className="w-6 h-6 text-[#1A1A1A]" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-6 border-t border-[#1A1A1A]/5"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 text-[#1A1A1A]/70 hover:text-[#F6B800] hover:bg-[#F5F5F5] rounded-lg transition-all"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 bg-[#F6B800] text-[#1A1A1A] rounded-full hover:shadow-lg transition-all"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
