function validateBoardSchema(data) {
  if (!data || !Array.isArray(data.lanes)) throw new Error('Board JSON must contain a lanes array');
  for (const lane of data.lanes) {
    if (!lane.id || !lane.title || !Array.isArray(lane.cards)) {
      throw new Error('Each lane requires id, title, and cards array');
    }
  }
  return true;
}

module.exports = { validateBoardSchema };
