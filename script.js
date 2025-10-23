const canvas = document.getElementById("gameCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let basketX = 160, basketY = 450;
  const basketWidth = 80, basketHeight = 20;
  let gifts = [];
  let score = 0;

  document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" && basketX > 0) basketX -= 20;
    if (e.key === "ArrowRight" && basketX < canvas.width - basketWidth) basketX += 20;
  });

  function drawBasket() {
    ctx.fillStyle = "#d63384";
    ctx.fillRect(basketX, basketY, basketWidth, basketHeight);
  }

  function drawGift(g) {
    ctx.fillStyle = "#ffb703";
    ctx.fillRect(g.x, g.y, 20, 20);
  }

  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBasket();

    if (Math.random() < 0.02) {
      gifts.push({ x: Math.random() * 380, y: 0 });
    }

    gifts.forEach((g, i) => {
      g.y += 4;
      drawGift(g);
      if (g.y + 20 > basketY && g.x > basketX && g.x < basketX + basketWidth) {
        gifts.splice(i, 1);
        score++;
      }
      if (g.y > canvas.height) gifts.splice(i, 1);
    });

    ctx.fillStyle = "#444";
    ctx.font = "18px Poppins";
    ctx.fillText("Score: " + score, 10, 20);

    requestAnimationFrame(update);
  }
  update();
}
