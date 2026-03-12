import { NextRequest, NextResponse } from "next/server";

const ADMIN_SECRET_HEADER = "x-nextgen-admin-secret";

type EnvContext = {
  nodeEnv: string | undefined;
  vercelEnv: string | undefined;
  isDev: boolean;
  isPreview: boolean;
  isProd: boolean;
};

export function getEnvContext(): EnvContext {
  const nodeEnv = process.env.NODE_ENV;
  const vercelEnv = process.env.VERCEL_ENV;

  const isDev = vercelEnv === "development" || nodeEnv === "development";
  const isPreview = vercelEnv === "preview";
  const isProd =
    vercelEnv === "production" ||
    (!isDev && !isPreview && nodeEnv === "production");

  return { nodeEnv, vercelEnv, isDev, isPreview, isProd };
}

/**
 * Basic gating for admin API routes.
 *
 * - In development: allow all requests.
 * - In preview: require shared secret via header or ?admin_secret=... query.
 * - In production: require shared secret header only.
 */
export function assertAdminRequest(req: NextRequest): NextResponse | null {
  const { isDev, isPreview, isProd } = getEnvContext();

  if (isDev) {
    return null;
  }

  const expected = process.env.ADMIN_API_SHARED_SECRET;
  if (!expected) {
    return NextResponse.json(
      { error: "Admin secret not configured" },
      { status: 500 },
    );
  }

  if (isPreview) {
    const headerSecret = req.headers.get(ADMIN_SECRET_HEADER);
    const querySecret = req.nextUrl.searchParams.get("admin_secret");

    if (headerSecret === expected || querySecret === expected) {
      return null;
    }

    return NextResponse.json(
      { error: "Unauthorized (preview)" },
      { status: 401 },
    );
  }

  if (isProd) {
    const headerSecret = req.headers.get(ADMIN_SECRET_HEADER);
    if (headerSecret === expected) {
      return null;
    }

    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

