# Kafka Node.js orders example

This small project reproduces the behavior of the Python example you provided: a Kafka consumer that listens on the `orders` topic and a producer that can send order messages.

Files added:

- `src/server.js` - Express HTTP server with a POST `/orders` endpoint that produces an order to Kafka.
- `src/producer.js` - Kafka producer helper using `kafkajs`.
- `src/consumer.js` - Long-running consumer that subscribes to `orders` and logs received orders.
- `src/send_example.js` - Small script that sends one example order (like the Python script).
- `package.json` - Node project manifest.

Requirements

- Node.js 18+ recommended
- A running Kafka broker on `localhost:9092` (same as your Python config)

Install

```bash
npm install
```

Run consumer (in a separate terminal):

```bash
npm run consumer
```

Send an example order (or use the HTTP endpoint):

```bash
npm run send

# or start the HTTP server and POST to it
npm start
# then: curl -X POST -H "Content-Type: application/json" \
#   -d '{"user":"lara","item":"frozen yogurt","quantity":10}' \
#   http://localhost:3000/orders
```
