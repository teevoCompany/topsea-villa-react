import React from 'react';
import { ArrowRight } from 'lucide-react';
import foodImg from '../assets/images/food.webp';
import spaImg from '../assets/images/spa1.avif';
import media038 from '../assets/images/media_038.jpg';
import media013 from '../assets/images/media_013.jpg';

const experiences = [
  {
    id: 1,
    category: "Culinary",
    title: "Ombak Restaurant",
    desc: "A masterclass in coastal dining. Our executive chef curates daily menus featuring line-caught local seafood and organic produce, served alfresco with uninterrupted ocean views.",
    img: foodImg,
  },
  {
    id: 2,
    category: "Wellness",
    title: "The Spa Safari",
    desc: "Embark on a wellness journey hidden within the tropical cliffside. Traditional Thai healing therapies meet modern wellness practices in our open-air treatment pavilions.",
    img: spaImg,
  },
  {
    id: 3,
    category: "Lifestyle",
    title: "Oceanfront Living",
    desc: "Step directly from your villa onto pristine, private sands. Whether it's a sunrise yoga session or a private beach picnic, the ocean dictates the pace of your day.",
    img: media038,
  },
  {
    id: 4,
    category: "Events",
    title: "Private Parties",
    desc: "From intimate beachfront weddings to vibrant sunset parties. Our dedicated event team crafts unforgettable moments tailored exactly to your vision.",
    img: media013,
  }
];

const Experience = () => {
  return (
    <section id="experience" className="bg-[#FAF9F6] py-32">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
          <div>
            <span className="block text-[9px] tracking-[0.35em] uppercase text-[#C9A96E] mb-5 font-semibold">
              The Topsea Lifestyle
            </span>
            <h2
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, lineHeight: 1 }}
              className="text-5xl md:text-6xl text-gray-900"
            >
              Beyond the <span className="italic text-gray-500">Villa</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-sm text-gray-500 font-light leading-relaxed">
              Discover a world of curated experiences designed to elevate your stay. From private oceanfront dining to immersive wellness journeys, every moment is crafted to absolute perfection.
            </p>
          </div>
        </div>

        {/* Modern Interactive Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:h-[700px]">
          {experiences.map((exp) => (
            <div 
              key={exp.id} 
              className="group relative overflow-hidden flex flex-col justify-end bg-gray-900 cursor-pointer h-[500px] lg:h-auto rounded-2xl"
            >
              {/* Background Image with Zoom */}
              <img 
                src={exp.img} 
                alt={exp.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Content */}
              <div className="relative p-8 md:p-10 transform lg:translate-y-16 lg:group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <span className="text-[9px] tracking-[0.3em] uppercase text-[#C9A96E] font-bold mb-4 block lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {exp.category}
                </span>
                
                <h3 
                  style={{ fontFamily: 'Cormorant Garamond, serif' }} 
                  className="text-3xl md:text-4xl text-white mb-4"
                >
                  {exp.title}
                </h3>
                
                <p className="text-sm text-white/80 font-light leading-relaxed mb-8 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-500 delay-150 transform lg:translate-y-4 lg:group-hover:translate-y-0">
                  {exp.desc}
                </p>

                <button className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-white font-semibold border-b border-white/30 pb-1 hover:text-[#C9A96E] hover:border-[#C9A96E] transition-colors duration-300 w-fit">
                  Discover More <ArrowRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
