# Autodesk NextGen-Hive Agents

World-class agents for **autonomous interaction with AutoCAD and Revit** to design and implement full-scale data center projects. These agents integrate with the hive-mind central brain and can execute Design Automation API jobs, generate scripts, and produce CAD/BIM artifacts.

## Agents

| Agent | File | Responsibility |
|-------|------|----------------|
| **AutoCAD Specialist** | `experts/autocad-specialist.md` | AutoCAD automation: floor plans, schematics, rack layouts, batch drawing generation via Design Automation API, AutoLISP, .NET API, DXF |
| **Revit Specialist** | `experts/revit-specialist.md` | Revit/BIM automation: model creation, parameter updates, schedules, family placement, batch processing via Design Automation API, Revit API, Dynamo |

## Autodesk Platform Services (APS) Design Automation API

The **Design Automation API** (aps.autodesk.com) is the cloud-based path to headless CAD/BIM execution:

1. **AppBundle** — Package your plugin/add-in (AutoCAD .NET or Revit add-in)
2. **Upload** — Store in APS Object Storage Service (OSS)
3. **Activity** — Define engine (AutoCAD 2025, Revit 2024, etc.) + command to run
4. **WorkItem** — Submit job with input files (DWG, RVT) and parameters
5. **Poll** — Check status until complete
6. **Download** — Retrieve output files (DWG, RVT, PDF, DXF, IFC)

### Authentication

- **2-legged OAuth** — For server-to-server (headless agent) automation
- **3-legged OAuth** — For user-context operations (optional)

Credentials: `APS_CLIENT_ID` and `APS_CLIENT_SECRET` in environment. Never expose in code or prompts.

## MCP Server (Implemented)

The **aps-design-automation** MCP server provides autonomous Design Automation execution. Located at `mcp-servers/aps-design-automation/`.

| Tool | Purpose |
|------|---------|
| `aps_submit_workitem` | Submit a WorkItem (activityId + input/output arguments) |
| `aps_poll_workitem` | Poll WorkItem status (pending → inprogress → success/failed) |
| `aps_download_result` | Download result file from completed WorkItem |

**Setup:** Set `APS_CLIENT_ID` and `APS_CLIENT_SECRET`; add the server to Cursor MCP config. See `mcp-servers/aps-design-automation/README.md`.

## Hive Integration

1. **Central brain** assigns tasks: e.g., "Generate AutoCAD floor plan for 30-rack edge facility"
2. **AutoCAD Specialist** (or Revit Specialist) receives task via `mcp_task` with `generalPurpose` + role-in-prompt
3. Agent plans workflow, calls MCP tools (if available), or produces implementable artifacts (C# code, AutoLISP, activity JSON)
4. **Outcome** written to `outcomes/` with status, artifacts, suggested follow-ups

## Data Center Design Standards

Agents are trained on:

- **Layout:** 19" racks, 600×600mm tiles, hot/cold aisle containment
- **Power:** kW/rack annotations, PDU/ UPS symbols, redundancy notation
- **Cooling:** CRAH/CRAC placement, airflow, containment
- **BIM:** Equipment families, shared parameters, schedules

## Next Steps

1. ~~**Implement MCP server**~~ — Done. See `mcp-servers/aps-design-automation/`
2. **Create AppBundles** — Use runbooks in `packages/ai/docs/APSBUNDLE-RUNBOOKS.md`
3. **Add agents** to ElevenLabs (optional) or keep as hive-only workers
4. **Wire orchestrator** — Routing already added; enable MCP server in Cursor for autonomous execution

## References

- [APS Design Automation v3](https://aps.autodesk.com/en/docs/design-automation/v3/developers_guide/overview/)
- [AutoCAD Automation walkthrough](https://aps.autodesk.com/en/docs/design-automation/v3/tutorials/autocad/)
- [Revit Automation walkthrough](https://aps.autodesk.com/en/docs/design-automation/v3/tutorials/revit/)
- [APS Automation API overview](https://aps.autodesk.com/developer/overview/automation-api)
