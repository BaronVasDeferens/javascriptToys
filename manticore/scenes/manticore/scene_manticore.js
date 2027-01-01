import { Scene, SceneType } from "../Scene.js";
import { Dice, DiceRow } from "./dice.js";
import { PortraitPanel } from "./portraitPanel.js";


const GameState = Object.freeze(
    {
        IDLE: "IDLE",
        MOVING: "MOVING",
        DIE_CLICK_AND_DRAG: "DIE_CLICK_AND_DRAG"
    }
);



export class ManticoreScene extends Scene {

    gameStateCurrent = GameState.IDLE;

    diceSizeDefault = 50;

    diceRowPlayer = null;
    diceRowPlayerColorBackground = "#592a00"
    diceRowPlayerColorPips = "#000000";
    diceRowPlayerColorDieBackground = "#ff891a";

    diceRowManticore = null;
    diceRowManticoreColorBackground = "#032303";
    diceRowManticoreColorPips = "#000000";
    diceRowManticoreColorDieBackground = "#007700";

    portraitPanels = [];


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

        this.portraitPanels.forEach(panel => {
            panel.render(context);
        });

        this.diceRowManticore.render(context);
        this.diceRowPlayer.render(context);

    }

    initialize() {

        this.changeGameState(GameState.IDLE);

        this.portraitPanels = [];

        // this.portraitPanels.push(
        //     new PortraitPanel("A", 0, 100, "#FF0000", 100)
        // );

        // this.portraitPanels.push(
        //     new PortraitPanel("B", 150, 100, "#00FF00", 100)
        // );

        this.diceRowManticore = new DiceRow(
            0,
            0,
            this.canvasPrimary.width,
            100,
            this.diceRowManticoreColorBackground,
            this.diceSizeDefault,
            this.diceRowManticoreColorPips,
            this.diceRowManticoreColorDieBackground,
            100,
            [0]
        );

        this.diceRowPlayer = new DiceRow(
            0,
            250,
            this.canvasPrimary.width,
            100,
            this.diceRowPlayerColorBackground,
            this.diceSizeDefault,
            this.diceRowPlayerColorPips,
            this.diceRowPlayerColorDieBackground,
            100,
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
        );


    }

    changeGameState(newState) {

        if (newState == this.gameStateCurrent) {
            return
        }

        console.log(`new state: ${newState}`);
        this.gameStateCurrent = newState;

        switch (this.gameStateCurrent) {

            case GameState.IDLE:
            case GameState.MOVING:
            case GameState.DIE_CLICK_AND_DRAG:
            default:
                break;
        }
    }

    // ------------------------------ USER INPUT ------------------------------------

    onMouseDown(click) {

        switch (this.gameStateCurrent) {

            case GameState.IDLE:

                let die = this.diceRowManticore.findDieAtClick(click);
                if (die != null) {
                    this.diceRowManticore.invertColors(die);
                }

                die = this.diceRowPlayer.findDieAtClick(click);
                if (die != null) {
                    this.diceRowPlayer.invertColors(die);
                }

                break;

            case GameState.MOVING:
                break;

            case GameState.DIE_CLICK_AND_DRAG:
                break;

            default:
                break;
        }




    }

    onMouseMove(event) {

        switch (this.gameStateCurrent) {

            case GameState.IDLE:

                break;

            case GameState.MOVING:
                break;

            case GameState.DIE_CLICK_AND_DRAG:
                break;

            default:
                break;
        }
    }

    onMouseUp(event) {

        switch (this.gameStateCurrent) {

            case GameState.IDLE:

                break;

            case GameState.MOVING:
                break;

            case GameState.DIE_CLICK_AND_DRAG:
                break;

            default:
                break;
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
