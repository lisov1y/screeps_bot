const BodyManager = {
    getBody(role, room) {
        const energy = room.energyCapacityAvailable;
        const rcl = room.controller.level;

        switch(role) {
            case 'harvester': return this.getHarvesterBody(energy);
            case 'upgrader':  return this.getUpgraderBody(energy);
            case 'builder':   return this.getBuilderBody(energy);
            case 'repairer':  return this.getRepairerBody(energy);
            case 'defender':  return this.getDefenderBody(energy);
            default:          return [WORK, CARRY, MOVE];
        }
    },

    getHarvesterBody(energy) {
        // Harvesters need max WORK - containers store energy so minimal CARRY
        if (energy <= 300)  return [WORK, CARRY, MOVE];
        if (energy <= 550)  return [WORK, WORK, CARRY, MOVE];
        if (energy <= 800)  return [WORK, WORK, WORK, CARRY, MOVE, MOVE];
        if (energy <= 1300) return [WORK, WORK, WORK, WORK, WORK, CARRY, MOVE, MOVE, MOVE];
        if (energy <= 2000) return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, MOVE, MOVE, MOVE, MOVE];
                           return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE];
    },

    getUpgraderBody(energy) {
        // Upgraders need max WORK with enough CARRY to stay busy at controller
        if (energy <= 300)  return [WORK, CARRY, MOVE];
        if (energy <= 550)  return [WORK, WORK, WORK, CARRY, CARRY, CARRY, MOVE, MOVE];
        if (energy <= 800)  return [WORK, WORK, WORK, CARRY, CARRY, MOVE, MOVE];
        if (energy <= 1300) return [WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE];
        if (energy <= 2000) return [WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE];
                           return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE];
    },

    getBuilderBody(energy) {
        // Builders need balanced WORK/CARRY - more CARRY means less trips
        if (energy <= 300)  return [WORK, CARRY, MOVE];
        if (energy <= 550)  return [WORK, WORK, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE];
        if (energy <= 800)  return [WORK, WORK, WORK, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE];
        if (energy <= 1300) return [WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE];
        if (energy <= 2000) return [WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE];
                           return [WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE];
    },

    getRepairerBody(energy) {
        // Repairers need balanced WORK/CARRY - WORK determines repair speed
        if (energy <= 300)  return [WORK, CARRY, MOVE];
        if (energy <= 550)  return [WORK, WORK, CARRY, CARRY, CARRY, MOVE, MOVE];
        if (energy <= 800)  return [WORK, WORK, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE];
        if (energy <= 1300) return [WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE];
        if (energy <= 2000) return [WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE];
                           return [WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE];
    },

    getDefenderBody(energy) {
        // TOUGH absorbs hits first, ATTACK deals damage, MOVE at end
        if (energy <= 300)  return [TOUGH, ATTACK, MOVE];                                                          // 140
        if (energy <= 550)  return [TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, MOVE, MOVE];                            // 390
        if (energy <= 800)  return [TOUGH, TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, ATTACK, MOVE, MOVE, MOVE];       // 580
        if (energy <= 1300) return [TOUGH, TOUGH, TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, MOVE, MOVE, MOVE, MOVE]; // 900
        if (energy <= 2000) return [TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, MOVE, MOVE, MOVE, MOVE, MOVE]; // 1110
                            return [TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // 1320
    },
}

module.exports = BodyManager;