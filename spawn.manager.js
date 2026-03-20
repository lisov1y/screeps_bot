const BodyManager = require('body.manager');

const SpawnManager = {

    run(room) {
        const desired = {
            harvester: 3,
            upgrader: 2,
            builder: 2
        };

        const spawn = room.find(FIND_MY_SPAWNS)[0];
        if (spawn) {
            for (const role in desired) {
                if (role === 'builder') {
                    const sites = room.find(FIND_CONSTRUCTION_SITES);
                    if (sites.length === 0) continue;
                }
                const creeps = _.filter(Game.creeps, c => c.memory.role === role);
                if (creeps.length < desired[role]) {
                    spawn.spawnCreep(BodyManager.getBody(role, room), `${role}${Game.time}`, {memory: {role: role}});
                }
            }
            if (spawn.spawning) {
                console.log(`Spawning new ${spawn.spawning.name}`);
            }
        }
    }
}

module.exports = SpawnManager;