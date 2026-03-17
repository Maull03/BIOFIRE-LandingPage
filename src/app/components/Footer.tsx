import { motion } from 'motion/react';
import { MapPin, Mail, Phone, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const footerLinks = {
  product: [
    { label: 'Features', href: '#' },
    { label: 'Pricing', href: '#' },
    { label: 'Packaging', href: '#' },
    { label: 'Quality', href: '#' }
  ],
  company: [
    { label: 'About Us', href: '#' },
    { label: 'Our Team', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press Kit', href: '#' }
  ],
  support: [
    { label: 'Contact', href: '#' },
    { label: 'FAQ', href: '#' },
    { label: 'Shipping', href: '#' },
    { label: 'Returns', href: '#' }
  ],
  legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Licenses', href: '#' }
  ]
};

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com/biofire', label: 'Instagram' },
  { icon: Facebook, href: 'https://facebook.com/biofire', label: 'Facebook' },
  { icon: Twitter, href: 'https://twitter.com/biofire', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com/company/biofire', label: 'LinkedIn' }
];

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="container mx-auto px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-6 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <img
                  src="/Logo111.png"
                  alt="Bio Fire"
                  className="h-10 w-auto object-contain"
                />
                <div>
                  <div className="text-2xl text-white">BIO FIRE</div>
                  <div className="text-sm text-[#F6B800]">Clean Energy Solutions</div>
                </div>
              </div>
              
              <p className="text-white/70 mb-6 leading-relaxed">
                Transforming biomass waste into sustainable energy solutions for a cleaner future.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <a href="https://wa.me/6289661984968" className="flex items-center gap-3 text-white/70 hover:text-[#F6B800] transition-colors group">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-[#F6B800]/10">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span>+62 896-6198-4968</span>
                </a>
                
                <a href="mailto:brikam.bybiofair@gmail.com" className="flex items-center gap-3 text-white/70 hover:text-[#F6B800] transition-colors group">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-[#F6B800]/10">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span>brikam.bybiofair@gmail.com</span>
                </a>
                
                <div className="flex items-start gap-3 text-white/70">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span>Kadugede Village<br />Kuningan, Indonesia </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links Columns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg text-white mb-6">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-white/70 hover:text-[#F6B800] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg text-white mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-white/70 hover:text-[#F6B800] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg text-white mb-6">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-white/70 hover:text-[#F6B800] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg text-white mb-6">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-white/70 hover:text-[#F6B800] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-white/70 text-sm">
              © 2026 BIO FIRE. All rights reserved.
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#F6B800] transition-all duration-300 group"
                >
                  <social.icon className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
