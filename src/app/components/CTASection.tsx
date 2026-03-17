import { motion } from 'motion/react';
import { ArrowRight, MessageCircle, Handshake } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-32 bg-gradient-to-br from-[#F6B800] via-[#FFC83D] to-[#F6B800] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl lg:text-7xl text-white mb-6 leading-tight">
            Start Using Clean
            <br />
            Briquette Energy Today
          </h2>
          <p className="text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Join thousands of businesses already making the switch to sustainable, 
            efficient, and affordable bio-charcoal fuel.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 mb-20"
          >
          <a
           href="https://wa.me/6289661984968"
           target="_blank"
           rel="noopener noreferrer"
           className="group px-10 py-5 bg-white text-[#1A1A1A] rounded-full flex items-center gap-3 hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
           <MessageCircle className="w-6 h-6" />
           <span className="text-lg">Contact Us</span>
           <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
           <a
            href="https://instagram.com/brikam.bybiofire"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-10 py-5 bg-[#1A1A1A] text-white border-2 border-white/20 rounded-full flex items-center gap-3 hover:bg-[#2A2A2A] hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
            <Handshake className="w-6 h-6" />
            <span className="text-lg">Become Reseller</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 text-center">
            <div className="text-4xl text-white mb-2">24/7</div>
            <div className="text-white/80">Customer Support</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 text-center">
            <div className="text-4xl text-white mb-2">Fast</div>
            <div className="text-white/80">Nationwide Delivery</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 text-center">
            <div className="text-4xl text-white mb-2">100%</div>
            <div className="text-white/80">Quality Guarantee</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
