import { motion } from 'framer-motion';
import { DraggableNode } from './draggableNode';
import { 
  LogIn, BrainCircuit, LogOut, Type, Calculator, 
  Filter, Terminal, Clock, RefreshCw 
} from 'lucide-react';

export const PipelineToolbar = () => {
  const nodeCategories = [
    { type: 'customInput', label: 'Input', icon: <LogIn size={14} />, color: 'bg-blue-500' },
    { type: 'llm', label: 'LLM', icon: <BrainCircuit size={14} />, color: 'bg-violet-500' },
    { type: 'text', label: 'Text', icon: <Type size={14} />, color: 'bg-cyan-500' },
    { type: 'math', label: 'Math', icon: <Calculator size={14} />, color: 'bg-indigo-500' },
    { type: 'filternode', label: 'Filter', icon: <Filter size={14} />, color: 'bg-emerald-500' },
    { type: 'transformnode', label: 'Transform', icon: <RefreshCw size={14} />, color: 'bg-fuchsia-500' },
    { type: 'clocknode', label: 'Delay', icon: <Clock size={14} />, color: 'bg-amber-500' },
    { type: 'loggernode', label: 'Logger', icon: <Terminal size={14} />, color: 'bg-slate-600' },
    { type: 'customOutput', label: 'Output', icon: <LogOut size={14} />, color: 'bg-rose-500' },
  ];

  return (
    <motion.div 
      initial={{ y: -50, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      className="fixed top-4 left-1/2 z-[100] w-[95%] max-w-5xl"
    >
      <div className="shadow-2xl bg-slate-600 dark:bg-slate-700 backdrop-blur-xl dark:backdrop-blur-xl border dark:border-slate-700 dark:shadow-slate-700 rounded-2xl p-2 md:p-1">
        {/*use flex-wrap here to prevent the horizontal scrollbar */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
          
          <div className="hidden lg:flex items-center gap-1 pr-2 border-r border-slate-100 text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-widest rotate-180 [writing-mode:vertical-lr]">Nodes</span>
          </div>

          {nodeCategories.map((node) => (
            <div key={node.type} className="flex-shrink-0">
              <DraggableNode 
                type={node.type} 
                label={
                  <motion.div 
                    whileHover={{ y: -2 }}
                    className="flex flex-col items-center gap-1 cursor-grab active:cursor-grabbing"
                  >
                    <div className={`${node.color} p-2 rounded-xl text-white shadow-sm hover:shadow-md transition-shadow`}>
                      {node.icon}
                    </div>
                    <span className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase">
                      {node.label}
                    </span>
                  </motion.div>
                } 
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};