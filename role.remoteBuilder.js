const CreepUtils = require('creep.utils');

const remoteBuilder = {
    run(creep) {
        // Travel to target room first
        if (creep.room.name !== creep.memory.targetRoom) {
            creep.moveTo(new RoomPosition(25, 25, creep.memory.targetRoom), {
                visualizePathStyle: { stroke: '#ffaa00' },
                reusePath: 50
            });
            return;
        }

        CreepUtils.toggleWorking(creep);
        creep.memory.working ? CreepUtils.build(creep) : CreepUtils.collectEnergy(creep);
    }
};

module.exports = remoteBuilder;