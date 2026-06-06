from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "assets" / "gifts" / "presentes-sprite-marsala.png"
OUT = ROOT / "assets" / "gifts"

NAMES = [
    "vale-cafune",
    "kit-paciencia-moveis",
    "primeiro-miojo",
    "controle-remoto-paz",
    "fundo-delivery",
    "taxa-dr",
    "copos-visita",
    "acucar-boletos",
    "desculpa-amor",
    "roupa-cama-conchinha",
    "vale-louca",
    "cafe-sem-mau-humor",
    "panela-nao-queima",
    "manual-casamento",
    "lua-de-mel",
    "wifi-paz",
    "chuveiro-cantoria",
    "geladeira-sobras",
    "sofa-series",
    "final-feliz",
]


def main() -> None:
    image = Image.open(SRC).convert("RGB")
    width, height = image.size
    cols, rows = 5, 4

    for index, name in enumerate(NAMES):
        col = index % cols
        row = index // cols
        left = round(col * width / cols)
        right = round((col + 1) * width / cols)
        top = round(row * height / rows)
        bottom = round((row + 1) * height / rows)

        cell = image.crop((left, top, right, bottom))
        side = min(cell.size)
        x = (cell.width - side) // 2
        y = (cell.height - side) // 2
        cell = cell.crop((x, y, x + side, y + side))
        cell = cell.resize((720, 720), Image.Resampling.LANCZOS)

        destination = OUT / f"{index + 1:02d}-{name}.jpg"
        cell.save(destination, quality=92, optimize=True)
        print(destination.relative_to(ROOT))


if __name__ == "__main__":
    main()
