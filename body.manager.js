const BodyManager = {
    getBody(role, room) {
        const energy = room.energyCapacityAvailable;

        switch(role) {
            case 'harvester':     return this.getHarvesterBody(energy);
            case 'upgrader':      return this.getUpgraderBody(energy);
            case 'builder':       return this.getBuilderBody(energy);
            case 'repairer':      return this.getRepairerBody(energy);
            case 'defender':      return this.getDefenderBody(energy);
            case 'claimer':       return this.getClaimerBody();
            case 'remoteBuilder': return this.getBuilderBody(energy);
            default:              return [WORK, CARRY, MOVE];
        }
    },

    getHarvesterBody(energy) {
        // Max WORK parts — containers handle storage so minimal CARRY needed
        if (energy <= 300)  return [WORK, CARRY, MOVE];                                                                          // RCL1  200
        if (energy <= 550)  return [WORK, WORK, CARRY, MOVE];                                                                    // RCL2  300
        if (energy <= 800)  return [WORK, WORK, WORK, CARRY, MOVE, MOVE];                                                        // RCL3  450
        if (energy <= 1300) return [WORK, WORK, WORK, WORK, WORK, CARRY, MOVE, MOVE, MOVE];                                      // RCL4  750
        if (energy <= 1800) return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, MOVE, MOVE, MOVE, MOVE];                    // RCL5  1050
        if (energy <= 2300) return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE];  // RCL6  1400
        if (energy <= 5300) return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL7 1750
                            return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL8 2100
    },

    getUpgraderBody(energy) {
        // Max WORK with enough CARRY to stay busy — at RCL8 upgraders are capped at 15 WORK
        if (energy <= 300)  return [WORK, CARRY, MOVE];                                                                                      // RCL1  200
        if (energy <= 550)  return [WORK, WORK, CARRY, CARRY, MOVE, MOVE];                                                                   // RCL2  400
        if (energy <= 800)  return [WORK, WORK, WORK, CARRY, CARRY, MOVE, MOVE];                                                             // RCL3  500
        if (energy <= 1300) return [WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE];                                          // RCL4  700
        if (energy <= 1800) return [WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE];                        // RCL5  1050
        if (energy <= 2300) return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE];     // RCL6  1200
        if (energy <= 5300) return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL7 1500
                            return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL8 2200
    },

    getBuilderBody(energy) {
        // Balanced WORK/CARRY — more CARRY means fewer trips to energy sources
        if (energy <= 300)  return [WORK, CARRY, MOVE];                                                                                       // RCL1  200
        if (energy <= 550)  return [WORK, WORK, CARRY, CARRY, MOVE, MOVE];                                                                    // RCL2  400
        if (energy <= 800)  return [WORK, WORK, WORK, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE];                                                 // RCL3  600
        if (energy <= 1300) return [WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE];                              // RCL4  800
        if (energy <= 1800) return [WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE];           // RCL5  1000
        if (energy <= 2300) return [WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL6  1200
        if (energy <= 5300) return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL7 1600
                            return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL8 2000
    },

    getRepairerBody(energy) {
        // More CARRY than WORK — repairers spend a lot of time transferring to towers
        if (energy <= 300)  return [WORK, CARRY, MOVE];                                                                                       // RCL1  200
        if (energy <= 550)  return [WORK, CARRY, CARRY, CARRY, MOVE, MOVE];                                                                   // RCL2  350
        if (energy <= 800)  return [WORK, WORK, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE];                                                // RCL3  650
        if (energy <= 1300) return [WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE];                             // RCL4  850
        if (energy <= 1800) return [WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE];          // RCL5  1050
        if (energy <= 2300) return [WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL6  1200
        if (energy <= 5300) return [WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL7 1400
                            return [WORK, WORK, WORK, WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL8 1900
    },

    getDefenderBody(energy) {
        // TOUGH first to absorb hits, max ATTACK, MOVE at end
        if (energy <= 300)  return [TOUGH, ATTACK, MOVE];                                                                                     // RCL1  140
        if (energy <= 550)  return [TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, MOVE, MOVE];                                                        // RCL2  390
        if (energy <= 800)  return [TOUGH, TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, ATTACK, MOVE, MOVE, MOVE];                                   // RCL3  580
        if (energy <= 1300) return [TOUGH, TOUGH, TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, MOVE, MOVE, MOVE, MOVE];      // RCL4  900
        if (energy <= 1800) return [TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL5 1110
        if (energy <= 2300) return [TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL6 1320
        if (energy <= 5300) return [TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL7 1580
                            return [TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, TOUGH, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, ATTACK, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE, MOVE]; // RCL8 1880
    },

    getClaimerBody() {
        return [CLAIM, MOVE];
    }
};

module.exports = BodyManager;