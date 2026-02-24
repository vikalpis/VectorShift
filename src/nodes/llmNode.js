import { motion } from "framer-motion";
import { BaseNode } from "../components/BaseNode";
import { BrainCircuit, Sparkles, MessageSquare, Terminal } from "lucide-react";

export const LLMNode = ({ id, data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.01, boxShadow: "0 10px 25px -5px rgba(139, 92, 246, 0.3)" }}
      className="rounded-2xl bg-slate-900 border border-violet-500/30 shadow-2xl"
    >
      <BaseNode
        id={id}
        title={
          <div className="flex items-center gap-2 text-violet-400">
            <div className="relative">
              <BrainCircuit size={18} />
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-violet-400 blur-sm rounded-full"
              />
            </div>
            <span className="font-bold tracking-tight text-slate-100">LLM Engine</span>
          </div>
        }
        width={240}
        inputs={[
          { id: `${id}-system`, label: "System", className: "bg-violet-400" },
          { id: `${id}-prompt`, label: "Prompt", className: "bg-blue-400" }
        ]}
        outputs={[
          { id: `${id}-response`, label: "Response", className: "bg-emerald-400" }
        ]}
      >
        <div className="p-3 space-y-3">
          {/* Mock Status Display */}
          <div className="bg-slate-800/50 rounded-lg p-2 border border-slate-700">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-slate-400 font-mono uppercase">Model Status</span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300 italic">
              <Sparkles size={12} className="text-violet-400" />
              Ready to generate...
            </div>
          </div>

          {/* Logic Summary */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-slate-500 text-[11px]">
              <MessageSquare size={12} />
              <span>Handles complex reasoning</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-[11px]">
              <Terminal size={12} />
              <span>Output: String/JSON</span>
            </div>
          </div>

          {/* Bottom Branding/Decoration */}
          <div className="mt-2 h-1 w-full bg-gradient-to-r from-violet-600 via-blue-500 to-emerald-500 rounded-full opacity-50" />
        </div>
      </BaseNode>
    </motion.div>
  );
};