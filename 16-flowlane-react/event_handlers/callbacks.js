const EventEmitter = require('events');
const lifecycleBus = new EventEmitter();
module.exports = { lifecycleBus };
