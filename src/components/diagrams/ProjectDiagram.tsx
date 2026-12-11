import type { ArchitectureDiagramSpec, DiagramNode } from '../../data/types';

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
  const nodeMap = buildNodeMap(spec.nodes);
  const arrowId = `arrow-${spec.id}-${variant}`;
  const arrowHighlightId = `arrow-hl-${spec.id}-${variant}`;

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
        const strokeColor = edge.highlight ? '#E11D48' : '#475569';
        const markerEnd = edge.highlight ? `url(#${arrowHighlightId})` : `url(#${arrowId})`;

        return (
          <path
            key={`${edge.from}-${edge.to}-line`}
            d={pathData}
            fill="none"
            stroke={strokeColor}
            strokeWidth={edge.highlight ? 1.8 : 1.3}
            markerEnd={markerEnd}
          />
        );
      })}

      {spec.nodes.map((node) => {
        const centerX = node.x + node.width / 2;
        const hasSublabel = Boolean(node.sublabel);
        const titleY = hasSublabel ? node.y + node.height / 2 - 4 : node.y + node.height / 2 + 4;
        const sublabelY = node.y + node.height / 2 + 13;

        return (
          <g key={node.id}>
            <rect
              x={node.x}
              y={node.y}
              width={node.width}
              height={node.height}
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
              fontSize="11"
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

        return (
          <g key={`${edge.from}-${edge.to}-label`}>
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
