ig.module(
    'game.main'
)
.requires(
    'impact.game',
    'game.entities.player',
    'game.entities.zombie',
    'game.levels.dorm1'
)
.defines(function(){

    MyGame = ig.Game.extend({
        gravity: 300,

        init: function() {
            ig.input.bind(ig.KEY.LEFT_ARROW, 'left');
            ig.input.bind(ig.KEY.RIGHT_ARROW, 'right');
            ig.input.bind(ig.KEY.X, 'jump');
            ig.input.bind(ig.KEY.C, 'shoot');
            ig.input.bind(ig.KEY.TAB, 'switch');

            this.loadLevel(LevelDorm1);
        },

        update: function() {
            this.parent();

            // Ensure the player entity exists
            var player = ig.game.getEntitiesByType(EntityPlayer)[0];
            if (player) {
                // Set up camera following logic
                var cameraX = Math.max(0, Math.min(player.pos.x - ig.system.width / 2, this.level.width * ig.system.scale - ig.system.width));
                var cameraY = Math.max(0, Math.min(player.pos.y - ig.system.height / 2, this.level.height * ig.system.scale - ig.system.height));
                
                // Set the screen (camera) position
                ig.game.screen.x = cameraX;
                ig.game.screen.y = cameraY;
            }
        },

        draw: function() {
            this.parent();
        }

    });

    ig.main('#canvas', MyGame, 60, 320, 240, 2);
});
