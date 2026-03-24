const CreepUtils = {
    harvest(creep) {
        const source = creep.pos.findClosestByPath(FIND_SOURCES_ACTIVE, {
            filter: s => s.room.name === creep.room.name
        });
        if (creep.harvest(source) === ERR_NOT_IN_RANGE) {
            creep.moveTo(source, { visualizePathStyle: { stroke: '#ffaa00' }, reusePath: 20 });
        }
    },

    collectEnergy(creep, harvestFallback = true) {
        const target = creep.pos.findClosestByPath(FIND_STRUCTURES, {
            filter: s => s.room.name === creep.room.name &&
                        (s.structureType === STRUCTURE_CONTAINER || s.structureType === STRUCTURE_STORAGE) &&
                        s.store.getUsedCapacity(RESOURCE_ENERGY) >= creep.store.getFreeCapacity()
        });

        if (target) {
            if (creep.withdraw(target, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                creep.moveTo(target);
                creep.say('🔃');
            }
        } else if (harvestFallback) {
            this.harvest(creep);
        }
    },

    deposit(creep) {
        let target = creep.pos.findClosestByPath(FIND_STRUCTURES, {
            filter: s => s.room.name === creep.room.name &&
                        (s.structureType === STRUCTURE_SPAWN || s.structureType === STRUCTURE_EXTENSION) &&
                        s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
        });

        if (!target) {
            target = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                filter: s => s.room.name === creep.room.name &&
                            (s.structureType === STRUCTURE_CONTAINER || s.structureType === STRUCTURE_STORAGE) &&
                            s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
            });
        }

        if (target) {
            if (creep.transfer(target, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                creep.moveTo(target, { visualizePathStyle: { stroke: '#ffffff' }, reusePath: 20  });
            }
        }
    },

    upgrade(creep) {
        const controller = creep.room.controller;
        if (creep.upgradeController(controller) === ERR_NOT_IN_RANGE) {
            creep.moveTo(controller, { visualizePathStyle: { stroke: '#00aaff' }, reusePath: 20 });
        }
    },

    build(creep) {
        let target = creep.pos.findClosestByPath(FIND_CONSTRUCTION_SITES, {
            filter: s => s.room.name === creep.room.name && s.structureType === STRUCTURE_EXTENSION
        });
        if (!target) {
            target = creep.pos.findClosestByPath(FIND_CONSTRUCTION_SITES, {
                filter: s => s.room.name === creep.room.name &&
                            (s.structureType === STRUCTURE_CONTAINER || s.structureType === STRUCTURE_STORAGE)
            });
        }
        if (!target) {
            target = creep.pos.findClosestByPath(FIND_CONSTRUCTION_SITES, {
                filter: s => s.room.name === creep.room.name && s.structureType === STRUCTURE_TOWER
            });
        }
        if (!target) {
            target = creep.pos.findClosestByPath(FIND_CONSTRUCTION_SITES, {
                filter: s => s.room.name === creep.room.name
            });
        }

        if (target) {
            if (creep.build(target) === ERR_NOT_IN_RANGE) {
                creep.moveTo(target, { visualizePathStyle: { stroke: '#ffffff' }, reusePath: 20 });
            }
        }
    },

    placeRoad(creep) {
        const roads = creep.pos.lookFor(LOOK_STRUCTURES).filter(s => s.structureType === STRUCTURE_ROAD);
        const sites = creep.pos.lookFor(LOOK_CONSTRUCTION_SITES).filter(s => s.structureType === STRUCTURE_ROAD);
        if (roads.length === 0 && sites.length === 0) {
            creep.pos.createConstructionSite(STRUCTURE_ROAD);
        }
    },

    toggleWorking(creep) {
        if (creep.memory.working && creep.store.getUsedCapacity() === 0) {
            creep.memory.working = false;
        }
        if (!creep.memory.working && creep.store.getFreeCapacity() === 0) {
            creep.memory.working = true;
        }
    }
};

module.exports = CreepUtils;