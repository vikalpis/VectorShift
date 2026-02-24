import { useState } from "react";
import { motion } from "framer-motion";
import { BaseNode } from "../components/BaseNode";
import { Clock, ChevronUp, ChevronDown } from "lucide-react";

export const ClockNode = ({ id, data }) => {
  const [delay, setDelay] = useState(data?.delay || 1000);

  // Hard-coded logic to control the value
  const adjustValue = (amount) => {
    setDelay((prev) => {
      const nextValue = Number(prev) + amount;
      return nextValue < 0 ? 0 : nextValue; // Force stop at 0
    });
  };

  const handleManualChange = (val) => {
    // If user deletes everything, keep it empty or set to 0
    if (val === "") {
      setDelay("");
      return;
    }
    const num = parseInt(val, 10);
    setDelay(isNaN(num) ? 0 : num);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="rounded-xl shadow-md hover:shadow-xl transition-shadow bg-white/80 backdrop-blur-sm border border-slate-200"
    >
      <BaseNode
        id={id}
        title={
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-amber-500" />
            <span className="font-semibold text-slate-700">Delay</span>
          </div>
        }
        width={220}
        inputs={[{ id: `${id}-input` }]}
        outputs={[{ id: `${id}-output` }]}
      >
        <div className="p-2 space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
            Delay (ms)
          </label>

          <div className="relative flex items-center group">
            <input
              type="number"
              value={delay}
              onChange={(e) => handleManualChange(e.target.value)}
              onBlur={() => { if (delay === "") setDelay(0); }} // Safety check
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-3 pr-10 py-2 text-sm 
                         focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none
                         transition-all duration-200 text-slate-700 font-mono
                         [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                       />
            
            {/* Custom Control Stack */}
            <div className="absolute right-1 flex flex-col gap-0.5 bg-slate-100 rounded-md p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => adjustValue(1)}
                className="p-0.5 hover:bg-white hover:text-amber-500 rounded transition-colors text-slate-400"
              >
                <ChevronUp size={12} strokeWidth={3} />
              </button>
              <button 
                onClick={() => adjustValue(-1)}
                className="p-0.5 hover:bg-white hover:text-amber-500 rounded transition-colors text-slate-400"
              >
                <ChevronDown size={12} strokeWidth={3} />
              </button>
            </div>

            <div className="absolute right-8 text-slate-300 text-[10px] font-bold pointer-events-none group-hover:hidden">
              ms
            </div>
          </div>
        </div>
      </BaseNode>
    </motion.div>
  );
};