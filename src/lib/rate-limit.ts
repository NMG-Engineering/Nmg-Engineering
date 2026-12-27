interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

interface MemoryBucket {
  count: number;
  resetAt: number;
}

const DEFAULT_MAX = 3;
const DEFAULT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

const globalStore = globalThis as unknown as {
  __nmgRateLimitStore?: Map<string, MemoryBucket>;
};

function getMemoryStore(): Map<string, MemoryBucket> {
  if (!globalStore.__nmgRateLimitStore) {
    globalStore.__nmgRateLimitStore = new Map<string, MemoryBucket>();
  }
  return globalStore.__nmgRateLimitStore;
}

async function checkUpstashRateLimit(
  key: string,
  max: number,
  windowMs: number,
): Promise<RateLimitResult | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  const windowSec = Math.ceil(windowMs / 1000);
  try {
    const response = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, windowSec, "NX"],
        ["TTL", key],
      ]),
    });

    if (!response.ok) return null;
    const data = (await response.json()) as Array<{ result?: number }>;
    const count = Number(data?.[0]?.result ?? 1);
    const ttl = Math.max(Number(data?.[2]?.result ?? windowSec), 1);

    return {
      allowed: count <= max,
      remaining: Math.max(max - count, 0),
      resetAt: Date.now() + ttl * 1000,
    };
  } catch {
    return null;
  }
}

export async function checkRateLimit(
  identifier: string,
  max = DEFAULT_MAX,
  windowMs = DEFAULT_WINDOW_MS,
): Promise<RateLimitResult> {
  const key = `ratelimit:enquiry:${identifier}`;

  const upstashResult = await checkUpstashRateLimit(key, max, windowMs);
  if (upstashResult) return upstashResult;

  const store = getMemoryStore();
  const now = Date.now();
  const existing = store.get(key);

  if (!existing || existing.resetAt <= now) {
    const nextBucket = { count: 1, resetAt: now + windowMs };
    store.set(key, nextBucket);
    return {
      allowed: true,
      remaining: Math.max(max - 1, 0),
      resetAt: nextBucket.resetAt,
    };
  }

  existing.count += 1;
  store.set(key, existing);

  return {
    allowed: existing.count <= max,
    remaining: Math.max(max - existing.count, 0),
    resetAt: existing.resetAt,
  };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}
