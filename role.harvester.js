const CreepUtils = require('creep.utils');

const harvester = {
    run(creep) {
        CreepUtils.toggleWorking(creep);
        creep.memory.working ? CreepUtils.deposit(creep) : CreepUtils.harvest(creep);
        CreepUtils.placeRoad(creep);
    }
};

module.exports = harvester;