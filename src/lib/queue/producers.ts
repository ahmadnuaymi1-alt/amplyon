import type { Job } from "bullmq";
import {
  conversionEventsQueue,
  healthChecksQueue,
  billingResetsQueue,
  importJobsQueue,
} from "./queues";
import {
  conversionEventJobSchema,
  healthCheckJobSchema,
  billingResetJobSchema,
  importJobSchema,
} from "./types";
import type {
  ConversionEventJob,
  HealthCheckJob,
  BillingResetJob,
  ImportJob,
} from "./types";

const DEFAULT_JOB_OPTIONS = {
  removeOnComplete: 100,
  removeOnFail: 500,
} as const;

export async function enqueueConversionEvent(
  data: ConversionEventJob
): Promise<Job<ConversionEventJob>> {
  const validated = conversionEventJobSchema.parse(data);
  return conversionEventsQueue.add("process-conversion", validated, {
    ...DEFAULT_JOB_OPTIONS,
    attempts: 3,
    backoff: { type: "exponential", delay: 1000 },
  });
}

export async function enqueueHealthCheck(
  data: HealthCheckJob
): Promise<Job<HealthCheckJob>> {
  const validated = healthCheckJobSchema.parse(data);
  return healthChecksQueue.add("check-token", validated, {
    ...DEFAULT_JOB_OPTIONS,
    attempts: 3,
    backoff: { type: "exponential", delay: 1000 },
  });
}

export async function enqueueBillingReset(
  data: BillingResetJob
): Promise<Job<BillingResetJob>> {
  const validated = billingResetJobSchema.parse(data);
  return billingResetsQueue.add("reset-billing", validated, {
    ...DEFAULT_JOB_OPTIONS,
    attempts: 3,
    backoff: { type: "exponential", delay: 1000 },
  });
}

export async function enqueueImportJob(
  data: ImportJob
): Promise<Job<ImportJob>> {
  const validated = importJobSchema.parse(data);
  return importJobsQueue.add("process-import", validated, {
    ...DEFAULT_JOB_OPTIONS,
    attempts: 3,
    backoff: { type: "exponential", delay: 1000 },
  });
}
