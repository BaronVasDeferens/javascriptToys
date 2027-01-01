export class Dice {

    constructor(pipsValue, colorPips, colorBackground) {
        this.pipsValue = pipsValue;
        this.colorPips = colorPips;
        this.colorBackground = colorBackground;
    }

    invertColors() {
        let temp = this.colorBackground;
        this.colorBackground = this.colorPips;
        this.colorPips = temp;
    }

    render(context, isVisible, x, y, size) {

        // draw background
        context.fillStyle = this.colorBackground;
        context.fillRect(x, y, size, size);

        // stroke the box heh heh heh
        context.strokeStyle = this.colorPips;
        context.strokeRect(x, y, size, size);

        if (!isVisible) {
            return
        }

        // Draw pips
        context.fillStyle = this.colorPips;

        // Center pip
        if (this.pipsValue == 1 || this.pipsValue == 3 || this.pipsValue == 5) {
            context.beginPath();
            context.ellipse(
                x + (size / 2),
                y + (size / 2),
                size / 10,
                size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();
        }

        if (this.pipsValue == 2 || this.pipsValue == 3 || this.pipsValue == 4 || this.pipsValue == 5 || this.pipsValue == 6) {
            // upper left
            context.beginPath();
            context.ellipse(
                x + (size / 6),
                y + (size / 6),
                size / 10,
                size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();

            // lower right
            context.beginPath();
            context.ellipse(
                x + (size / 1.25),
                y + (size / 1.25),
                size / 10,
                size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();
        }

        if (this.pipsValue == 4 || this.pipsValue == 5 || this.pipsValue == 6) {
            // lower left
            context.beginPath();
            context.ellipse(
                x + (size / 6),
                y + (size / 1.25),
                size / 10,
                size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();

            // upper right
            context.beginPath();
            context.ellipse(
                x + (size / 1.25),
                y + (size / 6),
                size / 10,
                size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();
        }

        if (this.pipsValue == 6) {
            // center left
            context.beginPath();
            context.ellipse(
                x + (size / 6),
                y + (size / 2),
                size / 10,
                size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();

            // center right
            context.beginPath();
            context.ellipse(
                x + (size / 1.25),
                y + (size / 2),
                size / 10,
                size / 10,
                2 * Math.PI,
                2 * Math.PI,
                false);
            context.fill();
        }
    }
}

export class DiceRow {

    dice = [];

    constructor(x, y, width, height, rowColorBackground, diceSize, diceColorPips, diceColorBackground, diceTotal, visibleWindow) {

        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.rowColorBackground = rowColorBackground;

        this.diceSize = diceSize;

        this.diceColorPips = diceColorPips;
        this.diceColorBackground = diceColorBackground;

        this.diceTotal = diceTotal;
        this.dieCurrent = 0;

        this.visibleWindow = visibleWindow;

        this.reset();
    }

    render(context) {

        context.fillStyle = this.rowColorBackground;
        context.fillRect(this.x, this.y, this.width, this.height);

        this.dice.forEach((dice, index) => {

            let position = this.computePositionForDieIndex(index);

            dice.render(
                context,
                position.isVisible,
                position.x,
                position.y,
                position.diceSize
            )
        });
    }

    computePositionForDieIndex(index) {

        let offsetX = + (this.diceSize / 2) * (1 + index);
        if (index == 0) {
            offsetX = this.diceSize / 2
        }

        return {
            x: (index * this.diceSize) + offsetX,
            y: this.y + (this.height / 4),
            diceSize: this.diceSize,
            isVisible: this.visibleWindow.includes(index)
        }
    }

    findDieAtClick(click) {

        let clickedDie = null;
        this.dice.forEach((die, index) => {

            let position = this.computePositionForDieIndex(index);

            if (
                click.offsetX >= position.x
                && click.offsetX <= (position.x + position.diceSize)
                && click.offsetY >= position.y
                && click.offsetY <= (position.y + position.diceSize)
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
                this.diceColorPips,
                this.diceColorBackground
            )
        );

        this.dice.forEach(die => {
            die.x -= this.diceSize;
        });
    }

    reset() {

        this.dice = [];

        for (let i = 0; i < this.diceTotal; i++) {
            this.dice.push(
                new Dice(
                    this.randomInRange(1, 6),
                    this.diceColorPips,
                    this.diceColorBackground
                )
            );
        }
    }

    randomInRange(min, max) {
        let range = Math.abs(max - min) + 1;
        return Math.floor(Math.random() * range) + min
    }

}

