import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BaseNode } from "../components/BaseNode";
import { RefreshCw, ArrowRightLeft, Type, Code, Scissors } from "lucide-react";

export const TransformNode = ({ id, data }) => {
  const [mode, setMode] = useState(data?.mode || "uppercase");

  // Map icons to the transformation mode
  const getModeIcon = () => {
    switch (mode) {
      case "uppercase": return <Type className="uppercase" size={14} />;
      case "lowercase": return <Type className="lowercase" size={14} />;
      case "trim": return <Scissors size={14} />;
      case "json": return <Code size={14} />;
      default: return <RefreshCw size={14} />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      className="rounded-2xl bg-white border border-slate-200 shadow-lg hover:shadow-fuchsia-200/50 transition-all duration-300"
    >
      <BaseNode
        id={id}
        title={
          <div className="flex items-center gap-2 text-fuchsia-600">
            <RefreshCw size={18} />
            <span className="font-bold tracking-tight text-slate-800">Transform</span>
          </div>
        }
        width={240}
        inputs={[{ id: `${id}-input`, label: "Data" }]}
        outputs={[{ id: `${id}-output`, label: "Result" }]}
      >
        <div className="p-2 space-y-4">
          {/* Selector Section */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
              <ArrowRightLeft size={10} /> Function
            </label>
            
            <div className="relative group">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-fuchsia-500 group-hover:rotate-180 transition-transform duration-500">
                {getModeIcon()}
              </div>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold
                           text-slate-700 appearance-none cursor-pointer
                           hover:bg-fuchsia-50/50 hover:border-fuchsia-200 focus:ring-2 focus:ring-fuchsia-400 outline-none transition-all"
              >
                <option value="uppercase">Uppercase (ABC)</option>
                <option value="lowercase">Lowercase (abc)</option>
                <option value="trim">Trim Whitespace</option>
                <option value="json">Parse to JSON</option>
              </select>
            </div>
          </div>

          {/* Dynamic Preview Footer */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="flex items-center justify-center py-2 px-3 bg-fuchsia-50 rounded-lg border border-fuchsia-100"
            >
              <span className="text-[10px] font-medium text-fuchsia-700 italic">
                {mode === 'json' ? 'Converts string to object' : `Reshaping text to ${mode}...`}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </BaseNode>
    </motion.div>
  );
};