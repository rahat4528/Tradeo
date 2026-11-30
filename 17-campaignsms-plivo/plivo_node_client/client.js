class PlivoNodeClient {
  constructor(authId = 'MA_TEST_ID', authToken = 'TEST_TOKEN', senderNumber = '+15550001111') {
    this.authId = authId;
    this.authToken = authToken;
    this.senderNumber = senderNumber;
  }

  sendMessage({ dst, text }) {
    return {
      messageUuid: `plv_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      src: this.senderNumber,
      dst,
      text,
      status: 'QUEUED'
    };
  }
}

module.exports = { PlivoNodeClient };
