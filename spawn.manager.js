const BodyManager = require('body.manager');

const SpawnManager = {

    getDesired(room) {
        const rcl = room.controller.level;

        if (rcl <= 2) return { harvester: 4, upgrader: 2, builder: 2, repairer: 0 };
        if (rcl <= 4) return { harvester: 3, upgrader: 2, builder: 2, repairer: 1 };
        if (rcl <= 6) return { harvester: 3, upgrader: 3, builder: 2, repairer: 1 };
        return              { harvester: 2, upgrader: 4, builder: 1, repairer: 1 };
    },


    run(room) {
        const desired = this.getDesired(room);
        const spawn = room.find(FIND_MY_SPAWNS)[0];
        if (spawn) {
            for (const role in desired) {
                if (role === 'builder') {
                    const sites = room.find(FIND_CONSTRUCTION_SITES);
                    console.log(`Construction sites: ${sites.length}`);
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
                    console.log(`${role} | need: ${desired[role]} have: ${creeps.length} | cost: ${body.reduce((sum, part) => sum + BODYPART_COST[part], 0)} | available: ${room.energyAvailable}`);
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