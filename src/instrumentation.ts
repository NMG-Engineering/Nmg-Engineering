/**
 * Next.js instrumentation hook placeholder.
 * When @sentry/nextjs is installed, load sentry.server.config / sentry.edge.config here.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NEXT_PUBLIC_SENTRY_DSN) {
    await import("../sentry.server.config");
  }
}
