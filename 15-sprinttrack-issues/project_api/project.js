const issues = [];
const ISSUE_TYPES = ['TASK', 'BUG', 'STORY'];
const STATUSES = ['BACKLOG', 'SELECTED', 'IN_PROGRESS', 'DONE'];

function createIssue({ title, type = 'TASK', priority = 'HIGH', assigneeId = null, reporterId }) {
  if (!ISSUE_TYPES.includes(type)) throw new Error('Invalid issue type');
  const issue = {
    id: `ISS-${issues.length + 1}`,
    title,
    type,
    priority,
    status: 'BACKLOG',
    assigneeId,
    reporterId,
    description: '',
    comments: []
  };
  issues.push(issue);
  return issue;
}

module.exports = { issues, ISSUE_TYPES, STATUSES, createIssue };
