import React from 'react';
import { NavLink } from '../types';
import { Mail, MapPin, CalendarCheck, ArrowUpRight, Instagram, Star, Images } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';
import Reveal from './Reveal';

const Contact: React.FC = () => {
  return (
    <section id={NavLink.CONTACT} className="bg-forest-900 text-cream-100 pt-24 md:pt-32 pb-0 border-t border-forest-800 relative">
       {/* Background pattern */}
       <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 pb-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Column: Info */}
          <Reveal>
            <div>
              <h2 className="text-5xl md:text-7xl font-serif mb-12 text-cream-50 leading-none">
                Visit Our <br/> <span className="text-sage-400 italic">Sanctuary</span>
              </h2>
              
              <div className="space-y-12 font-light text-cream-200/80">
                 <div className="flex gap-6 group">
                   <div className="w-12 h-12 rounded-full border border-forest-700 flex items-center justify-center flex-shrink-0 group-hover:border-sage-500 transition-colors">
                      <MapPin className="h-5 w-5 text-sage-400" />
                   </div>
                   <div>
                     <h4 className="text-lg font-serif text-white mb-2">Location</h4>
                     <p className="leading-relaxed">1604 Village Market Blvd SE <br/>Leesburg, VA 20175</p>
                   </div>
                 </div>
                 
                 <div className="flex gap-6 group">
                   <div className="w-12 h-12 rounded-full border border-forest-700 flex items-center justify-center flex-shrink-0 group-hover:border-sage-500 transition-colors">
                      <Mail className="h-5 w-5 text-sage-400" />
                   </div>
                   <div>
                     <h4 className="text-lg font-serif text-white mb-2">Inquiries</h4>
                     <p className="leading-relaxed"><a href="mailto:glow.organic.sk@gmail.com" className="hover:text-white transition-colors">glow.organic.sk@gmail.com</a><br/><a href="tel:+17035019963" className="hover:text-white transition-colors">+1 (703) 501-9963</a></p>
                   </div>
                 </div>

                 <div className="flex gap-6 group">
                    <div className="w-12 h-12 rounded-full border border-forest-700 flex items-center justify-center flex-shrink-0 group-hover:border-sage-500 transition-colors">
                      <CalendarCheck className="h-5 w-5 text-sage-400" />
                   </div>
                   <div>
                     <h4 className="text-lg font-serif text-white mb-2">Studio Hours</h4>
                     <p className="leading-relaxed">Monday, Tuesday <br/>10:00 AM - 7:00 PM</p>
                     <p className="leading-relaxed">Wednesday <br/>10:00 AM - 4:00 PM</p>
                   </div>
                 </div>
              </div>

              <div className="mt-14 flex flex-wrap gap-3">
                {SOCIAL_LINKS.instagram && (
                  <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-forest-700 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream-200 hover:border-sage-400 hover:text-white transition-colors">
                    <Instagram className="w-4 h-4 text-sage-400" /> Instagram
                  </a>
                )}
                {SOCIAL_LINKS.googleReviews && (
                  <a href={SOCIAL_LINKS.googleReviews} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-forest-700 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream-200 hover:border-sage-400 hover:text-white transition-colors">
                    <Star className="w-4 h-4 text-sage-400" /> Google Reviews
                  </a>
                )}
                <a href="#gallery" className="inline-flex items-center gap-2 rounded-full border border-forest-700 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream-200 hover:border-sage-400 hover:text-white transition-colors">
                  <Images className="w-4 h-4 text-sage-400" /> Gallery
                </a>
              </div>

            </div>
          </Reveal>

          {/* Right Column: Booking Card */}
          <Reveal delay={0.2}>
            <div id="book" className="bg-cream-100 p-8 md:p-14 rounded-[2rem] shadow-2xl shadow-black/20 text-forest-900 text-center relative overflow-hidden">
               
               {/* Decorative */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-sage-200 rounded-bl-full -mr-8 -mt-8 opacity-50"></div>
               
               <h3 className="text-3xl md:text-4xl font-serif mb-6 relative z-10">Ready to Glow?</h3>
               <p className="text-forest-800/70 mb-10 leading-relaxed font-light relative z-10">
                 All appointments are securely booked through our partner portal. Select your preferred time and specialized treatment.
               </p>

               <a 
                 href="https://book.squareup.com/appointments/y2pscmw5yy6gci/location/L0VK989FSAD40/services" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="inline-block w-full bg-forest-900 text-cream-50 font-bold uppercase tracking-[0.2em] py-5 rounded-xl hover:bg-forest-800 transition-all hover:scale-[1.02] shadow-lg relative z-10"
               >
                 Book An Appointment
               </a>

                <p className="mt-6 text-xs text-forest-500 uppercase tracking-wider relative z-10">
                 Specialized clinical pop-ups in partnership with <br/>
                 <a 
                   href="https://mywellnessphysicians.com" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-sage-600 font-bold hover:text-forest-900 transition-colors border-b border-sage-200 hover:border-forest-900"
                 >
                   My Wellness Physicians
                 </a>
                </p>
            </div>
          </Reveal>

        </div>
      </div>

      {/* Enhanced Google Map Section */}
      <Reveal className="w-full" delay={0.4}>
        <div className="w-full h-[600px] relative group border-t border-forest-800 overflow-hidden">
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7395.0980775326325!2d-77.52734691383074!3d39.08944375295299!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b63db11ddd70d5%3A0xd68ecba81a2ddb02!2s1604%20Village%20Market%20Blvd%20SE%2C%20Leesburg%2C%20VA%2020175!5e1!3m2!1sen!2sus!4v1768020027340!5m2!1sen!2sus" 
             width="100%" 
             height="100%" 
             style={{border:0, filter: 'grayscale(100%) opacity(0.9) contrast(1.1)'}} 
             allowFullScreen={true} 
             loading="lazy" 
             referrerPolicy="no-referrer-when-downgrade"
             className="w-full h-full transition-all duration-700 ease-in-out group-hover:filter-none group-hover:opacity-100"
             title="Clinic Location"
           ></iframe>
           
           {/* Floating Location Card */}
           <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 md:translate-x-0 md:left-12 bg-white/95 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-2xl max-w-xs w-[90%] md:w-auto border border-white/50 transition-all duration-500 md:hover:-translate-y-2">
              <h4 className="font-serif text-forest-900 text-2xl mb-2">Find Us</h4>
              <p className="text-forest-800/70 text-sm mb-6 leading-relaxed">
                1604 Village Market Blvd SE, Leesburg, VA. A calm, private studio for your treatment.
              </p>
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=1604+Village+Market+Blvd+SE+Leesburg+VA+20175" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group inline-flex items-center text-xs font-bold uppercase tracking-widest text-sage-600 hover:text-forest-900 transition-colors"
              >
                Get Directions
                <ArrowUpRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
           </div>
           
           {/* Map Overlay to ease transition */}
           <div className="absolute inset-0 bg-forest-900/10 pointer-events-none group-hover:bg-transparent transition-colors duration-700"></div>
        </div>
      </Reveal>

      {/* Footer Links */}
      <div className="bg-forest-950 py-8 border-t border-forest-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center text-xs text-forest-500 uppercase tracking-wider">
          <div className="flex items-center gap-4">
            <p>© {new Date().getFullYear()} Glow Organic.</p>
            <a href="#AdminPanel" className="opacity-40 hover:opacity-100 transition-opacity">
               <div className="w-4 h-4 rounded-full border border-forest-500 flex items-center justify-center overflow-hidden">
                  <div className="w-2 h-2 bg-sage-500 rounded-full animate-pulse"></div>
               </div>
            </a>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-6">
            {SOCIAL_LINKS.instagram && (
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-cream-200 transition-colors"><Instagram className="w-4 h-4" /></a>
            )}
            <a href="#gallery" className="hover:text-cream-200 transition-colors">Gallery</a>
            <span className="normal-case tracking-normal font-serif italic text-base">Relax · Rejuvenate · Glow</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;