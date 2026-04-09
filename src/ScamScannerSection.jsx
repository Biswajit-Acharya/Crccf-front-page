import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShieldCheck, AlertOctagon, ShieldAlert, FileSearch, Loader2 } from 'lucide-react';

const mockCheckDatabase = (query) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const q = query.toLowerCase();
      if (q.includes('spam') || q.includes('fake') || q.includes('scam')) {
        resolve({ status: 'danger', message: 'High Risk! Known fraudulent activity linked to this entity.', icon: AlertOctagon, color: 'text-red-500', bg: 'bg-red-500/10' });
      } else if (q.includes('http') && !q.includes('https')) {
        resolve({ status: 'warning', message: 'Suspicious! Non-secure connection detected.', icon: ShieldAlert, color: 'text-orange-500', bg: 'bg-orange-500/10' });
      } else {
        resolve({ status: 'safe', message: 'No exact matches found in our national fraud database. Please continually stay vigilant.', icon: ShieldCheck, color: 'text-emerald-500', bg: 'bg-emerald-500/10' });
      }
    }, 2000);
  });
};

const ScamScannerSection = () => {
  const [query, setQuery] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);

  const handleScan = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsScanning(true);
    setResult(null);

    const checkResult = await mockCheckDatabase(query);
    
    setResult(checkResult);
    setIsScanning(false);
  };

  return (
    <section className="py-24 bg-slate-900 border-t border-slate-800 relative z-10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-400/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 relative z-20">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-red-500/10 rounded-2xl mb-6">
            <FileSearch className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4 uppercase tracking-tight">Check if You're Being Scammed</h2>
          <p className="text-slate-400 font-medium text-lg leading-relaxed max-w-2xl mx-auto">
            Cross-reference phone numbers, email addresses, website links, or UPI IDs against our secure database framework to instantly verify credibility.
          </p>
        </div>

        <form onSubmit={handleScan} className="relative group max-w-3xl mx-auto">
          <div className={`absolute -inset-1 rounded-3xl blur transition duration-500 ${isScanning ? 'bg-rose-600/30' : 'bg-rose-600/10 group-hover:bg-rose-600/20'}`}></div>
          <div className="relative bg-slate-950 border border-slate-800 rounded-3xl flex flex-col sm:flex-row items-center p-2">
            <Search className="w-6 h-6 text-slate-500 ml-4 hidden sm:block" />
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Paste number / email / link here..." 
              className="w-full bg-transparent text-white border-none py-4 px-6 text-lg focus:outline-none focus:ring-0 placeholder:text-slate-600 font-medium"
            />
            <button 
              type="submit"
              disabled={isScanning || !query.trim()}
              className={`w-full sm:w-auto mt-2 sm:mt-0 px-8 py-4 rounded-2xl font-black transition-all flex items-center justify-center space-x-2 whitespace-nowrap sm:ml-2 ${
                isScanning ? 'bg-slate-800 text-slate-500' : 'bg-gradient-to-r from-rose-600 to-orange-400 hover:from-rose-400 hover:to-orange-300 text-slate-950 shadow-xl shadow-rose-600/20 hover:scale-[1.02] active:scale-95'
              }`}
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Scanning Database...</span>
                </>
              ) : (
                <span>Verify Now</span>
              )}
            </button>
          </div>
        </form>

        <AnimatePresence>
          {result && !isScanning && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`max-w-3xl mx-auto mt-8 border rounded-3xl p-6 md:p-8 flex items-start md:items-center flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 backdrop-blur-xl ${result.bg} ${result.color.replace('text-', 'border-')}/30`}
            >
              <div className={`p-4 rounded-2xl bg-slate-950 border ${result.color.replace('text-', 'border-')}/30 shadow-2xl shrink-0`}>
                <result.icon className={`w-10 h-10 ${result.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`text-xl font-black mb-1 uppercase tracking-wider ${result.color}`}>
                  {result.status === 'danger' ? 'Threat Detected' : result.status === 'warning' ? 'Security Warning' : 'Database Scan Complete'}
                </h3>
                <p className="text-slate-300 font-medium text-sm leading-relaxed truncate mb-3">
                  Searched Entity: <span className="text-white font-bold break-all whitespace-normal">{query}</span>
                </p>
                <div className="h-px w-full bg-slate-800/50 mb-3"></div>
                <p className="text-slate-200 text-lg font-bold">
                  {result.message}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default ScamScannerSection;
