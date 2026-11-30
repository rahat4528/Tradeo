# SprintTrack Issues: Agile Bug Tracking & Issue Workflow System

**Project Blueprint #83**  
**Strict Reference & Stack:** `github.com/oldboyxx/jira_clone`  
**Pipeline:** Project Setup ➔ Issue Creation & Assignment ➔ Kanban Status Board ➔ Filtering & Comments

---

## 1. System Overview

SprintTrack Issues is an agile issue tracking and sprint management platform modeled after Jira. It structures project entities, issue types (`TASK`, `BUG`, `STORY`), priority levels, assignees, Kanban workflow columns (`BACKLOG`, `SELECTED`, `IN_PROGRESS`, `DONE`), deep-linkable issue modals with comments, and instant board filtering.

---

## 2. Architecture & Modules

- **`project_api/`**: Project configuration, issue creation, type/priority validation, and assignee binding.
- **`issue_board/`**: Kanban workflow transitions (`BACKLOG` ➔ `SELECTED` ➔ `IN_PROGRESS` ➔ `DONE`).
- **`issue_detail_modal/`**: Rich issue description updates, reporter/assignee pickers, and threaded comments.
- **`board_filters/`**: Instant filtering by keyword, assigned member, and issue type.
- **`tests/`**: Automated test suite verifying issue lifecycle, status transitions, comment threads, and filtering.

---

## 3. Verification & Testing

```bash
npm test
```
