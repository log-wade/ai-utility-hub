#!/usr/bin/env node
/**
 * APS Setup — Generate .env.local and Cursor MCP config with APS credentials.
 * Run: node scripts/aps-setup-env.mjs
 * Prompts for CLIENT_ID and CLIENT_SECRET (or reads from env), then:
 * - Updates .env.local (creates if missing)
 * - Writes .cursor/mcp.json with correct project path
 */

import { createInterface } from "readline";
import { writeFileSync, readFileSync, existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function prompt(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer?.trim() || "");
    });
  });
}

async function main() {
  let clientId = process.env.APS_CLIENT_ID;
  let clientSecret = process.env.APS_CLIENT_SECRET;

  if (!clientId) clientId = await prompt("APS Client ID: ");
  if (!clientSecret) clientSecret = await prompt("APS Client Secret: ");

  if (!clientId || !clientSecret) {
    console.error("APS_CLIENT_ID and APS_CLIENT_SECRET are required.");
    process.exit(1);
  }

  const envPath = join(root, ".env.local");
  let envContent = "";
  if (existsSync(envPath)) {
    envContent = readFileSync(envPath, "utf8");
    if (envContent.includes("APS_CLIENT_ID=")) {
      envContent = envContent.replace(
        /APS_CLIENT_ID=.*/,
        `APS_CLIENT_ID=${clientId}`
      );
      envContent = envContent.replace(
        /APS_CLIENT_SECRET=.*/,
        `APS_CLIENT_SECRET=${clientSecret}`
      );
    } else {
      envContent += `\n# APS Design Automation\nAPS_CLIENT_ID=${clientId}\nAPS_CLIENT_SECRET=${clientSecret}\n`;
    }
  } else {
    envContent = `# APS Design Automation\nAPS_CLIENT_ID=${clientId}\nAPS_CLIENT_SECRET=${clientSecret}\n`;
  }
  writeFileSync(envPath, envContent);
  console.log(`Updated ${envPath}`);

  const mcpDir = join(root, ".cursor");
  const mcpPath = join(mcpDir, "mcp.json");
  const projectPath = root.replace(/\\/g, "/");
  const mcpConfig = {
    mcpServers: {
      "aps-design-automation": {
        command: "node",
        args: [`${projectPath}/mcp-servers/aps-design-automation/dist/index.js`],
        env: {
          APS_CLIENT_ID: clientId,
          APS_CLIENT_SECRET: clientSecret,
        },
      },
    },
  };
  if (!existsSync(mcpDir)) {
    const { mkdirSync } = await import("fs");
    mkdirSync(mcpDir, { recursive: true });
  }
  writeFileSync(mcpPath, JSON.stringify(mcpConfig, null, 2));
  console.log(`Updated ${mcpPath} with project path: ${projectPath}`);
  console.log("\nNext: Restart Cursor or reload the window to pick up the MCP server.");
}

main().catch(console.error);
