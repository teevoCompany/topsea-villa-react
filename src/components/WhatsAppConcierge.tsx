import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import media016 from '../assets/images/media_016.jpg';

const WhatsAppConcierge = () => {
 const [isOpen, setIsOpen] = useState(false);

 return (
 <>
 {/* Floating Action Button */}
 <button
 onClick={() => setIsOpen(true)}
 className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-[#C9A96E] to-[#E8D5A3] shadow-lg shadow-[#C9A96E]/30 "
 >
 <span className="absolute inset-0 rounded-full border border-white/40" />
 <MessageCircle className="w-6 h-6 text-white" fill="white" />
 <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full" />
 </button>

 {/* Chat Window */}
 {isOpen && (
 <div
 className="fixed bottom-24 right-6 z-50 w-[340px] max-w-[calc(100vw-48px)] rounded-2xl overflow-hidden bg-white shadow-2xl border border-gray-100"
 >
 {/* Header */}
 <div className="bg-gray-50/90 backdrop-blur-md px-5 py-4 flex items-center justify-between border-b border-gray-100">
 <div className="flex items-center gap-3">
 <div className="relative">
 <div className="w-10 h-10 rounded-full bg-[#C9A96E] flex items-center justify-center overflow-hidden shadow-sm">
 <img src={media016} alt="Concierge" className="w-full h-full object-cover" />
 </div>
 <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
 </div>
 <div>
 <h4 className="text-sm font-medium text-gray-900 font-serif">Teevo Concierge</h4>
 <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Usually replies instantly</p>
 </div>
 </div>
 <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-900 ">
 <X className="w-5 h-5" />
 </button>
 </div>

 {/* Chat Area */}
 <div className="p-5 h-[280px] bg-white overflow-y-auto flex flex-col gap-4">
 <div className="text-xs text-center text-gray-400 uppercase tracking-widest my-2 font-semibold">Today</div>
 
 {/* Message 1 */}
 <div
 className="self-start max-w-[85%]"
 >
 <div className="bg-gray-100 text-gray-900 text-sm p-3 rounded-2xl rounded-tl-sm border border-gray-100 shadow-sm">
 Welcome to Topsea Villa. I'm your personal AI Concierge.
 </div>
 <div className="text-[10px] text-gray-400 mt-1 ml-1 font-medium">11:00 AM</div>
 </div>

 {/* Message 2 */}
 <div
 className="self-start max-w-[85%]"
 >
 <div className="bg-gray-100 text-gray-900 text-sm p-3 rounded-2xl rounded-tl-sm border border-gray-100 shadow-sm">
 How may I assist you with your booking or stay today?
 </div>
 <div className="text-[10px] text-gray-400 mt-1 ml-1 font-medium">11:00 AM</div>
 </div>
 </div>

 {/* Input Area */}
 <div className="p-4 bg-gray-50/90 backdrop-blur-md border-t border-gray-100">
 <a
 href="https://wa.me/1234567890?text=Hello%20Topsea%20Villa%20Concierge,%20I%20would%20like%20to%20inquire%20about%20a%20booking."
 target="_blank"
 rel="noreferrer"
 className="w-full flex items-center justify-center gap-2 bg-[#C9A96E] hover:bg-[#E8D5A3] text-white py-3 px-4 rounded-xl font-bold text-xs tracking-wider uppercase shadow-md shadow-[#C9A96E]/20"
 >
 <MessageCircle className="w-4 h-4" />
 Start Conversation
 </a>
 </div>
 </div>
 )}
 </>
 );
};

export default WhatsAppConcierge;
