import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BaseNode } from "../components/BaseNode";
import { Type, Braces, Wand2 } from "lucide-react";

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);

  // 1. Logic to auto-resize height
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      // We handle the textarea height manually to avoid Layout-Loop errors
      textarea.style.height = "auto"; 
      const nextHeight = Math.min(textarea.scrollHeight, 300);
      textarea.style.height = `${nextHeight}px`;
    }
  }, [text]);

  const variables = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const found = new Set();
    let match;
    while ((match = regex.exec(text)) !== null) {
      found.add(match[1]);
    }
    return Array.from(found);
  }, [text]);

  const [displayWidth, setDisplayWidth] = useState(240);
  useEffect(() => {
    const t = setTimeout(() => {
      setDisplayWidth(Math.min(450, Math.max(240, text.length * 2)));
    }, 20);
    return () => clearTimeout(t);
  }, [text]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-2xl bg-white border border-slate-200 shadow-xl transition-shadow hover:shadow-cyan-100"
    >
      <BaseNode
        id={id}
        title={
          <div className="flex items-center gap-2 text-cyan-600">
            <Type size={18} />
            <span className="font-bold tracking-tight text-slate-800">Text Template</span>
          </div>
        }
        width={displayWidth} // Fixed prop name to width
        inputs={variables.map((v) => ({
          id: `${id}-${v}`,
          label: v
        }))}
        outputs={[{ id: `${id}-output`, label: "Result" }]}
      >
        <div className="p-3 space-y-3">
          <div className="relative group">
            <textarea
              ref={textareaRef} 
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text with {{variable}}..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs 
              font-mono text-slate-700 leading-relaxed resize-none
              focus:bg-white focus:ring-2 focus:ring-cyan-400 focus:border-transparent 
              outline-none transition-all 
              max-h-[300px] overflow-y-auto"
            />
            <div className="absolute right-2 bottom-2 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
              <Wand2 size={14} />
            </div>
          </div>

          {/* FIX: Replaced motion height auto with a CSS-grid-based expansion 
            This avoids the ResizeObserver loop error entirely.
          */}
          <div 
            className={`grid transition-all duration-300 ease-in-out ${
              variables.length > 0 ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                  <Braces size={10} /> Detected Inputs
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <AnimatePresence>
                    {variables.map((v) => (
                      <motion.span
                        key={v}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="px-2 py-0.5 rounded-md bg-cyan-50 border border-cyan-100 
                                   text-cyan-700 text-[10px] font-mono font-semibold"
                      >
                        {v}
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </BaseNode>
    </motion.div>
  );
};