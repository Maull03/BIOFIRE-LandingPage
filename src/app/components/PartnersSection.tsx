import { motion } from 'motion/react';
import { Store, ShoppingBag, Home, Building2 } from 'lucide-react';

const partnerCategories = [
  {
    icon: Store,
    title: 'Retail Partners',
    count: '150+',
    description: 'Distribution stores nationwide'
  },
  {
    icon: ShoppingBag,
    title: 'Culinary SMEs',
    count: '800+',
    description: 'Food vendors and restaurants'
  },
  {
    icon: Home,
    title: 'Local Communities',
    count: '50+',
    description: 'Village cooperatives'
  },
  {
    icon: Building2,
    title: 'Corporate Clients',
    count: '25+',
    description: 'Hotels and catering services'
  }
];

const partnerLogos = [
  'Pabrik Giling Padi Mas Ade (Penyedia Sekam)',
  'Tengkulak Kemiri Pak Eko (Penyedia Cangkang Kemiri)',
  'UMKM Santan Kelapa Makmur (Penyedia Tempurung Kelapa)',
  'Toko Kelontong Barokah (Desa Kadugede)',
  'CV Kuningan Energi Mandiri',
  'Warung Sembako Bu Siti',
  'Sate Ayam Madura Cak Mus',
  'Ikan Bakar Mang Pudin',
  'Nasi Bakar Ibu Anah',
  'Kedai Sate Cilimus',
  'Sate Ayam Kambing Pak Amat',
  'Sate Ayam Maranggi Pak Haji',
  'Toko Plastik & Bahan Kue Bu Yen'
];

export function PartnersSection() {
  return (
    <section id="partners" className="py-32 bg-[#F5F5F5]">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-white rounded-full mb-6 border border-[#F6B800]/20">
            <span className="text-sm tracking-wide text-[#1A1A1A]">Partnership Network</span>
          </div>
          <h2 className="text-5xl lg:text-6xl text-[#1A1A1A] mb-6">
            Trusted By Thousands
          </h2>
          <p className="text-xl text-[#1A1A1A]/70 max-w-3xl mx-auto leading-relaxed">
            Building strong relationships with businesses and communities across the country
          </p>
        </motion.div>

        {/* Partner Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {partnerCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#F6B800]/30"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#F6B800]/10 rounded-2xl flex items-center justify-center mb-6">
                  <category.icon className="w-8 h-8 text-[#F6B800]" />
                </div>
                
                <div className="text-4xl text-[#F6B800] mb-2">
                  {category.count}
                </div>
                
                <h3 className="text-xl text-[#1A1A1A] mb-2">
                  {category.title}
                </h3>
                
                <p className="text-sm text-[#1A1A1A]/70">
                  {category.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partner Logos Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl text-[#1A1A1A] text-center mb-12">
            Featured Partners
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {partnerLogos.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 flex items-center justify-center hover:shadow-lg transition-all duration-300 border border-[#F6B800]/10"
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#F6B800]/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <Store className="w-6 h-6 text-[#F6B800]" />
                  </div>
                  <span className="text-sm text-[#1A1A1A]/70">{partner}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA for Partners */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-[#F6B800] to-[#FFC83D] rounded-3xl p-12 text-center"
        >
          <h3 className="text-3xl text-white mb-4">
            Become a Distribution Partner
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join our growing network and bring sustainable energy solutions to your community
          </p>
          <motion.a
            href="https://forms.gle/aBDGADtiJgBoL4z79"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-white text-[#1A1A1A] rounded-full hover:shadow-xl transition-all duration-300 inline-block"
          >
            Apply for Partnership
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}