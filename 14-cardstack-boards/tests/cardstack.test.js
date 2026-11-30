const test = require('node:test');
const assert = require('node:assert/strict');
const { createBoard } = require('../board_store/store');
const { addList } = require('../list_columns/lists');
const { addCard, addChecklistItem } = require('../card_modal/cards');
const { moveCard } = require('../drag_drop_engine/dnd');

test('CardStack Boards Test Suite', () => {
  const board = createBoard('Product Launch');
  const todo = addList(board.id, 'To Do');
  const doing = addList(board.id, 'In Progress');

  const c1 = addCard(board.id, todo.id, { title: 'Design landing page', labels: ['UI'] });
  addChecklistItem(c1, 'Create wireframe', true);
  assert.equal(c1.checklist.length, 1);

  moveCard(board.id, todo.id, doing.id, 0, 0);
  assert.equal(todo.cards.length, 0);
  assert.equal(doing.cards.length, 1);
  assert.equal(doing.cards[0].title, 'Design landing page');
});
