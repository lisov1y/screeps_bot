const TowerManager = {
    run(room) {
        const towers = room.find(FIND_MY_STRUCTURES, {
            filter: s => s.structureType === STRUCTURE_TOWER
        });

        for (const tower of towers) {
            const enemy = tower.pos.findClosestByRange(FIND_HOSTILE_CREEPS);

            if (enemy) {
                tower.attack(enemy);
            } else {
                const WALL_MAX_HITS = 50000;
                const RAMPART_MAX_HITS = 50000;
                let target = tower.pos.findClosestByRange(FIND_STRUCTURES, {
                    filter: s => (s.structureType === STRUCTURE_SPAWN ||
                                  s.structureType === STRUCTURE_EXTENSION) &&
                                  s.hits < s.hitsMax
                });
                if (!target) {
                    target = tower.pos.findClosestByRange(FIND_STRUCTURES, {
                        filter: s => s.structureType === STRUCTURE_CONTAINER && s.hits < s.hitsMax
                    });
                }
                if (!target) {
                    target = tower.pos.findClosestByRange(FIND_STRUCTURES, {
                        filter: s => s.structureType === STRUCTURE_RAMPART && s.hits < RAMPART_MAX_HITS
                    });
                }
                if (!target) {
                    target = tower.pos.findClosestByRange(FIND_STRUCTURES, {
                        filter: s => (s.structureType === STRUCTURE_ROAD) && s.hits < s.hitsMax
                    });
                }
                if (!target) {
                    target = tower.pos.findClosestByRange(FIND_STRUCTURES, {
                        filter: s => s.structureType === STRUCTURE_WALL && s.hits < WALL_MAX_HITS
                    });
                }
                if (target) {
                    tower.repair(target);
                }
            }
        }
    }
};

module.exports = TowerManager;