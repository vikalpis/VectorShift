import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BaseNode } from "../components/BaseNode";
import { Search, Filter, Settings2, ChevronDown } from "lucide-react";

export const FilterNode = ({ id, data }) => {
  const [filterText, setFilterText] = useState(data?.filterText || "");
  const [mode, setMode] = useState(data?.mode || "contains");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.01 }}
      className="rounded-2xl bg-gradient-to-br from-white to-slate-50 shadow-xl border border-slate-200 "
    >
      <BaseNode
        id={id}
        title={
          <div className="flex items-center gap-2 text-emerald-600">
            <Filter size={18} strokeWidth={2.5} />
            <span className="font-bold tracking-tight text-slate-800">Filter</span>
          </div>
        }
        width={260}
        inputs={[{ id: `${id}-input`, label: "Stream" }]}
        outputs={[{ id: `${id}-result`, label: "Matches" }]}
      >
        <div className="p-2 space-y-4">
          {/* Text Input Section */}
          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
              <Search size={10} /> Query
            </label>
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Type to filter..."
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm 
                         shadow-sm transition-all duration-200
                         focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none
                         placeholder:text-slate-300 text-slate-600"
            />
          </div>

          {/* Mode Selection Section */}
          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
              <Settings2 size={10} /> Logic Mode
            </label>
            <div className="relative group">
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full appearance-none bg-slate-100 border-none rounded-lg px-3 py-2 text-xs font-semibold
                           text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors
                           focus:ring-2 focus:ring-emerald-500/20 outline-none"
              >
                <option value="contains">Contains</option>
                <option value="equals">Exact Match</option>
                <option value="startsWith">Starts With</option>
                <option value="endsWith">Ends With</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-slate-600 transition-colors">
                <ChevronDown size={14} />
              </div>
            </div>
          </div>

          {/* Dynamic Footer Badge */}
          <AnimatePresence>
            {filterText && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="pt-1 flex items-center justify-center"
              >
                <span className="px-2 py-0.5 max-w-52 overflow-auto text-wrap rounded-lg bg-emerald-50 text-emerald-600 text-[9px] font-bold border border-emerald-100">
                  Active Filter: "{filterText}"
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </BaseNode>
    </motion.div>
  );
};