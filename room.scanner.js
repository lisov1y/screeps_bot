const RoomScanner = {
    findClaimTarget(room) {
        const exits = Game.map.describeExits(room.name);

        for (const direction in exits) {
            const roomName = exits[direction];
            const status = Game.map.getRoomStatus(roomName);

            if (status.status !== 'normal') continue;

            const roomObj = Game.rooms[roomName];
            if (roomObj) {
                if (!roomObj.controller) continue;
                if (roomObj.controller.owner) continue;
                if (roomObj.controller.reservation) continue;
            }

            return roomName;
        }

        return null;
    },

    findRoomNeedingBuilder(room) {
        const exits = Game.map.describeExits(room.name);

        for (const direction in exits) {
            const roomName = exits[direction];
            const roomObj = Game.rooms[roomName];

            // Skip rooms we can't see
            if (!roomObj) continue;

            // Only rooms we own
            if (!roomObj.controller) continue;
            if (!roomObj.controller.my) continue;

            // Has construction sites but no spawn yet
            const sites = roomObj.find(FIND_CONSTRUCTION_SITES, {
                filter: s => s.structureType === STRUCTURE_SPAWN
            });
            const spawns = roomObj.find(FIND_MY_SPAWNS);

            if (sites.length > 0 && spawns.length === 0) {
                return roomName;
            }
        }

        return null;
    }
};

module.exports = RoomScanner;