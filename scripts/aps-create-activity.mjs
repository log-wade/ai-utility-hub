#!/usr/bin/env node
/**
 * APS Activity Setup — Verify credentials, list resources, create Activities.
 * Run: APS_CLIENT_ID=xxx APS_CLIENT_SECRET=yyy node scripts/aps-create-activity.mjs
 * Create: node scripts/aps-create-activity.mjs --create-activity scripts/activity-sample.json
 *
 * Replace YOUR_NICKNAME in activity JSON with your APS app nickname (from developer.autodesk.com).
 */

const APS_BASE = "https://developer.api.autodesk.com";
const APS_DA = `${APS_BASE}/da/us-east/v3`;

async function getToken() {
  const clientId = process.env.APS_CLIENT_ID;
  const clientSecret = process.env.APS_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error("Set APS_CLIENT_ID and APS_CLIENT_SECRET");
  }
  const res = await fetch(`${APS_BASE}/authentication/v2/token`, {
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
  const json = await res.json();
  return json.access_token;
}

async function listAppBundles(token) {
  const res = await fetch(`${APS_DA}/appbundles`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  return res.json();
}

async function listActivities(token) {
  const res = await fetch(`${APS_DA}/activities`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  return res.json();
}

async function createActivity(token, activitySpec) {
  const res = await fetch(`${APS_DA}/activities`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(activitySpec),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Create activity failed: ${res.status} ${text}`);
  }
  return res.json();
}

async function createActivityAlias(token, activityId, aliasId, version) {
  const res = await fetch(`${APS_DA}/activities/${activityId}/aliases`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: aliasId, version }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Create alias failed: ${res.status} ${text}`);
  }
  return res.json();
}

async function main() {
  const createPath = process.argv.find((a) => a.startsWith("--create-activity="))?.split("=")[1] ||
    (process.argv.includes("--create-activity") && process.argv[process.argv.indexOf("--create-activity") + 1]);

  if (createPath) {
    const { readFileSync, existsSync } = await import("fs");
    const { join } = await import("path");
    const { dirname } = await import("path");
    const { fileURLToPath } = await import("url");
    const root = join(dirname(fileURLToPath(import.meta.url)), "..");
    const fullPath = join(root, createPath);
    if (!existsSync(fullPath)) {
      console.error(`File not found: ${fullPath}`);
      process.exit(1);
    }
    const activitySpec = JSON.parse(readFileSync(fullPath, "utf8"));
    if (activitySpec.appbundles?.some((a) => String(a).includes("YOUR_NICKNAME"))) {
      console.error("Replace YOUR_NICKNAME in the activity JSON with your APS app nickname.");
      process.exit(1);
    }
    const token = await getToken();
    const created = await createActivity(token, activitySpec);
    console.log(`✓ Created activity: ${created.id}`);
    const aliasId = process.env.APS_ALIAS_ID || "dev";
    await createActivityAlias(token, activitySpec.id, aliasId, 1);
    console.log(`✓ Created alias: ${activitySpec.id}+${aliasId}`);
    return;
  }

  console.log("APS Activity Setup\n");

  const token = await getToken();
  console.log("✓ Authentication successful");

  const bundles = await listAppBundles(token);
  if (bundles?.data?.length) {
    console.log("\nExisting AppBundles:");
    for (const b of bundles.data) {
      console.log(`  - ${b.id}`);
    }
  } else {
    console.log("\nNo AppBundles yet. Create one per packages/ai/docs/APSBUNDLE-RUNBOOKS.md");
  }

  const activities = await listActivities(token);
  if (activities?.data?.length) {
    console.log("\nExisting Activities:");
    for (const a of activities.data) {
      console.log(`  - ${a.id}`);
    }
  } else {
    console.log("\nNo Activities yet.");
  }

  console.log(`
To create an Activity:
1. Build an AppBundle (see packages/ai/docs/APSBUNDLE-RUNBOOKS.md)
2. Upload it: POST /da/us-east/v3/appbundles
3. Create Activity: POST /da/us-east/v3/activities

Or use Autodesk sample workflows:
  https://aps.autodesk.com/en/docs/design-automation/v3/tutorials/autocad/
  https://github.com/autodesk-platform-services/aps-design-automation-tools
`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
