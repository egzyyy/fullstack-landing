import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#c53336] font-semibold tracking-wider text-sm uppercase inline-block"
          >
            Need Any More Information
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold text-[#1c3068] mt-2"
          >
            We're Here To Help
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-gray-100"
        >
          {/* Left Side Info - slides from left */}
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-[#1c3068] p-10 lg:p-16 text-white lg:w-2/5 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6">Get in touch</h3>
              <p className="text-blue-100 mb-10 leading-relaxed">
                Have questions or need more information? Our team is happy to help you.
                We look forward to hearing from you!
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: Mail, label: 'Email Us', value: 'info@ihadir.edu' },
                  { icon: Phone, label: 'Call Us Anytime', value: '+1 (123) 456-7890' },
                  { icon: MapPin, label: 'Visit Us', value: '123 School Street, Education City, USA' }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.15 }}
                  >
                    <motion.div 
                      className="bg-[#c53336] p-3 rounded-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <item.icon size={20} />
                    </motion.div>
                    <div>
                      <p className="text-blue-200 text-sm">{item.label}</p>
                      <p className="font-semibold">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Animated Decor */}
            <motion.div 
              className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white/5 rounded-full"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.3, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div 
              className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-[#c53336] rounded-full opacity-20"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>

          {/* Right Side Form - slides from right */}
          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="p-10 lg:p-16 lg:w-3/5 bg-white"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <label className="block text-sm font-medium text-[#1c3068] mb-2">Name</label>
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    className="w-full px-4 py-3 rounded-lg bg-[#fcfafa] border border-gray-200 focus:border-[#c53336] focus:ring-2 focus:ring-[#c53336]/20 outline-none transition-all duration-300 hover:border-gray-300"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <label className="block text-sm font-medium text-[#1c3068] mb-2">Email</label>
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="w-full px-4 py-3 rounded-lg bg-[#fcfafa] border border-gray-200 focus:border-[#c53336] focus:ring-2 focus:ring-[#c53336]/20 outline-none transition-all duration-300 hover:border-gray-300"
                  />
                </motion.div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <label className="block text-sm font-medium text-[#1c3068] mb-2">Subject</label>
                <input 
                  type="text" 
                  placeholder="Subject" 
                  className="w-full px-4 py-3 rounded-lg bg-[#fcfafa] border border-gray-200 focus:border-[#c53336] focus:ring-2 focus:ring-[#c53336]/20 outline-none transition-all duration-300 hover:border-gray-300"
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                <label className="block text-sm font-medium text-[#1c3068] mb-2">Message</label>
                <textarea 
                  rows={4} 
                  placeholder="Your Message..." 
                  className="w-full px-4 py-3 rounded-lg bg-[#fcfafa] border border-gray-200 focus:border-[#c53336] focus:ring-2 focus:ring-[#c53336]/20 outline-none transition-all duration-300 hover:border-gray-300"
                ></textarea>
              </motion.div>
              
              <motion.button 
                type="button" 
                className="bg-[#c53336] hover:bg-[#a02224] text-white px-8 py-3 rounded-lg font-semibold shadow-md transition-all flex items-center gap-2"
                whileHover={{ scale: 1.02, boxShadow: '0 10px 30px -5px rgba(197, 51, 54, 0.4)' }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message <Send size={18} />
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
