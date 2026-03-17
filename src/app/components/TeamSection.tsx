import { motion } from 'motion/react';
import { Instagram, Mail } from 'lucide-react';

const founders = [
  {
    name: 'Rifki Jiad Jamaludin',
    role: 'CEO & Founder',
    bio: 'CEO & Founder driving vision, innovation, and sustainable business growth.',
    Instagram: 'https://instagram.com/rifkijiadjamaludin',
    email: 'rifkijiadjamalu@gmail.com',
    image: '/rifki.jpeg'
  },
  {
    name: 'Maulana Fikri',
    role: 'Financial Manager, Marketing & Developer',
    bio: 'Financial Manager, Marketing Strategist & Developer with a strong focus on data-driven decisions, digital growth, and scalable web solutions.',
    Instagram: 'https://instagram.com/03fkrii__',
    email: 'maulanafikri.work@gmail.com',
    image: '/fikri.jpeg'
  },
  {
    name: 'Ade Wahyu Warpudin',
    role: 'Design & Creative Manager',
    bio: 'Design & Creative Manager focused on crafting impactful visuals, user-centered experiences, and strong brand identities.',
    Instagram: 'https://instagram.com/adx.www',
    email: 'adewahyuwrpdn@gmail.com',
    image: '/ade.jpeg'
  },
  {
    name: 'Sarip Hidayat',
    role: 'Production & Operations Manager',
    bio: 'Production & Operations Manager ensuring efficient processes, quality output, and smooth day-to-day operations.',
    Instagram: 'https://instagram.com/abang_joss150',
    email: 'linda@biofire.com',
    image: '/sarip.jpeg'
  }
];

export function TeamSection() {
  return (
    <section id="team" className="py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-[#F6B800]/10 rounded-full mb-6">
            <span className="text-sm tracking-wide text-[#1A1A1A]">
              Leadership Team
            </span>
          </div>

          <h2 className="text-5xl lg:text-6xl text-[#1A1A1A] mb-6">
            Meet Our Founders
          </h2>

          <p className="text-xl text-[#1A1A1A]/70 max-w-3xl mx-auto leading-relaxed">
            Passionate individuals dedicated to creating sustainable energy solutions
          </p>
        </motion.div>

        {/* TEAM GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {founders.map((founder, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-[#F5F5F5] rounded-3xl overflow-hidden hover:bg-white hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#F6B800]/30">
                
                {/* AVATAR (FIXED) */}
                <div className="aspect-square bg-gradient-to-br from-[#F6B800]/20 to-[#FFC83D]/10 relative">
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    
                    <div className="w-32 h-32 rounded-full overflow-hidden bg-[#F6B800] flex items-center justify-center">
                      {founder.image ? (
                        <img
                          src={founder.image}
                          alt={founder.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      ) : (
                        <span className="text-5xl text-white">
                          {founder.name.charAt(0)}
                        </span>
                      )}
                    </div>

                  </div>

                </div>

                {/* INFO */}
                <div className="p-8">
                  <h3 className="text-2xl text-[#1A1A1A] mb-2">
                    {founder.name}
                  </h3>

                  <div className="text-sm text-[#F6B800] mb-4">
                    {founder.role}
                  </div>

                  <p className="text-sm text-[#1A1A1A]/70 mb-6 leading-relaxed">
                    {founder.bio}
                  </p>

                  {/* SOCIAL */}
                  <div className="flex gap-3">
                    <a
                      href={founder.Instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white border border-[#1A1A1A]/10 rounded-full flex items-center justify-center hover:bg-[#F6B800] hover:border-[#F6B800] transition-all duration-300 group/link"
                    >
                      <Instagram className="w-5 h-5 text-[#1A1A1A] group-hover/link:text-white" />
                    </a>

                    <a
                      href={`mailto:${founder.email}`}
                      className="w-10 h-10 bg-white border border-[#1A1A1A]/10 rounded-full flex items-center justify-center hover:bg-[#F6B800] hover:border-[#F6B800] transition-all duration-300 group/link"
                    >
                      <Mail className="w-5 h-5 text-[#1A1A1A] group-hover/link:text-white" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 bg-[#F5F5F5] rounded-3xl p-12 text-center"
        >
          <h3 className="text-3xl text-[#1A1A1A] mb-4">
            Join Our Mission
          </h3>

          <p className="text-xl text-[#1A1A1A]/70 mb-8 max-w-3xl mx-auto leading-relaxed">
            We're always looking for talented individuals who share our passion for sustainability 
            and innovation. Help us build a cleaner future.
          </p>

          <button className="px-8 py-4 bg-[#F6B800] text-[#1A1A1A] rounded-full hover:shadow-xl hover:shadow-[#F6B800]/20 transition-all duration-300">
            View Open Positions
          </button>
        </motion.div>

      </div>
    </section>
  );
}