"""Trata as fotos do acervo da clínica para a landing page.

Uso: python scripts/tratar-fotos.py <pasta-com-originais> <pasta-destino>
Correção leve e uniforme: balanço de branco levemente mais quente, contraste +4%,
saturação -8%, vermelhos saturados atenuados. Não remove nem adiciona objetos.
Recortes só removem bordas (sem ampliar). Saída JPEG q92 em resolução nativa;
o Astro gera AVIF/WebP no build.
"""
import sys
from pathlib import Path
from PIL import Image, ImageEnhance

SRC, DST = Path(sys.argv[1]), Path(sys.argv[2])

# slot: (arquivo original, recorte (l, t, r, b) em fração ou None)
FOTOS = {
    'sala-espera-hero':   ('WhatsApp-Image-2023-03-31-at-19.49.32-6.jpeg', None),
    'sala-espera-sofa':   ('WhatsApp-Image-2023-03-31-at-19.49.33.jpeg', None),
    'sala-espera-lustre': ('WhatsApp-Image-2023-03-31-at-19.49.32-2.jpeg', None),
    'centro-cirurgico':   ('WhatsApp-Image-2021-05-10-at-10.50.34-3.jpeg', None),
    'centro-cirurgico-2': ('WhatsApp-Image-2021-05-10-at-10.50.34-1-1.jpeg', None),
    'consultorio-invisalign': ('WhatsApp-Image-2021-05-10-at-10.44.17-2-1.jpeg', None),
    'consultorio-estetica':   ('WhatsApp-Image-2021-05-10-at-10.44.16-3.jpeg', None),
    'fachada':            ('WhatsApp-Image-2021-05-10-at-11.03.24-1.jpeg', (0.33, 0.0, 1.0, 1.0)),
    'dr-fernando':        ('b21027a9-d7af-4aeb-89e5-48daa71aa88d.jpg', None),
}

def atenuar_vermelhos(im: Image.Image, fator: float = 0.72) -> Image.Image:
    hsv = im.convert('HSV')
    h, s, v = hsv.split()
    hp, sp = h.load(), s.load()
    w, ht = im.size
    for y in range(ht):
        for x in range(w):
            hue = hp[x, y]
            if (hue < 12 or hue > 240) and sp[x, y] > 110:
                sp[x, y] = int(sp[x, y] * fator)
    return Image.merge('HSV', (h, s, v)).convert('RGB')

def tratar(im: Image.Image) -> Image.Image:
    r, g, b = im.split()
    r = r.point(lambda c: min(255, round(c * 1.015)))
    b = b.point(lambda c: round(c * 0.975))
    im = Image.merge('RGB', (r, g, b))
    im = atenuar_vermelhos(im)
    im = ImageEnhance.Contrast(im).enhance(1.04)
    im = ImageEnhance.Color(im).enhance(0.92)
    return im

DST.mkdir(parents=True, exist_ok=True)
for slot, (arquivo, recorte) in FOTOS.items():
    im = Image.open(SRC / arquivo).convert('RGB')
    if recorte:
        w, h = im.size
        l, t, rr, bb = recorte
        im = im.crop((round(l * w), round(t * h), round(rr * w), round(bb * h)))
    if slot != 'dr-fernando':
        im = tratar(im)
    im.save(DST / f'{slot}.jpg', quality=92, optimize=True, progressive=True)
    print(slot, im.size)
