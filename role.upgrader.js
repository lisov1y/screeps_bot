const CreepUtils = require('creep.utils');

const upgrader = {
    run(creep) {
        CreepUtils.toggleWorking(creep);
        creep.memory.working ? CreepUtils.upgrade(creep) : CreepUtils.collectEnergy(creep, true);
    },


};

module.exports = upgrader;