import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const width = 920;
const height = 176;
const frameCount = 35;
const delay = 12; // GIF frame delays are in hundredths of a second.
const paper = "#f4eae1";
const ink = "#211d1d";
const output = fileURLToPath(new URL("../public/studio/", import.meta.url));

function contour(cx, cy, rx, ry, bend) {
  const points = Array.from({ length: 96 }, (_, index) => {
    const angle = index * Math.PI / 48;
    const radius = 1 + .16 * Math.sin(3 * angle + bend)
      + .095 * Math.cos(2 * angle - bend) + .038 * Math.sin(5 * angle + .4);
    const x = cx + radius * rx * Math.cos(angle) + 16 * Math.sin(angle);
    const y = cy + radius * ry * Math.sin(angle);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

function draw(frame) {
  const phase = frame / (frameCount - 1) * 2 * Math.PI;
  const wave = Math.sin(phase);
  const swell = 1 - Math.cos(phase);
  const darkForm = contour(174 + 17 * wave, 108, 221, 119, .66 + wave * .38);
  const pinkForm = contour(740 - 14 * wave, 111, 218, 140, -.93 + wave * .23);
  const redForm = contour(797, 152 - 7 * wave, 167, 120, .52 - wave * .34);

  // The ridges slide across their silhouettes while the outer forms breathe.
  const ridges = Array.from({ length: 21 }, (_, i) => {
    const radiusX = 35 + 11 * i;
    const radiusY = 23 + 5.2 * i;
    const path = contour(214 + 22 * wave - i * 2.8, 89 + 5 * swell, radiusX, radiusY, .92 + .42 * wave - i * .026);
    const color = i % 4 === 0 ? "#bc9481" : "#6e6462";
    const opacity = i % 4 === 0 ? .85 : .78;
    return `<path d="${path}" fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="1.4"/>`;
  }).join("");

  const inkLines = Array.from({ length: 15 }, (_, i) => {
    const y = 149 + i * 6;
    const slope = 20 * wave - i * 2.5;
    const x = 609 + 10 * swell + i * 3;
    return `<path d="M438 ${y} C${x - 90} ${y - 88 - slope},${x - 60} ${y - 133},${x} ${y - 67} S${x + 130} ${y + 24},902 ${y - 37}" fill="none" stroke="#772e2a" stroke-opacity=".66" stroke-width="1.45"/>`;
  }).join("");

  const discX = 736 + 22 * wave;
  const discY = 65 - 7 * swell;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <clipPath id="dark"><path d="${darkForm}"/></clipPath>
    <clipPath id="pink"><path d="${pinkForm}"/></clipPath>
  </defs>
  <rect width="${width}" height="${height}" fill="${paper}"/>
  <path d="${contour(476 + 19 * wave, 135 - swell * 8, 158, 39, 1.9 - wave * .24)}" fill="#d9a892" transform="rotate(-22 476 135)"/>
  <path d="${contour(458, 167 + wave * 6, 148, 23, 2.2 + wave * .25)}" fill="#b75947" transform="rotate(-24 458 167)"/>
  <path d="${darkForm}" fill="${ink}"/>
  <g clip-path="url(#dark)">
    <path d="${contour(110 + 11 * wave, 167, 173, 87, .1 + wave * .55)}" fill="#302928"/>
    ${ridges}
  </g>
  <path d="${pinkForm}" fill="#ed8b73"/>
  <g clip-path="url(#pink)">
    <path d="${redForm}" fill="#d44d52"/>
    <path d="${contour(879 - wave * 12, 38, 66, 157, 2.2 + wave * .55)}" fill="#ed5979"/>
    ${inkLines}
    <circle cx="${discX}" cy="${discY}" r="54" fill="#e7a486"/>
    <circle cx="${discX}" cy="${discY}" r="45" fill="${ink}"/>
    <circle cx="${discX + 2}" cy="${discY - 3}" r="48" fill="none" stroke="#8b443b" stroke-width="1.2"/>
  </g>
</svg>`;
}

const scratch = mkdtempSync(join(tmpdir(), "gitfolio-art-motion-"));
try {
  const frameNumbers = Array.from({ length: frameCount }, (_, frame) => String(frame).padStart(2, "0"));
  frameNumbers.forEach((number, frame) => writeFileSync(join(scratch, `frame-${number}.svg`), draw(frame)));

  execFileSync("ffmpeg", [
    "-loglevel", "error", "-c:v", "librsvg", "-start_number", "0", "-i", join(scratch, "frame-%02d.svg"),
    "-start_number", "0", join(scratch, "render-%02d.png"),
  ]);
  const frames = frameNumbers.map(number => join(scratch, `render-${number}.png`));

  const reel = join(scratch, "gallery-motion.gif");
  const still = join(scratch, "gallery-motion-still.webp");
  execFileSync("magick", ["-delay", String(delay), ...frames, "-strip", "+dither", "-colors", "96", "-layers", "Optimize", "-loop", "1", reel]);
  execFileSync("magick", [frames[0], "-strip", "-quality", "94", still]);

  copyFileSync(reel, join(output, "gallery-motion.gif"));
  copyFileSync(still, join(output, "gallery-motion-still.webp"));
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
