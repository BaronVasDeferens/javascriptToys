import { Scene, SceneType } from "../Scene.js";
import { Dice, DiceRow } from "./dice.js";

export class ManticoreScene extends Scene {

    diceSizeDefault = 50;

    diceRowPlayer = null;
    diceRowPlayerColorPips = "#000000";
    diceRowPlayerColorBackground = "#ff891a";

    diceRowManticore = null;
    diceRowManticoreColorPips = "#000000";
    diceRowManticoreColorBackground = "#007700";

    constructor(gameCore, sceneManager, canvasPrimary, canvasSecondary, assetManager, soundPlayer) {
        super(gameCore, sceneManager, SceneType.MANTICORE, canvasPrimary, canvasSecondary, assetManager, soundPlayer);
    }

    onStart() {
        this.initialize();
    }

    onStop() {

    }

    update(delta) {

    }

    render(context) {
        context.fillStyle = "#131313";
        context.globalAlpha = 1.0;
        context.fillRect(0, 0, this.canvasPrimary.width, this.canvasPrimary.height);

        this.diceRowPlayer.render(context);
        this.diceRowManticore.render(context);
    }

    initialize() {

        this.diceRowPlayer = new DiceRow(
            0,
            200,
            this.diceSizeDefault,
            this.diceRowPlayerColorPips,
            this.diceRowPlayerColorBackground,
            true,
            true,
            0,
            10,
            10
        );

        this.diceRowManticore = new DiceRow(
            0,
            0,
            this.diceSizeDefault,
            this.diceRowManticoreColorPips,
            this.diceRowManticoreColorBackground,
            true,
            true,
            0,
            10,
            10
        );

        this.diceRowPlayer.reset();
        this.diceRowManticore.reset();
    }


    // ------------------------------ USER INPUT ------------------------------------

    onMouseDown(click) {

        let die = this.diceRowManticore.findAtClick(click);
        if (die != null) {
            this.diceRowManticore.invertColors(die);
        }

        die = this.diceRowPlayer.findAtClick(click);
        if (die != null) {
            this.diceRowPlayer.invertColors(die);
        }

    }

    onKeyPressed(event) {

        switch (event.code) {

            case "Escape":
                this.initialize();
                break;

            default:
                this.diceRowManticore.shiftDown();
                this.diceRowPlayer.shiftDown();
                break;
        }
    }
}
