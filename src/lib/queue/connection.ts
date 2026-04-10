import Redis from "ioredis";

function getRedisUrl(): string {
  const url = process.env.REDIS_URL;
  if (!url) {
    throw new Error("REDIS_URL environment variable is not set");
  }
  return url;
}

/**
 * Creates an IORedis connection configured for Upstash Redis + BullMQ.
 * - TLS enabled (required by Upstash)
 * - maxRetriesPerRequest: null (required by BullMQ)
 */
function createRedisConnection(): Redis {
  return new Redis(getRedisUrl(), {
    tls: {},
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
    retryStrategy(times: number) {
      const delay = Math.min(times * 200, 5000);
      return delay;
    },
  });
}

/** Shared connection for queue producers (enqueue side) */
export const queueConnection = createRedisConnection();

/** Shared connection for workers (processing side) */
export const workerConnection = createRedisConnection();

/** Create a fresh connection (for cases needing isolated connections) */
export { createRedisConnection };
