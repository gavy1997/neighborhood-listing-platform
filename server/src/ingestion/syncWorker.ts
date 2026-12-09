import { Queue } from 'bullmq';
import IORedis from 'ioredis';

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
const connection = new IORedis(redisUrl, {
  maxRetriesPerRequest: null,
});

export const syncQueue = new Queue('mls-sync-queue', {
  connection,
  defaultJobOptions: {
    attempts: 3, // Retry up to 3 times on failure
    backoff: {
      type: 'exponential',
      delay: 2000, // Wait 2s, then 4s, then 8s between retries
    },
    removeOnComplete: 50,
    removeOnFail: false, // Keep failed jobs in Redis so engineers can inspect them
  },
});
