import { Handle, Position } from 'reactflow';

const iconMap = {
  warehouse: '🏭',
  dashboard: '📊',
  ml: '🤖',
  alert: '🔔',
};

export default function SinkNode({ data }) {
  return (
    <div className="node node-sink">
      <Handle type="target" position={Position.Left} />
      <div className="node-icon">{iconMap[data.icon] || '🎯'}</div>
      <div className="node-label">{data.label}</div>
      <div className="node-sub">{data.sub}</div>
    </div>
  );
}
