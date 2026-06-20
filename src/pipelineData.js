export const initialNodes = [
  // Sources
  {
    id: 'src-1',
    type: 'source',
    position: { x: 40, y: 80 },
    data: { label: 'PostgreSQL', sub: 'Orders DB', icon: 'postgres' },
  },
  {
    id: 'src-2',
    type: 'source',
    position: { x: 40, y: 220 },
    data: { label: 'S3 Bucket', sub: 'Raw events', icon: 's3' },
  },
  {
    id: 'src-3',
    type: 'source',
    position: { x: 40, y: 360 },
    data: { label: 'REST API', sub: 'User service', icon: 'api' },
  },
  {
    id: 'src-4',
    type: 'source',
    position: { x: 40, y: 500 },
    data: { label: 'Kafka', sub: 'Click stream', icon: 'kafka' },
  },

  // Transform layer 1
  {
    id: 'tx-1',
    type: 'transform',
    position: { x: 300, y: 60 },
    data: { label: 'Validate', sub: 'Schema check', icon: 'validate' },
  },
  {
    id: 'tx-2',
    type: 'transform',
    position: { x: 300, y: 220 },
    data: { label: 'Filter', sub: 'Drop nulls', icon: 'filter' },
  },
  {
    id: 'tx-3',
    type: 'transform',
    position: { x: 300, y: 380 },
    data: { label: 'Enrich', sub: 'Add geo/device', icon: 'enrich' },
  },

  // Transform layer 2
  {
    id: 'tx-4',
    type: 'transform',
    position: { x: 560, y: 140 },
    data: { label: 'Join', sub: 'Orders + Users', icon: 'join' },
  },
  {
    id: 'tx-5',
    type: 'transform',
    position: { x: 560, y: 340 },
    data: { label: 'Aggregate', sub: 'Hourly rollup', icon: 'aggregate' },
  },

  // Sinks
  {
    id: 'sink-1',
    type: 'sink',
    position: { x: 820, y: 60 },
    data: { label: 'Snowflake', sub: 'Data Warehouse', icon: 'warehouse' },
  },
  {
    id: 'sink-2',
    type: 'sink',
    position: { x: 820, y: 220 },
    data: { label: 'Grafana', sub: 'Live Dashboard', icon: 'dashboard' },
  },
  {
    id: 'sink-3',
    type: 'sink',
    position: { x: 820, y: 360 },
    data: { label: 'ML Model', sub: 'Feature store', icon: 'ml' },
  },
  {
    id: 'sink-4',
    type: 'sink',
    position: { x: 820, y: 500 },
    data: { label: 'Alerting', sub: 'PagerDuty', icon: 'alert' },
  },
];

export const initialEdges = [
  // Sources → Transform L1
  { id: 'e-s1-t1', source: 'src-1', target: 'tx-1', animated: true, style: { stroke: '#6366f1' } },
  { id: 'e-s2-t2', source: 'src-2', target: 'tx-2', animated: true, style: { stroke: '#6366f1' } },
  { id: 'e-s3-t3', source: 'src-3', target: 'tx-3', animated: true, style: { stroke: '#6366f1' } },
  { id: 'e-s4-t3', source: 'src-4', target: 'tx-3', animated: true, style: { stroke: '#6366f1' } },

  // Transform L1 → Transform L2
  { id: 'e-t1-t4', source: 'tx-1', target: 'tx-4', style: { stroke: '#f59e0b' } },
  { id: 'e-t2-t4', source: 'tx-2', target: 'tx-4', style: { stroke: '#f59e0b' } },
  { id: 'e-t3-t5', source: 'tx-3', target: 'tx-5', style: { stroke: '#f59e0b' } },

  // Transform L2 → Sinks
  { id: 'e-t4-sk1', source: 'tx-4', target: 'sink-1', style: { stroke: '#10b981' } },
  { id: 'e-t4-sk2', source: 'tx-4', target: 'sink-2', style: { stroke: '#10b981' } },
  { id: 'e-t5-sk3', source: 'tx-5', target: 'sink-3', style: { stroke: '#10b981' } },
  { id: 'e-t5-sk4', source: 'tx-5', target: 'sink-4', style: { stroke: '#10b981' } },
];
