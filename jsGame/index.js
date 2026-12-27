import { FontAsset, ResourceManager } from "./resources/ResourceManager.js";
import { SoundPlayer } from "./resources/SoundPlayer.js";
import { SceneType } from "./scenes/Scene.js";
import { SceneManager } from "./scenes/SceneManager.js";

/**
 *  App host/bootstrap: owns the canvas, the AudioContext, asset/sound loading,
 *  the top-level requestAnimationFrame loop, and global DOM input listeners --
 *  then hands everything else off to the SceneManager.
 */

// ------------------------------------- HTML ELEMENTS -------------------------------------

const canvasPrimary = document.getElementById('primary');
const contextPrimary = canvasPrimary.getContext('2d');

var audioContext = new AudioContext(); // AudioContext must be initialized after interactions

const tileSize = 64;

const resourceManager = new ResourceManager(audioContext);
const soundPlayer = new SoundPlayer(resourceManager, audioContext);
const sceneManager = new SceneManager(canvasPrimary, tileSize, resourceManager, soundPlayer);


// ------------------------------------- GAME DETAILS -------------------------------------

export const Stage = Object.freeze({
    AWAITING_INTERACTION: "AWAITING_INTERACTION",
    LOAD_START: "LOAD_START",
    LOAD_COMPLETE: "LOAD_COMPLETE",
    GAME_ACTIVE: "GAME_ACTIVE"
});

var stage = Stage.AWAITING_INTERACTION;

var debugMode = false;

var lastRenderMillis = Date.now();

// Safety net: clamp huge deltas (e.g. a backgrounded tab resuming after
// minutes) so entities/projectiles can't tunnel through obstacles in a
// single update tick.
const maxDeltaMillis = 100;

// ------------------------------------- CORE LOGIC -------------------------------------

var setup = function () {
    render(contextPrimary);
}();


/**
 * Triggers the Resource Manager to begin loading resources
 */
function onInitialUserInteraction() {
    updateStage(Stage.LOAD_START);
    render(contextPrimary);
    resourceManager.loadAssets(async () => {
        let gameFont = new FontFace("micronian", resourceManager.getFont(FontAsset.PRIMARY));
        await gameFont.load();
        document.fonts.add(gameFont);

        updateStage(Stage.LOAD_COMPLETE);
    });
}


function beginGame() {
    update();
    render(contextPrimary);
    requestAnimationFrame(beginGame);
}


function updateStage(newStage) {

    if (newStage != stage) {
        stage = newStage;
        log(`stage: ${stage}`);

        switch (stage) {

            case Stage.LOAD_COMPLETE:
                render(contextPrimary);
                break;

            case Stage.GAME_ACTIVE:
                sceneManager.initialize();
                sceneManager.setCurrentSceneType(SceneType.YOUR_SCENE);
                beginGame();
                break;

            default:
                break;
        }
    }
}


function update() {

    let delta = Math.min(Date.now() - lastRenderMillis, maxDeltaMillis);
    lastRenderMillis = Date.now();

    sceneManager.update(delta);
}


function render(contextPrimary) {

    switch (stage) {

        case Stage.AWAITING_INTERACTION:
            contextPrimary.fillStyle = "#000000";
            contextPrimary.fillRect(0, 0, canvasPrimary.width, canvasPrimary.height);
            contextPrimary.fillStyle = "#FFFFFF";
            contextPrimary.font = "35px micronian";
            contextPrimary.fillText("Click to continue...", 50, 100);
            break;

        case Stage.LOAD_START:
            contextPrimary.fillStyle = "#000000";
            contextPrimary.fillRect(0, 0, canvasPrimary.width, canvasPrimary.height);
            contextPrimary.fillStyle = "#FFFFFF";
            contextPrimary.font = "35px micronian";
            contextPrimary.fillText("LOADING...", 50, 50);
            break;

        case Stage.LOAD_COMPLETE:
            contextPrimary.fillStyle = "#000000";
            contextPrimary.fillRect(0, 0, canvasPrimary.width, canvasPrimary.height);
            contextPrimary.fillStyle = "#FFFFFF";
            contextPrimary.font = "35px micronian";
            contextPrimary.fillText("LOADING...COMPLETE", 50, 50);
            contextPrimary.fillText("Click to continue...", 50, 100);
            break;

        case Stage.GAME_ACTIVE:
            sceneManager.render(contextPrimary, null);
            break;

        default:
            break;
    }
}

// --- HELPER METHODS ---

function toggleDebug() {
    debugMode = !debugMode;
    if (debugMode == true) {
        log(`debug: ON`);
    } else {
        log(`debug: OFF`);
    }
}

function renderDebug(context, framesPerSecond) {
    context.fillStyle = "#FFFFFF";
    context.font = "16px micronian";
    context.fillText(`fps (avg): ${framesPerSecond}`, 50, 100);
}

function randomInRange(min, max) {
    let range = Math.abs(max - min) + 1;
    return Math.floor(Math.random() * range) + min
}

function log(msg) {
    console.log(msg)
}


// ------------------------------------- PLAYER INPUT -------------------------------------
// Bootstrap-level stage transitions (click-to-start / loading) are handled
// directly here. Once GAME_ACTIVE, every input event is routed to whichever
// scene is active via the SceneManager.

function resumeAudio() {
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
}

// Mouse DOWN (primary canvas)
canvasPrimary.addEventListener('mousedown', (click) => {

    resumeAudio();

    switch (stage) {

        case Stage.AWAITING_INTERACTION:
            onInitialUserInteraction();
            break;

        case Stage.LOAD_COMPLETE:
            updateStage(Stage.GAME_ACTIVE);
            break;

        case Stage.GAME_ACTIVE:
            sceneManager.onMouseDown(click);
            break;

        default:
            break;
    }

});

// Mouse MOVE (Primary)
canvasPrimary.addEventListener('mousemove', (event) => {
    if (stage == Stage.GAME_ACTIVE) {
        sceneManager.onMouseMove(event);
    }
});

// Mouse UP (Primary)
canvasPrimary.addEventListener('mouseup', (click) => {
    if (stage == Stage.GAME_ACTIVE) {
        sceneManager.onMouseUp(click);
    }
});

window.addEventListener('gamepadconnected', (event) => {
    log(`gamepad connected: ${event.gamepad.id}`);
});

// Key listeners: GLOBAL
document.addEventListener('keydown', (event) => {

    resumeAudio();

    if (stage == Stage.GAME_ACTIVE) {
        sceneManager.onKeyPressed(event);
    }
});

document.addEventListener('keyup', (event) => {
    if (stage == Stage.GAME_ACTIVE) {
        sceneManager.onKeyUp(event);
    }
});

document.addEventListener('visibilitychange', () => {
    if (stage == Stage.GAME_ACTIVE) {
        sceneManager.onVisibilityStateChanged(document.visibilityState);
    }
});
