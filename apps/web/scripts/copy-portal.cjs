/**
 * Copy client-portal public assets into web's public/portal so the portal
 * is served at /portal/. Uses __dirname so paths are correct regardless of cwd
 * (e.g. when Vercel/turbo runs build from repo root).
 */
const path = require("path");
const fs = require("fs");

const webDir = path.join(__dirname, "..");
const portalPublic = path.join(webDir, "..", "client-portal", "public");
const dest = path.join(webDir, "public", "portal");

if (!fs.existsSync(portalPublic)) {
  console.warn("copy-portal: client-portal/public not found at", portalPublic);
  process.exit(0);
}

fs.mkdirSync(dest, { recursive: true });
fs.cpSync(portalPublic, dest, { recursive: true });
console.log("copy-portal: copied to public/portal");
