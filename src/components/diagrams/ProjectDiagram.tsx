import { useState } from 'react';
import type { ArchitectureDiagramSpec, DiagramNode } from '../../data/types';
import { buildCompactDiagramSummary } from '../../utils/diagramCompact';

export interface ProjectDiagramProps {
  readonly spec: ArchitectureDiagramSpec;
  readonly variant: 'compact' | 'expanded';
}

function buildNodeMap(nodes: readonly DiagramNode[]): Map<string, DiagramNode> {
  const map = new Map<string, DiagramNode>();
  for (const node of nodes) {
    map.set(node.id, node);
  }
  return map;
}

export function ProjectDiagram({ spec, variant }: ProjectDiagramProps) {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const arrowId = `arrow-${spec.id}-${variant}`;
  const arrowHighlightId = `arrow-hl-${spec.id}-${variant}`;

  if (variant === 'compact') {
    const summary = buildCompactDiagramSummary(spec, 3);
    const count = summary.nodes.length;
    const boxWidth = 116;
    const boxHeight = 66;
    const boxY = 20;
    const gap = 20;
    const totalWidth = count * boxWidth + Math.max(0, count - 1) * gap;
    const startX = (400 - totalWidth) / 2;

    return (
      <svg
        viewBox="0 0 400 132"
        className="h-auto w-full select-none"
        role="img"
        aria-label={spec.title}
      >
        <title>{spec.title}</title>
        <defs>
          <marker
            id={arrowId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#7C8BA1" />
          </marker>
          <marker
            id={arrowHighlightId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#E11D48" />
          </marker>
        </defs>

        {summary.nodes.map((node, index) => {
          if (index === count - 1) {
            return null;
          }
          const nextNode = summary.nodes[index + 1];
          const x1 = startX + index * (boxWidth + gap) + boxWidth;
          const x2 = startX + (index + 1) * (boxWidth + gap) - 2;
          const y = boxY + boxHeight / 2;
          const isHighlighted = Boolean(node.highlight || nextNode.highlight);

          return (
            <path
              key={`${node.id}-to-${nextNode.id}`}
              d={`M ${x1} ${y} L ${x2} ${y}`}
              fill="none"
              stroke={isHighlighted ? '#E11D48' : '#475569'}
              strokeWidth={isHighlighted ? 1.6 : 1.3}
              markerEnd={isHighlighted ? `url(#${arrowHighlightId})` : `url(#${arrowId})`}
            />
          );
        })}

        {summary.nodes.map((node, index) => {
          const x = startX + index * (boxWidth + gap);
          const centerX = x + boxWidth / 2;
          const hasSublabel = Boolean(node.sublabel);
          const titleY = hasSublabel ? boxY + boxHeight / 2 - 4 : boxY + boxHeight / 2 + 4;
          const sublabelY = boxY + boxHeight / 2 + 13;

          return (
            <g key={node.id}>
              <rect
                x={x}
                y={boxY}
                width={boxWidth}
                height={boxHeight}
                rx="6"
                fill={node.highlight ? '#171C28' : '#12161F'}
                stroke={node.highlight ? '#E11D48' : '#1E2433'}
                strokeWidth={node.highlight ? 1.4 : 1}
              />
              <text
                x={centerX}
                y={titleY}
                textAnchor="middle"
                fill="#F1F5F9"
                fontSize="10.5"
                fontWeight={node.highlight ? '600' : '500'}
                fontFamily="var(--font-mono)"
              >
                {node.label}
              </text>
              {node.sublabel ? (
                <text
                  x={centerX}
                  y={sublabelY}
                  textAnchor="middle"
                  fill={node.highlight ? '#FB7185' : '#7C8BA1'}
                  fontSize="8.8"
                  fontFamily="var(--font-mono)"
                >
                  {node.sublabel}
                </text>
              ) : null}
            </g>
          );
        })}

        {summary.remainingNodeCount > 0 ? (
          <text
            x="200"
            y="114"
            textAnchor="middle"
            fill="#7C8BA1"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            {summary.remainingNodeCount === 1
              ? '+1 módulo no diagrama completo'
              : `+${summary.remainingNodeCount} módulos no diagrama completo`}
          </text>
        ) : null}
      </svg>
    );
  }

  const nodeMap = buildNodeMap(spec.nodes);
  const connectedNodeIds = new Set<string>();
  if (activeNodeId !== null) {
    connectedNodeIds.add(activeNodeId);
    for (const edge of spec.edges) {
      if (edge.from === activeNodeId) {
        connectedNodeIds.add(edge.to);
      }
      if (edge.to === activeNodeId) {
        connectedNodeIds.add(edge.from);
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${spec.viewBoxWidth} ${spec.viewBoxHeight}`}
      className="h-auto w-full select-none"
      role="img"
      aria-label={spec.title}
    >
      <title>{spec.title}</title>
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#7C8BA1" />
        </marker>
        <marker
          id={arrowHighlightId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#E11D48" />
        </marker>
      </defs>

      {spec.edges.map((edge) => {
        const fromNode = nodeMap.get(edge.from);
        const toNode = nodeMap.get(edge.to);
        if (!fromNode || !toNode) {
          return null;
        }

        const x1 = fromNode.x + fromNode.width;
        const y1 = fromNode.y + fromNode.height / 2;
        const x2 = toNode.x - 2;
        const y2 = toNode.y + toNode.height / 2;
        const midX = (x1 + x2) / 2;
        const pathData = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
        const isEdgeRelated =
          activeNodeId === null || edge.from === activeNodeId || edge.to === activeNodeId;
        const isActiveEdge = Boolean(edge.highlight) || (activeNodeId !== null && isEdgeRelated);
        const strokeColor = isActiveEdge ? '#E11D48' : '#475569';
        const markerEnd = isActiveEdge ? `url(#${arrowHighlightId})` : `url(#${arrowId})`;

        return (
          <g
            key={`${edge.from}-${edge.to}-line`}
            className="transition-opacity duration-200"
            style={{ opacity: isEdgeRelated ? 1 : 0.28 }}
          >
            <path
              d={pathData}
              fill="none"
              stroke={strokeColor}
              strokeWidth={edge.highlight ? 1.8 : 1.3}
              markerEnd={markerEnd}
            />
            {edge.highlight ? (
              <path
                d={pathData}
                fill="none"
                stroke="#FB7185"
                strokeWidth={2}
                strokeLinecap="round"
                pointerEvents="none"
                className="diagram-flow-pulse"
              />
            ) : null}
          </g>
        );
      })}

      {spec.nodes.map((node) => {
        const centerX = node.x + node.width / 2;
        const hasSublabel = Boolean(node.sublabel);
        const titleY = hasSublabel ? node.y + node.height / 2 - 4 : node.y + node.height / 2 + 4;
        const sublabelY = node.y + node.height / 2 + 13;
        const isConnected = activeNodeId === null || connectedNodeIds.has(node.id);
        const isDirectlyFocused = activeNodeId === node.id;
        const isConnectedPeer = activeNodeId !== null && isConnected && !isDirectlyFocused;
        const strokeColor =
          isDirectlyFocused || isConnectedPeer
            ? '#FB7185'
            : node.highlight
              ? '#E11D48'
              : '#1E2433';
        const strokeWidth = isDirectlyFocused ? 1.8 : node.highlight || isConnectedPeer ? 1.4 : 1;

        return (
          <g
            key={node.id}
            tabIndex={0}
            role="group"
            aria-label={node.sublabel ? `${node.label}: ${node.sublabel}` : node.label}
            className="cursor-pointer outline-none transition-opacity duration-200"
            style={{ opacity: isConnected ? 1 : 0.28 }}
            onMouseEnter={() => setActiveNodeId(node.id)}
            onMouseLeave={() => setActiveNodeId((current) => (current === node.id ? null : current))}
            onFocus={() => setActiveNodeId(node.id)}
            onBlur={() => setActiveNodeId((current) => (current === node.id ? null : current))}
          >
            <rect
              x={node.x}
              y={node.y}
              width={node.width}
              height={node.height}
              rx="6"
              fill={node.highlight || isDirectlyFocused ? '#171C28' : '#12161F'}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
            />
            <text
              x={centerX}
              y={titleY}
              textAnchor="middle"
              fill="#F1F5F9"
              fontSize="11"
              fontWeight={node.highlight || isDirectlyFocused ? '600' : '500'}
              fontFamily="var(--font-mono)"
            >
              {node.label}
            </text>
            {node.sublabel ? (
              <text
                x={centerX}
                y={sublabelY}
                textAnchor="middle"
                fill={node.highlight || isConnectedPeer || isDirectlyFocused ? '#FB7185' : '#7C8BA1'}
                fontSize="9.2"
                fontFamily="var(--font-mono)"
              >
                {node.sublabel}
              </text>
            ) : null}
          </g>
        );
      })}

      {spec.edges.map((edge) => {
        if (!edge.label) {
          return null;
        }
        const fromNode = nodeMap.get(edge.from);
        const toNode = nodeMap.get(edge.to);
        if (!fromNode || !toNode) {
          return null;
        }

        const x1 = fromNode.x + fromNode.width;
        const y1 = fromNode.y + fromNode.height / 2;
        const x2 = toNode.x - 2;
        const y2 = toNode.y + toNode.height / 2;
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        const pillWidth = Math.max(46, edge.label.length * 6 + 12);
        const isEdgeRelated =
          activeNodeId === null || edge.from === activeNodeId || edge.to === activeNodeId;

        return (
          <g
            key={`${edge.from}-${edge.to}-label`}
            className="transition-opacity duration-200"
            style={{ opacity: isEdgeRelated ? 1 : 0.28 }}
          >
            <rect
              x={midX - pillWidth / 2}
              y={midY - 10}
              width={pillWidth}
              height="16"
              rx="3"
              fill="#0A0C10"
              stroke="#1E2433"
              strokeWidth="0.75"
            />
            <text
              x={midX}
              y={midY + 1}
              textAnchor="middle"
              fill={edge.highlight ? '#FB7185' : '#94A3B8'}
              fontSize="9"
              fontFamily="var(--font-mono)"
            >
              {edge.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
