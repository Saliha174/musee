function dessin() {
  const canvas = document.querySelector("canvas");
  const ctx = canvas.getContext("2d");
}
ctx.fillStyle = "gray";
ctx.fillRect(10, 10, 50, 30);

ctx.fillStyle = "pink";
ctx.fillRect(150, 10, 50, 30);

ctx.fillStyle = "red";
ctx.fillRect(150, 90, 50, 30);

ctx.fillStyle = "purple";
ctx.fillRect(10, 90, 50, 30);

ctx.beginPath();
ctx.arc(30, 75, 5, 0, Math.PI * 2);
ctx.stroke();
ctx.fillStyle = "white";
ctx.fill();
