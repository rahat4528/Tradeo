const { getBoard } = require('../board_store/store');

function addList(boardId, title) {
  const board = getBoard(boardId);
  if (!board) throw new Error('Board not found');
  const list = { id: `lst_${Date.now()}_${Math.floor(Math.random() * 100)}`, title, cards: [] };
  board.lists.push(list);
  return list;
}

module.exports = { addList };
