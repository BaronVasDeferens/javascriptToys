export class PortraitPanel {

    constructor(id, x, y, color, size) {
        this.id = id;
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = size;
    }

    render(context) {
        context.fillStyle = this.color;
        context.fillRect(this.x, this.y, this.size, this.size);
        context.strokeStyle = "#000000";
        context.strokeText(this.id, this.x + (this.size / 2), this.y + (this.size / 2));
    }

    containsClick(click) {
        return false;
    }

}