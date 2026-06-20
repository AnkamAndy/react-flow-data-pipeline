import { useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';

import SourceNode from './nodes/SourceNode';
import TransformNode from './nodes/TransformNode';
import SinkNode from './nodes/SinkNode';
import { initialNodes, initialEdges } from './pipelineData';
import './App.css';

const nodeTypes = {
  source: SourceNode,
  transform: TransformNode,
  sink: SinkNode,
};

const miniMapColors = {
  source: '#6366f1',
  transform: '#f59e0b',
  sink: '#10b981',
};

export default function App() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    [setEdges]
  );

  return (
    <div className="app">
      <header className="header">
        <h1>Data Pipeline</h1>
        <p>Ingest → Transform → Deliver</p>
        <div className="legend">
          <span className="legend-item source">Sources</span>
          <span className="legend-item transform">Transforms</span>
          <span className="legend-item sink">Sinks</span>
        </div>
      </header>

      <div className="canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
        >
          <Background color="#334155" gap={20} />
          <Controls />
          <MiniMap
            nodeColor={(n) => miniMapColors[n.type] || '#888'}
            style={{ background: '#1e293b' }}
          />
        </ReactFlow>
      </div>
    </div>
  );
}
