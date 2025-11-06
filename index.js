import { Queue } from "bullmq";
import IORedis from 'ioredis'

const connection = new IORedis()

const emailQueue = new Queue('email-queue', {connection})

for(let i = 0; i < 1000; i++){
    await emailQueue.add('send-welcome', {
        to: "ritesh7767@outlook.com",
        subject: "Welcome user"
    })
}

console.log("Job add to the Queue")