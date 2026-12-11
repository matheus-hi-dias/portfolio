import { describe, expect, it } from 'vitest';
import { projects } from '../src/data/projects';
import type { ArchitectureDiagramSpec } from '../src/data/types';
import { buildCompactDiagramSummary } from '../src/utils/diagramCompact';

describe('buildCompactDiagramSummary', () => {
  it('selects representative nodes for App Smiles and Multiclínica keeping left-to-right order', () => {
    const appSmiles = projects.find((p) => p.id === 'app-smiles');
    const multiclinica = projects.find((p) => p.id === 'multiclinica');

    expect(appSmiles).toBeDefined();
    expect(multiclinica).toBeDefined();

    if (appSmiles) {
      const summary = buildCompactDiagramSummary(appSmiles.diagram, 3);
      expect(summary.nodes.map((n) => n.label)).toEqual([
        'Protótipos Figma',
        'Telas & Fluxos RN',
        'Suíte Jest',
      ]);
      expect(summary.remainingNodeCount).toBe(2);
    }

    if (multiclinica) {
      const summary = buildCompactDiagramSummary(multiclinica.diagram, 3);
      expect(summary.nodes.map((n) => n.label)).toEqual([
        'Admin Next.js',
        'RabbitMQ',
        'MS + API Cielo',
      ]);
      expect(summary.remainingNodeCount).toBe(2);
    }
  });

  it('handles all 5 portfolio diagrams without exceeding maxNodes', () => {
    for (const project of projects) {
      const summary = buildCompactDiagramSummary(project.diagram, 3);
      expect(summary.nodes.length).toBeLessThanOrEqual(3);
      expect(summary.nodes.length + summary.remainingNodeCount).toBe(project.diagram.nodes.length);

      for (let i = 1; i < summary.nodes.length; i++) {
        expect(summary.nodes[i].x).toBeGreaterThanOrEqual(summary.nodes[i - 1].x);
      }
    }
  });

  it('handles diagrams with 3 or fewer nodes and diagrams without highlights', () => {
    const smallSpec: ArchitectureDiagramSpec = {
      id: 'scan-clean',
      title: 'Small',
      caption: 'Small',
      viewBoxWidth: 400,
      viewBoxHeight: 200,
      nodes: [
        { id: 'b', label: 'API', x: 200, y: 40, width: 100, height: 50 },
        { id: 'a', label: 'Client', x: 20, y: 40, width: 100, height: 50 },
      ],
      edges: [{ from: 'a', to: 'b' }],
    };

    const smallSummary = buildCompactDiagramSummary(smallSpec, 3);
    expect(smallSummary.nodes.map((n) => n.id)).toEqual(['a', 'b']);
    expect(smallSummary.remainingNodeCount).toBe(0);

    const noHighlightSpec: ArchitectureDiagramSpec = {
      id: 'scan-clean',
      title: 'No Highlight',
      caption: 'No Highlight',
      viewBoxWidth: 780,
      viewBoxHeight: 244,
      nodes: [
        { id: 'n1', label: 'One', x: 10, y: 40, width: 100, height: 50 },
        { id: 'n2', label: 'Two', x: 150, y: 40, width: 100, height: 50 },
        { id: 'n3', label: 'Three', x: 300, y: 40, width: 100, height: 50 },
        { id: 'n4', label: 'Four', x: 450, y: 40, width: 100, height: 50 },
      ],
      edges: [],
    };

    const noHighlightSummary = buildCompactDiagramSummary(noHighlightSpec, 3);
    expect(noHighlightSummary.nodes.map((n) => n.id)).toEqual(['n1', 'n2', 'n4']);
    expect(noHighlightSummary.remainingNodeCount).toBe(1);
  });
});
