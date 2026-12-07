import { Queue, Worker } from 'bullmq'

export function startOptionalSync({ endpoint, host, port, token }: {
  endpoint: string; host: string; port: number; token?: string
}) {
  const connection = { host, port }
  const queue = new Queue('resodata-verification', {
    connection,
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: 'exponential', delay: 2_000 },
      removeOnComplete: 100,
      removeOnFail: 100,
    },
  })
  const worker = new Worker('resodata-verification', async () => {
    const response = await fetch(endpoint, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal: AbortSignal.timeout(5_000),
      redirect: 'error',
    })
    try {
      if (!response.ok) throw new Error(`Upstream HTTP ${response.status}`)
      const payload: unknown = await response.json()
      if (!payload || typeof payload !== 'object' || !('value' in payload) || !Array.isArray(payload.value)) {
        throw new Error('Unexpected upstream response format')
      }
      return { recordsReceived: payload.value.length, recordsWritten: 0 }
    } finally {
      if (!response.bodyUsed) await response.body?.cancel()
    }
  }, { connection })
  worker.on('failed', (job, error) => {
    console.error(JSON.stringify({ time: new Date().toISOString(), job: job?.id, attempt: job?.attemptsMade, error: error.message }))
  })
  worker.on('error', () => console.error('Sync worker connection error.'))
  return {
    enqueue: async () => (await queue.add('verify-reso-response', {})).id,
    close: async () => {
      await worker.close()
      await queue.close()
    },
  }
}
