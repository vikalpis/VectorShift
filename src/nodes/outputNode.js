import { useState } from 'react';
import { motion } from 'framer-motion';
import { BaseNode } from '../components/BaseNode';
import { LogOut, Tag, FileType, CheckCircle2 } from 'lucide-react';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ y: -3 }}
      className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-rose-200/50 transition-all duration-300"
    >
      <BaseNode
        id={id}
        title={
          <div className="flex items-center gap-2 text-rose-500">
            <LogOut size={18} className="-rotate-90" />
            <span className="font-bold tracking-tight text-slate-800">Final Output</span>
          </div>
        }
        width={240}
        // Note: Outputs are usually inputs for an "Output" node in logic, 
        // but I'll keep your schema of having an output handle if that's your design.
        outputs={[{ id: `${id}-value`, label: "Export" }]}
      >
        <div className="p-2 space-y-4">
          
          {/* Label Section */}
          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
              <Tag size={10} /> Output Key
            </label>
            <input
              type="text"
              value={currName}
              onChange={(e) => setCurrName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 text-sm 
                         font-mono text-rose-600 focus:bg-white focus:ring-2 focus:ring-rose-400 
                         focus:border-transparent outline-none transition-all"
            />
          </div>

          {/* Format Selection Section */}
          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
              <FileType size={10} /> Export Format
            </label>
            <div className="relative group">
              <select
                value={outputType}
                onChange={(e) => setOutputType(e.target.value)}
                className="w-full appearance-none bg-slate-100 border-none rounded-lg px-3 py-2 text-xs font-semibold
                           text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors
                           focus:ring-2 focus:ring-rose-500/20 outline-none"
              >
                <option value="Text">Plain Text (.txt)</option>
                <option value="File">Image Asset (.png)</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-slate-600 transition-colors">
                <CheckCircle2 size={14} />
              </div>
            </div>
          </div>

          {/* Footer Decoration */}
          <div className="pt-2 flex items-center justify-between border-t border-slate-50">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-rose-300" />
              <div className="w-1.5 h-1.5 rounded-full bg-rose-200" />
            </div>
            <span className="text-[9px] text-slate-300 font-bold uppercase tracking-tighter">
              End of Stream
            </span>
          </div>
        </div>
      </BaseNode>
    </motion.div>
  );
};