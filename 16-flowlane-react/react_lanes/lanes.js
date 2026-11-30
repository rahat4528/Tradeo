const { validateBoardSchema } = require('../board_schema/schema');
const { lifecycleBus } = require('../event_handlers/callbacks');

class FlowLaneBoard {
  constructor(initialData) {
    validateBoardSchema(initialData);
    this.data = initialData;
  }

  addCard(laneId, card) {
    const lane = this.data.lanes.find(l => l.id === laneId);
    if (!lane) throw new Error('Lane not found');
    lane.cards.push(card);
    lifecycleBus.emit('onCardAdd', { laneId, card });
    lifecycleBus.emit('onDataChange', this.data);
    return card;
  }

  moveCard(fromLaneId, toLaneId, cardId) {
    const from = this.data.lanes.find(l => l.id === fromLaneId);
    const to = this.data.lanes.find(l => l.id === toLaneId);
    const idx = from.cards.findIndex(c => c.id === cardId);
    if (idx === -1) throw new Error('Card not found');
    const [card] = from.cards.splice(idx, 1);
    to.cards.push(card);
    lifecycleBus.emit('onCardMoveAcrossLanes', { fromLaneId, toLaneId, cardId });
    return card;
  }
}

module.exports = { FlowLaneBoard };
