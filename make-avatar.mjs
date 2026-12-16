import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire('C:\\Users\\Администратор\\ielts-cartoon\\package.json');
const { createCanvas } = require('@napi-rs/canvas');

const W = 1024, H = 1024;
const canvas = createCanvas(W, H);
const ctx = canvas.getContext('2d');

function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

// 1. Studio dark radial backdrop with realistic soft spotlight
const bg = ctx.createRadialGradient(W * 0.48, H * 0.42, 60, W * 0.5, H * 0.5, W * 0.72);
bg.addColorStop(0, '#262A34');
bg.addColorStop(0.55, '#13161C');
bg.addColorStop(1, '#08090C');
ctx.fillStyle = bg;
ctx.fillRect(0, 0, W, H);

// Subtle studio ambient red & blue-green bounce lights
const glowRed = ctx.createRadialGradient(W * 0.42, H * 0.48, 20, W * 0.42, H * 0.48, 360);
glowRed.addColorStop(0, 'rgba(255, 24, 24, 0.28)');
glowRed.addColorStop(1, 'rgba(255, 24, 24, 0)');
ctx.fillStyle = glowRed;
ctx.fillRect(0, 0, W, H);

const glowGreen = ctx.createRadialGradient(W * 0.68, H * 0.60, 15, W * 0.68, H * 0.60, 290);
glowGreen.addColorStop(0, 'rgba(0, 214, 143, 0.25)');
glowGreen.addColorStop(1, 'rgba(0, 214, 143, 0)');
ctx.fillStyle = glowGreen;
ctx.fillRect(0, 0, W, H);

// Subtle studio glass floor reflection line
const floorGrad = ctx.createLinearGradient(0, H * 0.68, 0, H);
floorGrad.addColorStop(0, 'rgba(255,255,255,0.035)');
floorGrad.addColorStop(0.15, 'rgba(255,255,255,0.01)');
floorGrad.addColorStop(1, 'rgba(0,0,0,0.45)');
ctx.fillStyle = floorGrad;
ctx.fillRect(0, H * 0.70, W, H * 0.30);

// =========================================================================
// 2. 3D GLOSSY YOUTUBE PLAY BADGE (left-center, well inside circular safe zone)
// =========================================================================
const ytW = 540, ytH = 382, ytR = 96;
const ytX = 165, ytY = 290;

// Soft ground contact shadow
ctx.save();
ctx.fillStyle = 'rgba(0,0,0,0.62)';
ctx.filter = 'blur(28px)';
roundRect(ctx, ytX + 12, ytY + 42, ytW, ytH, ytR);
ctx.fill();
ctx.restore();

// 3D extruded underside thickness
ctx.save();
const extrudeGrad = ctx.createLinearGradient(ytX, ytY, ytX, ytY + ytH + 18);
extrudeGrad.addColorStop(0, '#9E0000');
extrudeGrad.addColorStop(1, '#4C0000');
ctx.fillStyle = extrudeGrad;
roundRect(ctx, ytX, ytY + 14, ytW, ytH, ytR);
ctx.fill();
ctx.restore();

// Main glossy YouTube crimson body
ctx.save();
const ytGrad = ctx.createLinearGradient(ytX, ytY, ytX + ytW * 0.2, ytY + ytH);
ytGrad.addColorStop(0, '#FF3B3B');
ytGrad.addColorStop(0.28, '#FF0000');
ytGrad.addColorStop(0.75, '#D90000');
ytGrad.addColorStop(1, '#990000');
ctx.fillStyle = ytGrad;
roundRect(ctx, ytX, ytY, ytW, ytH, ytR);
ctx.fill();

// Clip inside YouTube badge for realistic glass specular reflection & rim
ctx.clip();

// Top studio softbox specular sheen
const specGrad = ctx.createLinearGradient(ytX, ytY, ytX, ytY + ytH * 0.52);
specGrad.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
specGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.08)');
specGrad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
ctx.fillStyle = specGrad;
ctx.beginPath();
ctx.ellipse(ytX + ytW * 0.48, ytY + ytH * 0.08, ytW * 0.58, ytH * 0.44, 0, 0, Math.PI * 2);
ctx.fill();

// Inner subtle top bevel stroke
ctx.strokeStyle = 'rgba(255, 200, 200, 0.45)';
ctx.lineWidth = 6;
roundRect(ctx, ytX + 3, ytY + 3, ytW - 6, ytH - 6, ytR - 2);
ctx.stroke();
ctx.restore();

// Raised 3D White Play Triangle inside YouTube badge
ctx.save();
const cx = ytX + ytW * 0.51;
const cy = ytY + ytH * 0.50;
const triSize = 88;
const p1 = [cx - triSize * 0.62, cy - triSize * 0.85];
const p2 = [cx - triSize * 0.62, cy + triSize * 0.85];
const p3 = [cx + triSize * 0.96, cy];

// Shadow behind play triangle
ctx.shadowColor = 'rgba(90, 0, 0, 0.65)';
ctx.shadowBlur = 18;
ctx.shadowOffsetX = 0;
ctx.shadowOffsetY = 10;

const playGrad = ctx.createLinearGradient(cx, p1[1], cx, p2[1]);
playGrad.addColorStop(0, '#FFFFFF');
playGrad.addColorStop(0.75, '#F2F4F8');
playGrad.addColorStop(1, '#DCE2EC');
ctx.fillStyle = playGrad;
ctx.beginPath();
ctx.moveTo(p1[0], p1[1]);
ctx.lineTo(p2[0], p2[1]);
ctx.lineTo(p3[0], p3[1]);
ctx.closePath();
ctx.fill();
ctx.restore();

// =========================================================================
// 3. 3D GLOSSY DOWNLOAD BADGE (paired right-bottom, overlapping cleanly)
// =========================================================================
const dlX = 720, dlY = 605, dlR = 148;

// Cast shadow onto YouTube badge and backdrop
ctx.save();
ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
ctx.filter = 'blur(24px)';
ctx.beginPath();
ctx.arc(dlX + 4, dlY + 26, dlR + 4, 0, Math.PI * 2);
ctx.fill();
ctx.restore();

// 3D metallic outer ring bevel
ctx.save();
const ringGrad = ctx.createLinearGradient(dlX - dlR, dlY - dlR, dlX + dlR, dlY + dlR);
ringGrad.addColorStop(0, '#E8FFF6');
ringGrad.addColorStop(0.35, '#00E699');
ringGrad.addColorStop(0.7, '#009E68');
ringGrad.addColorStop(1, '#004D33');
ctx.fillStyle = ringGrad;
ctx.beginPath();
ctx.arc(dlX, dlY + 7, dlR, 0, Math.PI * 2);
ctx.fill();
ctx.restore();

// Main glossy emerald-teal 3D disc
ctx.save();
const discGrad = ctx.createLinearGradient(dlX - dlR * 0.3, dlY - dlR, dlX + dlR * 0.3, dlY + dlR);
discGrad.addColorStop(0, '#3DFFB5');
discGrad.addColorStop(0.3, '#00D98B');
discGrad.addColorStop(0.78, '#00A368');
discGrad.addColorStop(1, '#006E46');
ctx.fillStyle = discGrad;
ctx.beginPath();
ctx.arc(dlX, dlY, dlR - 4, 0, Math.PI * 2);
ctx.fill();
ctx.clip();

// Glossy curved specular highlight on top half of download disc
const dlSpec = ctx.createLinearGradient(dlX, dlY - dlR, dlX, dlY + dlR * 0.1);
dlSpec.addColorStop(0, 'rgba(255,255,255,0.52)');
dlSpec.addColorStop(0.6, 'rgba(255,255,255,0.10)');
dlSpec.addColorStop(1, 'rgba(255,255,255,0)');
ctx.fillStyle = dlSpec;
ctx.beginPath();
ctx.ellipse(dlX, dlY - dlR * 0.56, dlR * 0.82, dlR * 0.52, 0, 0, Math.PI * 2);
ctx.fill();
ctx.restore();

// Crisp white 3D Download Arrow + Tray Icon
ctx.save();
ctx.shadowColor = 'rgba(0, 60, 38, 0.55)';
ctx.shadowBlur = 12;
ctx.shadowOffsetY = 6;
ctx.fillStyle = '#FFFFFF';
ctx.strokeStyle = '#FFFFFF';
ctx.lineCap = 'round';
ctx.lineJoin = 'round';

// Arrow shaft
roundRect(ctx, dlX - 18, dlY - 76, 36, 84, 14);
ctx.fill();

// Arrow head
ctx.beginPath();
ctx.moveTo(dlX - 56, dlY - 8);
ctx.lineTo(dlX + 56, dlY - 8);
ctx.lineTo(dlX, dlY + 52);
ctx.closePath();
ctx.fill();

// Bottom tray bar
ctx.lineWidth = 22;
ctx.beginPath();
ctx.moveTo(dlX - 66, dlY + 42);
ctx.lineTo(dlX - 66, dlY + 72);
ctx.quadraticCurveTo(dlX - 66, dlY + 84, dlX - 54, dlY + 84);
ctx.lineTo(dlX + 54, dlY + 84);
ctx.quadraticCurveTo(dlX + 66, dlY + 84, dlX + 66, dlY + 72);
ctx.lineTo(dlX + 66, dlY + 42);
ctx.stroke();
ctx.restore();

const outPath = 'C:\\Users\\Администратор\\yt-tg-bot\\bot_avatar.png';
fs.writeFileSync(outPath, canvas.toBuffer('image/png'));
console.log('[OK] Saved avatar:', outPath, (fs.statSync(outPath).size / 1024).toFixed(1), 'KB');
