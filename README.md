# React Flow — Data Pipeline

An interactive data pipeline visualization built with [React Flow](https://reactflow.dev).

## What's Shown

A multi-stage ELT pipeline with three layers of custom nodes:

| Layer | Nodes | Color |
|-------|-------|-------|
| **Sources** | PostgreSQL, S3, REST API, Kafka | Indigo |
| **Transforms** | Validate, Filter, Enrich, Join, Aggregate | Amber |
| **Sinks** | Snowflake, Grafana, ML Model, Alerting | Emerald |

## Features

- Custom node types per pipeline stage
- Animated edges showing data flow
- Drag-to-connect — draw new edges between any handles
- MiniMap for overview navigation
- Zoom/pan controls
- Dark theme

## Run Locally

```bash
npm install
npm run dev
```

## Stack

- [React](https://react.dev)
- [React Flow](https://reactflow.dev)
- [Vite](https://vitejs.dev)
