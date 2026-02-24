import { useState } from "react";
import { motion } from "framer-motion";
import { BaseNode } from "../components/BaseNode";
import { Calculator, Plus, Minus, X, Divide } from "lucide-react";

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || "addition");

  // Helper to show a relevant icon next to the title
  const getOpIcon = () => {
    switch (operation) {
      case "addition": return <Plus size={14} />;
      case "subtraction": return <Minus size={14} />;
      case "multiply": return <X size={14} />;
      case "divide": return <Divide size={14} />;
      default: return <Calculator size={14} />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -2 }}
      className="shadow-lg hover:shadow-indigo-500/10 transition-all duration-300"
    >
      <BaseNode
        id={id}
        title={
          <div className="flex items-center gap-2 text-indigo-700">
            <div className="p-1 bg-indigo-100 rounded-md">
              <Calculator size={16} />
            </div>
            <span className="font-bold tracking-tight">Math Logic</span>
          </div>
        }
        width={240}
        inputs={[
          { id: `${id}-first`, label: "A" },
          { id: `${id}-second`, label: "B" }
        ]}
        outputs={[
          { id: `${id}-result`, label: "Result" }
        ]}
      >
        <div className="p-1">
          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2 ml-1">
            Operation
          </label>
          
          <div className="relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500 transition-transform group-hover:scale-110">
              {getOpIcon()}
            </div>
            <select
              value={operation}
              onChange={(e) => setOperation(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border-2 border-slate-100 rounded-lg 
                         text-sm font-medium text-slate-700 appearance-none cursor-pointer
                         hover:border-indigo-200 focus:border-indigo-500 focus:ring-0 
                         outline-none transition-all duration-200"
            >
              <option value="addition">Addition (+)</option>
              <option value="subtraction">Subtraction (-)</option>
              <option value="multiply">Multiply (×)</option>
              <option value="divide">Divide (÷)</option>
            </select>
            {/* Custom arrow for the select */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          
          <div className="mt-3 flex justify-between px-1 text-[10px] text-slate-400">
            <span>Input A & B</span>
            <span>→ Result</span>
          </div>
        </div>
      </BaseNode>
    </motion.div>
  );
};