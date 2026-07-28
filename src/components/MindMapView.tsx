import React, { useState } from 'react';
import { MindMapNode, ChapterNote } from '../types';
import { GitFork, ZoomIn, ZoomOut, RotateCcw, Sparkles, Layers } from 'lucide-react';

interface MindMapViewProps {
  note: ChapterNote;
}

export const MindMapView: React.FC<MindMapViewProps> = ({ note }) => {
  const [selectedNode, setSelectedNode] = useState<MindMapNode | null>(note.mindMap);
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({ root: true, n1: true, n2: true, n3: true, croot: true, cn3: true });

  const toggleExpand = (id: string) => {
    setExpandedNodes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderTree = (node: MindMapNode, depth: number = 0) => {
    const isExpanded = expandedNodes[node.id] ?? true;
    const hasChildren = node.children && node.children.length > 0;

    return (
      <div key={node.id} className="flex flex-col items-start gap-2 ml-4 sm:ml-8 my-2">
        <div
          onClick={() => {
            setSelectedNode(node);
            if (hasChildren) toggleExpand(node.id);
          }}
          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition transform hover:scale-105 shadow-md ${
            selectedNode?.id === node.id
              ? 'bg-indigo-600 text-white border-indigo-400 ring-2 ring-indigo-400'
              : 'bg-slate-800 text-slate-200 border-slate-700 hover:border-indigo-500'
          }`}
          style={{ borderColor: node.color || undefined }}
        >
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: node.color || '#818cf8' }}
          />
          <span>{node.label}</span>
          {hasChildren && (
            <span className="text-[10px] text-slate-400 ml-1">
              {isExpanded ? '▼' : '►'}
            </span>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div className="pl-2 border-l-2 border-slate-700/80 space-y-1">
            {node.children!.map((child) => renderTree(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 text-slate-100">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <GitFork className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white">AI Mind Map & Concept Tree</h2>
            <p className="text-xs text-slate-400">
              Interactive visual memory map for <span className="text-indigo-300 font-semibold">{note.chapterTitle}</span>
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            setExpandedNodes({ root: true, n1: true, n2: true, n3: true, croot: true, cn3: true })
          }
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Map View</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mind Map Tree Area */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-6 overflow-x-auto min-h-[350px]">
          {renderTree(note.mindMap)}
        </div>

        {/* Selected Node Details Card */}
        <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-3 text-xs">
          <h3 className="font-bold text-sm text-indigo-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" /> Concept Deep Dive
          </h3>

          {selectedNode ? (
            <div className="space-y-3">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-700">
                <span className="text-slate-400 font-bold block mb-1">Selected Node:</span>
                <span className="text-sm font-extrabold text-amber-300">{selectedNode.label}</span>
              </div>

              <p className="text-slate-300 leading-relaxed">
                {selectedNode.description ||
                  `This node encapsulates the core principles and exam takeaways for ${selectedNode.label}. Sub-branches break down formulas and exam derivations.`}
              </p>

              <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-xl text-indigo-200 space-y-1">
                <span className="font-bold block">Revision Tip:</span>
                <p>Recall the formulas associated with this branch before flipping flashcards!</p>
              </div>
            </div>
          ) : (
            <p className="text-slate-400">Click any node on the mind map to view details.</p>
          )}
        </div>
      </div>
    </div>
  );
};
