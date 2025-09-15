const funcoes = {
  1: (x) => 2 * x + 3,
  2: (x) => x * x,
  3: (x) => Math.abs(x),
  4: (x) => Math.pow(2, x),
  5: (x) => Math.log(x),
  6: (x) => Math.sin(x),
  7: (x) => Math.cos(x),
  8: (x) => Math.tan(x),
  9: (x) => Math.sqrt(x),
  10: () => 5,
  11: (x) => x,
  12: (x) => -x,
  13: (x) => x * x,
  14: (x) => x * x * x,
  15: (x) => Math.pow(2 * x + 1, 2),
  16: (x) => x * x,
  17: (x) => 2 * x + 1,
  18: (x) => x + 1,
};

function getScale(id) {
  if ([4, 5, 8].includes(id)) return 10;
  return 20;
}

function desenharFuncao(id) {
  const canvas = document.getElementById(`f${id}-canvas`);
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#000";
  ctx.beginPath();
  ctx.moveTo(0, canvas.height / 2);
  ctx.lineTo(canvas.width, canvas.height / 2);
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.stroke();

  const xInputRaw = document.getElementById(`f${id}-input`).value;
  const xInput = parseFloat(xInputRaw);
  const f = funcoes[id];
  const scale = getScale(id);

  let invalidInput = false;
  if (isNaN(xInput)) {
    invalidInput = true;
  } else if (id === 5 && xInput <= 0) {
    invalidInput = true;
  } else if (id === 9 && xInput < 0) {
    invalidInput = true;
  }

  ctx.strokeStyle = "red";
  ctx.beginPath();

  for (let i = -canvas.width / 2; i <= canvas.width / 2; i++) {
    const xi = i / scale;
    let y;
    try {
      y = f(xi);

      if (id === 8) {
        if (y > 10) y = 10;
        if (y < -10) y = -10;
      }

      if (id === 5 && xi <= 0) continue;
      if (id === 9 && xi < 0) continue;
    } catch (e) {
      continue;
    }

    const px = canvas.width / 2 + i;
    const py = canvas.height / 2 - y * scale;

    if (i === -canvas.width / 2) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.stroke();

  let yInput;
  if (!invalidInput) {
    try {
      yInput = f(xInput);
      if (id === 8) {
        if (yInput > 10) yInput = 10;
        if (yInput < -10) yInput = -10;
      }
    } catch {
      invalidInput = true;
    }
  }

  document.getElementById(`f${id}-result`).innerText = invalidInput
    ? `Entrada inválida para esta função`
    : `f(${xInput}) = ${yInput.toFixed(2)}`;

  if (!invalidInput) {
    ctx.fillStyle = "blue";
    ctx.beginPath();
    ctx.arc(
      canvas.width / 2 + xInput * scale,
      canvas.height / 2 - yInput * scale,
      4,
      0,
      2 * Math.PI
    );
    ctx.fill();
  }
}
