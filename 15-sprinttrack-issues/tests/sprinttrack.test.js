const test = require('node:test');
const assert = require('node:assert/strict');
const { createIssue } = require('../project_api/project');
const { transitionIssueStatus } = require('../issue_board/board');
const { addIssueComment } = require('../issue_detail_modal/modal');
const { filterBoard } = require('../board_filters/filters');

test('SprintTrack Issues Test Suite', () => {
  const bug = createIssue({ title: 'Fix auth timeout', type: 'BUG', priority: 'URGENT', assigneeId: 'dev_1', reporterId: 'pm_1' });
  assert.equal(bug.status, 'BACKLOG');

  transitionIssueStatus(bug.id, 'IN_PROGRESS');
  assert.equal(bug.status, 'IN_PROGRESS');

  addIssueComment(bug.id, 'dev_1', 'Reproduced locally, patching token refresh.');
  assert.equal(bug.comments.length, 1);

  const filtered = filterBoard({ keyword: 'auth', type: 'BUG' });
  assert.equal(filtered.length, 1);
});
