import React from 'react';
import media008 from '../assets/images/media_008.jpg';
import media043 from '../assets/images/media_043.jpg';
import media017 from '../assets/images/media_017.jpg';


const Gallery = () => {
  return (
    <section id="gallery" className="bg-gray-50 py-32 px-6 border-t border-gray-100">
      <div className="w-[85%] max-w-[1800px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="block text-[9px] tracking-[0.35em] uppercase text-[#C9A96E] mb-4 font-semibold">
              Visual Journey
            </span>
            <h2
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, lineHeight: 1 }}
              className="text-4xl md:text-5xl text-gray-900"
            >
              A Glimpse of <span className="italic text-gray-500">Topsea</span>
            </h2>
          </div>
          <button className="text-[10px] tracking-[0.2em] uppercase text-gray-900 font-semibold border-b border-gray-200 pb-1 hover:text-[#C9A96E] hover:border-[#C9A96E]">
            View Full Gallery
          </button>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2 auto-rows-[350px]">
          
          {/* Item 1 - Large Left */}
          <div className="md:col-span-7 row-span-2 relative overflow-hidden group rounded-2xl bg-gray-200">
            <img 
              src={media008} 
              alt="Luxury beachfront view" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-8 transition-opacity duration-500">
              <span className="text-white font-serif text-2xl">The Beachfront</span>
            </div>
          </div>

          {/* Item 2 - Top Right */}
          <div className="md:col-span-5 row-span-1 relative overflow-hidden group rounded-2xl bg-gray-200">
            <img 
              src={media043} 
              alt="Dining Experience" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-6 transition-opacity duration-500">
              <span className="text-white font-serif text-xl">Culinary Excellence</span>
            </div>
          </div>

          {/* Item 3 - Bottom Right */}
          <div className="md:col-span-5 row-span-1 relative overflow-hidden group rounded-2xl bg-gray-200">
            <img 
              src={media017} 
              alt="Private Pool" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-6 transition-opacity duration-500">
              <span className="text-white font-serif text-xl">Private Oasis</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Gallery;
