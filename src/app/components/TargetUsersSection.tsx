import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const users = [
  {
    title: 'Sate Vendors',
    description: 'Perfect for street food vendors who need consistent heat for grilling satay and skewers',
    image: '/sate.jpg'
  },
  {
    title: 'Restaurant Grills',
    description: 'Ideal for restaurants requiring reliable, long-lasting heat for BBQ and grilled dishes',
    image: '/resto.jpg'
  },
  {
    title: 'BBQ Enthusiasts',
    description: 'Great for home BBQ lovers seeking premium, eco-friendly fuel for weekend grilling',
    image: '/bbq.jpg'
  },
  {
    title: 'Camping Communities',
    description: 'Essential for outdoor enthusiasts who want clean, sustainable campfire fuel',
    image: '/camping.jpg'
  }
];

export function TargetUsersSection() {
  return (
    <section className="py-32 bg-[#F5F5F5]">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-white rounded-full mb-6 border border-[#F6B800]/20">
            <span className="text-sm tracking-wide text-[#1A1A1A]">Who We Serve</span>
          </div>
          <h2 className="text-5xl lg:text-6xl text-[#1A1A1A] mb-6">
            Built For Every User
          </h2>
          <p className="text-xl text-[#1A1A1A]/70 max-w-3xl mx-auto leading-relaxed">
            From street vendors to outdoor enthusiasts, BRIKAM powers diverse communities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {users.map((user, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-[#F6B800]/30">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={user.image}
                    alt={user.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl text-[#1A1A1A] mb-3">
                    {user.title}
                  </h3>
                  <p className="text-[#1A1A1A]/70 leading-relaxed">
                    {user.description}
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
