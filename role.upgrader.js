const CreepUtils = require('creep.utils');

const upgrader = {
    run(creep) {
        CreepUtils.toggleWorking(creep);
        creep.memory.working ? CreepUtils.upgrade(creep) : CreepUtils.harvest(creep);
    },


};

module.exports = upgrader;