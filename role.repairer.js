const CreepUtils = require('creep.utils');

const repairer = {
    run(creep) {
        this.updateState(creep);

        if (creep.memory.state === 'collecting') {
            CreepUtils.collectEnergy(creep, false);
        }

        if (creep.memory.state === 'filling') {
            const tower = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                filter: s => s.structureType === STRUCTURE_TOWER &&
                            s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
            });
            if (tower) {
                if (creep.transfer(tower, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(tower, { visualizePathStyle: { stroke: '#ff0000' }, reusePath: 20 });
                }
            }
        }

        if (creep.memory.state === 'repairing') {
            const WALL_MAX_HITS = 10000;
            let target = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                filter: s => (s.structureType === STRUCTURE_SPAWN || 
                            s.structureType === STRUCTURE_EXTENSION) &&
                            s.hits < s.hitsMax
            });
            if (!target) {
                target = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                    filter: s => s.structureType === STRUCTURE_CONTAINER && s.hits < s.hitsMax
                });
            }
            if (!target) {
                target = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                    filter: s => (s.structureType === STRUCTURE_RAMPART || 
                                s.structureType === STRUCTURE_ROAD) && s.hits < s.hitsMax
                });
            }
            if (!target) {
                target = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                    filter: s => s.structureType === STRUCTURE_WALL && s.hits < WALL_MAX_HITS
                });
            }
            if (target) {
                if (creep.repair(target) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(target, { visualizePathStyle: { stroke: '#00ff00' }, reusePath: 20 });
                }
            }
        }
    },
    updateState(creep) {
        // Empty → collect
        if (creep.store.getUsedCapacity() === 0) {
            creep.memory.state = 'collecting';
            return;
        }

        // Full → decide what to do next
        if (creep.store.getFreeCapacity() === 0) {
            const tower = creep.room.find(FIND_STRUCTURES, {
                filter: s => s.structureType === STRUCTURE_TOWER &&
                            s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
            });
            creep.memory.state = tower.length > 0 ? 'filling' : 'repairing';
            return;
        }
    }
}

module.exports = repairer;