import React, { useState } from 'react';
import media023 from '../assets/images/media_023.jpg';
import { MapPin, X, ArrowRight } from 'lucide-react';

const pins = [
 { id: 1, x: 25, y: 65, title: "Beachfront Villa 1", type: "villas", desc: "Step directly onto the golden sands from your private deck." },
 { id: 2, x: 45, y: 75, title: "The Main Pool", type: "facilities", desc: "Our signature saltwater pool overlooking the ocean." },
 { id: 3, x: 60, y: 55, title: "Owner's Estate", type: "villas", desc: "The ultimate luxury compound with panoramic views." },
 { id: 4, x: 75, y: 80, title: "Ombak Restaurant", type: "dining", desc: "Authentic Thai and International cuisine served alfresco." },
 { id: 5, x: 35, y: 45, title: "Spa Safari", type: "facilities", desc: "Wellness center featuring a hot tub, sauna, and yoga classes." },
];

const InteractiveMap = () => {
 const [activePin, setActivePin] = useState<number | null>(null);
 const [filter, setFilter] = useState('all');

 const filteredPins = pins.filter(p => filter === 'all' || p.type === filter);

 return (
    <section id="tour" className="py-12 md:py-16 bg-white relative border-y border-gray-100 scroll-mt-24">
      {/* Embedded CSS for GPU-accelerated premium animations */}
      <style>{`
        @keyframes shadow-breath {
          0%, 100% {
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.22), 0 0 50px 10px rgba(0, 0, 0, 0.12);
          }
          50% {
            box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.28), 0 0 60px 15px rgba(0, 0, 0, 0.18);
            border-color: rgba(0, 0, 0, 0.2);
          }
        }
        @keyframes pin-glow {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
          }
          50% {
            transform: scale(1.08);
            filter: drop-shadow(0 10px 15px rgba(201, 169, 110, 0.3));
          }
        }
        .animate-shadow-breath {
          animation: shadow-breath 7s ease-in-out infinite;
          transition: border-color 1.5s ease;
        }
        .animate-pin-glow {
          animation: pin-glow 3s ease-in-out infinite;
        }
      `}</style>

      {/* Header Container */}
      <div className="relative z-10 max-w-[1600px] w-[94%] mx-auto px-2 md:px-4 mb-10 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#C9A96E] mb-4 block font-semibold">Virtual Tour</span>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }} className="text-4xl md:text-5xl text-gray-900">Explore the Property</h2>
        </div>
        
        <div className="flex gap-4">
          {['all', 'villas', 'facilities', 'dining'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[9px] uppercase tracking-[0.2em] px-5 py-2.5 border font-semibold transition-all ${filter === f ? 'bg-[#C9A96E] text-white border-[#C9A96E] shadow-md shadow-[#C9A96E]/20' : 'border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-900'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Map Container Wrapper */}
      <div className="relative z-10 max-w-[1600px] w-[94%] mx-auto px-2 md:px-4">
        {/* Outer Container: aspect-video on mobile, fixed height 720px on desktop, rounded-3xl for premium radius */}
        <div className="relative w-full aspect-video md:aspect-auto md:h-[720px] bg-gray-100 overflow-hidden cursor-crosshair rounded-3xl border border-gray-200/50 animate-shadow-breath">
          
          {/* Inner Wrapper: 16:9 aspect ratio, aligned to bottom on desktop so sky crops instead of pool/deck */}
          <div className="relative md:absolute md:bottom-0 md:left-0 w-full aspect-video z-0">
            {/* Map Background */}
            <img 
              src={media023} 
              alt="Property Aerial" 
              className="absolute inset-0 w-full h-full object-cover object-bottom"
            />
            {/* Soft Darkening Overlay to make the pins pop */}
            <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
            
            {/* Pins */}
            {filteredPins.map((pin) => (
              <div 
                key={pin.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              >
                <button 
                  onClick={() => setActivePin(pin.id)}
                  className="relative group focus:outline-none flex items-center justify-center animate-pin-glow"
                  style={{ animationDelay: `${pin.id * 0.4}s` }}
                >
                  <div className="absolute inset-0 rounded-full bg-[#C9A96E] opacity-35 animate-ping" style={{ animationDuration: '3s' }}></div>
                  <div className="relative z-10 w-10 h-10 rounded-full bg-[#C9A96E] text-white flex items-center justify-center border-2 border-white shadow-xl ">
                    <MapPin size={18} />
                  </div>
                  <span className="absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-widest uppercase font-bold text-white bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    {pin.title}
                  </span>
                </button>
              </div>
            ))}
          </div>

          {/* Inner shadow & Glossy overlay layer aligned with the corner radius (rounded-3xl) */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none z-10 shadow-[inset_0_4px_40px_rgba(0,0,0,0.45)] bg-gradient-to-tr from-black/10 via-transparent to-white/10"></div>

          {/* Active Pin Info Pop-up (absolute to outer container, styled with glassmorphism: bg-white/75 + backdrop-blur-xl) */}
          {activePin && (
            <div 
              className="absolute bottom-6 left-6 p-5 max-w-sm shadow-2xl z-30 border-l-2 border-[#C9A96E] bg-white/75 backdrop-blur-xl rounded-r-2xl"
            >
              <button 
                onClick={() => setActivePin(null)}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-900"
              >
                <X size={16} />
              </button>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#C9A96E] mb-1.5 block font-semibold">
                {pins.find(p => p.id === activePin)?.type}
              </span>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif' }} className="text-2xl text-gray-900 mb-1.5">
                {pins.find(p => p.id === activePin)?.title}
              </h3>
              <p className="text-[11px] font-light text-gray-600 mb-4 leading-relaxed">
                {pins.find(p => p.id === activePin)?.desc}
              </p>
              <button className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#C9A96E] hover:text-[#E8D5A3] font-semibold transition-colors">
                Discover More <ArrowRight size={10} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default InteractiveMap;
