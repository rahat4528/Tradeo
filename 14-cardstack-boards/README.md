# CardStack Boards: Drag-and-Drop Visual Task Management Workspace

**Project Blueprint #81**  
**Strict Reference & Stack:** `github.com/reedbarger/trello-clone`  
**Pipeline:** Board Creation ➔ List Columns & Task Cards ➔ Drag-and-Drop Reordering ➔ Persistent State Sync

---

## 1. System Overview

CardStack Boards is a visual Kanban task management workspace modeled after Trello. It models nested workspaces, boards, ordered list columns, and rich task cards with labels, checklists, and due dates, featuring deterministic drag-and-drop reordering within and across columns.

---

## 2. Architecture & Modules

- **`board_store/`**: Board creation, workspace state persistence, and mutation snapshots.
- **`list_columns/`**: Ordered list column management and column title inline editing.
- **`card_modal/`**: Task card editing, checklist item completion tracking, labels, and due dates.
- **`drag_drop_engine/`**: Index-preserving drag-and-drop move logic for reordering cards intra-column and cross-column.
- **`tests/`**: Automated test suite verifying board/list creation, card checklist mutations, and drag-and-drop indexing.

---

## 3. Verification & Testing

```bash
npm test
```
