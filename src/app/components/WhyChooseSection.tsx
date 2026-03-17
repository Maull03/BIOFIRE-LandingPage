import { motion } from 'motion/react';
import { Clock, Sparkles, TrendingDown, Package } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Longer Heat',
    metric: '3x Duration',
    description: 'Extended burning time means less refueling and more productivity'
  },
  {
    icon: Sparkles,
    title: 'Cleaner Burning',
    metric: '90% Less Smoke',
    description: 'Healthier work environment with minimal emissions'
  },
  {
    icon: TrendingDown,
    title: 'Lower Cost',
    metric: '40% Savings',
    description: 'More economical than traditional charcoal over time'
  },
  {
    icon: Package,
    title: 'Stable Supply',
    metric: '24/7 Available',
    description: 'Reliable inventory and consistent quality guaranteed'
  }
];

export function WhyChooseSection() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-[#F6B800]/10 rounded-full mb-6">
            <span className="text-sm tracking-wide text-[#1A1A1A]">Why BRIKAM</span>
          </div>
          <h2 className="text-5xl lg:text-6xl text-[#1A1A1A] mb-6">
            The Clear Choice
          </h2>
          <p className="text-xl text-[#1A1A1A]/70 max-w-3xl mx-auto leading-relaxed">
            Experience superior performance and value with every briquette
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="bg-[#F5F5F5] rounded-3xl p-8 h-full hover:bg-white hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#F6B800]/30">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-[#F6B800] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl text-[#1A1A1A] mb-3">
                    {feature.title}
                  </h3>
                  
                  <div className="text-3xl text-[#F6B800] mb-4">
                    {feature.metric}
                  </div>
                  
                  <p className="text-[#1A1A1A]/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
