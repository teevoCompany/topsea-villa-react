import React from 'react';
import { Camera } from 'lucide-react';

const Footer = () => (
 <footer className="bg-white text-gray-900 pt-24 pb-12 border-t border-gray-100">
 <div className="max-w-7xl mx-auto px-6">
 <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">

 {/* Brand */}
 <div className="col-span-1 md:col-span-1">
 <h2
 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, letterSpacing: '0.15em' }}
 className="text-2xl uppercase text-gray-900 mb-4"
 >
 Topsea
 </h2>
 <p className="text-xs font-light text-gray-500 leading-relaxed mb-6">
 Ban Bo Yai, Hua Hin / Cha-am,<br />Phetchaburi, Thailand.<br /><br />
 The ultimate five-star beachfront luxury stay.
 </p>
 <a
 href="https://www.instagram.com/topseavilla/"
 target="_blank"
 rel="noreferrer"
 className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-gray-400 hover:text-[#C9A96E] "
 >
 <Camera size={14} /> @topseavilla
 </a>
 </div>

 {/* Experience */}
 <div>
 <h4 className="text-[9px] uppercase tracking-[0.25em] text-gray-400 mb-6 font-semibold">Experience</h4>
 <ul className="space-y-4 text-xs font-medium text-gray-500">
 {['The Villas','Dining','Spa & Wellness','Water Activities','Cultural Excursions'].map(l => (
 <li key={l}><a href="#" className="hover:text-gray-900 ">{l}</a></li>
 ))}
 </ul>
 </div>

 {/* Information */}
 <div>
 <h4 className="text-[9px] uppercase tracking-[0.25em] text-gray-400 mb-6 font-semibold">Information</h4>
 <ul className="space-y-4 text-xs font-medium text-gray-500">
 {['Our Story','Location & Directions','Contact Us','Careers','Press & Media'].map(l => (
 <li key={l}><a href="#" className="hover:text-gray-900 ">{l}</a></li>
 ))}
 </ul>
 </div>

 {/* Newsletter */}
 <div>
 <h4 className="text-[9px] uppercase tracking-[0.25em] text-gray-400 mb-6 font-semibold">Stay Connected</h4>
 <p className="text-xs font-light text-gray-500 mb-6 leading-relaxed">
 Exclusive access to seasonal offers, curated packages, and private events.
 </p>
 <div className="flex border-b border-gray-200 pb-2">
 <input
 type="email"
 placeholder="Email address"
 className="bg-transparent w-full text-xs outline-none text-gray-900 placeholder-gray-300 font-medium"
 />
 <button className="text-[9px] uppercase tracking-[0.2em] text-[#C9A96E] hover:text-gray-900 whitespace-nowrap ml-2 font-bold">
 Join
 </button>
 </div>
 </div>
 </div>

 {/* Bottom Bar */}
 <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
 <p>© 2026 Topseavilla Co., Ltd. All Rights Reserved.</p>
 <div className="flex gap-6">
 <a href="#" className="hover:text-gray-900 ">Privacy Policy</a>
 <a href="#" className="hover:text-gray-900 ">Terms of Service</a>
 <a href="#" className="hover:text-gray-900 ">Cookie Settings</a>
 </div>
 </div>
 </div>
 </footer>
);

export default Footer;
