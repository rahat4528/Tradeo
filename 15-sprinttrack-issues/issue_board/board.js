const { issues, STATUSES } = require('../project_api/project');

function transitionIssueStatus(issueId, newStatus) {
  if (!STATUSES.includes(newStatus)) throw new Error('Invalid Kanban status');
  const issue = issues.find(i => i.id === issueId);
  if (!issue) throw new Error('Issue not found');
  issue.status = newStatus;
  return issue;
}

module.exports = { transitionIssueStatus };
