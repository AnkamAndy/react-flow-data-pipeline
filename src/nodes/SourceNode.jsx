import { Handle, Position } from 'reactflow';

const iconMap = {
  postgres: '🐘',
  s3: '🪣',
  api: '🌐',
  kafka: '⚡',
};

export default function SourceNode({ data }) {
  return (
    <div className="node node-source">
      <div className="node-icon">{iconMap[data.icon] || '📦'}</div>
      <div className="node-label">{data.label}</div>
      <div className="node-sub">{data.sub}</div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
