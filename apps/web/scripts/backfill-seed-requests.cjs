#!/usr/bin/env node

/**
 * One-off backfill script to migrate SEED_REQUESTS into Supabase.
 *
 * Safe to run multiple times: it checks for existing client+request by natural key
 * before inserting. Uses service role key, so only run in a trusted environment.
 */

const { createClient } = require("@supabase/supabase-js");
const path = require("path");
require("dotenv/config");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false },
});

// Mirror the three SEED_REQUESTS from the client portal.
const SEED_REQUESTS = [
  {
    id: "req-001",
    submittedAt: "2026-02-23T15:30:00Z",
    clientName: "Sarah Chen",
    email: "schen@meridianai.com",
    company: "Meridian AI Systems",
    projectName: "Austin Edge AI Facility",
    type: "RFI – Cooling Strategy",
    status: "Open",
    summary:
      "Requesting clarification on DLC maintenance windows and how they align with planned AI inference load spikes.",
  },
  {
    id: "req-002",
    submittedAt: "2026-02-20T10:15:00Z",
    clientName: "Marcus Webb",
    email: "mwebb@summitdata.com",
    company: "Summit Data Partners",
    projectName: "Denver Colo Expansion",
    type: "Change Order Review",
    status: "In Review",
    summary:
      "GC submitted CO #07 for structural steel reinforcement at rooftop units. Need Owner's Rep recommendation before approval.",
  },
  {
    id: "req-003",
    submittedAt: "2026-02-18T09:05:00Z",
    clientName: "Raj Patel",
    email: "rpatel@catalinacompute.com",
    company: "Catalina Compute",
    projectName: "Phoenix AI Training Center",
    type: "Schedule Update",
    status: "Closed",
    summary:
      "Confirming revised preconstruction schedule after ESA results and geotech start; aligning with internal GPU deployment milestones.",
  },
];

async function findOrCreateClient(seed) {
  const { data: existing, error } = await supabase
    .from("clients")
    .select("id")
    .eq("email", seed.email)
    .maybeSingle();

  if (error) throw error;
  if (existing) return existing.id;

  const { data, error: insertError } = await supabase
    .from("clients")
    .insert({
      name: seed.company || seed.clientName,
      email: seed.email,
      company: seed.company,
      source: "seed_backfill",
    })
    .select("id")
    .single();

  if (insertError) throw insertError;
  return data.id;
}

async function findOrCreateRequest(clientId, seed) {
  const { data: existing, error } = await supabase
    .from("client_requests")
    .select("id")
    .eq("client_id", clientId)
    .eq("summary", seed.summary)
    .eq("submitted_at", seed.submittedAt)
    .maybeSingle();

  if (error) throw error;
  if (existing) return { id: existing.id, createdNew: false };

  const { data, error: insertError } = await supabase
    .from("client_requests")
    .insert({
      client_id: clientId,
      external_email: seed.email,
      external_name: seed.clientName,
      company: seed.company,
      type: seed.type,
      status: seed.status.toLowerCase().replace(" ", "_"),
      summary: seed.summary,
      submitted_at: seed.submittedAt,
      source: "seed_backfill",
    })
    .select("id")
    .single();

  if (insertError) throw insertError;
  return { id: data.id, createdNew: true };
}

async function createInitialEvent(requestId, seed) {
  const { error } = await supabase.from("client_request_events").insert({
    request_id: requestId,
    event_type: "seed_backfill",
    previous_status: null,
    new_status: seed.status.toLowerCase().replace(" ", "_"),
    message: "Migrated from SEED_REQUESTS",
    created_by: "system",
    created_at: seed.submittedAt,
  });

  if (error) throw error;
}

async function main() {
  for (const seed of SEED_REQUESTS) {
    console.log(`Processing ${seed.id} (${seed.email})`);
    const clientId = await findOrCreateClient(seed);
    const { id: requestId, createdNew } = await findOrCreateRequest(
      clientId,
      seed,
    );
    if (createdNew) {
      await createInitialEvent(requestId, seed);
      console.log(`  Created request ${requestId}`);
    } else {
      console.log(`  Request already exists (${requestId}), skipping`);
    }
  }
  console.log("Backfill complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

