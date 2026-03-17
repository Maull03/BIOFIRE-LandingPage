import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F6B800]/10 via-white to-[#FFC83D]/5">
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-[#F6B800]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#FFC83D]/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 lg:px-12 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-2 bg-[#F6B800]/10 rounded-full">
              <span className="text-sm tracking-wide text-[#1A1A1A]">Renewable Energy Innovation</span>
            </div>
            
            <h1 className="text-6xl lg:text-7xl tracking-tight text-[#1A1A1A] leading-[1.1]">
              BRIKAM
              <br />
              <span className="text-[#F6B800]">Clean & Efficient</span>
              <br />
              Bio Charcoal Energy
            </h1>
            
            <p className="text-xl text-[#1A1A1A]/70 max-w-xl leading-relaxed">
              Premium eco-friendly briquette fuel made from biomass waste. 
              Sustainable energy solution for culinary businesses and beyond.
            </p>
            
            <div className="flex flex-wrap gap-4">
            <motion.a
             href="https://instagram.com/brikam.bybiofire"
             target="_blank"
             rel="noopener noreferrer"
             whileHover={{ scale: 1.02 }}
             whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-[#F6B800] text-[#1A1A1A] rounded-full flex items-center gap-2 shadow-lg shadow-[#F6B800]/20 transition-shadow hover:shadow-xl hover:shadow-[#F6B800]/30"
            >
               Explore Product
             <ArrowRight className="w-5 h-5" />
             </motion.a>
              
            <motion.a
              href="#partners"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-white border-2 border-[#1A1A1A]/10 text-[#1A1A1A] rounded-full transition-colors hover:border-[#F6B800]/50"
            >
              Become Partner
            </motion.a>
            </div>
          </motion.div>
          
          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="/produk.jpg"
                alt="BRIKAM Bio Charcoal Briquette"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/20 to-transparent" />
            </div>
            
            {/* Floating stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 border border-[#F5F5F5]"
            >
              <div className="text-4xl text-[#F6B800] mb-1">3x</div>
              <div className="text-sm text-[#1A1A1A]/70">Longer Burning</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-6 border border-[#F5F5F5]"
            >
              <div className="text-4xl text-[#F6B800] mb-1">90%</div>
              <div className="text-sm text-[#1A1A1A]/70">Less Smoke</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
