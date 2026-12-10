let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let drawing = false;
let tool = "pen";
let startX, startY;

function setTool(selectedTool) {
    tool = selectedTool;
}

canvas.addEventListener("mousedown", function(e) {
    drawing = true;
    startX = e.offsetX;
    startY = e.offsetY;

    ctx.beginPath();
    ctx.moveTo(startX, startY);
});

canvas.addEventListener("mousemove", function(e) {
    if (!drawing) return;

    let x = e.offsetX;
    let y = e.offsetY;

    ctx.strokeStyle = tool === "eraser" ? "white" :
        document.getElementById("color").value;

    ctx.lineWidth = tool === "eraser" ? 20 :
        document.getElementById("size").value;

    if (tool === "pen" || tool === "eraser") {
        ctx.lineTo(x, y);
        ctx.stroke();
    }
});

canvas.addEventListener("mouseup", function(e) {
    if (!drawing) return;

    drawing = false;

    let x = e.offsetX;
    let y = e.offsetY;

    ctx.strokeStyle = document.getElementById("color").value;
    ctx.lineWidth = document.getElementById("size").value;

    if (tool === "line") {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(x, y);
        ctx.stroke();
    }

    if (tool === "rectangle") {
        ctx.strokeRect(startX, startY, x - startX, y - startY);
    }

    if (tool === "circle") {
        let radius = Math.sqrt(
            (x - startX) ** 2 + (y - startY) ** 2
        );

        ctx.beginPath();
        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }
});

canvas.addEventListener("mouseleave", function() {
    drawing = false;
});

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}