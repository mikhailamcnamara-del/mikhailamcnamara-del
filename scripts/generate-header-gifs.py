"""Draw five tiny, original pixel-art animations for the Gitfolio README."""

from math import cos, pi, sin
from pathlib import Path

from PIL import Image, ImageDraw

OUTPUT = Path(__file__).resolve().parents[1] / "public" / "studio"
SIZE = 52
FRAMES = 32
CLEAR = "#00ff00"
INK = "#35223e"
LILAC = "#aa7faf"
IVORY = "#ffe1c9"
ROSE = "#db8fab"
GOLD = "#d9a269"
JADE = "#8bd2c5"


def glint(draw, x, y, radius, color):
    draw.polygon(
        [(x, y - radius), (x + 1, y - 1), (x + radius, y), (x + 1, y + 1),
         (x, y + radius), (x - 1, y + 1), (x - radius, y), (x - 1, y - 1)],
        fill=color,
    )


def shard(draw, phase):
    outline = [(25, 4), (36, 14), (32, 35), (23, 45), (16, 28), (15, 15)]
    draw.polygon(outline, fill="#624567", outline=INK, width=2)
    draw.polygon([(25, 6), (26, 17), (17, 24), (17, 15)], fill=LILAC)
    draw.polygon([(26, 17), (34, 15), (30, 34), (23, 42)], fill="#906aab")
    draw.polygon([(26, 17), (22, 35), (17, 25)], fill="#e2bfd9")
    draw.line([(25, 7), (26, 17), (18, 24)], fill=IVORY, width=1)
    x = int(28 + 3 * sin(phase))
    y = int(23 + 5 * cos(phase))
    glint(draw, x, y, 2, IVORY)


def orb(draw, phase):
    draw.ellipse((10, 7, 40, 37), fill="#72536e", outline=INK, width=2)
    draw.ellipse((12, 9, 38, 34), fill="#a681a4")
    draw.ellipse((14, 10, 36, 28), fill="#cfacc4")
    draw.arc((14, 10, 37, 33), 167, 271, fill=IVORY, width=2)
    draw.arc((14, 11, 38, 33), 6, 111, fill="#e5a7b6", width=1)
    draw.polygon([(16, 33), (23, 38), (31, 37), (37, 33), (31, 40),
                  (29, 44), (22, 44), (20, 39)], fill=INK)
    draw.line([(16, 33), (23, 38), (31, 37), (37, 33)], fill=GOLD, width=1)
    glint(draw, 22 + round(5 * sin(phase)), 18, 3, IVORY)


def starship(draw, phase):
    outline = [(4, 31), (11, 24), (20, 23), (27, 17), (39, 13), (46, 14),
               (44, 19), (35, 27), (28, 32), (19, 36), (10, 36), (7, 40)]
    draw.polygon(outline, fill="#80616b", outline=INK, width=2)
    draw.line([(10, 32), (18, 27), (23, 27), (29, 22), (39, 16), (44, 15)],
              fill="#e2af7b", width=2)
    draw.line([(16, 34), (25, 31), (33, 25), (39, 22)], fill="#b78882", width=1)
    draw.line([(20, 25), (26, 20), (35, 17)], fill="#b78882", width=1)
    draw.ellipse((25, 22, 29, 25), fill=JADE)
    plume = round(3 + 2 * sin(phase))
    draw.line([(8, 33), (8 - plume, 34)], fill=JADE, width=1)
    draw.point((3, 36), fill=IVORY)


def antlers(draw, phase):
    for x, side in [(18, -1), (34, 1)]:
        draw.line([(x, 25), (x + 4 * side, 19), (x + 5 * side, 12),
                   (x + 2 * side, 5)], fill=INK, width=3)
        draw.line([(x, 25), (x + 4 * side, 19), (x + 5 * side, 12),
                   (x + 2 * side, 5)], fill="#c89880", width=1)
        draw.line([(x + 4 * side, 18), (x + 9 * side, 13),
                   (x + 10 * side, 8)], fill="#b0858d", width=2)
    draw.polygon([(17, 21), (24, 18), (32, 19), (37, 24), (34, 33),
                  (29, 36), (29, 43), (24, 45), (21, 39), (19, 34), (15, 28)],
                 fill="#e6c4ab", outline=INK, width=2)
    draw.line([(26, 25), (25, 34), (26, 40)], fill="#ab7c80", width=2)
    draw.ellipse((18, 24, 23, 29), fill=INK)
    draw.ellipse((29, 24, 34, 29), fill=INK)
    draw.point((20, 26), fill=ROSE)
    draw.point((32, 26), fill=ROSE)
    draw.polygon([(34, 34), (38, 37), (43, 35), (39, 40), (32, 41)], fill="#547c6c")
    draw.ellipse((35, 33, 42, 39), fill="#a64c6e", outline=INK)
    glint(draw, 38, 35, 1 + round((1 + cos(phase)) / 2), ROSE)


def scarlet_eye(draw, phase):
    draw.arc((9, 7, 43, 43), 44, 313, fill="#b78882", width=1)
    for x, y in [(15, 37), (20, 41), (25, 43), (30, 42), (35, 39)]:
        draw.ellipse((x - 1, y - 2, x + 1, y + 2), outline=GOLD)
    draw.polygon([(7, 26), (15, 19), (24, 16), (33, 18), (44, 25),
                  (34, 31), (25, 34), (15, 31)], fill=IVORY, outline=INK, width=2)
    draw.ellipse((19, 18, 32, 32), fill="#9a2a48", outline=INK)
    draw.ellipse((23, 20, 30, 30), fill="#dd5b7c")
    pupil = 1 + round((1 + cos(phase)) / 2)
    draw.ellipse((26 - pupil, 22, 26 + pupil, 29), fill=INK)
    draw.point((23, 22), fill=IVORY)


def export(name, motif, offset):
    frames = []
    for i in range(FRAMES):
        phase = 2 * pi * (i / FRAMES + offset)
        sprite = Image.new("RGB", (SIZE, SIZE), CLEAR)
        draw = ImageDraw.Draw(sprite)
        motif(draw, phase)
        glint(draw, 43, 9, 2 + round(1 + sin(phase)), LILAC)
        draw.point((9, 13), fill=ROSE)
        frame = Image.new("RGB", (SIZE, SIZE), CLEAR)
        frame.paste(sprite, (0, round(2 * sin(phase))))
        frames.append(frame)

    # A shared palette keeps transparency and colors stable across frames.
    swatches = sorted({pixel for frame in frames for _, pixel in frame.getcolors()})
    key = (0, 255, 0)
    swatches.remove(key)
    swatches.insert(0, key)
    palette = Image.new("P", (1, 1))
    palette.putpalette([channel for swatch in swatches for channel in swatch] + [0] * (768 - len(swatches) * 3))
    indexed = [frame.quantize(palette=palette, dither=Image.Dither.NONE) for frame in frames]
    indexed[0].save(
        OUTPUT / f"{name}.gif", save_all=True, append_images=indexed[1:],
        loop=0, duration=130, transparency=0, disposal=2, optimize=False,
    )
    indexed[0].info["transparency"] = 0
    indexed[0].convert("RGBA").save(OUTPUT / f"{name}-still.webp", lossless=True)


if __name__ == "__main__":
    for name, motif, offset in [
        ("violet-shard", shard, 0.1),
        ("glass-orb", orb, 0.3),
        ("amber-starship", starship, 0.5),
        ("thorn-skull", antlers, 0.7),
        ("scarlet-eye", scarlet_eye, 0.9),
    ]:
        export(name, motif, offset)
