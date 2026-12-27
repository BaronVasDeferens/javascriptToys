/**
 * ---------------------------------- ASSET LOADER ----------------------------
 */

const relativePath = "resources/";

export class ResourceManager {

    constructor(audioContext) {
        this.audioContext = audioContext;
        this.imageLoader = new ImageLoader();
        this.soundLoader = new SoundLoader(audioContext);
        this.fontLoader = new FontLoader();
    }

    async loadAssets(callback) {

        await this.fontLoader.loadFonts();
        await this.imageLoader.loadImages();
        await this.soundLoader.loadSounds();

        callback();
    }

    getImage(imageAsset) {
        return this.imageLoader.getImage(imageAsset);
    }

    getSound(soundAsset, isLoop) {
        return this.soundLoader.getSound(soundAsset, isLoop);
    }

    getBuffer(soundAsset) {
        return this.soundLoader.getBuffer(soundAsset);
    }

    getFont(fontAsset) {
        return this.fontLoader.getFont(fontAsset);
    }
}

/**
 * --------------------------------- IMAGES -----------------------------------
 */

export var ImageAsset = Object.freeze({
    // EXAMPLE: "example.png"   (path relative to resources/images/)
});

export class ImageLoader {

    imageSubDir = "images/"

    imageMap = new Map();

    loadImages() {

        let loadedImages = 0;
        let totalImages = Object.keys(ImageAsset).length;

        console.log(`Loading ${totalImages} images...`);

        return new Promise((resolve, reject) => {

            if (totalImages == 0) {
                resolve();
                return;
            }

            for (const key in ImageAsset) {

                let assetLocation = relativePath + this.imageSubDir + ImageAsset[key];
                let img = new Image();
                this.imageMap.set(ImageAsset[key], img);

                img.onload = function () {
                    loadedImages++;
                    if (loadedImages == totalImages) {
                        console.log(`...images loaded!`);
                        resolve();
                    }
                }

                img.onerror = function () {
                    reject(new Error(`Failed to load image: ${assetLocation}`));
                }

                img.src = assetLocation;        // <-- this triggers the load
            };
        });
    }

    getImage(imgAsset) {
        return this.imageMap.get(imgAsset);
    };
}


/**
 * ----------------------------- SOUNDS ---------------------------------
 */

export var SoundAsset = Object.freeze({
    // EXAMPLE: "example.wav"   (path relative to resources/sounds/)
});


export class SoundLoader {

    soundSubDir = "sounds/"

    decodedBufferMap = new Map();

    constructor(audioContext) {
        this.audioContext = audioContext;
    }

    async loadSounds() {

        let soundsTotal = Object.keys(SoundAsset).length;

        console.log(`Loading ${soundsTotal} sounds...`);

        for (const key in SoundAsset) {
            let asset = relativePath + this.soundSubDir + SoundAsset[key];
            // cache: "no-store" -- a plain conditional GET that gets back a 304
            // can hand fetch() a bodyless Response (empty arrayBuffer()), which
            // then makes decodeAudioData() fail/produce nothing. These are tiny
            // files loaded once at startup, so always pulling a fresh copy costs
            // nothing and sidesteps 304 revalidation entirely.
            let response = await fetch(asset, { cache: "no-store" });
            let buffer = await response.arrayBuffer();
            let decodedBuffer = await this.audioContext.decodeAudioData(buffer);
            this.decodedBufferMap.set(SoundAsset[key], decodedBuffer);
        };
    }

    getBuffer(soundAsset) {
        return this.decodedBufferMap.get(soundAsset);
    }

    getSound(soundAsset, isLoop) {
        let buffer = this.getBuffer(soundAsset);
        let source = this.audioContext.createBufferSource();
        source.buffer = buffer;
        source.connect(this.audioContext.destination);

        if (isLoop == true) {
            source.loop = true;
            source.loopStart = 0;
            source.loopEnd = buffer.length;
        }

        return source;
    };
}

// ------------------------------ FONTZ -----------------------------------

export var FontAsset = Object.freeze({
    PRIMARY: "micronian.ttf"
});

export class FontLoader {

    fontSubDir = "fonts/"

    fontMap = new Map();

    async loadFonts() {

        let fontsTotal = Object.keys(FontAsset).length;
        console.log(`Loading ${fontsTotal} fonts...`);

        for (const key in FontAsset) {
            let asset = relativePath + this.fontSubDir + FontAsset[key];
            // Same 304-with-empty-body hazard as SoundLoader above.
            let response = await fetch(asset, { cache: "no-store" });
            let buffer = await response.arrayBuffer();
            this.fontMap.set(FontAsset[key], buffer);
        };
    }

    getFont(fontName) {
        return this.fontMap.get(fontName);
    }

}