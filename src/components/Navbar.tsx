import React, { useState, useEffect } from 'react';
import logoImg from '../assets/topsea logo.jpg';

const Navbar = () => {
 const [scrolled, setScrolled] = useState(false);
 const [open, setOpen] = useState(false);

 useEffect(() => {
 const onScroll = () => setScrolled(window.scrollY > 60);
 window.addEventListener('scroll', onScroll);
 return () => window.removeEventListener('scroll', onScroll);
 }, []);

 const links = [
 { href: '#villas', label: 'Villas' },
 { href: '#experience', label: 'Experience' },
 { href: '#tour', label: 'Virtual Tour' },
 { href: '#gallery', label: 'Gallery' },
 { href: '#booking', label: 'Reserve' },
 ];

 return (
 <nav
 className={`fixed top-0 w-full z-50 transition-all duration-300 ${
 scrolled
 ? 'bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm'
 : 'bg-transparent'
 }`}
 >
 <div className="relative max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
 {/* Logo */}
 <div className="flex flex-1">
 <a href="#" className="flex items-center gap-3">
 <div className={`w-9 h-9 flex items-center justify-center rounded-full border shadow-sm transition-colors overflow-hidden ${scrolled ? 'bg-white border-gray-200' : 'bg-white/10 border-white/20 backdrop-blur-md'}`}>
 <img src={logoImg} alt="Topsea Logo" className="w-full h-full object-cover object-center" />
 </div>
 <span className={`text-sm tracking-[0.3em] uppercase transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`} style={{fontFamily:'Cormorant Garamond,serif',fontWeight:400}}>
 Topsea
 </span>
 </a>
 </div>

 {/* Desktop Nav */}
 <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 rounded-full backdrop-blur-xl border px-2 py-1 shadow-sm transition-colors ${scrolled ? 'bg-white/50 border-gray-200' : 'bg-white/10 border-white/20'}`}>
 {links.slice(0, 4).map(l => (
 <a
 key={l.href}
 href={l.href}
 className={`px-4 py-2 rounded-full text-xs tracking-widest uppercase transition-colors ${
 scrolled 
 ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100' 
 : 'text-white/80 hover:text-white hover:bg-white/10'
 }`}
 >
 {l.label}
 </a>
 ))}
 </div>

 {/* CTA */}
 <div className="flex flex-1 justify-end items-center gap-4">
 <a
 href="#booking"
 className="hidden md:flex items-center gap-2 bg-[#C9A96E] text-white text-xs tracking-[0.2em] uppercase px-6 py-2.5 font-medium hover:bg-[#E8D5A3] transition-colors rounded-full"
 >
 Reserve
 </a>
 <button
 onClick={() => setOpen(!open)}
 className={`md:hidden w-9 h-9 flex items-center justify-center rounded-full border transition-colors ${scrolled ? 'bg-gray-100 border-gray-200 text-gray-900' : 'bg-white/10 border-white/20 text-white backdrop-blur-md'}`}
 >
 <span className="text-lg leading-none">{open ? '✕' : '☰'}</span>
 </button>
 </div>
 </div>

 {/* Mobile Menu */}
 {open && (
 <div
 className="md:hidden mx-4 mb-4 rounded-2xl bg-white border border-gray-100 p-4 shadow-xl"
 >
 {links.map(l => (
 <a
 key={l.href}
 href={l.href}
 onClick={() => setOpen(false)}
 className="block px-4 py-3 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-xl "
 >
 {l.label}
 </a>
 ))}
 </div>
 )}
 </nav>
 );
};

export default Navbar;
