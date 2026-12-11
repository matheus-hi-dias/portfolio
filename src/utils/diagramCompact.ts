import type { ArchitectureDiagramSpec, DiagramNode } from '../data/types';

export interface CompactDiagramSummary {
  readonly nodes: readonly DiagramNode[];
  readonly remainingNodeCount: number;
}

/**
 * Selects up to `maxNodes` representative nodes for compact card previews while
 * preserving left-to-right visual flow.
 */
export function buildCompactDiagramSummary(
  spec: ArchitectureDiagramSpec,
  maxNodes = 3,
): CompactDiagramSummary {
  const total = spec.nodes.length;
  if (total === 0 || maxNodes <= 0) {
    return { nodes: [], remainingNodeCount: total };
  }

  if (total <= maxNodes) {
    const sorted = [...spec.nodes].sort((a, b) => a.x - b.x);
    return { nodes: sorted, remainingNodeCount: 0 };
  }

  const orderedWithIndex = spec.nodes
    .map((node, index) => ({ node, index }))
    .sort((a, b) => a.node.x - b.node.x || a.index - b.index);

  const selectedIndices = new Set<number>();

  // Always anchor with the leftmost entry node.
  selectedIndices.add(orderedWithIndex[0].index);

  // Next, prioritize highlighted nodes in left-to-right order.
  for (const item of orderedWithIndex) {
    if (selectedIndices.size >= maxNodes) {
      break;
    }
    if (item.node.highlight) {
      selectedIndices.add(item.index);
    }
  }

  // If slots remain, include the rightmost output node, then remaining nodes in order.
  if (selectedIndices.size < maxNodes) {
    selectedIndices.add(orderedWithIndex[orderedWithIndex.length - 1].index);
  }

  for (const item of orderedWithIndex) {
    if (selectedIndices.size >= maxNodes) {
      break;
    }
    selectedIndices.add(item.index);
  }

  const selectedNodes = orderedWithIndex
    .filter((item) => selectedIndices.has(item.index))
    .map((item) => item.node);

  return {
    nodes: selectedNodes,
    remainingNodeCount: Math.max(0, total - selectedNodes.length),
  };
}
