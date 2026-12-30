"""Build the offline release with Terser and standard ZIP compression."""
from pathlib import Path
from subprocess import check_output
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from io import BytesIO

root = Path(__file__).resolve().parent
game = check_output(['node', 'build.cjs'], cwd=root)
archive = BytesIO()
with ZipFile(archive, 'w') as z:
    z.writestr(ZipInfo('index.html'), game, compress_type=ZIP_DEFLATED, compresslevel=9)
with ZipFile(archive) as z:
    assert z.namelist() == ['index.html'] and z.read('index.html') == game
size = len(archive.getvalue())
print(f'{size:,} bytes used, {65536-size:,} bytes free')
if size > 65536:
    raise SystemExit('Over budget')
(root / 'Iron-Frontier-64-v1.0.3.zip').write_bytes(archive.getvalue())
