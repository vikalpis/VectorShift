import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "./store";
import { Rocket, Loader2, CheckCircle2, AlertCircle, X, Network } from "lucide-react";

export const SubmitButton = () => {
  const { nodes, edges } = useStore();
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    setStatus("loading");
    try {
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) throw new Error();
      const data = await response.json();
      setResult(data);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      // Auto-hide error after 4 seconds
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <>
      {/* 1. BUTTON CONTAINER (Fixed at bottom) */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-4">
        
        {/* Error Toast (Floating above button) */}
        <AnimatePresence>
          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex items-center gap-3 px-4 py-3 bg-rose-600 text-white rounded-2xl shadow-lg border border-rose-500 dark:border-rose-400 mb-2"
            >
              <AlertCircle size={18} />
              <span className="text-sm font-medium">Backend Connection Failed</span>
              <button onClick={() => setStatus("idle")}><X size={14} /></button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* The Action Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          disabled={status === "loading"}
          className={`
            relative overflow-hidden flex items-center gap-3 px-6 py-2 rounded-lg font-bold text-white shadow-2xl transition-all duration-300 
            ${status === "loading" 
              ? "bg-slate-700 dark:bg-slate-800 w-56" 
              : "bg-black dark:bg-gray-600 dark:hover:bg-gray-700 border-2 border-white/40 inset-0"}
          `}
        >
          {status === "loading" ? (
            <Loader2 className="animate-spin text-indigo-400" size={20} />
          ) : (
            <Rocket size={20} className="group-hover:translate-x-1 transition-transform" />
          )}
          <span className="tracking-wide">
            {status === "loading" ? "Processing..." : "Submit Pipeline"}
          </span>
          
          {/* Subtle Progress Shine */}
          {status === "loading" && (
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent "
            />
          )}
        </motion.button>
      </div>

      {/* 2. RESULT MODAL (Truly Centered on Screen) */}
      <AnimatePresence>
        {status === "success" && result && (
          <div className="fixed inset-0 flex items-center justify-center z-[200] p-4">
            {/* Dark Blur Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setStatus("idle")}
              className="absolute inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md"
            />
            
            {/* Centered Result Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border border-slate-100 dark:border-slate-800 p-8 overflow-hidden"
            >
              {/* Decorative Background Element */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-emerald-50 dark:bg-emerald-900/20 rounded-full blur-3xl opacity-50" />

              <div className="relative z-10 text-center">
                <div className="mx-auto w-20 h-20 bg-emerald-500 text-white rounded-3xl rotate-12 flex items-center justify-center shadow-lg shadow-emerald-200 dark:shadow-emerald-900/40 mb-6">
                  <CheckCircle2 size={40} className="-rotate-12" />
                </div>

                <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-2">Analysis Complete</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">Your graph topology has been successfully parsed by the engine.</p>

                {/* Stat Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-5 border border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Nodes</p>
                    <p className="text-3xl font-black text-slate-800 dark:text-white">{result.num_nodes}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-5 border border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Edges</p>
                    <p className="text-3xl font-black text-slate-800 dark:text-white">{result.num_edges}</p>
                  </div>
                </div>

                {/* DAG Banner */}
                <div className={`flex items-center justify-between px-6 py-4 rounded-3xl font-bold text-sm ${
                  result.is_dag 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30" 
                  : "bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400"
                }`}>
                  <div className="flex items-center gap-2">
                    <Network size={18} />
                    <span>DAG Validation</span>
                  </div>
                  <span className="bg-white/20 dark:bg-black/20 px-3 py-1 rounded-full text-[11px] uppercase tracking-wider">
                    {result.is_dag ? "Passed" : "Failed"}
                  </span>
                </div>

                <button
                  onClick={() => setStatus("idle")}
                  className="mt-8 w-full py-4 text-slate-400 dark:text-slate-500 font-bold hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                >
                  Dismiss Report
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};