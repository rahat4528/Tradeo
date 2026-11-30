function buildCustomCard({ id, title, priority = 'MEDIUM', tags = [], assigneeAvatar = '' }) {
  return { id, title, priority, tags, assigneeAvatar };
}

module.exports = { buildCustomCard };
