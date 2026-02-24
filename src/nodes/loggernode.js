import { useState } from "react";
import { motion } from "framer-motion";
import { BaseNode } from "../components/BaseNode";
import { Terminal, Activity, AlertTriangle, Bug, Info, XCircle } from "lucide-react";

export const LoggerNode = ({ id, data }) => {
  const [level, setLevel] = useState(data?.level || "info");

  // Dynamic styling based on log level
  const getLevelConfig = () => {
    switch (level) {
      case "debug": return { color: "text-slate-400", bg: "bg-slate-400/10", icon: <Bug size={14} /> };
      case "warn": return { color: "text-amber-500", bg: "bg-amber-500/10", icon: <AlertTriangle size={14} /> };
      case "error": return { color: "text-red-500", bg: "bg-red-500/10", icon: <XCircle size={14} /> };
      default: return { color: "text-blue-500", bg: "bg-blue-500/10", icon: <Info size={14} /> };
    }
  };

  const config = getLevelConfig();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-xl bg-[#1e293b] border border-slate-700 shadow-2xl "
    >
      <BaseNode
        id={id}
        title={
          <div className="flex items-center gap-2 text-slate-300">
            <Terminal size={16} className="text-slate-400" />
            <span className="font-mono text-sm tracking-tight">System.log</span>
          </div>
        }
        width={240}
        inputs={[{ id: `${id}-input`, label: "In" }]}
        outputs={[{ id: `${id}-output`, label: "Pass" }]}
      >
        <div className="p-3 space-y-3">
          {/* Level Selector */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Log Severity
            </label>
            <div className="relative">
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full appearance-none bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-medium
                           text-slate-200 cursor-pointer hover:bg-slate-700/50 transition-colors
                           focus:ring-1 focus:ring-slate-500 outline-none"
              >
                <option value="debug">Debug</option>
                <option value="info">Info</option>
                <option value="warn">Warning</option>
                <option value="error">Error</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <Activity size={14} />
              </div>
            </div>
          </div>

          {/* Dynamic Level Indicator */}
          <motion.div 
            layout
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border border-white/5 ${config.bg}`}
          >
            <span className={config.color}>{config.icon}</span>
            <span className={`text-[11px] font-bold uppercase ${config.color}`}>
              {level} mode active
            </span>
          </motion.div>

          <div className="flex justify-center pt-1">
             <div className="h-1 w-12 bg-slate-700 rounded-full italic text-[9px] text-center" />
          </div>
        </div>
      </BaseNode>
    </motion.div>
  );
};