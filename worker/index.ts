import "dotenv/config";
import { Worker, Job, Queue } from "bullmq";
import Redis from "ioredis";
import {
  conversionEventJobSchema,
  healthCheckJobSchema,
  billingResetJobSchema,
  importJobSchema,
  failedEventSchema,
} from "../src/lib/queue/types";
import type {
  ConversionEventJob,
  HealthCheckJob,
  BillingResetJob,
  ImportJob,
} from "../src/lib/queue/types";
import { QUEUE_NAMES } from "../src/lib/queue/queues";
import { checkSingleToken } from "../src/lib/tokens/monitor";
import { resetOrderCounts } from "../src/lib/billing/limits";

// ── Logging ────────────────────────────────────────────────────────

function log(
  level: "info" | "warn" | "error",
  message: string,
  meta?: Record<string, unknown>
): void {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...meta,
  };
  console.log(JSON.stringify(entry));
}

// ── Redis Connection ───────────────────────────────────────────────

function getRedisUrl(): string {
  const url = process.env.REDIS_URL;
  if (!url) {
    throw new Error("REDIS_URL environment variable is not set");
  }
  return url;
}

function createConnection(): Redis {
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

// ── Dead Letter Queue ──────────────────────────────────────────────

const dlqConnection = createConnection();
const failedEventsQueue = new Queue(QUEUE_NAMES.FAILED_EVENTS, {
  connection: dlqConnection,
});

async function moveToDeadLetterQueue(
  queueName: string,
  job: Job,
  error: string
): Promise<void> {
  const failedEvent = failedEventSchema.parse({
    originalQueue: queueName,
    jobId: job.id ?? "unknown",
    jobData: job.data,
    error,
    failedAt: new Date().toISOString(),
    attemptsMade: job.attemptsMade,
  });

  await failedEventsQueue.add("dead-letter", failedEvent, {
    removeOnComplete: false,
    removeOnFail: false,
  });

  log("error", "Job moved to dead letter queue", {
    queue: queueName,
    jobId: job.id,
    error,
    attemptsMade: job.attemptsMade,
  });
}

// ── Processors (stubs) ────────────────────────────────────────────

async function processConversionEvent(
  job: Job<ConversionEventJob>
): Promise<void> {
  const data = conversionEventJobSchema.parse(job.data);
  log("info", "Processing conversion event", {
    queue: QUEUE_NAMES.CONVERSION_EVENTS,
    jobId: job.id,
    orderId: data.orderId,
    orgId: data.orgId,
    platform: data.platform,
  });
  // Stub: actual implementation will be added during tool phases
}

async function processHealthCheck(job: Job<HealthCheckJob>): Promise<void> {
  const data = healthCheckJobSchema.parse(job.data);
  log("info", "Processing health check", {
    queue: QUEUE_NAMES.HEALTH_CHECKS,
    jobId: job.id,
    orgId: data.orgId,
    tokenType: data.tokenType,
    tokenId: data.tokenId,
  });

  const report = await checkSingleToken(data.tokenType, data.tokenId, data.orgId);

  log(report.result.status === "ok" ? "info" : "warn", "Health check result", {
    queue: QUEUE_NAMES.HEALTH_CHECKS,
    jobId: job.id,
    tokenType: data.tokenType,
    tokenId: data.tokenId,
    status: report.result.status,
    message: report.result.message,
  });
}

async function processBillingReset(job: Job<BillingResetJob>): Promise<void> {
  const data = billingResetJobSchema.parse(job.data);
  log("info", "Processing billing reset", {
    queue: QUEUE_NAMES.BILLING_RESETS,
    jobId: job.id,
    orgId: data.orgId,
  });

  const resetCount = await resetOrderCounts();

  log("info", "Billing reset complete", {
    queue: QUEUE_NAMES.BILLING_RESETS,
    jobId: job.id,
    orgsReset: resetCount,
  });
}

async function processImportJob(job: Job<ImportJob>): Promise<void> {
  const data = importJobSchema.parse(job.data);
  log("info", "Processing import job", {
    queue: QUEUE_NAMES.IMPORT_JOBS,
    jobId: job.id,
    orgId: data.orgId,
    storeId: data.storeId,
    sourceUrl: data.sourceUrl,
  });
  // Stub: actual implementation will be added during tool phases
}

// ── Worker Configuration ───────────────────────────────────────────

const WORKER_OPTIONS = {
  concurrency: 5,
  limiter: {
    max: 10,
    duration: 1000,
  },
} as const;

const RETRY_OPTIONS = {
  attempts: 3,
  backoff: {
    type: "exponential" as const,
    delay: 1000,
  },
};

interface WorkerEntry {
  name: string;
  worker: Worker;
  connection: Redis;
}

const workers: WorkerEntry[] = [];

function createWorkers(): void {
  const conversionConn = createConnection();
  const healthCheckConn = createConnection();
  const billingResetConn = createConnection();
  const importConn = createConnection();

  const conversionWorker = new Worker<ConversionEventJob>(
    QUEUE_NAMES.CONVERSION_EVENTS,
    processConversionEvent,
    { connection: conversionConn, ...WORKER_OPTIONS, ...RETRY_OPTIONS }
  );

  const healthCheckWorker = new Worker<HealthCheckJob>(
    QUEUE_NAMES.HEALTH_CHECKS,
    processHealthCheck,
    { connection: healthCheckConn, ...WORKER_OPTIONS, ...RETRY_OPTIONS }
  );

  const billingResetWorker = new Worker<BillingResetJob>(
    QUEUE_NAMES.BILLING_RESETS,
    processBillingReset,
    { connection: billingResetConn, ...WORKER_OPTIONS, ...RETRY_OPTIONS }
  );

  const importWorker = new Worker<ImportJob>(
    QUEUE_NAMES.IMPORT_JOBS,
    processImportJob,
    { connection: importConn, ...WORKER_OPTIONS, ...RETRY_OPTIONS }
  );

  workers.push(
    { name: QUEUE_NAMES.CONVERSION_EVENTS, worker: conversionWorker, connection: conversionConn },
    { name: QUEUE_NAMES.HEALTH_CHECKS, worker: healthCheckWorker, connection: healthCheckConn },
    { name: QUEUE_NAMES.BILLING_RESETS, worker: billingResetWorker, connection: billingResetConn },
    { name: QUEUE_NAMES.IMPORT_JOBS, worker: importWorker, connection: importConn }
  );

  // Attach event handlers to each worker
  for (const { name, worker } of workers) {
    worker.on("completed", (job: Job) => {
      log("info", "Job completed", {
        queue: name,
        jobId: job.id,
        status: "completed",
      });
    });

    worker.on("failed", (job: Job | undefined, err: Error) => {
      const jobId = job?.id ?? "unknown";
      const attemptsMade = job?.attemptsMade ?? 0;

      log("warn", "Job failed", {
        queue: name,
        jobId,
        status: "failed",
        error: err.message,
        attemptsMade,
      });

      // Move to DLQ after final retry
      if (job && attemptsMade >= RETRY_OPTIONS.attempts) {
        moveToDeadLetterQueue(name, job, err.message).catch((dlqErr) => {
          log("error", "Failed to move job to DLQ", {
            queue: name,
            jobId,
            dlqError: dlqErr instanceof Error ? dlqErr.message : String(dlqErr),
          });
        });
      }
    });

    worker.on("error", (err: Error) => {
      log("error", "Worker error", {
        queue: name,
        error: err.message,
      });
    });

    log("info", "Worker started", { queue: name });
  }
}

// ── Graceful Shutdown ──────────────────────────────────────────────

let isShuttingDown = false;
const SHUTDOWN_TIMEOUT_MS = 8000;

async function shutdown(signal: string): Promise<void> {
  if (isShuttingDown) return;
  isShuttingDown = true;

  log("info", "Shutdown initiated", { signal });

  // Force exit if graceful shutdown takes too long (Railway SIGKILL at ~10s)
  setTimeout(() => {
    log("error", "Shutdown timed out, forcing exit");
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS).unref();

  // Close all workers and their Redis connections
  const closePromises = workers.map(async ({ name, worker, connection }) => {
    try {
      await worker.close();
      log("info", "Worker closed", { queue: name });
    } catch (err) {
      log("error", "Error closing worker", {
        queue: name,
        error: err instanceof Error ? err.message : String(err),
      });
    }
    try {
      await connection.quit();
      log("info", "Redis connection closed", { queue: name });
    } catch (err) {
      log("error", "Error closing Redis connection", {
        queue: name,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  });

  await Promise.all(closePromises);

  try {
    await failedEventsQueue.close();
    await dlqConnection.quit();
  } catch (err) {
    log("error", "Error closing DLQ connection", {
      error: err instanceof Error ? err.message : String(err),
    });
  }

  log("info", "All workers closed, exiting");
  process.exit(0);
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

// ── Start ──────────────────────────────────────────────────────────

log("info", "Drop Scale worker process starting", {
  queues: Object.values(QUEUE_NAMES),
});

createWorkers();

log("info", "All workers initialized and listening for jobs");
