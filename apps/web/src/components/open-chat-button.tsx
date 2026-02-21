"use client";

import { Button } from "@nextgen/ui/button";

/**
 * CTA that attempts to open the ElevenLabs floating chat widget.
 * The widget renders a custom element `elevenlabs-convai`. We try to trigger
 * it by simulating a click. If the ElevenLabs script doesn't expose a way to
 * programmatically open the chat, the widget remains visible in the corner
 * and users can click it manually.
 *
 * Implementation: Attempts document.querySelector('elevenlabs-convai')?.click().
 * The widget may use shadow DOM; if click() doesn't open the chat, the CTA
 * serves as a reminder—users should look for the chat icon in the corner.
 */
export function OpenChatButton() {
  const handleClick = () => {
    const widget = document.querySelector("elevenlabs-convai") as HTMLElement | null;
    if (widget?.click) {
      widget.click();
    }
    // If widget isn't found or click doesn't open chat, the floating button
    // is visible in the corner—user can click it directly.
  };

  return (
    <Button size="lg" onClick={handleClick}>
      Start a conversation
    </Button>
  );
}
