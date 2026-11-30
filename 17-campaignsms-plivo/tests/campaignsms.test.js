const test = require('node:test');
const assert = require('node:assert/strict');
const { dispatchBatchCampaign } = require('../batch_dispatcher/dispatcher');
const { processWebhook } = require('../delivery_webhooks/webhooks');

test('CampaignSMS Plivo Bulk Engine Test Suite', () => {
  const contacts = [
    { firstName: 'Rahat', phone: '+8801700000001', segment: 'VIP', promoCode: 'VIP50' },
    { firstName: 'Sam', phone: '+8801700000002', segment: 'VIP', promoCode: 'VIP50' }
  ];

  // Sam opts out via STOP webhook
  processWebhook({ MessageUUID: 'uuid_0', From: '+8801700000002', Status: 'RECEIVED', Text: 'STOP' });

  const dispatched = dispatchBatchCampaign(contacts, 'VIP', 'Hi {{firstName}}, use code {{promoCode}}!');
  assert.equal(dispatched.length, 1); // Only Rahat receives it
  assert.equal(dispatched[0].text, 'Hi Rahat, use code VIP50!');
});
