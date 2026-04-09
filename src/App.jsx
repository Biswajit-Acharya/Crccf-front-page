import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, User, LogIn, ChevronDown, Search, Menu, X, 
  Bot, AlertTriangle, ShieldCheck, Lock, Globe, Zap 
} from 'lucide-react';
import { menuData, reportMenu } from './MenuData';

const NavCard = ({ item }) => {
  const Icon = item.icon;
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="nav-card-gradient p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2 cursor-pointer transition-all duration-300 group"
    >
      <div className="p-3 bg-cyan-500/10 rounded-full group-hover:bg-cyan-500/20 transition-colors">
        <Icon className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300" />
      </div>
      <span className="text-xs font-medium text-slate-300 group-hover:text-white line-clamp-2">
        {item.name}
      </span>
      {item.badge && (
        <span className="px-2 py-0.5 text-[10px] bg-cyan-500 text-slate-950 rounded-full font-bold">
          NEW
        </span>
      )}
      {item.memberOnly && (
        <Lock className="w-3 h-3 text-cyan-500/50 absolute top-2 right-2" />
      )}
    </motion.div>
  );
};

const MegaMenu = ({ activeMenu, isOpen, onClose }) => {
  if (!isOpen || !activeMenu) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="absolute left-0 right-0 top-full mt-2 mx-4 z-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {activeMenu.items.map((item, idx) => (
            <NavCard key={idx} item={item} />
          ))}
        </div>
      </div>
      <div className="fixed inset-0 -z-10" onClick={onClose} />
    </motion.div>
  );
};

const Header = () => (
  <header className="w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <Shield className="text-slate-950 w-7 h-7" />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tight text-white">
            CR <span className="text-cyan-400">CYBER CRIME</span>
          </h1>
          <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Foundation</p>
        </div>
      </div>

      <div className="hidden lg:flex items-center space-x-6">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="Search reports, services..." 
            className="bg-slate-900 border border-slate-800 rounded-full px-5 py-2 pl-10 text-sm focus:outline-none focus:border-cyan-500 w-64 transition-all"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
        </div>
        
        <div className="flex items-center space-x-4 border-l border-slate-800 pl-6">
          <button className="flex items-center space-x-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors">
            <User className="w-4 h-4" />
            <span>Sign In</span>
          </button>
          <button className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-full text-sm font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/20">
            Join Membership
          </button>
        </div>
      </div>
      
      <button className="lg:hidden p-2 text-slate-400 hover:text-white">
        <Menu className="w-6 h-6" />
      </button>
    </div>
  </header>
);

const Navbar = ({ activeMenu, setActiveMenu }) => (
  <nav className="hidden lg:block bg-slate-900 border-b border-slate-800 relative">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-between h-14">
        <div className="flex space-x-1 h-full">
          {menuData.map((menu, idx) => (
            <button
              key={idx}
              onMouseEnter={() => setActiveMenu(menu)}
              className={`px-4 h-full flex items-center space-x-2 text-sm font-bold transition-all relative ${
                activeMenu?.title === menu.title ? 'text-cyan-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              <menu.icon className="w-4 h-4" />
              <span>{menu.title}</span>
              {activeMenu?.title === menu.title && (
                <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-500 rounded-t-full" />
              )}
            </button>
          ))}
          <button className="px-4 h-full flex items-center space-x-2 text-sm font-bold text-slate-400 hover:text-white transition-all">
            <Bot className="w-4 h-4" />
            <span>AI Chatbot</span>
          </button>
        </div>

        <button 
          onMouseEnter={() => setActiveMenu(reportMenu)}
          className="bg-red-500/10 hover:bg-red-500/20 text-red-500 px-6 h-full flex items-center space-x-2 text-sm font-black uppercase tracking-wider transition-colors border-x border-red-500/20"
        >
          <AlertTriangle className="w-5 h-5 animate-pulse" />
          <span>Report Cyber Crime</span>
        </button>
      </div>
    </div>
  </nav>
);

const HeroSection = () => (
  <section className="relative overflow-hidden py-20">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-cyan-500/5 blur-[120px] rounded-full -z-10" />
    <div className="max-w-7xl mx-auto px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-xs font-bold text-cyan-400 mb-8">
          <ShieldCheck className="w-4 h-4" />
          <span>India's Trusted Cyber Security Foundation</span>
        </span>
        <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
          Securing the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-500">Digital Frontier</span>
        </h2>
        <p className="max-w-2xl mx-auto text-slate-400 text-lg mb-10 leading-relaxed font-medium">
          CR Cyber Crime Foundation provides elite cyber protection, legal guidance, and victim support across India. We empower citizens and businesses against digital threats.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button className="w-full sm:w-auto px-10 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-2xl text-lg font-black transition-all shadow-xl shadow-cyan-500/20 hover:scale-105 active:scale-95">
            Report Crime Now
          </button>
          <button className="w-full sm:w-auto px-10 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white rounded-2xl text-lg font-black transition-all">
            Our Services
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const FeatureCards = () => (
  <section className="py-20 bg-slate-950/50">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: Shield, title: "Identity Protection", desc: "Advanced tools to secure your digital persona" },
          { icon: Globe, title: "Cyber Safety", desc: "National awareness and protection programs" },
          { icon: Lock, title: "Data Security", desc: "Expert compliance and encryption services" },
          { icon: Zap, title: "Rapid Response", desc: "24/7 victim support and incident management" }
        ].map((feat, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -10 }}
            className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl hover:border-cyan-500/50 transition-all duration-300"
          >
            <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-6">
              <feat.icon className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
            <p className="text-slate-500 leading-relaxed text-sm font-medium">{feat.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default function App() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [showChatNotice, setShowChatNotice] = useState(false);

  return (
    <div className="min-h-screen selection:bg-cyan-500 selection:text-slate-950" onMouseLeave={() => setActiveMenu(null)}>
      <Header />
      <Navbar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
      
      <AnimatePresence mode="wait">
        <MegaMenu 
          key={activeMenu?.title}
          activeMenu={activeMenu} 
          isOpen={!!activeMenu} 
          onClose={() => setActiveMenu(null)} 
        />
      </AnimatePresence>

      <main>
        <HeroSection />
        <FeatureCards />
        
        {/* Directed Cards from Menu items as Homepage content */}
        <section className="py-20 border-t border-slate-900">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-black text-white mb-4 flex items-center space-x-4">
              <div className="w-2 h-8 bg-cyan-500 rounded-full" />
              <span>Explore Our Foundation</span>
            </h2>
            <p className="text-slate-500 font-bold mb-12 uppercase tracking-widest text-sm">Everything you need to know, in one place</p>
            
            <div className="space-y-20">
              {menuData.map((menu, idx) => (
                <div key={idx} className="space-y-8">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-4">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800">
                        <menu.icon className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-white">{menu.title}</h3>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Department Services</p>
                      </div>
                    </div>
                    <button className="text-xs font-black text-cyan-500 uppercase tracking-widest hover:text-cyan-400 transition-colors">
                      View All
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {menu.items.map((item, i) => (
                      <NavCard key={i} item={item} />
                    ))}
                  </div>
                </div>
              ))}

              {/* Specialized Report Section on Homepage */}
              <div className="space-y-8 bg-red-500/5 p-10 rounded-[3rem] border border-red-500/10">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-red-500/10 rounded-2xl border border-red-500/20">
                    <AlertTriangle className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white">Emergency Response & Reporting</h3>
                    <p className="text-xs text-red-500/70 font-bold uppercase tracking-widest">Immediate Cyber Assistance</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                  {reportMenu.items.map((item, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-red-500/5 border border-red-500/10 p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2 cursor-pointer hover:bg-red-500/10 hover:border-red-500/20 transition-all duration-300 group"
                    >
                      <item.icon className="w-6 h-6 text-red-500 group-hover:text-red-400" />
                      <span className="text-xs font-medium text-slate-400 group-hover:text-white line-clamp-2">
                        {item.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Chatbot Button */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <AnimatePresence>
          {showChatNotice && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 20 }}
              className="absolute bottom-20 right-0 mb-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-2xl w-64"
            >
              <div className="flex items-start space-x-3">
                <div className="bg-cyan-500/10 p-2 rounded-lg">
                  <LogIn className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white mb-1">Access Restricted</p>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">Please **Sign In** first to use our 24/7 AI Chatbot assistant.</p>
                </div>
              </div>
              <button 
                onClick={() => setShowChatNotice(false)}
                className="mt-3 w-full py-2 bg-cyan-500 text-slate-950 text-xs font-black rounded-lg hover:bg-cyan-400 transition-colors"
              >
                Sign In Now
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setShowChatNotice(!showChatNotice)}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-sky-600 rounded-full flex items-center justify-center shadow-2xl shadow-cyan-500/40 relative group"
        >
          <Bot className="w-8 h-8 text-slate-950" />
          <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-slate-800 pointer-events-none">
            How can I help you today?
          </span>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-slate-950 rounded-full" />
        </motion.button>
      </div>

      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 text-slate-500 text-sm font-bold">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-cyan-500" />
            <span className="text-white">Cr Cyber Crime Foundation © 2026</span>
          </div>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
