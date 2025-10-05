const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "order-consumer",
  brokers: ["localhost:9092"],
});

// Use a Node.js-specific group id to avoid protocol incompatibilities with other clients
const consumer = kafka.consumer({ groupId: "order-tracker-nodejs" });

async function run() {
  await consumer.connect();
  await consumer.subscribe({ topic: "orders", fromBeginning: true });

  console.log("🟢 Consumer is running and subscribed to orders topic");

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      try {
        const value = message.value.toString();
        const order = JSON.parse(value);
        console.log(
          `📦 Received order: ${order.quantity} x ${order.item} from ${order.user}`
        );
      } catch (err) {
        console.error("❌ Error parsing message", err);
      }
    },
  });
}

run().catch((e) => {
  console.error("Consumer failed", e);
  process.exit(1);
});

process.on("SIGINT", async () => {
  console.log("\n🔴 Stopping consumer");
  try {
    await consumer.disconnect();
  } finally {
    process.exit(0);
  }
});
