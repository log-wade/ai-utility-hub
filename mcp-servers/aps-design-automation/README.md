# APS Design Automation MCP Server

MCP server exposing Autodesk Platform Services Design Automation API tools for autonomous CAD/BIM workflows.

## Tools

| Tool | Purpose |
|------|---------|
| `aps_submit_workitem` | Submit a Design Automation WorkItem (activity + arguments) |
| `aps_poll_workitem` | Poll WorkItem status (pending → inprogress → success/failed) |
| `aps_download_result` | Download result file from completed WorkItem |

## Setup

1. Create an APS app at [developer.autodesk.com](https://developer.autodesk.com) → My Apps
2. Add env vars:
   ```
   APS_CLIENT_ID=your-client-id
   APS_CLIENT_SECRET=your-client-secret
   ```
3. Build and run:
   ```
   npm install && npm run build
   node dist/index.js
   ```

## Cursor config

Add to `.cursor/mcp.json` or Cursor settings:

```json
{
  "mcpServers": {
    "aps-design-automation": {
      "command": "node",
      "args": ["/path/to/nextgen-mission-critical/mcp-servers/aps-design-automation/dist/index.js"],
      "env": {
        "APS_CLIENT_ID": "...",
        "APS_CLIENT_SECRET": "..."
      }
    }
  }
}
```

## Prerequisites

- An **Activity** must exist in APS (AppBundle + Activity definition)
- Input/output arguments must use signed URLs (OSS upload for inputs; output URL for results)
- See [AUTODESK-NEXTGEN-HIVE-AGENTS.md](../../packages/ai/docs/AUTODESK-NEXTGEN-HIVE-AGENTS.md) for full workflow
