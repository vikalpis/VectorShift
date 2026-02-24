import { Handle, Position, useUpdateNodeInternals } from "reactflow";
import { motion } from "framer-motion";
import { useEffect } from "react";

export const BaseNode = ({
  id,
  title,
  children,
  inputs = [],
  outputs = [],
  width = 220,
  height = 220
}) => {

  const updateNodeInternals = useUpdateNodeInternals();

useEffect(() => {
  const timeout = setTimeout(() => {
    updateNodeInternals(id);
  }, 0);

  return () => clearTimeout(timeout);
}, [id, inputs.length, outputs, updateNodeInternals]);

  
  
  return (
    <div
     style={{ width } || {height}}
      className="relative bg-white/90 backdrop-blur-sm border border-slate-200 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
    >
    <motion.div
      layout={false}
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
     
    >
      {/* Header Section */}
      <div className="flex items-center px-4 py-2 border-b border-slate-100 bg-slate-50/50 rounded-t-xl">
        <div className="w-2 h-2 rounded-full bg-blue-500 mr-2 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
        <span className="font-semibold text-slate-700 text-xs uppercase tracking-wider">
          {title}
        </span>
      </div>

      {/* Content Section */}
      <div className="p-4 text-slate-600 leading-relaxed">
        {children}
      </div>
</motion.div>
      {/* Input Handles (Left) */}
      {inputs.map((h, i) => {
        const topPercent = ((i + 1) / (inputs.length + 1)) * 100;

        return (
          <Handle
              key={h.id}
              type="target"
              position={Position.Left}
              id={h.id}
              style={{
                top: `${topPercent}%`,
                width: 10,
                height: 10,
                left: -5,          // center on border
                borderRadius: "50%",
                boxShadow: "0 0 8px rgba(59,130,246,0.7)",
              }}
              className="w-20 h-20 border-2 border-white bg-blue-500 hover:bg-blue-600 hover:scale-125 transition-all shadow-sm"            />

        );
      })}


      {/* Output Handles (Right) */}
      {outputs.map((h, i) => {
        const topPercent = ((i + 1) / (outputs.length + 1)) * 100;

        return (
          <Handle
              key={h.id}
              type="source"
              position={Position.Right}
              id={h.id}
              style={{
                top: `${topPercent}%`,
                width: 10,
                height: 10,
                right: -5,
                borderRadius: "50%",
                boxShadow: "0 0 8px rgba(16,185,129,0.7)",
              }}
              className="w-20 h-20 border-2 border-white bg-emerald-500 hover:bg-emerald-600 hover:scale-125 transition-all shadow-sm rounded-full"            />

        );
      })}
</div>
    
  );
};