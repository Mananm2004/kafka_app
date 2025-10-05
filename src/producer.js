const { Kafka } = require('kafkajs')

const kafka = new Kafka({
  clientId: 'order-producer',
  brokers: ['localhost:9092']
})

const producer = kafka.producer()

async function connectProducer() {
  await producer.connect()
}

async function sendOrder(order) {
  const value = JSON.stringify(order)
  const result = await producer.send({
    topic: 'orders',
    messages: [{ value }]
  })
  return result
}

module.exports = { producer, connectProducer, sendOrder }
