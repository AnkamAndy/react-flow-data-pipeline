import { Handle, Position } from 'reactflow';

const iconMap = {
  filter: '🔍',
  join: '🔗',
  aggregate: '∑',
  enrich: '✨',
  validate: '✅',
};

export default function TransformNode({ data }) {
  return (
    <div className="node node-transform">
      <Handle type="target" position={Position.Left} />
      <div className="node-icon">{iconMap[data.icon] || '⚙️'}</div>
      <div className="node-label">{data.label}</div>
      <div className="node-sub">{data.sub}</div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
