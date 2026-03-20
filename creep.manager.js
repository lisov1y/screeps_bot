const CreepManager = {
    run(creep) {
        if (!creep.memory.role) {
            console.log(`WARNING: Creep ${creep.name} has no role assigned`);
            return;
        }
        
        try {
            const role = require(`role.${creep.memory.role}`);
            role.run(creep);
        } catch (e) {
            console.log(`ERROR: No module found for role "${creep.memory.role}" - ${e}`);
        }
    }
};

module.exports = CreepManager;