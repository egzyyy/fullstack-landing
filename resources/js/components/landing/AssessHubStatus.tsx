import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Server, Database } from 'lucide-react';

interface Props {
  status: string;
}

export const AssessHubStatus = ({ status }: Props) => {
  const isOnline = status === 'API is working' || status === 'Online';

  return (
    <section className="py-24 bg-[#030014] relative border-t border-white/5 flex flex-col items-center justify-center overflow-hidden">
      
      {/* Central glowing hub */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-white tracking-widest uppercase mb-2">Systems Diagnostic</h2>
          <p className="text-purple-400 font-mono text-sm tracking-widest">Real-Time Core Telemetry</p>
        </motion.div>

        {/* HUD Display Container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 w-full shadow-[0_0_40px_rgba(147,51,234,0.1)] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
        >
          {/* Animated scanning line */}
          <motion.div 
            className="absolute top-0 bottom-0 w-[2px] bg-purple-500/50 shadow-[0_0_20px_purple] z-0 blur-[1px]"
            animate={{ left: ['0%', '100%', '0%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />

          <div className="flex items-center gap-6 relative z-10">
            <div className="relative">
              {/* Pulsing ring */}
              <motion.div 
                className={`absolute inset-0 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-red-500'}`}
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className={`w-16 h-16 rounded-full flex items-center justify-center relative z-10 ${isOnline ? 'bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]' : 'bg-red-500/20 border border-red-500/50 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.3)]'}`}>
                <Activity size={28} />
              </div>
            </div>
            
            <div className="text-left">
              <p className="text-gray-400 text-sm font-mono tracking-wider mb-1">MAIN_ENGINE_STATUS</p>
              <p className={`text-2xl font-bold tracking-tight ${isOnline ? 'text-emerald-400' : 'text-red-400'}`}>
                {isOnline ? 'Core Systems Online' : 'Connection Failed'}
              </p>
            </div>
          </div>

          <div className="flex gap-8 relative z-10 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
            <div className="text-center">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mx-auto mb-2 text-purple-400">
                <Server size={20} />
              </div>
              <p className="text-white font-mono text-sm">99.9%</p>
              <p className="text-gray-500 text-xs">Uptime</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mx-auto mb-2 text-indigo-400">
                <Database size={20} />
              </div>
              <p className="text-white font-mono text-sm">12ms</p>
              <p className="text-gray-500 text-xs">Latency</p>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
