const test = require('node:test');
const assert = require('node:assert/strict');
const { FlowLaneBoard } = require('../react_lanes/lanes');
const { buildCustomCard } = require('../custom_cards/cardTemplate');
const { lifecycleBus } = require('../event_handlers/callbacks');

test('FlowLane React Board Test Suite', (t, done) => {
  const board = new FlowLaneBoard({
    lanes: [
      { id: 'lane_1', title: 'Planned', cards: [] },
      { id: 'lane_2', title: 'Completed', cards: [] }
    ]
  });

  const card = buildCustomCard({ id: 'c_1', title: 'Deploy API', priority: 'HIGH', tags: ['Backend'] });
  board.addCard('lane_1', card);

  lifecycleBus.once('onCardMoveAcrossLanes', (evt) => {
    assert.equal(evt.fromLaneId, 'lane_1');
    assert.equal(evt.toLaneId, 'lane_2');
    done();
  });

  board.moveCard('lane_1', 'lane_2', 'c_1');
});
