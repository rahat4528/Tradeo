const optOutSet = new Set();

function optOutNumber(phone) {
  optOutSet.add(phone);
}

function getEligibleContacts(contacts, segment) {
  return contacts.filter(c => c.segment === segment && !optOutSet.has(c.phone));
}

module.exports = { optOutSet, optOutNumber, getEligibleContacts };
