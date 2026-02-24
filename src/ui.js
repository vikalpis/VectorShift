// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';

import 'reactflow/dist/style.css';
import { ClockNode } from './nodes/clocknode';
import { MathNode } from './nodes/mathnode';
import { FilterNode } from './nodes/filternode';
import { LoggerNode } from './nodes/loggernode';
import { TransformNode } from './nodes/transformnode';
import { useTheme } from './context/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

// const ThemeToggle = () => {
//   const {theme, toggletheme} = useTheme()
// }
const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  math: MathNode,
  filternode: FilterNode,clocknode: ClockNode,
  loggernode: LoggerNode,
  // deleydnode: DelayNode,
  
  transformnode: TransformNode
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const {theme, toggleTheme} = useTheme()
  const isDark = theme === "dark";
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect
    } = useStore(selector, shallow);

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;

            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <>
        <div ref={reactFlowWrapper} style={{width: '100wv', height: '70vh', position:"relative"}}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
            >
                
                <button
                onClick={toggleTheme}
                className="relative mt-4 z-50 w-16 h-9 rounded-xl p-1 bg-slate-300 dark:bg-slate-700 transition-colors duration-500 shadow-inner">
                    {/* Sliding Circle */}
                    <motion.div
                      layout
                      transition={{ type: "spring", stiffness: 200, damping: 30 }}
                      className="absolute top-1  left-1 w-7 h-7 rounded-full 
                                bg-white dark:bg-gray-900
                                shadow-md flex items-center justify-center"
                      animate={{
                        x: isDark ? 28 : 0,
                      }}
                     >
                      {isDark ? (
                        <Moon size={14} className="text-yellow-400" />
                      ) : (
                        <Sun size={14} className="text-orange-500" />
                      )}
                    </motion.div>
                   </button>
                    <Background color="#aaa" gap={gridSize} />
                <Controls/>
                <MiniMap pannable='true' nodeStrokeWidth='4' maskColor='white'  nodeStrokeColor='blue' maskStrokeWidth='7' maskStrokeColor='blue'/>
            </ReactFlow>
        </div>
        </>
    )
}
