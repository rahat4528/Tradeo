# FlowLane React: Interactive Column-Based Workflow Board

**Project Blueprint #84**  
**Strict Reference & Stack:** `React` (`github.com/rcdexta/react-trello`)  
**Pipeline:** Board JSON Schema ➔ React Lane Renderer ➔ Card Lifecycle Hooks ➔ Event Callbacks

---

## 1. System Overview

FlowLane React is a schema-driven interactive column workflow board inspired by `react-trello`. It configures boards from structured lane and card JSON payloads, supports lane creation, card lifecycle hooks (`onCardAdd`, `onCardDelete`, `onCardMoveAcrossLanes`), and custom card tags/priority pills.

---

## 2. Architecture & Modules

- **`board_schema/`**: JSON schema validator for lanes, cards, tags, and lane ordering.
- **`react_lanes/`**: Lane renderer state engine for adding/removing lanes and cards.
- **`custom_cards/`**: Custom card templates supporting priority badges, tag pills, and assignee avatars.
- **`event_handlers/`**: Lifecycle callback bus triggering `onDataChange`, `onCardMove`, and `onCardAdd` hooks.
- **`tests/`**: Automated test suite verifying JSON schema validation, lane operations, and lifecycle event callbacks.

---

## 3. Verification & Testing

```bash
npm test
```
