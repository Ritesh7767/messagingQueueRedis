// import { Worker } from "bullmq";
// import IORedis from 'ioredis'

// const connection = new IORedis()

// const worker = new Worker('email-queue', async job => {
//     console.log(job)
//     await new Promise(r => setTimeout(r, 2000))
//     console.log("Email sent")
// }, {connection})

// worker.on("completed", job => console.log("job completed", job))
// worker.on("failed", (job, err) => console.log("job failed", job, " with error ", err))

import { Worker } from 'bullmq';
import IORedis from 'ioredis';

const connection = new IORedis({
    maxRetriesPerRequest: null
});

const worker = new Worker('email-queue', async (job) => {
  console.log(`📩 Sending email to ${job.data.to}`);
  await new Promise((r) => setTimeout(r, 2000)); // simulate delay
  console.log('✅ Email sent!');
}, { connection });

worker.on('completed', (job) => console.log(`Job ${job.id} completed`));
worker.on('failed', (job, err) => console.error(`Job ${job.id} failed`, err));
