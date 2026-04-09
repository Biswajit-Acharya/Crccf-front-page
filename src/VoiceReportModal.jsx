import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Disc, X, Send, ShieldAlert, AlertTriangle } from 'lucide-react';

const VoiceReportModal = ({ isOpen, onClose }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;

        recognitionRef.current.onresult = (event) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          // We set it entirely from the current event results for continuous updates.
          // Or append if we restart.
          setTranscript((prev) => prev ? prev + ' ' + currentTranscript : currentTranscript);
        };

        recognitionRef.current.onerror = (event) => {
          console.error("Speech recognition error", event.error);
          setIsRecording(false);
        };
      } else {
        console.warn("Speech Recognition API is not supported in this browser.");
      }
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
    } else {
      setTranscript(''); // Clear for new recording
      recognitionRef.current?.start();
    }
    setIsRecording(!isRecording);
  };

  const handleClose = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    }
    setTranscript('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-slate-900 border border-slate-800 shadow-2xl rounded-3xl w-full max-w-2xl relative z-10 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-slate-900 border-b border-slate-800 p-6 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-500/10 rounded-xl">
                <ShieldAlert className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white flex items-center space-x-2">
                  <span>SpeakSafe™ Vocal Report</span>
                  {isRecording && <span className="flex w-3 h-3 bg-red-500 rounded-full animate-pulse ml-2" />}
                </h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">AI Assisted Incident Dictation</p>
              </div>
            </div>
            <button onClick={handleClose} className="p-2 hover:bg-slate-800 text-slate-500 hover:text-white rounded-xl transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 min-h-[200px] mb-8 relative group max-h-[400px] overflow-y-auto">
              {!transcript && !isRecording && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 space-y-2">
                  <AlertTriangle className="w-8 h-8 opacity-50" />
                  <p className="text-sm font-medium">Click the microphone to start speaking your complaint...</p>
                </div>
              )}
              {transcript && (
                <p className="text-slate-300 text-lg leading-relaxed font-medium">
                  {transcript}
                </p>
              )}
              {isRecording && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="fixed bottom-4 right-4 text-xs font-bold text-red-500 animate-pulse flex items-center space-x-2 bg-red-500/10 px-3 py-1.5 rounded-full z-50"
                >
                  <Disc className="w-3 h-3 animate-spin" />
                  <span>Recording...</span>
                </motion.div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <button 
                onClick={toggleRecording}
                className={`w-full sm:w-auto flex flex-1 items-center justify-center space-x-3 px-8 py-4 rounded-xl font-black text-sm transition-all duration-300 shadow-xl ${
                  isRecording 
                    ? 'bg-red-500/10 text-red-500 border border-red-500/50 hover:bg-red-500/20 shadow-red-500/10' 
                    : 'bg-rose-600 text-slate-950 hover:bg-orange-400 hover:scale-[1.02] active:scale-95 shadow-rose-600/20'
                }`}
              >
                {isRecording ? (
                  <>
                    <Disc className="w-5 h-5 animate-spin" />
                    <span>Stop Recording</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-5 h-5" />
                    <span>Start Speaking</span>
                  </>
                )}
              </button>

              <button 
                disabled={!transcript}
                className={`w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl font-black text-sm transition-all ${
                  transcript 
                    ? 'bg-slate-800 text-white hover:bg-slate-700 border border-slate-700' 
                    : 'bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed'
                }`}
              >
                <span>Submit Complaint</span>
                <Send className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default VoiceReportModal;
