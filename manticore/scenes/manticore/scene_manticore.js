import { Scene, SceneType } from "../Scene.js";
import { Dice } from "./dice.js";

export class ManticoreScene extends Scene {

    dice = [];
    diceNumber = 10;
    diceSize = 50;

    constructor(gameCore, sceneManager, canvasPrimary, canvasSecondary, assetManager, soundPlayer) {
        super(gameCore, sceneManager, SceneType.MANTICORE, canvasPrimary, canvasSecondary, assetManager, soundPlayer);


        for (var i = 0; i < this.diceNumber; i++) {
            this.dice.push(
                new Dice(
                    i * this.diceSize,
                    0,
                    this.diceSize,
                    this.gameCore.randomInRange(1, 6)
                )
            );
        }

    }

    onStart() {

    }

    onStop() {

    }

    update(delta) {

    }

    render(context) {
        context.fillStyle = "#FF0000";
        context.globalAlpha = 1.0;
        context.fillRect(0, 0, this.canvasPrimary.width, this.canvasPrimary.height);
        this.dice.forEach(die => {
            die.render(context);
        });
    }

    shiftDown() {
        this.dice.shift();
        this.dice.push(
            new Dice(
                this.diceNumber * this.diceSize,
                0,
                this.diceSize,
                this.gameCore.randomInRange(1, 6)
            )
        );
        this.dice.forEach(die => {
            die.x -= this.diceSize;
        })
    }

    // ------------------------------ USER INPUT ------------------------------------

    onMouseDown(click) {
        this.shiftDown()
    }
}
