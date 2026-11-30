const { optOutNumber } = require('../audience_segments/segments');
const deliveryLogs = [];

function processWebhook({ MessageUUID, From, Status, Text = '' }) {
  if (Text.trim().toUpperCase() === 'STOP') {
    optOutNumber(From);
  }
  const log = { MessageUUID, From, Status, Text, receivedAt: new Date().toISOString() };
  deliveryLogs.push(log);
  return log;
}

module.exports = { deliveryLogs, processWebhook };
