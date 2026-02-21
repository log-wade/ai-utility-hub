#!/usr/bin/env node
/**
 * APS AppBundle Upload — Create AppBundle and upload zip package.
 * Run: node scripts/aps-upload-appbundle.mjs --zip path/to/bundle.zip --id MyAppBundle --engine "Autodesk.AutoCAD+2024"
 *
 * Prerequisites: Create nickname first (developer.autodesk.com → My Apps → your app → set nickname).
 * See packages/ai/docs/APS-SETUP-PLAYBOOK.md
 */

const APS_BASE = "https://developer.api.autodesk.com";
const APS_DA = `${APS_BASE}/da/us-east/v3`;
const { readFileSync, existsSync } = await import("fs");
const { join, dirname } = await import("path");
const { fileURLToPath } = await import("url");

async function getToken() {
  const clientId = process.env.APS_CLIENT_ID;
  const clientSecret = process.env.APS_CLIENT_SECRET;
  if (!clientId || !clientSecret) throw new Error("Set APS_CLIENT_ID and APS_CLIENT_SECRET");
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
  if (!res.ok) throw new Error(`Auth failed: ${res.status} ${await res.text()}`);
  const json = await res.json();
  return json.access_token;
}

async function createAppBundle(token, id, engine) {
  const res = await fetch(`${APS_DA}/appbundles`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id, engine }),
  });
  if (!res.ok) throw new Error(`Create AppBundle failed: ${res.status} ${await res.text()}`);
  return res.json();
}

async function uploadPackage(endpointURL, formDataParams, zipPath) {
  const formData = new FormData();
  for (const [k, v] of Object.entries(formDataParams)) {
    formData.append(k, String(v));
  }
  const buf = readFileSync(zipPath);
  formData.append("file", new Blob([buf], { type: "application/zip" }), "package.zip");

  const res = await fetch(endpointURL, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error(`Upload failed: ${res.status} ${await res.text()}`);
  return res;
}

async function createAppBundleAlias(token, appBundleId, aliasId, version) {
  const res = await fetch(`${APS_DA}/appbundles/${appBundleId}/aliases`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: aliasId, version }),
  });
  if (!res.ok) throw new Error(`Create alias failed: ${res.status} ${await res.text()}`);
  return res.json();
}

function parseArgs() {
  const args = process.argv.slice(2);
  const get = (key) => args.find((a) => a.startsWith(`--${key}=`))?.split("=")[1]
    ?? (args.includes(`--${key}`) && args[args.indexOf(`--${key}`) + 1]);
  const zip = get("zip");
  const id = get("id") ?? process.env.APS_APPBUNDLE_ID;
  const engine = get("engine") ?? process.env.APS_ENGINE ?? "Autodesk.AutoCAD+2024";
  const alias = get("alias") ?? process.env.APS_ALIAS_ID ?? "dev";
  return { zip, id, engine, alias };
}

async function main() {
  const { zip, id, engine, alias } = parseArgs();
  if (!zip || !id) {
    console.error("Usage: node scripts/aps-upload-appbundle.mjs --zip path/to/bundle.zip --id MyAppBundle [--engine \"Autodesk.AutoCAD+2024\"] [--alias dev]");
    process.exit(1);
  }
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const zipPath = zip.startsWith("/") ? zip : join(root, zip);
  if (!existsSync(zipPath)) {
    console.error(`File not found: ${zipPath}`);
    process.exit(1);
  }

  const token = await getToken();
  console.log("✓ Authenticated");
  const created = await createAppBundle(token, id, engine);
  console.log(`✓ Created AppBundle: ${created.id}`);

  const { uploadParameters } = created;
  if (!uploadParameters?.endpointURL || !uploadParameters?.formData) {
    console.error("No uploadParameters in response. Check API response format.");
    process.exit(1);
  }

  await uploadPackage(uploadParameters.endpointURL, uploadParameters.formData, zipPath);
  console.log("✓ Uploaded package");

  await createAppBundleAlias(token, id, alias, 1);
  console.log(`✓ Created alias: ${id}+${alias}`);
  console.log(`\nUse activity ID: YOUR_NICKNAME.${id}+${alias}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
