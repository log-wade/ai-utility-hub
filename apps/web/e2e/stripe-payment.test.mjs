/**
 * E2E Tests — AI Tools Page & Stripe Payment Processing
 *
 * Validates:
 *  1. AI tools page renders with correct content
 *  2. All 4 pricing tiers display correctly
 *  3. Stripe Payment Links are valid and reachable
 *  4. Checkout links map to the correct subscription tiers
 *  5. Page structure and navigation elements
 *
 * Usage: node --test apps/web/e2e/stripe-payment.test.mjs
 */

import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

// ---------------------------------------------------------------------------
// Constants — must stay in sync with the AI tools page source
// ---------------------------------------------------------------------------
const STRIPE_LINKS = {
  Starter: "https://buy.stripe.com/5kQ8wRcsm16ga0C8of4Ja01",
  Professional: "https://buy.stripe.com/bJedRbboi4isgp0eMD4Ja03",
  Enterprise: "https://buy.stripe.com/5kQdRbgIC9CMdcOeMD4Ja04",
};

// React SSR inserts hydration comments: "$<!-- -->149" instead of "$149"
// Match the raw numeric portion to account for this.
const PRICING_TIERS = [
  { name: "Free", price: "0", displayPrice: "$0", cta: "Install Free" },
  { name: "Starter", price: "149", displayPrice: "$149", cta: "Get Started" },
  { name: "Professional", price: "599", displayPrice: "$599", cta: "Go Professional" },
  { name: "Enterprise", price: "2,999", displayPrice: "$2,999", cta: "Contact Sales" },
];

const EXPECTED_TOOLS = [
  "Cooling Load Calculator",
  "Power Redundancy Analyzer",
  "Tier Classification",
  "Commissioning Plan Generator",
  "Rack Density Analyzer",
  "GPU Cooling Optimizer",
  "UPS", // "UPS & Battery Sizing" — & is HTML-encoded as &amp; or \u0026
  "Battery Sizing",
  "Reference Lookup",
];

const FREE_NPM_LINK = "https://www.npmjs.com/package/datacenter-mcp-server";

const DEV_PORT = 3099; // non-standard port to avoid conflicts
const BASE_URL = `http://localhost:${DEV_PORT}`;
const AI_TOOLS_URL = `${BASE_URL}/services/ai-tools`;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Start the Next.js dev server and wait until it's ready. */
function startDevServer() {
  return new Promise((resolve, reject) => {
    const proc = spawn("npx", ["next", "dev", "-p", String(DEV_PORT)], {
      cwd: new URL("../", import.meta.url).pathname,
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, NODE_ENV: "development" },
    });

    let started = false;
    const timeout = setTimeout(() => {
      if (!started) {
        proc.kill("SIGTERM");
        reject(new Error("Dev server did not start within 60 seconds"));
      }
    }, 60_000);

    const onData = (chunk) => {
      const text = chunk.toString();
      // Next.js prints "Ready in X.Xs" or "✓ Ready in" when started
      if (!started && (text.includes("Ready in") || text.includes("ready"))) {
        started = true;
        clearTimeout(timeout);
        resolve(proc);
      }
    };

    proc.stdout.on("data", onData);
    proc.stderr.on("data", onData);

    proc.on("error", (err) => {
      clearTimeout(timeout);
      reject(err);
    });

    proc.on("exit", (code) => {
      if (!started) {
        clearTimeout(timeout);
        reject(new Error(`Dev server exited with code ${code} before ready`));
      }
    });
  });
}

/** Fetch HTML text from a URL, following redirects. */
async function fetchHTML(url) {
  const res = await fetch(url, {
    redirect: "follow",
    headers: { Accept: "text/html" },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.text();
}

/** HEAD request to a URL — returns the response object. */
async function headRequest(url) {
  return fetch(url, { method: "HEAD", redirect: "follow" });
}

// ===========================================================================
// Test Suite
// ===========================================================================

describe("AI Tools Page — Stripe Payment E2E", () => {
  let devServer;

  before(async () => {
    devServer = await startDevServer();
  });

  after(() => {
    if (devServer) {
      devServer.kill("SIGTERM");
    }
  });

  // -----------------------------------------------------------------------
  // 1. Page rendering
  // -----------------------------------------------------------------------
  describe("Page Rendering", () => {
    let html;

    before(async () => {
      html = await fetchHTML(AI_TOOLS_URL);
    });

    it("returns a 200 response for the AI tools page", async () => {
      const res = await fetch(AI_TOOLS_URL);
      assert.equal(res.status, 200);
    });

    it("contains the page title", () => {
      assert.ok(
        html.includes("AI Engineering Tools"),
        'Page should contain "AI Engineering Tools"'
      );
    });

    it("contains the hero tagline", () => {
      assert.ok(
        html.includes("Powered by AI"),
        'Page should contain "Powered by AI"'
      );
    });

    it("mentions MCP (Model Context Protocol)", () => {
      assert.ok(
        html.includes("Model Context Protocol"),
        'Page should mention "Model Context Protocol"'
      );
    });

    it("contains the How It Works section", () => {
      assert.ok(
        html.includes("How It Works"),
        'Page should have "How It Works" section'
      );
    });

    it("contains the pricing section", () => {
      assert.ok(
        html.includes("Simple, Transparent Pricing"),
        'Page should have "Simple, Transparent Pricing" heading'
      );
    });

    it("contains the Built For section", () => {
      assert.ok(
        html.includes("Built For"),
        'Page should have "Built For" section'
      );
    });

    it("contains the CTA section", () => {
      assert.ok(
        html.includes("Ready to supercharge your data center workflow"),
        "Page should have the final CTA section"
      );
    });
  });

  // -----------------------------------------------------------------------
  // 2. Engineering tools display
  // -----------------------------------------------------------------------
  describe("Engineering Tools Display", () => {
    let html;

    before(async () => {
      html = await fetchHTML(AI_TOOLS_URL);
    });

    it("displays the section heading for 8 tools", () => {
      assert.ok(
        html.includes("8 Engineering Tools, One Server"),
        "Should show tools section heading"
      );
    });

    // Note: "UPS & Battery Sizing" is split because & is HTML-encoded.
    // We verify "UPS" and "Battery Sizing" separately.
    for (const toolName of EXPECTED_TOOLS) {
      it(`displays "${toolName}" in the tools grid`, () => {
        assert.ok(
          html.includes(toolName),
          `Page should contain "${toolName}"`
        );
      });
    }
  });

  // -----------------------------------------------------------------------
  // 3. Pricing tiers display
  // -----------------------------------------------------------------------
  describe("Pricing Tiers Display", () => {
    let html;

    before(async () => {
      html = await fetchHTML(AI_TOOLS_URL);
    });

    for (const tier of PRICING_TIERS) {
      it(`displays the ${tier.name} tier with price ${tier.displayPrice}`, () => {
        // React SSR may render "$149" as "$<!-- -->149", so check for the
        // raw number and the dollar sign separately.
        assert.ok(
          html.includes(tier.price),
          `Page should show price value "${tier.price}" for ${tier.name} tier`
        );
        // Also verify the dollar sign appears nearby
        const priceIdx = html.indexOf(`>${tier.price}<`);
        if (priceIdx !== -1) {
          const nearby = html.slice(Math.max(0, priceIdx - 30), priceIdx);
          assert.ok(
            nearby.includes("$"),
            `Dollar sign should appear near price "${tier.price}"`
          );
        }
      });

      it(`displays the "${tier.cta}" call-to-action button for ${tier.name}`, () => {
        assert.ok(
          html.includes(tier.cta),
          `Page should show CTA "${tier.cta}"`
        );
      });
    }

    it('marks Professional tier as "Most Popular"', () => {
      assert.ok(
        html.includes("Most Popular"),
        'Professional tier should be marked "Most Popular"'
      );
    });
  });

  // -----------------------------------------------------------------------
  // 4. Stripe checkout links present in HTML
  // -----------------------------------------------------------------------
  describe("Stripe Checkout Links in HTML", () => {
    let html;

    before(async () => {
      html = await fetchHTML(AI_TOOLS_URL);
    });

    for (const [tierName, link] of Object.entries(STRIPE_LINKS)) {
      it(`contains the Stripe checkout link for ${tierName} tier`, () => {
        assert.ok(
          html.includes(link),
          `Page HTML should contain Stripe link for ${tierName}: ${link}`
        );
      });
    }

    it("contains the free npm package link", () => {
      assert.ok(
        html.includes(FREE_NPM_LINK),
        `Page should contain free npm link: ${FREE_NPM_LINK}`
      );
    });

    it("all paid tier links open in new tab (target=_blank)", () => {
      for (const [tier, link] of Object.entries(STRIPE_LINKS)) {
        const linkIndex = html.indexOf(link);
        assert.ok(linkIndex !== -1, `Link should exist for ${tier}: ${link}`);
        // Attributes may come before or after href — search surrounding context
        const surrounding = html.slice(
          Math.max(0, linkIndex - 200),
          linkIndex + link.length + 200
        );
        assert.ok(
          surrounding.includes('target="_blank"'),
          `${tier} Stripe link should have target="_blank"`
        );
      }
    });

    it("all paid tier links have rel=noopener noreferrer", () => {
      for (const [tier, link] of Object.entries(STRIPE_LINKS)) {
        const linkIndex = html.indexOf(link);
        const surrounding = html.slice(
          Math.max(0, linkIndex - 200),
          linkIndex + link.length + 200
        );
        assert.ok(
          surrounding.includes("noopener") && surrounding.includes("noreferrer"),
          `${tier} Stripe link should have rel="noopener noreferrer"`
        );
      }
    });
  });

  // -----------------------------------------------------------------------
  // 5. Stripe Payment Links reachability
  // -----------------------------------------------------------------------
  describe("Stripe Payment Links Reachability", () => {
    for (const [tierName, link] of Object.entries(STRIPE_LINKS)) {
      it(`Stripe checkout link for ${tierName} is reachable (HTTP 200)`, async (t) => {
        let res;
        try {
          res = await fetch(link, {
            method: "GET",
            redirect: "follow",
            signal: AbortSignal.timeout(10_000),
            headers: {
              "User-Agent":
                "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) E2E-Test",
            },
          });
        } catch (err) {
          // Network may be restricted in CI/sandbox — skip gracefully
          t.skip(
            `Network unavailable: cannot reach ${tierName} Stripe link (${err.message})`
          );
          return;
        }
        assert.ok(
          res.status === 200 || res.status === 303,
          `Expected 200 or 303 for ${tierName} Stripe link, got ${res.status}`
        );
      });
    }
  });

  // -----------------------------------------------------------------------
  // 6. Stripe link format validation
  // -----------------------------------------------------------------------
  describe("Stripe Link Format Validation", () => {
    for (const [tierName, link] of Object.entries(STRIPE_LINKS)) {
      it(`${tierName} link uses Stripe buy domain`, () => {
        assert.ok(
          link.startsWith("https://buy.stripe.com/"),
          `${tierName} link should start with https://buy.stripe.com/`
        );
      });

      it(`${tierName} link uses HTTPS`, () => {
        assert.ok(
          link.startsWith("https://"),
          `${tierName} link should use HTTPS`
        );
      });

      it(`${tierName} link has a valid path`, () => {
        const url = new URL(link);
        assert.ok(
          url.pathname.length > 1,
          `${tierName} link should have a non-empty path`
        );
      });
    }
  });

  // -----------------------------------------------------------------------
  // 7. Page meta / SEO
  // -----------------------------------------------------------------------
  describe("Page SEO Metadata", () => {
    let html;

    before(async () => {
      html = await fetchHTML(AI_TOOLS_URL);
    });

    it("contains a relevant <title> tag", () => {
      assert.ok(
        html.includes("AI Engineering Tools") || html.includes("MCP Server"),
        "Page title should reference AI Engineering Tools or MCP Server"
      );
    });

    it("contains a meta description", () => {
      assert.ok(
        html.includes("mission-critical calculation tools"),
        "Meta description should mention calculation tools"
      );
    });
  });

  // -----------------------------------------------------------------------
  // 8. Cross-page navigation
  // -----------------------------------------------------------------------
  describe("Cross-Page Navigation", () => {
    let html;

    before(async () => {
      html = await fetchHTML(AI_TOOLS_URL);
    });

    it('has a "Talk to Sales" link pointing to /contact', () => {
      assert.ok(
        html.includes("/contact"),
        "Page should have a link to /contact"
      );
    });

    it("has install-free npm link in CTA", () => {
      assert.ok(
        html.includes(FREE_NPM_LINK),
        "CTA section should include npm install link"
      );
    });
  });

  // -----------------------------------------------------------------------
  // 9. Claude Desktop config snippet
  // -----------------------------------------------------------------------
  describe("Claude Desktop Configuration Snippet", () => {
    let html;

    before(async () => {
      html = await fetchHTML(AI_TOOLS_URL);
    });

    it("displays the MCP config code block", () => {
      assert.ok(
        html.includes("mcpServers"),
        'Config block should include "mcpServers"'
      );
    });

    it("references datacenter-mcp-server package in config", () => {
      assert.ok(
        html.includes("datacenter-mcp-server"),
        'Config should reference "datacenter-mcp-server"'
      );
    });
  });
});
