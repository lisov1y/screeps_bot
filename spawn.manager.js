const BodyManager = require('body.manager');
const RoomScanner = require('room.scanner');

const SpawnManager = {

    getDesired(room) {
        const rcl = room.controller.level;
        const enemies = room.find(FIND_HOSTILE_CREEPS);
        const defenderCount = enemies.length > 0 ? 3 : 0;

        if (rcl <= 1) return { harvester: 4, upgrader: 1, builder: 0, repairer: 0, defender: defenderCount };
        if (rcl <= 2) return { harvester: 4, upgrader: 2, builder: 1, repairer: 0, defender: defenderCount };
        if (rcl <= 3) return { harvester: 3, upgrader: 2, builder: 2, repairer: 1, defender: defenderCount };
        if (rcl <= 4) return { harvester: 3, upgrader: 2, builder: 2, repairer: 1, defender: defenderCount, claimer: 1, remoteBuilder: 1 };
        if (rcl <= 5) return { harvester: 2, upgrader: 3, builder: 2, repairer: 1, defender: defenderCount, claimer: 1, remoteBuilder: 1 };
        if (rcl <= 6) return { harvester: 2, upgrader: 4, builder: 2, repairer: 1, defender: defenderCount, claimer: 1, remoteBuilder: 1 };
        if (rcl <= 7) return { harvester: 2, upgrader: 5, builder: 1, repairer: 1, defender: defenderCount, claimer: 1, remoteBuilder: 1 };
        return             { harvester: 2, upgrader: 1, builder: 1, repairer: 1, defender: defenderCount, claimer: 0, remoteBuilder: 0 };
    },

    run(room) {
        const spawn = room.find(FIND_MY_SPAWNS)[0];
        if (!spawn) return;

        // Emergency fallback
        const harvesters = _.filter(Game.creeps, c => c.memory.role === 'harvester' && c.room.name === room.name);
        if (harvesters.length === 0 && room.energyAvailable >= 200) {
            spawn.spawnCreep([WORK, CARRY, MOVE], `emergency${Game.time}`, { memory: { role: 'harvester' } });
            console.log(`EMERGENCY: Spawning harvester in ${room.name}`);
            return;
        }

        const desired = this.getDesired(room);
        for (const role in desired) {
            if (role === 'builder') {
                const sites = room.find(FIND_CONSTRUCTION_SITES);
                if (sites.length === 0) continue;
            }
            if (role === 'repairer') {
                const damaged = room.find(FIND_STRUCTURES, { filter: s => s.hits < s.hitsMax });
                if (damaged.length === 0) continue;
            }
            if (role === 'defender') {
                const enemies = room.find(FIND_HOSTILE_CREEPS);
                if (enemies.length === 0) continue;
            }
            if (role === 'claimer') {
                const target = RoomScanner.findClaimTarget(room);
                if (!target) continue;
                const creeps = _.filter(Game.creeps, c => c.memory.role === role && c.room.name === room.name);
                if (creeps.length < desired[role]) {
                    spawn.spawnCreep(BodyManager.getBody(role, room), `claimer${Game.time}`, {
                        memory: { role: 'claimer', targetRoom: target }
                    });
                }
                continue;
            }
            if (role === 'remoteBuilder') {
                const target = RoomScanner.findRoomNeedingBuilder(room);
                if (!target) continue;
                const creeps = _.filter(Game.creeps, c => c.memory.role === role && c.room.name === room.name);
                if (creeps.length < desired[role]) {
                    spawn.spawnCreep(BodyManager.getBody(role, room), `remoteBuilder${Game.time}`, {
                        memory: { role: 'remoteBuilder', targetRoom: target }
                    });
                }
                continue;
            }
            const creeps = _.filter(Game.creeps, c => c.memory.role === role && c.room.name === room.name);
            console.log(`${room.name} | ${role} | need: ${desired[role]} have: ${creeps.length}`);
            if (creeps.length < desired[role]) {
                const body = BodyManager.getBody(role, room);
                spawn.spawnCreep(body, `${role}${Game.time}`, { memory: { role: role } });
            }
        }
        if (spawn.spawning) {
            console.log(`Spawning new ${spawn.spawning.name}`);
        }
    }
}

module.exports = SpawnManager;