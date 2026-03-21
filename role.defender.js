const defender = {
    run(creep) {
        const enemy = creep.pos.findClosestByPath(FIND_HOSTILE_CREEPS);

        if (enemy) {
            if (creep.attack(enemy) === ERR_NOT_IN_RANGE) {
                creep.moveTo(enemy, { visualizePathStyle: { stroke: '#ff0000' }, reusePath: 0 });
            }
        } else {
            // No enemies — go back to spawn to wait
            const spawn = creep.pos.findClosestByPath(FIND_MY_SPAWNS);
            creep.moveTo(spawn, { visualizePathStyle: { stroke: '#ffffff' } });
        }
    }
};

module.exports = defender;