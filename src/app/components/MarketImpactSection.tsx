import { motion } from 'motion/react';
import { Recycle, Users, TreePine, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: Recycle,
    value: '50K+',
    unit: 'Tons',
    label: 'Biomass Waste Recycled',
    color: '#F6B800'
  },
  {
    icon: Users,
    value: '1,200+',
    unit: 'SMEs',
    label: 'Small Businesses Supported',
    color: '#F6B800'
  },
  {
    icon: TreePine,
    value: '25K+',
    unit: 'Trees',
    label: 'Equivalent Trees Saved',
    color: '#F6B800'
  },
  {
    icon: TrendingUp,
    value: '85%',
    unit: 'Growth',
    label: 'Annual Market Growth',
    color: '#F6B800'
  }
];

export function MarketImpactSection() {
  return (
    <section className="py-32 bg-gradient-to-br from-[#1A1A1A] via-[#1A1A1A] to-[#2A2A2A] text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F6B800]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F6B800]/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-white/10 rounded-full mb-6 border border-white/20">
            <span className="text-sm tracking-wide text-white">Our Impact</span>
          </div>
          <h2 className="text-5xl lg:text-6xl text-white mb-6">
            Making a Difference
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Real numbers, real impact. See how BRIKAM is transforming communities and the environment.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 hover:border-[#F6B800]/50 transition-all duration-300">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-[#F6B800]/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-8 h-8 text-[#F6B800]" />
                  </div>
                  
                  <div className="mb-2">
                    <span className="text-5xl text-white">
                      {stat.value}
                    </span>
                    <span className="text-2xl text-[#F6B800] ml-2">
                      {stat.unit}
                    </span>
                  </div>
                  
                  <p className="text-white/70 leading-relaxed">
                    {stat.label}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Impact Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 bg-white/5 backdrop-blur-sm rounded-3xl p-12 border border-white/10"
        >
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-2xl text-white/90 leading-relaxed mb-6">
              "By choosing BRIKAM, you're not just getting premium fuel – you're joining a movement 
              that supports local farmers, reduces waste, and protects our planet for future generations."
            </p>
            <div className="text-[#F6B800]">— BIO FIRE Team</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
