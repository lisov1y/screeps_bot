const BodyManager = {
    getBody(role, room) {
        const maxEnergyCapacity = room.energyCapacityAvailable;
        if (maxEnergyCapacity < 550) {
            return [WORK, CARRY, MOVE];
        } else {
            return [WORK, WORK, CARRY, MOVE, MOVE];
        }
    }
}

module.exports = BodyManager;