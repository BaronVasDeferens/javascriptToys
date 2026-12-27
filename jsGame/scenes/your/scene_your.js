import { Scene, SceneType } from "../Scene.js";

export class YourScene extends Scene {

    constructor(gameCore, sceneManager, canvasPrimary, canvasSecondary, assetManager, soundPlayer) {
        super(gameCore, sceneManager, SceneType.YOUR_SCENE, canvasPrimary, canvasSecondary, assetManager, soundPlayer);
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
    }
}
