#!/usr/bin/env python3
"""Builds Crops Care store graphics from the app's own assets and web screenshots."""
from pathlib import Path
from shutil import copy2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
STORE = ROOT / "store"
RAW = STORE / "screenshots" / "raw"
ICON = ROOT / "assets" / "icon.png"
FIELD = ROOT / "src" / "assets" / "images" / "Cropsfield.jpg"

FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FONT_REGULAR = "/System/Library/Fonts/Supplemental/Arial.ttf"

DARK = (6, 48, 39)
GREEN = (13, 83, 57)
LIME = (214, 242, 125)
WHITE = (255, 255, 255)
SOFT = (222, 238, 226)


def font(path, size):
    return ImageFont.truetype(path, size)


def cover(im, width, height):
    return ImageOps.fit(im.convert("RGB"), (width, height), method=Image.Resampling.LANCZOS)


def rounded_mask(size, radius):
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=255)
    return mask


def build_play_icon():
    out_dir = STORE / "play"
    out_dir.mkdir(parents=True, exist_ok=True)
    icon = Image.open(ICON).convert("RGBA").resize((512, 512), Image.Resampling.LANCZOS)
    # Flatten the alpha channel; the source icon is opaque, but the store expects a clean 32-bit PNG.
    flat = Image.new("RGBA", (512, 512), DARK + (255,))
    flat.alpha_composite(icon)
    flat.save(out_dir / "icon-512x512.png", optimize=True)


def build_feature_graphic():
    out_dir = STORE / "play"
    out_dir.mkdir(parents=True, exist_ok=True)
    W, H = 1024, 500
    field = cover(Image.open(FIELD), W, H)
    canvas = field.copy()

    # Darken the photo with a left-to-right brand gradient so the text stays legible.
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    px = overlay.load()
    for x in range(W):
        t = x / (W - 1)
        alpha = int(246 - 128 * (t ** 0.82))
        for y in range(H):
            # Slight vertical darkening toward the top and bottom edges.
            edge = abs((y / (H - 1)) - 0.5) * 2
            a = max(0, min(255, alpha + int(12 * edge)))
            px[x, y] = DARK + (a,)
    canvas = Image.alpha_composite(canvas.convert("RGBA"), overlay)

    # Soft lime glow in the upper-right corner.
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((650, -420, 1290, 220), fill=LIME + (34,))
    glow = glow.filter(ImageFilter.GaussianBlur(48))
    canvas = Image.alpha_composite(canvas, glow)

    draw = ImageDraw.Draw(canvas)
    icon = Image.open(ICON).convert("RGBA").resize((148, 148), Image.Resampling.LANCZOS)
    icon.putalpha(rounded_mask(148, 34))
    canvas.alpha_composite(icon, (62, 54))

    title_font = font(FONT_BOLD, 72)
    subtitle_font = font(FONT_REGULAR, 28)
    tagline_font = font(FONT_BOLD, 34)
    feature_font = font(FONT_BOLD, 23)

    draw.text((236, 66), "Crops Care", font=title_font, fill=WHITE)
    draw.text((238, 150), "Crop health companion", font=subtitle_font, fill=LIME)

    draw.text((64, 260), "Spot crop problems early.", font=tagline_font, fill=WHITE)
    draw.text((64, 306), "Protect your harvest.", font=tagline_font, fill=WHITE)

    # Feature line in a translucent pill.
    line = "AI-assisted screening  ·  12 crops  ·  53 field guides"
    bbox = draw.textbbox((0, 0), line, font=feature_font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    pill = (64, 396, 64 + tw + 54, 396 + th + 34)
    pill_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(pill_layer).rounded_rectangle(pill, radius=26, fill=(255, 255, 255, 26), outline=LIME + (125,), width=2)
    canvas = Image.alpha_composite(canvas, pill_layer)
    draw = ImageDraw.Draw(canvas)
    draw.text((91, 409), line, font=feature_font, fill=SOFT)

    canvas.convert("RGB").save(out_dir / "feature-graphic-1024x500.png", optimize=True)


def assemble_screenshots():
    app_store = STORE / "appstore" / "screenshots"
    iphone_out = app_store / "iphone"
    ipad_out = app_store / "ipad"
    play_out = STORE / "play" / "screenshots" / "phone"
    for d in (iphone_out, ipad_out, play_out):
        if d.exists():
            from shutil import rmtree
            rmtree(d)
        d.mkdir(parents=True, exist_ok=True)

    common_order = [
        ("home", "01-home"),
        ("scan", "02-scan-upload"),
        ("corn-common-rust", "04-crop-guide"),
        ("about", "05-how-it-works"),
    ]
    # The live scan-result capture is inserted as 03 on every device.
    device_sources = {
        "iphone": (
            RAW / "iphone-6.9",
            iphone_out,
            [("home", "01-home"), ("scan", "02-scan-upload"),
             ("scan-result-240", "03-scan-result"),
             ("crops", "04-crop-library"), ("corn-common-rust", "05-crop-guide"),
             ("about", "06-how-it-works")],
        ),
        "ipad": (
            RAW / "ipad-13",
            ipad_out,
            [("home", "01-home"), ("scan", "02-scan-upload"),
             ("scan-result-0", "03-scan-result"),
             ("crops", "04-crop-library"), ("corn-common-rust", "05-crop-guide"),
             ("about", "06-how-it-works")],
        ),
        "android": (
            RAW / "android-phone",
            play_out,
            [("home", "01-home"), ("scan", "02-scan-upload"),
             ("scan-result-240", "03-scan-result"),
             ("crops", "04-crop-library"), ("corn-common-rust", "05-crop-guide"),
             ("about", "06-how-it-works")],
        ),
    }
    for device, (source_dir, out_dir, items) in device_sources.items():
        for raw_name, final_name in items:
            src = source_dir / f"{raw_name}.png"
            if not src.exists():
                raise FileNotFoundError(f"Missing screenshot: {src}")
            copy2(src, out_dir / f"{final_name}.png")

    # App Store marketing icon (opaque 1024x1024 PNG).
    icon_out = STORE / "appstore" / "icon-1024x1024.png"
    Image.open(ICON).convert("RGB").save(icon_out, optimize=True)


if __name__ == "__main__":
    build_play_icon()
    build_feature_graphic()
    assemble_screenshots()
    print("Generated Play graphics and organized App Store / Play screenshots.")
