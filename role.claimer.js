const claimer = {
    run(creep) {
        const targetRoom = creep.memory.targetRoom;

        if (creep.room.name !== targetRoom) {
            creep.moveTo(new RoomPosition(25, 25, targetRoom), {
                visualizePathStyle: { stroke: '#ff00ff' },
                reusePath: 50
            });
        } else {
            const controller = creep.room.controller;
            if (creep.claimController(controller) === ERR_NOT_IN_RANGE) {
                creep.moveTo(controller, { visualizePathStyle: { stroke: '#ff00ff' }, reusePath: 20 });
            }
        }
    }
};

module.exports = claimer;