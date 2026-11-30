"""
Image optimisation pipeline for SparkPro.

Reads every JPEG/PNG in public/images, writes responsive derivatives
(WebP for all widths, AVIF for the larger ones) into public/images/opt,
and regenerates src/data/imageMeta.js with intrinsic dimensions so the UI can
reserve space and avoid layout shift.

Usage:
    pip install pillow pillow-avif-plugin
    python3 scripts/optimise-images.py

Originals are kept untouched and remain the final fallback in the <picture>.
"""

import json
import os

from PIL import Image

SRC_DIR = "public/images"
OUT_DIR = "public/images/opt"
META_FILE = "src/data/imageMeta.js"
WIDTHS = (480, 800, 1200, 1600)  # only widths smaller than the original are used
AVIF_MIN_WIDTH = 800             # AVIF is heaviest to encode, best on larger sizes
WEBP_QUALITY = 82
AVIF_QUALITY = 58


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(META_FILE), exist_ok=True)

    files = sorted(
        f for f in os.listdir(SRC_DIR) if f.lower().endswith((".jpg", ".jpeg", ".png"))
    )

    meta = {}
    for filename in files:
        src_path = os.path.join(SRC_DIR, filename)
        name = os.path.splitext(filename)[0]
        image = Image.open(src_path).convert("RGB")
        width, height = image.size

        widths = [w for w in WIDTHS if w < width] + [width]
        entry = {"src": f"/images/{filename}", "width": width, "height": height, "sources": []}

        for target_width in sorted(set(widths)):
            target_height = round(height * target_width / width)
            resized = image.resize((target_width, target_height), Image.LANCZOS)

            webp_path = os.path.join(OUT_DIR, f"{name}-{target_width}.webp")
            resized.save(webp_path, "WEBP", quality=WEBP_QUALITY, method=6)

            source = {"width": target_width, "webp": f"/images/opt/{name}-{target_width}.webp"}

            if target_width >= AVIF_MIN_WIDTH:
                avif_path = os.path.join(OUT_DIR, f"{name}-{target_width}.avif")
                resized.save(avif_path, "AVIF", quality=AVIF_QUALITY, speed=4)
                source["avif"] = f"/images/opt/{name}-{target_width}.avif"

            entry["sources"].append(source)

        meta[name] = entry
        print(f"{filename:28s} {width}x{height} -> {sorted(set(widths))}")

    with open(META_FILE, "w", encoding="utf-8") as handle:
        handle.write(
            "/**\n"
            " * Generated image metadata: intrinsic dimensions + responsive derivatives.\n"
            " * Regenerate with: python3 scripts/optimise-images.py\n"
            " */\n"
        )
        handle.write("export const imageMeta = " + json.dumps(meta, indent=2) + "\n")

    print(f"\nWrote {len(meta)} image entries to {META_FILE}")


if __name__ == "__main__":
    main()
