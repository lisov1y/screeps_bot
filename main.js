const RoomManager = require('room.manager');

module.exports.loop = function () {
	for (const roomName in Game.rooms) {
		const room = Game.rooms[roomName];
		RoomManager.run(room);

		if(Game.cpu.bucket == 10000) {
    		Game.cpu.generatePixel();
		}
	}
}