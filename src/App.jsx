import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, User, LogIn, ChevronDown, Search, Menu, X, 
  Bot, AlertTriangle, ShieldCheck, Lock, Globe, Zap, MapPin, Mic
} from 'lucide-react';
import { menuData, reportMenu } from './MenuData';
import VoiceReportModal from './VoiceReportModal';
import ScamScannerSection from './ScamScannerSection';

const NavCard = ({ item }) => {
  const Icon = item.icon;
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="nav-card-gradient p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2 cursor-pointer transition-all duration-300 group"
    >
      <div className="p-3 bg-rose-600/10 rounded-full group-hover:bg-rose-600/20 transition-colors">
        <Icon className="w-6 h-6 text-orange-400 group-hover:text-cyan-300" />
      </div>
      <span className="text-xs font-medium text-slate-300 group-hover:text-white line-clamp-2">
        {item.name}
      </span>
      {item.badge && (
        <span className="px-2 py-0.5 text-[10px] bg-rose-600 text-slate-950 rounded-full font-bold">
          NEW
        </span>
      )}
      {item.memberOnly && (
        <Lock className="w-3 h-3 text-rose-600/50 absolute top-2 right-2" />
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
        <div className="w-12 h-12 bg-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-rose-600/20">
          <Shield className="text-slate-950 w-7 h-7" />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tight text-white">
            CR <span className="text-orange-400">CYBER CRIME</span>
          </h1>
          <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Foundation</p>
        </div>
      </div>

      <div className="hidden lg:flex items-center space-x-6">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="Search reports, services..." 
            className="bg-slate-900 border border-slate-800 rounded-full px-5 py-2 pl-10 text-sm focus:outline-none focus:border-rose-600 w-64 transition-all"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
        </div>
        
        <div className="flex items-center space-x-4 border-l border-slate-800 pl-6">
          <button className="flex items-center space-x-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors">
            <User className="w-4 h-4" />
            <span>Sign In</span>
          </button>
          <button className="px-5 py-2 bg-gradient-to-r from-rose-600 to-orange-400 hover:from-rose-400 hover:to-orange-300 text-slate-950 rounded-full text-sm font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-rose-600/20">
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
                activeMenu?.title === menu.title ? 'text-orange-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              <menu.icon className="w-4 h-4" />
              <span>{menu.title}</span>
              {activeMenu?.title === menu.title && (
                <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-rose-600 rounded-t-full" />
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

const HeroSection = ({ onOpenVoiceReport }) => (
  <section className="relative overflow-hidden py-20">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-rose-600/5 blur-[120px] rounded-full -z-10" />
    <div className="max-w-7xl mx-auto px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-xs font-bold text-orange-400 mb-8">
          <ShieldCheck className="w-4 h-4" />
          <span>India's Trusted Cyber Security Foundation</span>
        </span>
        <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
          Securing the <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">Digital Frontier</span>
        </h2>
        <p className="max-w-2xl mx-auto text-slate-400 text-lg mb-10 leading-relaxed font-medium">
          CR Cyber Crime Foundation provides elite cyber protection, legal guidance, and victim support across India. We empower citizens and businesses against digital threats.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button onClick={onOpenVoiceReport} className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-rose-600 to-orange-400 hover:from-rose-400 hover:to-orange-300 text-slate-950 rounded-2xl text-lg font-black transition-all shadow-xl shadow-rose-600/20 hover:scale-105 active:scale-95 flex items-center justify-center space-x-3">
            <Mic className="w-5 h-5 mx-0" />
            <span>SpeakSafe™ Report</span>
          </button>
          <button className="w-full sm:w-auto px-10 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white rounded-2xl text-lg font-black transition-all">
            Get Emergency Support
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
            className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl hover:border-rose-600/50 transition-all duration-300"
          >
            <div className="w-14 h-14 bg-rose-600/10 rounded-2xl flex items-center justify-center mb-6">
              <feat.icon className="w-8 h-8 text-orange-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
            <p className="text-slate-500 leading-relaxed text-sm font-medium">{feat.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const InteractiveMenuDirectory = () => {
  const [activeTab, setActiveTab] = useState(null);

  return (
    <section className="py-24 border-t border-slate-900 bg-slate-950/50 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[800px] h-[800px] bg-rose-400/5 blur-[100px] rounded-full -z-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Tabs - Top Left Side */}
          <div className="w-full lg:w-1/4 flex flex-col space-y-2">
            <h2 className="text-3xl font-black text-white mb-6 uppercase tracking-tight">Our Services</h2>
            {[...menuData, reportMenu].map((menu, idx) => {
              const isActive = activeTab?.title === menu.title;
              const isReport = menu.title === reportMenu.title;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(menu)}
                  className={`flex items-center space-x-3 p-4 rounded-2xl transition-all duration-300 text-left font-bold ${
                    isActive 
                      ? (isReport ? 'bg-red-500/10 border border-red-500/20 text-red-500 shadow-lg shadow-red-500/5' : 'bg-rose-600/10 border border-rose-600/20 text-orange-400 shadow-lg shadow-rose-600/5') 
                      : 'bg-transparent border border-transparent text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <menu.icon className={`w-5 h-5 ${isActive ? (isReport ? 'text-red-500' : 'text-orange-400') : 'text-slate-500'}`} />
                  <span>{menu.title}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Content Area */}
          <div className="w-full lg:w-3/4 bg-slate-900/40 border border-slate-800 rounded-3xl p-8 min-h-[500px]">
            <AnimatePresence mode="wait">
              {activeTab ? (
                <motion.div
                  key={activeTab.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center space-x-4 mb-8 pb-6 border-b border-slate-800">
                    <div className={`p-4 rounded-2xl ${activeTab.title === reportMenu.title ? 'bg-red-500/10' : 'bg-rose-600/10'}`}>
                      <activeTab.icon className={`w-8 h-8 ${activeTab.title === reportMenu.title ? 'text-red-500' : 'text-orange-400'}`} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-black text-white">{activeTab.title}</h3>
                      <p className="text-slate-400 font-medium mt-1">Select any module below to access relevant services</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {activeTab.items.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <NavCard item={item} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="empty-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full flex flex-col items-center justify-center text-center space-y-4 pt-20"
                >
                  <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mb-4 border border-slate-800">
                    <Shield className="w-10 h-10 text-slate-600" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-300">Select a Service Directory</h3>
                  <p className="text-slate-500 max-w-md">Choose from the "Our Services" menu on the left to explore the foundation's full suite of cyber capabilities and support portals.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const IntroScreen = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-600/10 blur-[120px] rounded-full -z-10" />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center z-10"
      >
        <div className="w-24 h-24 bg-rose-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-rose-600/20">
          <Shield className="text-slate-950 w-12 h-12" />
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
          CR <span className="text-orange-400">CYBER CRIME</span>
        </h1>
        <p className="text-slate-400 font-bold tracking-widest uppercase text-sm mb-12">Foundation</p>
        
        <button 
          onClick={onEnter}
          className="px-12 py-5 bg-gradient-to-r from-rose-600 to-orange-400 hover:from-rose-400 hover:to-orange-300 text-slate-950 rounded-full text-xl font-black transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(6,182,212,0.4)] flex items-center space-x-3 mx-auto group"
        >
          <span>Enter Secure Portal</span>
          <Bot className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </button>
        <p className="text-slate-500 text-xs mt-6 font-medium max-w-xs mx-auto">
          Please ensure your audio is enabled.
        </p>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [showChatNotice, setShowChatNotice] = useState(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);

  const handleEnter = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance("Welcome to C R C C F.");
      msg.volume = 1.0;
      msg.rate = 1.0;
      window.speechSynthesis.speak(msg);
    }
    setHasEntered(true);
  };

  if (!hasEntered) {
    return <IntroScreen onEnter={handleEnter} />;
  }

  return (
    <div className="min-h-screen selection:bg-rose-600 selection:text-slate-950" onMouseLeave={() => setActiveMenu(null)}>
      <Header />
      <main>
        <HeroSection onOpenVoiceReport={() => setIsVoiceModalOpen(true)} />
        <ScamScannerSection />
        <InteractiveMenuDirectory />
        <FeatureCards />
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
                <div className="bg-rose-600/10 p-2 rounded-lg">
                  <LogIn className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white mb-1">Access Restricted</p>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">Please **Sign In** first to use our 24/7 AI Chatbot assistant.</p>
                </div>
              </div>
              <button 
                onClick={() => setShowChatNotice(false)}
                className="mt-3 w-full py-2 bg-rose-600 text-slate-950 text-xs font-black rounded-lg hover:bg-orange-400 transition-colors"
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
          className="w-16 h-16 bg-gradient-to-br from-rose-600 to-sky-600 rounded-full flex items-center justify-center shadow-2xl shadow-rose-600/40 relative group"
        >
          <Bot className="w-8 h-8 text-slate-950" />
          <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-slate-800 pointer-events-none">
            How can I help you today?
          </span>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-slate-950 rounded-full" />
        </motion.button>
      </div>

      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 text-slate-500 text-sm font-bold mb-8">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-rose-600" />
              <span className="text-white">Cr Cyber Crime Foundation © 2026</span>
            </div>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-orange-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-start justify-between text-slate-400 text-sm">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-rose-600 mt-1" />
              <div>
                <span className="text-slate-300 font-bold block mb-1 uppercase tracking-wider text-xs">Head Office</span>
                <p className="max-w-md leading-relaxed font-medium">
                  Office No.433, DLF Cyber City, Near Infocity,<br />
                  Chandaka Industrial Estate, Patia,<br />
                  Bhubaneswar - 751024, Odisha, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <VoiceReportModal isOpen={isVoiceModalOpen} onClose={() => setIsVoiceModalOpen(false)} />
    </div>
  );
}
