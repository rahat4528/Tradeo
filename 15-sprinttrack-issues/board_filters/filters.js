const { issues } = require('../project_api/project');

function filterBoard({ keyword, assigneeId, type } = {}) {
  return issues.filter(i => {
    if (keyword && !i.title.toLowerCase().includes(keyword.toLowerCase())) return false;
    if (assigneeId && i.assigneeId !== assigneeId) return false;
    if (type && i.type !== type) return false;
    return true;
  });
}

module.exports = { filterBoard };
