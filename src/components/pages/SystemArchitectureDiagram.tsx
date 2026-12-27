import { useId, useState } from 'react';
import { cn } from '../../lib/cn';
import type { DiagramEdge, DiagramNode } from '../../types/portfolio';

export interface SystemArchitectureDiagramProps {
  caption: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

const GROUP_ACCENT: Record<DiagramNode['group'], string> = {
  power: '#D97706',
  input: '#0284C7',
  core: '#2563EB',
  output: '#0F172A',
  comms: '#3B82F6',
  validation: '#059669',
};

const GROUP_LABEL: Record<DiagramNode['group'], string> = {
  power: 'Power',
  input: 'Inputs',
  core: 'Core',
  output: 'Output',
  comms: 'Comms',
  validation: 'Validation',
};

/**
 * Interactive vector system architecture diagram in crisp light drafting style.
 * Click any subsystem block to inspect its editable scope and highlight connected paths.
 */
export function SystemArchitectureDiagram({
  caption,
  nodes,
  edges,
}: SystemArchitectureDiagramProps) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `diagramArrow-${uid}`;
  const arrowActiveId = `diagramArrowActive-${uid}`;
  const [selectedId, setSelectedId] = useState<string>(nodes[2]?.id ?? nodes[0]?.id ?? '');

  const nodeMap = new Map(nodes.map((node) => [node.id, node]));
  const selectedNode = nodeMap.get(selectedId) ?? nodes[0];

  const getEdgePath = (edge: DiagramEdge) => {
    const from = nodeMap.get(edge.from);
    const to = nodeMap.get(edge.to);
    if (!from || !to) return null;

    const fromCx = from.x + from.w / 2;
    const fromCy = from.y + from.h / 2;
    const toCx = to.x + to.w / 2;
    const toCy = to.y + to.h / 2;

    let x1 = fromCx;
    let y1 = fromCy;
    let x2 = toCx;
    let y2 = toCy;

    if (Math.abs(toCx - fromCx) > Math.abs(toCy - fromCy)) {
      if (toCx > fromCx) {
        x1 = from.x + from.w;
        x2 = to.x;
      } else {
        x1 = from.x;
        x2 = to.x + to.w;
      }
    } else if (toCy > fromCy) {
      y1 = from.y + from.h;
      y2 = to.y;
    } else {
      y1 = from.y;
      y2 = to.y + to.h;
    }

    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    const d =
      Math.abs(x2 - x1) > Math.abs(y2 - y1)
        ? `M ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2}`
        : `M ${x1} ${y1} L ${x1} ${midY} L ${x2} ${midY} L ${x2} ${y2}`;

    return { d, labelX: midX, labelY: midY };
  };

  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-white overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      {/* Legend strip */}
      <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4 bg-[#F8FAFC]">
        <span className="text-xs font-medium text-[#475569]">
          Interactive Block Diagram · Select a block to inspect
        </span>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] font-mono text-[#64748B]">
          {Object.entries(GROUP_LABEL).map(([group, label]) => (
            <span key={group} className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-xs"
                style={{ backgroundColor: GROUP_ACCENT[group as DiagramNode['group']] }}
                aria-hidden="true"
              />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Responsive SVG canvas */}
      <div className="overflow-x-auto bg-[#F8FAFC]/60 engineering-grid-bg p-4 sm:p-6">
        <svg
          viewBox="0 0 650 370"
          className="w-full min-w-[540px] max-w-[860px] mx-auto block"
          role="img"
          aria-label={caption}
        >
          <defs>
            <marker
              id={arrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#94A3B8" />
            </marker>
            <marker
              id={arrowActiveId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#2563EB" />
            </marker>
          </defs>

          {/* Connections */}
          {edges.map((edge) => {
            const pathInfo = getEdgePath(edge);
            if (!pathInfo) return null;
            const isActive = edge.from === selectedId || edge.to === selectedId;
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={pathInfo.d}
                  fill="none"
                  stroke={isActive ? '#2563EB' : '#94A3B8'}
                  strokeWidth={isActive ? 2 : 1.3}
                  markerEnd={isActive ? `url(#${arrowActiveId})` : `url(#${arrowId})`}
                  className="transition-colors duration-150"
                />
                {edge.label ? (
                  <g transform={`translate(${pathInfo.labelX}, ${pathInfo.labelY})`}>
                    <rect
                      x="-26"
                      y="-9"
                      width="52"
                      height="18"
                      rx="3"
                      fill="#FFFFFF"
                      stroke={isActive ? '#2563EB' : '#CBD5E1'}
                      strokeWidth="1"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isActive ? '#2563EB' : '#475569'}
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="9"
                    >
                      {edge.label}
                    </text>
                  </g>
                ) : null}
              </g>
            );
          })}

          {/* Interactive subsystem nodes */}
          {nodes.map((node) => {
            const isSelected = node.id === selectedId;
            const accent = GROUP_ACCENT[node.group];
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => setSelectedId(node.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                aria-label={`${node.title}: ${node.subtitle}`}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  width={node.w}
                  height={node.h}
                  rx="6"
                  fill={isSelected ? '#EFF6FF' : '#FFFFFF'}
                  stroke={isSelected ? '#2563EB' : '#CBD5E1'}
                  strokeWidth={isSelected ? 1.8 : 1.2}
                />
                <rect
                  x="12"
                  y="14"
                  width="6"
                  height="6"
                  rx="1"
                  fill={accent}
                />
                <text
                  x="26"
                  y="21"
                  fill="#64748B"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.5"
                >
                  {GROUP_LABEL[node.group]}
                </text>
                <text
                  x="12"
                  y="42"
                  fill="#0F172A"
                  fontFamily="Manrope, sans-serif"
                  fontSize="13"
                  fontWeight="600"
                >
                  {node.title}
                </text>
                <text
                  x="12"
                  y="59"
                  fill="#475569"
                  fontFamily="Manrope, sans-serif"
                  fontSize="11"
                >
                  {node.subtitle}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected node details bar */}
      {selectedNode ? (
        <div className="px-6 py-4 border-t border-[#E2E8F0] bg-white flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-display text-sm font-semibold text-[#0F172A]">
              {selectedNode.title}{' '}
              <span className="font-normal text-[#64748B]">
                · {selectedNode.subtitle}
              </span>
            </span>
            <p className="text-[13.5px] text-[#475569] leading-relaxed max-w-3xl">
              {selectedNode.detail}
            </p>
          </div>
          <span
            className={cn(
              'text-[11.5px] font-mono whitespace-nowrap shrink-0 text-[#2563EB]'
            )}
          >
            {GROUP_LABEL[selectedNode.group]} node
          </span>
        </div>
      ) : null}

      <p className="px-6 py-3 border-t border-[#E2E8F0] bg-[#F8FAFC] text-xs text-[#64748B]">
        {caption}
      </p>
    </div>
  );
}
