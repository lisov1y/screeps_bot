const CreepUtils = require('creep.utils');

const builder = {
    run(creep) {
        CreepUtils.toggleWorking(creep);
        creep.memory.working ? CreepUtils.build(creep) : CreepUtils.harvest(creep);
    },
};

module.exports = builder;