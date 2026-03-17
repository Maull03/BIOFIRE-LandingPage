import { motion } from 'motion/react';
import { Leaf, Target, Zap } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Renewable Energy',
    description: 'Converting biomass waste into sustainable fuel solutions for businesses'
  },
  {
    icon: Target,
    title: 'Our Mission',
    description: 'Providing affordable, eco-friendly fuel for SMEs while reducing biomass waste'
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Pioneering clean energy technology for culinary and industrial applications'
  }
];

export function AboutSection() {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-[#F6B800]/10 rounded-full mb-6">
            <span className="text-sm tracking-wide text-[#1A1A1A]">About BIO FIRE</span>
          </div>
          <h2 className="text-5xl lg:text-6xl text-[#1A1A1A] mb-6">
            Powering Tomorrow's Energy
          </h2>
          <p className="text-xl text-[#1A1A1A]/70 max-w-3xl mx-auto leading-relaxed">
            BIO FIRE is a renewable energy startup dedicated to producing high-quality biomass briquettes. 
            We transform agricultural waste into clean, efficient fuel that empowers small businesses and protects our environment.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#F5F5F5] rounded-3xl p-10 hover:bg-white hover:shadow-xl border border-transparent hover:border-[#F6B800]/20 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-[#F6B800] rounded-2xl flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl text-[#1A1A1A] mb-4">
                {feature.title}
              </h3>
              <p className="text-[#1A1A1A]/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}