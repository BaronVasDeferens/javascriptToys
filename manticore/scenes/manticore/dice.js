export class Dice {

    x = 0;
    y = 0;
    size = 50;
    pips = 1;
    color = "#00FF00";

    constructor(x, y, size, pips) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.pips = pips;
    }

    render(context) {

        context.fillStyle = this.color;
        context.fillRect(this.x, this.y, this.size, this.size);

        // Draw pips
        context.fillStyle = "#000000";

        // Center pip
        if (this.pips == 1 || this.pips == 3 || this.pips == 5) {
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

        if (this.pips == 2 || this.pips == 3 || this.pips == 4 || this.pips == 5 || this.pips == 6) {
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

        if (this.pips == 4 || this.pips == 5 || this.pips == 6) {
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

        if (this.pips == 6) {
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

        // strok the box
        context.fillStyle = "#000000";
        context.strokeRect(this.x, this.y, this.size, this.size);



    }


}