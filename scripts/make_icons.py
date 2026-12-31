"""Renders Guitarra's placeholder icon set (warm gradient + guitar-pick mark).

Adapted from kunalbatra01072000/musica@fc570b2:scripts/make_icons.py (MIT).
Run: python scripts/make_icons.py  (needs Pillow)
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent / "assets"
SS = 4  # supersampling factor for smooth edges

STOPS = [(0.0, (92, 38, 14)), (0.55, (217, 119, 43)), (1.0, (255, 196, 102))]


def lerp(a, b, t):
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def gradient(size):
    img = Image.new("RGB", (size, size))
    px = img.load()
    for y in range(size):
        for x in range(size):
            t = x / size * 0.45 + y / size * 0.55
            for (t0, c0), (t1, c1) in zip(STOPS, STOPS[1:]):
                if t <= t1:
                    px[x, y] = lerp(c0, c1, (t - t0) / (t1 - t0))
                    break
    return img


def pick(size, scale, color=(255, 255, 255, 255), shadow=True):
    """A guitar pick with three strings through it, centered; `scale` = mark height / canvas."""
    big = size * SS
    layer = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    h = big * scale
    w = h * 0.86
    cx, top = big / 2, (big - h) / 2
    # Pick outline: a rounded top (two circles + rectangle) narrowing to a rounded point.
    r = w * 0.3
    d.ellipse([cx - w / 2, top, cx - w / 2 + 2 * r, top + 2 * r], fill=color)
    d.ellipse([cx + w / 2 - 2 * r, top, cx + w / 2, top + 2 * r], fill=color)
    d.rectangle([cx - w / 2 + r, top, cx + w / 2 - r, top + 2 * r], fill=color)
    d.polygon(
        [(cx - w / 2, top + r), (cx + w / 2, top + r), (cx + h * 0.06, top + h * 0.95), (cx - h * 0.06, top + h * 0.95)],
        fill=color,
    )
    d.ellipse([cx - h * 0.08, top + h * 0.86, cx + h * 0.08, top + h], fill=color)
    # Strings cut out of the pick.
    clear = (0, 0, 0, 0)
    sw = h * 0.035
    for k in (-1, 0, 1):
        x = cx + k * w * 0.2
        d.rectangle([x - sw / 2, top + h * 0.12, x + sw / 2, top + h * 0.62], fill=clear)
    layer = layer.resize((size, size), Image.LANCZOS)
    if not shadow:
        return layer
    sh = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    sh.putalpha(layer.getchannel("A").point(lambda a: int(a * 0.28)))
    sh = sh.filter(ImageFilter.GaussianBlur(size * 0.02))
    out = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    out.alpha_composite(sh, (0, round(size * 0.012)))
    out.alpha_composite(layer)
    return out


def main():
    ROOT.mkdir(exist_ok=True)
    bg = gradient(1024)
    icon = bg.convert("RGBA")
    icon.alpha_composite(pick(1024, 0.52))
    icon.convert("RGB").save(ROOT / "icon.png")

    bg.save(ROOT / "android-icon-background.png")
    pick(1024, 0.38).save(ROOT / "android-icon-foreground.png")
    pick(1024, 0.38, shadow=False).save(ROOT / "android-icon-monochrome.png")

    tile = gradient(512).convert("RGBA")
    tile.alpha_composite(pick(512, 0.52))
    mask = Image.new("L", (512 * SS, 512 * SS), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, 512 * SS, 512 * SS], radius=512 * SS * 0.225, fill=255)
    tile.putalpha(mask.resize((512, 512), Image.LANCZOS))
    tile.save(ROOT / "splash-icon.png")

    icon.convert("RGB").resize((48, 48), Image.LANCZOS).save(ROOT / "favicon.png")
    print("icons written to", ROOT)


if __name__ == "__main__":
    main()
