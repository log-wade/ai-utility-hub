#!/usr/bin/env node
/**
 * MCP server for Autodesk Platform Services (APS) Design Automation API.
 * Tools: aps_submit_workitem, aps_poll_workitem, aps_download_result
 *
 * Requires: APS_CLIENT_ID, APS_CLIENT_SECRET
 * Docs: https://aps.autodesk.com/en/docs/design-automation/v3/
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const BASE = "https://developer.api.autodesk.com";

async function get2LeggedToken(): Promise<string> {
  const clientId = process.env.APS_CLIENT_ID;
  const clientSecret = process.env.APS_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error("APS_CLIENT_ID and APS_CLIENT_SECRET must be set");
  }
  const res = await fetch(`${BASE}/authentication/v2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: "client_credentials",
      scope: "code:all data:read data:write",
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`APS auth failed: ${res.status} ${text}`);
  }
  const json = (await res.json()) as { access_token: string };
  return json.access_token;
}

async function submitWorkitem(
  activityId: string,
  inputArgs: Record<string, unknown>,
  outputArgs: Record<string, unknown>
): Promise<{ workitemId: string }> {
  const token = await get2LeggedToken();
  const body = {
    activityId,
    arguments: { ...inputArgs, ...outputArgs },
  };
  const res = await fetch(`${BASE}/da/us-east/v3/workitems`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Submit workitem failed: ${res.status} ${text}`);
  }
  const json = (await res.json()) as { id: string };
  return { workitemId: json.id };
}

async function pollWorkitem(workitemId: string): Promise<{
  status: string;
  reportUrl?: string;
  result?: string;
}> {
  const token = await get2LeggedToken();
  const res = await fetch(`${BASE}/da/us-east/v3/workitems/${workitemId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Poll workitem failed: ${res.status} ${text}`);
  }
  const json = (await res.json()) as {
    status: string;
    reportUrl?: string;
    result?: string;
  };
  return {
    status: json.status,
    reportUrl: json.reportUrl,
    result: json.result,
  };
}

const server = new McpServer({
  name: "aps-design-automation",
  version: "0.1.0",
});

server.registerTool(
  "aps_submit_workitem",
  {
    description:
      "Submit a Design Automation WorkItem. Returns workitemId for polling. Requires activityId (e.g. MyActivity.Production+1) and arguments (input/output URLs). See APS docs for Activity definitions.",
    inputSchema: z.object({
      activityId: z.string().describe("Activity ID (e.g. MyActivity.Production+1)"),
      inputArguments: z.record(z.string(), z.unknown()).optional().describe("Input arguments (bundle names -> URLs or JSON)"),
      outputArguments: z.record(z.string(), z.unknown()).optional().describe("Output arguments (bundle names -> signed URLs for results)"),
    }),
  },
  async (args, _extra) => {
    try {
      const inputArgs = (args.inputArguments ?? {}) as Record<string, unknown>;
      const outputArgs = (args.outputArguments ?? {}) as Record<string, unknown>;
      const { workitemId } = await submitWorkitem(args.activityId, inputArgs, outputArgs);
      return { content: [{ type: "text" as const, text: JSON.stringify({ workitemId }) }] };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return { content: [{ type: "text" as const, text: `Error: ${msg}` }], isError: true };
    }
  }
);

server.registerTool(
  "aps_poll_workitem",
  {
    description:
      "Poll a Design Automation WorkItem status. Returns status (pending, inprogress, success, failed, cancelled), reportUrl if failed, result if success.",
    inputSchema: z.object({
      workitemId: z.string().describe("WorkItem ID from aps_submit_workitem"),
    }),
  },
  async (args, _extra) => {
    try {
      const out = await pollWorkitem(args.workitemId);
      return { content: [{ type: "text" as const, text: JSON.stringify(out) }] };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return { content: [{ type: "text" as const, text: `Error: ${msg}` }], isError: true };
    }
  }
);

server.registerTool(
  "aps_download_result",
  {
    description:
      "Download result from a completed WorkItem. Use the result URL from aps_poll_workitem when status is 'success', or the output argument URL.",
    inputSchema: z.object({
      resultUrl: z.string().describe("Signed URL for the result artifact"),
      outputPath: z.string().optional().describe("Local path to save the downloaded file (optional)"),
    }),
  },
  async (args, _extra) => {
    try {
      const res = await fetch(args.resultUrl);
      if (!res.ok) throw new Error(`Download failed: ${res.status}`);
      const buffer = await res.arrayBuffer();
      const msg = `Downloaded ${buffer.byteLength} bytes. Use the result URL directly or save manually to ${args.outputPath ?? "your target path"}.`;
      return { content: [{ type: "text" as const, text: msg }] };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return { content: [{ type: "text" as const, text: `Error: ${msg}` }], isError: true };
    }
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
