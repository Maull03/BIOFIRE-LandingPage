import { motion } from 'motion/react';
import { Wheat, Flame, Maximize2, Package } from 'lucide-react';

const steps = [
  {
    icon: Wheat,
    number: '01',
    title: 'Biomass Collection',
    description: 'Sourcing agricultural waste from local farms and communities'
  },
  {
    icon: Flame,
    number: '02',
    title: 'Carbonization',
    description: 'Converting biomass into bio-char through controlled pyrolysis'
  },
  {
    icon: Maximize2,
    number: '03',
    title: 'Compression',
    description: 'High-pressure molding creates dense, uniform briquettes'
  },
  {
    icon: Package,
    number: '04',
    title: 'Quality Packaging',
    description: 'Sealed packaging ensures freshness and easy handling'
  }
];

export function ProductionProcessSection() {
  return (
    <section id="process" className="py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-[#F6B800]/10 rounded-full mb-6">
            <span className="text-sm tracking-wide text-[#1A1A1A]">Our Process</span>
          </div>
          <h2 className="text-5xl lg:text-6xl text-[#1A1A1A] mb-6">
            From Waste to Energy
          </h2>
          <p className="text-xl text-[#1A1A1A]/70 max-w-3xl mx-auto leading-relaxed">
            A simple, sustainable production process that transforms agricultural waste into premium fuel
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#F6B800]/20 via-[#F6B800] to-[#F6B800]/20 -translate-y-1/2" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-[#F5F5F5] rounded-3xl p-8 hover:bg-white hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#F6B800]/30 relative z-10">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#F6B800] rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white text-sm">{step.number}</span>
                  </div>
                  
                  <div className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md">
                      <step.icon className="w-10 h-10 text-[#F6B800]" />
                    </div>
                    
                    <h3 className="text-2xl text-[#1A1A1A] mb-4">
                      {step.title}
                    </h3>
                    
                    <p className="text-[#1A1A1A]/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quality Assurance Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#F6B800]/10 rounded-3xl p-8 border-2 border-[#F6B800]/20"
        >
          <div className="text-center max-w-3xl mx-auto">
            <h4 className="text-2xl text-[#1A1A1A] mb-3">
              Quality Guaranteed
            </h4>
            <p className="text-[#1A1A1A]/70 leading-relaxed">
              Every batch undergoes rigorous quality control testing to ensure consistent burning 
              performance, minimal emissions, and maximum heat output. Our ISO-certified facility 
              maintains the highest standards in biomass fuel production.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}