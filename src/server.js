const express = require("express");
const { v4: uuidv4 } = require("uuid");
const { connectProducer, sendOrder, producer } = require("./producer");

const app = express();
app.use(express.json());

app.post("/orders", async (req, res) => {
  const body = req.body || {};
  const order = {
    order_id: body.order_id || uuidv4(),
    user: body.user || "unknown",
    item: body.item || "unknown",
    quantity: body.quantity || 1,
  };

  try {
    const result = await sendOrder(order);
    // kafkajs returns an array of record metadata
    console.log(`Produced order: ${JSON.stringify(order)}`);
    res.status(201).json({ ok: true, order, meta: result });
  } catch (err) {
    console.error("Delivery failed:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

const PORT = process.env.PORT || 3000;

async function start() {
  await connectProducer();
  app.listen(PORT, () =>
    console.log(`HTTP server listening on http://localhost:${PORT}`)
  );
}

start().catch((err) => {
  console.error("Failed to start server", err);
  process.exit(1);
});

process.on("SIGINT", async () => {
  console.log("\n Shutting down");
  try {
    await producer.disconnect();
  } finally {
    process.exit(0);
  }
});
