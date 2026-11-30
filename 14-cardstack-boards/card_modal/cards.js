const { getBoard } = require('../board_store/store');

function addCard(boardId, listId, { title, labels = [], dueDate = null }) {
  const board = getBoard(boardId);
  const list = board.lists.find(l => l.id === listId);
  if (!list) throw new Error('List not found');
  const card = { id: `crd_${Date.now()}_${Math.floor(Math.random() * 100)}`, title, labels, dueDate, checklist: [] };
  list.cards.push(card);
  return card;
}

function addChecklistItem(card, text, done = false) {
  card.checklist.push({ id: `chk_${Date.now()}`, text, done });
  return card;
}

module.exports = { addCard, addChecklistItem };
