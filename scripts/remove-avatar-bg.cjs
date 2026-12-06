// Quita el fondo crema (conectado a los bordes) del avatar y deja alfa suave en el contorno.
// Uso: node scripts/remove-avatar-bg.cjs <entrada> <salida>
// Ejemplo: node scripts/remove-avatar-bg.cjs src/assets/images/hero-avatar.webp src/assets/images/hero-avatar-cutout.webp
// Pensado para ilustraciones con fondo liso de color crema (ajusta `ref` y `T` si tu fondo es otro).
const sharp = require('sharp');
const [, , input, output] = process.argv;

(async () => {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, N = W * H;
  const ref = [241, 226, 212];
  const dist = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const r = data[i * 4] - ref[0], g = data[i * 4 + 1] - ref[1], b = data[i * 4 + 2] - ref[2];
    dist[i] = Math.sqrt(r * r + g * g + b * b);
  }
  const T = 48; // tolerancia del relleno
  const bg = new Uint8Array(N);
  const stack = [];
  const push = (i) => { if (!bg[i] && dist[i] < T) { bg[i] = 1; stack.push(i); } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (stack.length) {
    const i = stack.pop(), x = i % W, y = (i / W) | 0;
    if (x > 0) push(i - 1); if (x < W - 1) push(i + 1);
    if (y > 0) push(i - W); if (y < H - 1) push(i + W);
  }
  // Distancia (en px) al fondo, para el borde suavizado
  const near = new Uint8Array(N); // 1..3 = a k px del fondo
  let frontier = [];
  for (let i = 0; i < N; i++) if (bg[i]) frontier.push(i);
  for (let k = 1; k <= 3; k++) {
    const next = [];
    for (const i of frontier) {
      const x = i % W, y = (i / W) | 0;
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) {
        if (j >= 0 && !bg[j] && !near[j]) { near[j] = k; next.push(j); }
      }
    }
    frontier = next;
  }
  const T2 = 150;
  for (let i = 0; i < N; i++) {
    let a = 1;
    if (bg[i]) a = 0;
    else if (near[i]) a = Math.min(1, Math.max(0, (dist[i] - T) / (T2 - T)));
    if (a > 0 && a < 1) {
      // quitar el tinte crema del píxel semitransparente
      for (let c = 0; c < 3; c++) {
        const v = (data[i * 4 + c] - (1 - a) * ref[c]) / a;
        data[i * 4 + c] = Math.max(0, Math.min(255, Math.round(v)));
      }
    }
    data[i * 4 + 3] = Math.round(a * 255);
  }
  await sharp(data, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 90, alphaQuality: 100 }).toFile(output);
  console.log('ok', W, H);
})();
