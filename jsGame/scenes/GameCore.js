/**
 * Shared, cross-scene game state. One instance lives on the SceneManager
 * and is handed to every Scene.
 */
export class GameCore {

    gamePad = null;

    constructor() {

    }

    setGamePad(gamePad) {
        this.gamePad = gamePad;
        console.log(`acquired gamepad: ${this.gamePad}`);
    }

}
