const CreepManager = require('creep.manager');
const SpawnManager = require('spawn.manager');
const TowerManager = require('tower.manager');

const RoomManager = {
    run(room) {
        SpawnManager.run(room);
        TowerManager.run(room);

        const creeps = _.filter(Game.creeps, c => c.room.name === room.name);
        for (const creep of creeps) {
            CreepManager.run(creep);
        }
    }
};

module.exports = RoomManager;