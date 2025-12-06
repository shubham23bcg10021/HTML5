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

            // Check if player exists
            var player = ig.game.getEntitiesByType(EntityPlayer)[0];
            if (player) {
                // Center the camera on the player's position
                var cameraX = player.pos.x - ig.system.width / 2;
                var cameraY = player.pos.y - ig.system.height / 2;

                // Set the camera position
                ig.game.screen.x = cameraX;
                ig.game.screen.y = cameraY;

                console.log('Camera Position:', cameraX, cameraY);  // Debugging Camera Position
            } else {
                console.log('Player entity is missing!');
            }
        },

        // Override the draw method to move the background horizontally with the camera
        draw: function() {
            // Check if the level exists
            if (this.level) {
                // Loop through the layers to move background and draw tiles
                for (var i = 0; i < this.level.layer.length; i++) {
                    var layer = this.level.layer[i];

                    // Only move the background layer horizontally (fixed vertically)
                    if (layer.name === "bgImage") {  // Assuming the background layer's name is 'bgImage'
                        layer.pos.x = -ig.game.screen.x;  // Only move horizontally with the camera
                        layer.pos.y = 0;  // Keep the vertical position fixed
                        layer.draw();
                    } else {
                        // Draw all other layers (such as collision, player, etc.)
                        layer.draw();
                    }
                }
            }

            // Call parent to draw the rest of the game
            this.parent();
        }

    });

    ig.main('#canvas', MyGame, 60, 320, 240, 2);
});
