ig.module(
    'game.entities.background'
)
.requires(
    'impact.entity'
)
.defines(function(){

    EntityBackground = ig.Entity.extend({
        size: { x: 0, y: 0 },
        gravityFactor: 0,
        zIndex: -9999,

        animSheet: new ig.AnimationSheet('media/dorm_bg.png', 640, 240),

        init: function(x, y, settings) {
            this.parent(x, y, settings);
            this.addAnim('idle', 1, [0]);
        },

        update: function() {}
    });

});
