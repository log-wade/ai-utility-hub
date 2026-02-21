# APS Setup Playbook — Steps 1–4

Complete setup for autonomous AutoCAD/Revit execution via the aps-design-automation MCP server.

---

## Step 1: Create APS App + Nickname

1. Go to [developer.autodesk.com](https://developer.autodesk.com)
2. Sign in (create a free account if needed)
3. **My Apps** → **Create App**
4. **App name:** e.g. `NextGen Design Automation`
5. **Support email:** your email
6. Under **APIs**, enable:
   - **Design Automation** (required)
   - **Data Management** (for OSS — file upload/download)
7. **Callback URL:** leave blank for 2-legged OAuth (server-to-server)
8. Click **Create**
9. Copy **Client ID** and **Client Secret**
10. **Set Nickname:** In your app → **Edit** → set **Nickname** (e.g. `nextgen`). Required for AppBundles/Activities.

---

## Step 2: Add Credentials

### Option A: Run the setup script (recommended)

```bash
cd nextgen-mission-critical
npm run aps:mcp:build   # Build MCP server first (once)
npm run aps:setup       # Prompts for Client ID + Secret, updates .env.local + .cursor/mcp.json
```

### Option B: Manual .env.local

```bash
cp .env.example .env.local
```

Edit `.env.local` and add:

```
APS_CLIENT_ID=your-client-id-from-step-1
APS_CLIENT_SECRET=your-client-secret-from-step-1
```

### Option C: Cursor MCP config only

Edit `.cursor/mcp.json` and replace `YOUR_APS_CLIENT_ID` and `YOUR_APS_CLIENT_SECRET` with real values.

---

## Step 3: Add MCP Server to Cursor

The project config at `.cursor/mcp.json` loads when you open the project. If you ran `npm run aps:setup`, it is already filled in.

**Restart Cursor** (or reload the window) after editing MCP config.



---

## Step 4: Create an Activity

An **Activity** is the definition of a job (engine + command). You need at least one Activity before the MCP server can submit WorkItems.

### Option A: Verify credentials and list existing (recommended first)

```bash
npm run aps:verify
# Or: APS_CLIENT_ID=xxx APS_CLIENT_SECRET=yyy node scripts/aps-create-activity.mjs
```

This script:
- Verifies APS credentials work
- Lists existing AppBundles and Activities for your app
- Prints next steps to create an Activity

### Option B: Upload AppBundle (after building plugin zip)

```bash
# Build your plugin per packages/ai/docs/APSBUNDLE-RUNBOOKS.md, then:
npm run aps:upload-appbundle -- --zip=path/to/RackLayoutPlugin.bundle.zip --id=RackLayoutPlugin
```

### Option C: Create Activity from JSON (after AppBundle exists)

```bash
# 1. Edit scripts/activity-sample.json — replace YOUR_NICKNAME with your APS app nickname
# 2. Run:
npm run aps:create-activity
```

### Option D: Manual setup via APS API / CLI

1. Build an AppBundle (see `packages/ai/docs/APSBUNDLE-RUNBOOKS.md`)
2. Upload it to APS OSS
3. Create the Activity via API: `POST /da/us-east/v3/activities`
4. See [APS Design Automation docs](https://aps.autodesk.com/en/docs/design-automation/v3/developers_guide/overview/)

### Option E: Use Autodesk sample Activities

Autodesk provides sample AppBundles and Activities. See:
- [aps-design-automation-tools](https://github.com/autodesk-platform-services/aps-design-automation-tools)
- [Design Automation tutorials](https://aps.autodesk.com/en/docs/design-automation/v3/tutorials/autocad/)

---

## Verify

1. **MCP server:** In Cursor, open the MCP panel or start a chat — you should see tools: `aps_submit_workitem`, `aps_poll_workitem`, `aps_download_result`
2. **Test submit:** Ask the agent to submit a WorkItem for your Activity (requires a valid Activity ID from Step 4)
