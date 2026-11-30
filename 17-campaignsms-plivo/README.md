# CampaignSMS Plivo: Automated Bulk SMS Outreach Engine (Node.js)

**Project Blueprint #91**  
**Strict Reference & Stack:** `Plivo Node.js SDK` (`github.com/plivo/plivo-examples-node`)  
**Pipeline:** Contact List Ingestion ➔ Message Template Engine ➔ Plivo Node API Dispatch ➔ Delivery Webhook Logs

---

## 1. System Overview

CampaignSMS Plivo is a Node.js bulk SMS outreach engine modeled after Plivo's messaging architecture. It handles audience segmentation, parameterized SMS template rendering (`{{firstName}}`, `{{promoCode}}`), rate-controlled batch dispatching, and delivery receipt webhook processing including automatic `STOP` opt-out suppression.

---

## 2. Architecture & Modules

- **`plivo_node_client/`**: Plivo Auth ID / Auth Token client wrapper and message dispatch payload builder.
- **`audience_segments/`**: Contact list ingestion, segment filtering, and opt-out suppression list.
- **`batch_dispatcher/`**: Parameterized template interpolation and rate-controlled batch SMS sending.
- **`delivery_webhooks/`**: Webhook receiver tracking `DELIVERED`, `FAILED`, and `STOP` opt-out replies.
- **`tests/`**: Automated test suite verifying template rendering, opt-out suppression, batch dispatching, and webhook handling.

---

## 3. Verification & Testing

```bash
npm test
```
