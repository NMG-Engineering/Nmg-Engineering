/**
 * Sentry server-side configuration stub.
 * To enable server error monitoring:
 *   1. npm install @sentry/nextjs
 *   2. Set NEXT_PUBLIC_SENTRY_DSN in Vercel / .env.local
 *   3. Replace this stub with Sentry.init({ dsn: process.env.NEXT_PUBLIC_SENTRY_DSN, tracesSampleRate: 0.1 })
 */
export const sentryServerConfig = {
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN ?? "",
  enabled: Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN),
};
