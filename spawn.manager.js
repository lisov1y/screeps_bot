const BodyManager = require('body.manager');

const SpawnManager = {

    getDesired(room) {
        const rcl = room.controller.level;
        const enemies = room.find(FIND_HOSTILE_CREEPS);
        const defenderCount = enemies.length > 0 ? 3 : 0;

        if (rcl <= 2) return { harvester: 4, upgrader: 2, builder: 2, repairer: 1, defender: defenderCount };
        if (rcl <= 4) return { harvester: 3, upgrader: 2, builder: 2, repairer: 1, defender: defenderCount };
        if (rcl <= 6) return { harvester: 3, upgrader: 3, builder: 2, repairer: 1, defender: defenderCount };
        return              { harvester: 2, upgrader: 4, builder: 1, repairer: 1, defender: defenderCount };
    },

    run(room) {
        const desired = this.getDesired(room);
        const spawn = room.find(FIND_MY_SPAWNS)[0];
        if (spawn) {
            for (const role in desired) {
                if (role === 'defender') {
                    const enemies = room.find(FIND_HOSTILE_CREEPS);
                    if (enemies.length === 0) continue;
                }
                if (role === 'builder') {
                    const sites = room.find(FIND_CONSTRUCTION_SITES);
                    if (sites.length === 0) continue;
                }
                if (role === 'repairer') {
                    const damaged = room.find(FIND_STRUCTURES, {
                        filter: s => s.hits < s.hitsMax
                    });
                    if (damaged.length === 0) continue;
                }
                const creeps = _.filter(Game.creeps, c => c.memory.role === role);
                
                if (creeps.length < desired[role]) {
                    const body = BodyManager.getBody(role, room);
                    spawn.spawnCreep(body, `${role}${Game.time}`, {memory: {role: role}});
                }
            }
            if (spawn.spawning) {
                console.log(`Spawning new ${spawn.spawning.name}`);
            }
        }
    }
}

module.exports = SpawnManager;