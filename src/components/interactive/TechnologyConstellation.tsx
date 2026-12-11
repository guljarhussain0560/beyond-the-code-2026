import React, { useState } from 'react';
import { CAPABILITY_NODES, CapabilityNode } from '../../data/chapters';

export const TechnologyConstellation: React.FC = () => {
  const [activeNode, setActiveNode] = useState<CapabilityNode>(CAPABILITY_NODES[0]);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111120]/85 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="font-mono text-xs uppercase tracking-widest text-[#C4B5FD]">
          Engineering Capability Constellation
        </span>
        <span className="font-mono text-[11px] text-[#A1A1AA]">
          Select a node to inspect
        </span>
      </div>

      {/* Connected Node Pills */}
      <div className="flex flex-wrap gap-2.5 mb-5" role="group" aria-label="Engineering capabilities">
        {CAPABILITY_NODES.map((node) => {
          const isSelected = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveNode(node)}
              aria-pressed={isSelected}
              className={`rounded-full border px-4 py-2 font-mono text-xs transition-all ${
                isSelected
                  ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-[#F8FAFC] shadow-[0_0_20px_rgba(139,92,246,0.25)]'
                  : 'border-white/10 bg-[#080810]/70 text-[#A1A1AA] hover:border-white/30 hover:text-[#F8FAFC]'
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      {/* Active Node Explanation */}
      <div
        aria-live="polite"
        className="rounded-xl border border-[#8B5CF6]/30 bg-[#080810]/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div>
          <h4 className="font-display text-lg font-semibold text-[#F8FAFC]">
            {activeNode.label}
          </h4>
          <p className="text-sm text-[#A1A1AA] mt-1 leading-relaxed">
            {activeNode.summary}
          </p>
        </div>
        <div className="shrink-0 rounded-lg border border-white/10 bg-[#19192B] px-3 py-1.5 font-mono text-xs text-[#22D3EE]">
          {activeNode.exampleTech}
        </div>
      </div>
    </div>
  );
};
