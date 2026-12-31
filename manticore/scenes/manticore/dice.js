export class Dice {

    constructor(x, y, size, pipsValue, colorPips, colorBackground) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.pipsValue = pipsValue;
        this.colorPips = colorPips;
        this.colorBackground = colorBackground;
    }

    invertColors() {
        let temp = this.colorBackground;
        this.colorBackground = this.colorPips;
        this.colorPips = temp;
    }

    render(context) {

        // draw background
        context.fillStyle = this.colorBackground;
        context.fillRect(this.x, this.y, this.size, this.size);

        // stroke the box kekeke
        context.strokeStyle = this.colorPips;
        context.strokeRect(this.x, this.y, this.size, this.size);

        // Draw pips
        context.fillStyle = this.colorPips;

        // Center pip
        if (this.pipsValue == 1 || this.pipsValue == 3 || this.pipsValue == 5) {
            context.beginPath();
            context.ellipse(
                this.x + (this.size / 2),
                this.y + (this.size / 2),
                this.size / 10,
                this.size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();
        }

        if (this.pipsValue == 2 || this.pipsValue == 3 || this.pipsValue == 4 || this.pipsValue == 5 || this.pipsValue == 6) {
            // upper left
            context.beginPath();
            context.ellipse(
                this.x + (this.size / 6),
                this.y + (this.size / 6),
                this.size / 10,
                this.size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();

            // lower right
            context.beginPath();
            context.ellipse(
                this.x + (this.size / 1.25),
                this.y + (this.size / 1.25),
                this.size / 10,
                this.size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();
        }

        if (this.pipsValue == 4 || this.pipsValue == 5 || this.pipsValue == 6) {
            // lower left
            context.beginPath();
            context.ellipse(
                this.x + (this.size / 6),
                this.y + (this.size / 1.25),
                this.size / 10,
                this.size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();

            // upper right
            context.beginPath();
            context.ellipse(
                this.x + (this.size / 1.25),
                this.y + (this.size / 6),
                this.size / 10,
                this.size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();
        }

        if (this.pipsValue == 6) {
            // center left
            context.beginPath();
            context.ellipse(
                this.x + (this.size / 6),
                this.y + (this.size / 2),
                this.size / 10,
                this.size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();

            // center right
            context.beginPath();
            context.ellipse(
                this.x + (this.size / 1.25),
                this.y + (this.size / 2),
                this.size / 10,
                this.size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();
        }
    }
}

export class DiceRow {

    dice = [];

    constructor(x, y, diceSize, colorPips, colorBackground, isFinite, isRandom, diceInitialValue, diceNumQuantity, diceNumVisible) {
        this.x = x;
        this.y = y;
        this.diceSize = diceSize;

        this.colorPips = colorPips;
        this.colorBackground = colorBackground;

        this.isFinite = isFinite;
        this.isRandom = isRandom;
        this.diceInitialValue = diceInitialValue;
        this.diceNumQuantity = diceNumQuantity;
        this.diceNumVisible = diceNumVisible;
    }

    render(context) {

        this.dice.forEach(dice => {
            dice.render(context)
        });

        // hightlight the head die
        let headDie = this.dice[0];
        context.strokeStyle = "#FFFFFF";
        context.strokeRect(headDie.x, headDie.y, headDie.size, headDie.size);
    }

    findAtClick(click) {

        let clickedDie = null;
        this.dice.forEach(die => {
            if (
                click.offsetX >= die.x
                && click.offsetX <= (die.x + die.size)
                && click.offsetY >= die.y
                && click.offsetY <= (die.y + die.size)
            ) {
                clickedDie = die;
            }
        });

        return clickedDie;
    }

    invertColors(die) {
        die.invertColors();
    }

    shiftDown() {
        this.dice.shift();
        this.dice.push(
            new Dice(
                this.diceNumQuantity * this.diceSize,
                0,
                this.diceSize,
                this.randomInRange(1, 6),
                this.colorPips,
                this.colorBackground
            )
        );

        this.dice.forEach(die => {
            die.x -= this.diceSize;
        });
    }

    reset() {

        this.dice = [];

        for (let i = 0; i < this.diceNumQuantity; i++) {
            this.dice.push(
                new Dice(
                    i * this.diceSize,
                    this.y,
                    this.diceSize,
                    this.randomInRange(1, 6),
                    this.colorPips,
                    this.colorBackground
                )
            );
        }
    }

    randomInRange(min, max) {
        let range = Math.abs(max - min) + 1;
        return Math.floor(Math.random() * range) + min
    }

}

