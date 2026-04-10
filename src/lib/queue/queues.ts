import { Queue } from "bullmq";
import { queueConnection } from "./connection";
import type {
  ConversionEventJob,
  HealthCheckJob,
  BillingResetJob,
  ImportJob,
  FailedEvent,
} from "./types";

export const QUEUE_NAMES = {
  CONVERSION_EVENTS: "conversion-events",
  HEALTH_CHECKS: "health-checks",
  BILLING_RESETS: "billing-resets",
  IMPORT_JOBS: "import-jobs",
  FAILED_EVENTS: "failed-events",
} as const;

export const conversionEventsQueue = new Queue<ConversionEventJob>(
  QUEUE_NAMES.CONVERSION_EVENTS,
  { connection: queueConnection }
);

export const healthChecksQueue = new Queue<HealthCheckJob>(
  QUEUE_NAMES.HEALTH_CHECKS,
  { connection: queueConnection }
);

export const billingResetsQueue = new Queue<BillingResetJob>(
  QUEUE_NAMES.BILLING_RESETS,
  { connection: queueConnection }
);

export const importJobsQueue = new Queue<ImportJob>(
  QUEUE_NAMES.IMPORT_JOBS,
  { connection: queueConnection }
);

export const failedEventsQueue = new Queue<FailedEvent>(
  QUEUE_NAMES.FAILED_EVENTS,
  { connection: queueConnection }
);
