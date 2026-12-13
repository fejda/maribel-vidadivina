"""Enlaza las fotos de producto con data/content.json, sin editar el JSON a mano.

Uso (desde la raíz del proyecto):
    python herramientas/vincular_imagenes.py

1. Guarda cada foto en  site/img/productos/  con el MISMO nombre que el "id" del producto
   (por ejemplo tedivina.png, factor.webp, cd-latte.jpg). Sirven .png .webp .jpg .jpeg.
2. Ejecuta este script. Rellena el campo "imagen" de cada producto que tenga foto.
3. Haz git add . / git commit / git push.
Los productos sin foto siguen mostrando su ilustración.
"""
import json
import pathlib
import sys

raiz = pathlib.Path(__file__).resolve().parent.parent
contenido = raiz / "site" / "data" / "content.json"
carpeta = raiz / "site" / "img" / "productos"
EXT = (".webp", ".png", ".jpg", ".jpeg")

datos = json.loads(contenido.read_text(encoding="utf-8"))
fotos = {f.stem: f for f in carpeta.glob("*") if f.suffix.lower() in EXT}

con_foto, sin_foto = [], []
for p in datos["productos"]:
    f = fotos.get(p["id"])
    if f:
        nueva = f"img/productos/{f.name}"
        if p.get("imagen") != nueva:
            p["imagen"] = nueva
        con_foto.append(p["id"])
    else:
        sin_foto.append(p["id"])

desconocidas = sorted(set(fotos) - {p["id"] for p in datos["productos"]})
contenido.write_text(json.dumps(datos, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

print(f"Con foto ({len(con_foto)}): {', '.join(con_foto) or '-'}")
print(f"Sin foto ({len(sin_foto)}): {', '.join(sin_foto) or '-'}")
if desconocidas:
    print("OJO, estas fotos no coinciden con ningún id:", ", ".join(desconocidas), file=sys.stderr)
