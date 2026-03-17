import { motion } from 'motion/react';
import { Flame, Wind, Sparkles, DollarSign, Leaf } from 'lucide-react';

const advantages = [
  {
    icon: Flame,
    title: 'Long Burning Duration',
    description: 'Burns up to 3x longer than traditional charcoal'
  },
  {
    icon: Wind,
    title: 'Minimal Smoke',
    description: 'Clean combustion with 90% less smoke emissions'
  },
  {
    icon: Sparkles,
    title: 'Low Ash Residue',
    description: 'Produces minimal ash for easier cleanup'
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    description: '100% biomass fuel from renewable sources'
  },
  {
    icon: DollarSign,
    title: 'Cost Effective',
    description: 'Affordable pricing for small businesses'
  }
];

const packages = [
  { size: '1kg', price: 'Starter', description: 'Perfect for testing' },
  { size: '3kg', price: 'Standard', description: 'Most popular choice', highlight: true },
  { size: '5kg', price: 'Business', description: 'Best value for SMEs' },
  { size: 'Bulk', price: 'Enterprise', description: 'Custom quantities' }
];

export function ProductSection() {
  return (
    <section id="product" className="py-32 bg-[#F5F5F5]">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-white rounded-full mb-6 border border-[#F6B800]/20">
            <span className="text-sm tracking-wide text-[#1A1A1A]">Our Product</span>
          </div>
          <h2 className="text-5xl lg:text-6xl text-[#1A1A1A] mb-6">
            Meet BRIKAM
          </h2>
          <p className="text-xl text-[#1A1A1A]/70 max-w-3xl mx-auto leading-relaxed">
            Premium bio-charcoal briquettes engineered for superior performance and sustainability
          </p>
        </motion.div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {advantages.map((advantage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#F6B800]/30"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#F6B800]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <advantage.icon className="w-6 h-6 text-[#F6B800]" />
                </div>
                <div>
                  <h3 className="text-lg text-[#1A1A1A] mb-2">
                    {advantage.title}
                  </h3>
                  <p className="text-sm text-[#1A1A1A]/70">
                    {advantage.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Packaging Variants */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl text-[#1A1A1A] text-center mb-12">
            Choose Your Package
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative bg-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 border-2 ${
                  pkg.highlight 
                    ? 'border-[#F6B800] shadow-xl' 
                    : 'border-transparent hover:border-[#F6B800]/30'
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#F6B800] rounded-full">
                    <span className="text-xs text-white">Popular</span>
                  </div>
                )}
                <div className="text-center">
                  <div className="text-5xl text-[#F6B800] mb-4">
                    {pkg.size}
                  </div>
                  <div className="text-xl text-[#1A1A1A] mb-2">
                    {pkg.price}
                  </div>
                  <p className="text-sm text-[#1A1A1A]/70">
                    {pkg.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}