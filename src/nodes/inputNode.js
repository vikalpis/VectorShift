import { useState } from 'react';
import { motion } from 'framer-motion';
import { BaseNode } from '../components/BaseNode';
import { LogIn, Type, FileText, Fingerprint } from 'lucide-react';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );

  const [inputType, setInputType] = useState(
    data?.inputType || 'Text'
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ y: -3 }}
      className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-blue-200/50 transition-all duration-300"
    >
      <BaseNode
        id={id}
        title={
          <div className="flex items-center gap-2 text-blue-600">
            <LogIn size={18} className="rotate-90" />
            <span className="font-bold tracking-tight text-slate-800">Source Input</span>
          </div>
        }
        width={240}
        outputs={[{ id: `${id}-value`, label: "Data Out" }]}
      >
        <div className="p-2 space-y-4">
          
          {/* Variable Name Section */}
          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
              <Fingerprint size={10} /> Variable Name
            </label>
            <input
              type="text"
              value={currName}
              onChange={(e) => setCurrName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 text-sm 
                         font-mono text-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-400 
                         focus:border-transparent outline-none transition-all"
            />
          </div>

          {/* Type Selection Section */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
              Input Type
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setInputType('Text')}
                className={`flex items-center justify-center gap-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  inputType === 'Text' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Type size={14} /> Text
              </button>
              <button
                onClick={() => setInputType('File')}
                className={`flex items-center justify-center gap-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  inputType === 'File' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <FileText size={14} /> File
              </button>
            </div>
          </div>

          {/* Connection Prompt */}
          <div className="pt-2 border-t border-slate-50 flex justify-end">
            <span className="text-[9px] text-slate-300 font-medium">Ready for connection</span>
          </div>
        </div>
      </BaseNode>
    </motion.div>
  );
};