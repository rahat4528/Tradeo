const { getBoard } = require('../board_store/store');

function moveCard(boardId, sourceListId, destListId, sourceIndex, destIndex) {
  const board = getBoard(boardId);
  const srcList = board.lists.find(l => l.id === sourceListId);
  const dstList = board.lists.find(l => l.id === destListId);
  if (!srcList || !dstList) throw new Error('Source or destination list not found');

  const [movedCard] = srcList.cards.splice(sourceIndex, 1);
  if (!movedCard) throw new Error('Card not found at sourceIndex');
  dstList.cards.splice(destIndex, 0, movedCard);
  return board;
}

module.exports = { moveCard };
