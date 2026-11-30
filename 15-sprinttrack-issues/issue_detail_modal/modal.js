const { issues } = require('../project_api/project');

function addIssueComment(issueId, authorId, text) {
  const issue = issues.find(i => i.id === issueId);
  if (!issue) throw new Error('Issue not found');
  const c = { id: `cmt_${Date.now()}`, authorId, text, createdAt: new Date().toISOString() };
  issue.comments.push(c);
  return c;
}

module.exports = { addIssueComment };
