"""One-time conversion of the ten source grids into independent portrait WebP files."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'optimized'
OUT.mkdir(exist_ok=True)
previews = []
for gender in ('male', 'female'):
    for number in range(1, 6):
        source = ROOT / f'avatar_{gender}_{number:02}.png'
        with Image.open(source) as grid:
            width, height = grid.size
            # The printed gutters are centered; trim the outer border and both sides of each gutter.
            edge = round(min(width, height) * .012)
            gutter = round(min(width, height) * .014)
            x_mid, y_mid = width // 2, height // 2
            boxes = ((edge, edge, x_mid-gutter, y_mid-gutter),
                     (x_mid+gutter, edge, width-edge, y_mid-gutter),
                     (edge, y_mid+gutter, x_mid-gutter, height-edge),
                     (x_mid+gutter, y_mid+gutter, width-edge, height-edge))
            for stage, box in zip(('child', 'adult', 'middle', 'elder'), boxes):
                portrait = grid.crop(box).convert('RGB').resize((256, 256), Image.Resampling.LANCZOS)
                portrait.save(OUT / f'avatar_{gender}_{number:02}_{stage}.webp', 'WEBP', quality=85)
                previews.append((f'{gender} {number:02} {stage}', portrait))
with Image.open(ROOT / 'avatar_infant.png') as infant:
    infant = infant.convert('RGB').resize((256, 256), Image.Resampling.LANCZOS)
    infant.save(OUT / 'avatar_infant.webp', 'WEBP', quality=85)
    previews.insert(0, ('infant shared', infant))
cell_w, cell_h = 200, 230
sheet = Image.new('RGB', (cell_w*5, cell_h*9), '#f7f1e8')
draw = ImageDraw.Draw(sheet)
for index, (label, portrait) in enumerate(previews):
    x, y = (index % 5)*cell_w, (index // 5)*cell_h
    sheet.paste(portrait.resize((180, 180), Image.Resampling.LANCZOS), (x+10, y+8))
    draw.text((x+10, y+195), label, fill='#2b211d')
sheet.save(ROOT / 'avatar-preview.png')
print(f'Generated {len(previews)} portraits and {ROOT / "avatar-preview.png"}')
