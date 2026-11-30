const boards = new Map();

function createBoard(title) {
  const board = { id: `brd_${Date.now()}`, title, lists: [] };
  boards.set(board.id, board);
  return board;
}

function getBoard(boardId) {
  return boards.get(boardId);
}

module.exports = { boards, createBoard, getBoard };
