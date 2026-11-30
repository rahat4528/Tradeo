const { PlivoNodeClient } = require('../plivo_node_client/client');
const { getEligibleContacts } = require('../audience_segments/segments');

function renderTemplate(template, vars) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] || '');
}

function dispatchBatchCampaign(contacts, segment, template) {
  const client = new PlivoNodeClient();
  const eligible = getEligibleContacts(contacts, segment);
  return eligible.map(contact => {
    const text = renderTemplate(template, contact);
    return client.sendMessage({ dst: contact.phone, text });
  });
}

module.exports = { renderTemplate, dispatchBatchCampaign };
