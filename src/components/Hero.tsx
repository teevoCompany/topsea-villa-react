import React, { useState } from 'react';
import heroBg from '../assets/herovid.mp4';
import media041 from '../assets/images/media_041.jpg';

const Hero = () => {
 const [checkIn, setCheckIn] = useState('');
 const [checkOut, setCheckOut] = useState('');
 const [guests, setGuests] = useState('2 Adults');
 const [villa, setVilla] = useState('Any Villa');

 const handleSearch = () => {
 const el = document.getElementById('villas');
 if (el) el.scrollIntoView({ behavior: 'smooth' });
 };

 return (
 <header id="home" className="relative w-full min-h-screen overflow-hidden bg-black pt-32 pb-32 flex flex-col">
  {/* ── Background Video ─────────────────── */}
  <div className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
    <video
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-full object-cover opacity-80"
    >
      <source src={heroBg} type="video/mp4" />
      <img
        src={media041}
        alt="Topseavilla Resort Fallback"
        className="w-full h-full object-cover opacity-80"
      />
    </video>
  </div>

 {/* ── Overlay ─────────────────────── */}
 <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60 pointer-events-none" style={{ zIndex: 1 }} />
 <div className="absolute inset-0 grid-overlay pointer-events-none" style={{ zIndex: 1, opacity: 0.3 }} />

 {/* ── Main Content ─────────────────────── */}
 <div className="relative flex-1 flex flex-col justify-center items-center w-full max-w-7xl mx-auto px-6" style={{ zIndex: 2 }}>
 <div className="w-full max-w-5xl text-center mx-auto flex flex-col items-center">
  {/* Badge Removed */}
 {/* Headline */}
 <h1
 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontWeight: 500, lineHeight: 0.95, textShadow: '0 0 30px rgba(40,40,40,0.95), 0 0 60px rgba(40,40,40,0.9), 0 0 100px rgba(40,40,40,0.8)' }}
 className="text-[4.5rem] sm:text-[5.5rem] md:text-[6.5rem] lg:text-[8.2rem] xl:text-[9.2rem] text-white tracking-tight mb-10 text-center drop-shadow-2xl"
 >
 Five-Star<br />
 <span className="italic text-[#C9A96E]">Beachfront</span> Luxury<br />
 at Topsea.
 </h1>

 {/* Subtext */}
 <p
 style={{ textShadow: '0 0 20px rgba(40,40,40,0.95), 0 0 40px rgba(40,40,40,0.9), 0 0 60px rgba(40,40,40,0.8)' }}
 className="text-base md:text-lg lg:text-xl text-white/90 max-w-2xl text-center mx-auto leading-relaxed font-light drop-shadow-lg"
 >
 Immerse yourself in the ultimate luxury stay. A curated five-star experience featuring exclusive oceanfront villas, private infinity pools, and world-class serenity.
 </p>
 </div>

 {/* Bottom: Island Booking Bar */}
 <div className="w-full max-w-5xl mx-auto mt-12 md:mt-16 flex justify-center">
 <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-2 flex flex-col md:flex-row items-stretch md:items-center gap-1 w-full shadow-2xl">
 {/* Check In */}
 <div className="flex-1 px-5 py-3.5 hover:bg-white/5 transition-colors rounded-xl cursor-pointer border-b md:border-b-0 md:border-r border-white/10">
 <label className="block text-[9px] tracking-[0.25em] uppercase text-white/60 mb-1 font-semibold">Check In</label>
 <input
 type="date"
 value={checkIn}
 onChange={e => setCheckIn(e.target.value)}
 className="bg-transparent text-sm text-white font-medium w-full outline-none cursor-pointer"
 style={{ minWidth: 110, colorScheme: 'dark' }}
 />
 </div>

 {/* Check Out */}
 <div className="flex-1 px-5 py-3.5 hover:bg-white/5 transition-colors rounded-xl cursor-pointer border-b md:border-b-0 md:border-r border-white/10">
 <label className="block text-[9px] tracking-[0.25em] uppercase text-white/60 mb-1 font-semibold">Check Out</label>
 <input
 type="date"
 value={checkOut}
 onChange={e => setCheckOut(e.target.value)}
 className="bg-transparent text-sm text-white font-medium w-full outline-none cursor-pointer"
 style={{ minWidth: 110, colorScheme: 'dark' }}
 />
 </div>

 {/* Guests */}
 <div className="flex-1 px-5 py-3.5 hover:bg-white/5 transition-colors rounded-xl cursor-pointer border-b md:border-b-0 md:border-r border-white/10">
 <label className="block text-[9px] tracking-[0.25em] uppercase text-white/60 mb-1 font-semibold">Guests</label>
 <select
 value={guests}
 onChange={e => setGuests(e.target.value)}
 className="bg-transparent text-sm text-white font-medium w-full outline-none cursor-pointer"
 >
 {['1 Adult','2 Adults','2 Adults, 1 Child','2 Adults, 2 Children','Group (5+)'].map(g => (
 <option key={g} value={g} className="bg-gray-900 text-white">{g}</option>
 ))}
 </select>
 </div>

 {/* Villa */}
 <div className="flex-1 px-5 py-3.5 hover:bg-white/5 transition-colors rounded-xl cursor-pointer">
 <label className="block text-[9px] tracking-[0.25em] uppercase text-white/60 mb-1 font-semibold">Villa</label>
 <select
 value={villa}
 onChange={e => setVilla(e.target.value)}
 className="bg-transparent text-sm text-white font-medium w-full outline-none cursor-pointer"
 >
 {['Any Villa','Villa A – Beachfront','Villa B – Garden Pool','Villa C – Ocean Estate','Villa D – Pool Suite'].map(v => (
 <option key={v} value={v} className="bg-gray-900 text-white">{v}</option>
 ))}
 </select>
 </div>

 {/* Search CTA */}
 <button
 onClick={handleSearch}
 className="flex-shrink-0 bg-[#C9A96E] hover:bg-[#E8D5A3] text-white font-semibold text-xs tracking-[0.2em] uppercase px-8 py-4 rounded-xl shadow-lg shadow-[#C9A96E]/20 transition-colors"
 >
 Search →
 </button>
 </div>
 </div>
 </div>
 </header>
 );
};

export default Hero;
