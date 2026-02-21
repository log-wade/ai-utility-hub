"use client";

import { useCallback, useEffect, useRef } from "react";
import { track } from "@/lib/analytics";

const WIDGET_SCRIPT_URL = "https://elevenlabs.io/convai-widget/index.js";
const AI_STARTED_KEY = "nextgen_ai_conversation_started";
/** Fallback agent ID when env var not set (e.g. Vercel build without NEXT_PUBLIC_ELEVENLABS_AGENT_ID). Override with env for custom agents. */
const FALLBACK_AGENT_ID = "agent_9101khybzwrsfb995dxda4k7jhv8";

/**
 * ElevenLabs Conversational AI floating widget.
 * Set NEXT_PUBLIC_ELEVENLABS_AGENT_ID in env to enable; see docs/ELEVENLABS_SETUP.md.
 * Tracks ai_conversation_started once per session when widget is first interacted with.
 */
export function ElevenLabsWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackedRef = useRef(false);

  const handleWidgetInteraction = useCallback(() => {
    if (trackedRef.current) return;
    try {
      if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(AI_STARTED_KEY)) return;
      trackedRef.current = true;
      if (typeof sessionStorage !== "undefined") sessionStorage.setItem(AI_STARTED_KEY, "1");
      track("ai_conversation_started");
    } catch {
      trackedRef.current = true;
    }
  }, []);
  const agentId =
    (typeof process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID === "string"
      ? process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID.trim()
      : "") || FALLBACK_AGENT_ID;

  useEffect(() => {
    if (!agentId || !containerRef.current) return;

    const root = containerRef.current;
    root.innerHTML = "";

    const widget = document.createElement("elevenlabs-convai");
    widget.setAttribute("agent-id", agentId);
    root.addEventListener("click", handleWidgetInteraction);
    root.appendChild(widget);

    const script = document.createElement("script");
    script.src = WIDGET_SCRIPT_URL;
    script.async = true;
    script.type = "text/javascript";
    document.body.appendChild(script);

    return () => {
      root.removeEventListener("click", handleWidgetInteraction);
      script.remove();
      root.innerHTML = "";
    };
  }, [agentId, handleWidgetInteraction]);

  if (!agentId) return null;

  return <div ref={containerRef} data-elevenlabs-widget aria-hidden="false" />;
}
