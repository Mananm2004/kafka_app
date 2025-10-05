const { connectProducer, sendOrder, producer } = require("./producer");
const { v4: uuidv4 } = require("uuid");

async function sendExample() {
  await connectProducer();

  const order = {
    order_id: uuidv4(),
    user: "sidd",
    item: "frozen yogurt",
    quantity: 10,
  };

  try {
    const res = await sendOrder(order);
    console.log(`✅ Delivered ${JSON.stringify(order)}`);
    console.log("✅ Meta:", res);
  } catch (err) {
    console.error("❌ Delivery failed:", err);
  } finally {
    await producer.disconnect();
  }
}

sendExample().catch((err) => {
  console.error(err);
  process.exit(1);
});
