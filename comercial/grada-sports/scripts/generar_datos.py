#!/usr/bin/env python3
"""
Genera los datos de la demo de Grada Sports a partir de su catálogo real.

Lee (carpeta --origen):
  cats.json            7 secciones con grupos y subgrupos
  products.json        todos los productos del catálogo
  packs/scenes.json    fotos de ambiente (portada y una por sección) en data-URI
  logo-blue.png        logo azul sobre transparente

Escribe (dentro del proyecto):
  src/data/catalogo.ts                 secciones, grupos y la selección de productos
  public/catalogo/mini/<id>.webp       miniatura de cada producto elegido
  public/catalogo/foto/<id>.webp       primera foto grande de cada producto elegido
  public/escenas/<clave>.webp          fotos de ambiente
  public/marca/grada-sports*.png       logo azul y versión blanca
  src/app/icon.png, apple-icon.png     icono de la pestaña (el símbolo de las gradas)

Las miniaturas y las fotos grandes vienen en «paquetes» JSON del catálogo de Grada
(https://catalogo.gradasports.es/packs/<nombre>.json). Solo se descargan los paquetes
que hacen falta para los productos elegidos, y se guardan en --cache para no repetir.

Uso:
  python3 scripts/generar_datos.py --origen /ruta/a/grada-cat

No hay precios: el catálogo de Grada no los publica («Precio bajo consulta»).
"""
from __future__ import annotations

import argparse
import base64
import io
import json
import re
import shutil
import sys
import unicodedata
import urllib.request
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
HOST_PAQUETES = "https://catalogo.gradasports.es/packs"

# Cuántos productos se enseñan por sección (el catálogo real tiene miles).
POR_SECCION = {"fitness": 16, "instalaciones": 16, "deportes": 16}
POR_SECCION_DEFECTO = 12

# Texto corto de cada sección. Solo enumera lo que hay en sus grupos: no promete nada.
DESCRIPCIONES = {
    "fitness": "Cardio, musculación, peso libre y entrenamiento funcional para boxes, gimnasios y salas.",
    "deportes": "Material para deportes de equipo, raqueta, atletismo, natación y actividades al aire libre.",
    "gimnasia": "Colchonetas, quitamiedos, aparatos y trampolines para gimnasia artística y rítmica.",
    "instalaciones": "Porterías, redes, canastas, postes, marcadores, banquillos y vestuarios.",
    "entrenamiento": "Conos, vallas, escaleras de agilidad, pizarras y material para entrenar equipos.",
    "psicomotricidad": "Figuras de espuma, kits y juegos para psicomotricidad y educación viaria.",
    "ocio-y-recreo": "Juegos alternativos, tradicionales y de mesa para patios, campamentos y centros.",
}

# Subgrupos que se enseñan primero, uno de cada (grupo, subgrupo). Es criterio editorial:
# donde más vende Grada es en boxes y gimnasios funcionales, y en instalaciones.
PRIORIDAD = {
    "fitness": [
        ("musculacion", "racks"), ("peso-libre", "barras"), ("peso-libre", "discos"),
        ("peso-libre", "kettlebells"), ("funcional", "pliometria"), ("funcional", "balones"),
        ("cardio", "remos"), ("cardio", "bicis-aire"), ("peso-libre", "mancuernas"),
        ("funcional", "peso-corporal"), ("funcional", "trineos"), ("suelos", "caucho"),
        ("peso-libre", "bancos"), ("funcional", "cuerdas"), ("cardio", "ski"),
        ("almacenaje", "soporte-discos"),
    ],
    "instalaciones": [
        ("porterias", "balonmanofutbol-sala"), ("porterias", "futbol-11"),
        ("mesas-postes-y-banquillo-de-jugadores", "conjuntos-de-baloncesto-desmontables"),
        ("redes", "deportes-de-raqueta"), ("porterias", "futbol-7-y-playa"),
        ("mesas-postes-y-banquillo-de-jugadores", "postes-de-voleibol"),
        ("redes", "redes-de-proteccion-para-espacios-deportivos"),
        ("mesas-postes-y-banquillo-de-jugadores", "banquillo-de-jugadores"),
        ("marcadores-y-sonido", "marcadores-de-pared"), ("banos", "bancos-y-perchas"),
        ("mesas-postes-y-banquillo-de-jugadores", "conjuntos-de-pared-fija-para-baloncesto"),
        ("redes", "futbol-11"), ("estadio", "asientossillas"),
        ("mesas-postes-y-banquillo-de-jugadores", "postes-de-tenis"),
        ("muebles", "cortinas-divisorias"), ("almacenamiento", "coche-para-transporte-de-material"),
    ],
    "deportes": [
        ("raqueta", "padel"), ("equipo", "baloncesto"), ("equipo", "futbol"),
        ("equipo", "voleibol"), ("equipo", "balonmano"), ("raqueta", "tenis"),
        ("individuales", "atletismo"), ("acuaticos", "natacion"), ("equipo", "futbol-sala"),
        ("raqueta", "tenis-de-mesa"), ("outdoor", "escalada"), ("raqueta", "badminton"),
        ("diversos", "arbitraje"), ("raqueta", "pickleball"),
    ],
}

# Productos concretos que deben estar sí o sí (por nombre exacto) porque salen en bloques
# de la portada o de /instalaciones. Si alguno deja de existir, el script avisa y sigue.
OBLIGATORIOS = {
    "fitness": ["Squat Rack Pro", "Barra Olímpica Power Training", "Disco Olímpico Bumper Negro"],
    "instalaciones": ["Red de Pádel Elite"],
}

# Subgrupos de Fitness con los que se equipa un box: salen en «Equipa tu box».
SUBGRUPOS_BOX = {
    "racks", "barras", "discos", "kettlebells", "pliometria", "balones", "remos", "bicis-aire",
    "mancuernas", "peso-corporal", "trineos", "caucho", "bancos", "cuerdas", "ski", "soporte-discos",
}

# Palabras que no pueden aparecer en la demo (restos de la maqueta de origen). Un producto
# que las lleve en algún texto se salta: hay miles donde elegir.
VETADAS = re.compile(r"\brojo\b", re.IGNORECASE)


def slugificar(texto: str) -> str:
    plano = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", plano.lower()).strip("-")


def leer_json(ruta: Path):
    with ruta.open(encoding="utf-8") as f:
        return json.load(f)


def paquete(nombre: str, cache: Path) -> dict:
    """Devuelve un paquete de imágenes (id -> data-URI). Lo descarga si no está en la caché."""
    ruta = cache / f"{nombre}.json"
    if not ruta.exists():
        url = f"{HOST_PAQUETES}/{nombre}.json"
        print(f"  descargando {url}")
        with urllib.request.urlopen(url, timeout=120) as r:
            ruta.write_bytes(r.read())
    return leer_json(ruta)


def guardar_webp(data_uri: str, destino: Path) -> tuple[int, int]:
    """Decodifica un data-URI webp, lo escribe tal cual y devuelve (ancho, alto)."""
    cabecera, _, b64 = data_uri.partition(",")
    if "image/webp" not in cabecera:
        raise ValueError(f"se esperaba webp y llegó: {cabecera[:40]}")
    datos = base64.b64decode(b64)
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_bytes(datos)
    with Image.open(io.BytesIO(datos)) as im:
        return im.size


def tiene_vetadas(p: dict) -> bool:
    texto = " ".join([p.get("n", ""), p.get("d", ""), p.get("l", ""), json.dumps(p.get("sp", []), ensure_ascii=False),
                      json.dumps(p.get("v", {}), ensure_ascii=False)])
    return bool(VETADAS.search(texto))


def orden(p: dict):
    # Igual que su catálogo (rol y rango), y a igualdad, el que más fotos tenga.
    return (p.get("ro") or 4, p.get("rk") or 0, -(p.get("im") or 0), p["n"])


def elegir(seccion: dict, productos: list[dict]) -> list[dict]:
    """Selección de una sección: primero los subgrupos prioritarios, luego reparto por grupos."""
    slug = seccion["slug"]
    cupo = POR_SECCION.get(slug, POR_SECCION_DEFECTO)
    validos = [p for p in productos if p["c"] == slug and p.get("im") and p.get("tp") and not tiene_vetadas(p)]
    por_sub: dict[tuple[str, str], list[dict]] = {}
    for p in sorted(validos, key=orden):
        por_sub.setdefault((p["f"], p["s"]), []).append(p)

    elegidos: list[dict] = []
    nombres: set[str] = set()

    def tomar(p: dict) -> None:
        if p["n"] not in nombres and len(elegidos) < cupo:
            elegidos.append(p)
            nombres.add(p["n"])

    for nombre in OBLIGATORIOS.get(slug, []):
        encontrado = next((p for p in validos if p["n"] == nombre), None)
        if encontrado:
            tomar(encontrado)
        else:
            print(f"  AVISO: no existe el producto obligatorio «{nombre}» en {slug}")

    for clave in PRIORIDAD.get(slug, []):
        if any((p["f"], p["s"]) == clave for p in elegidos):
            continue  # ya hay uno de ese subgrupo (un obligatorio)
        cola = por_sub.get(clave, [])
        libre = next((p for p in cola if p["n"] not in nombres), None)
        if libre:
            tomar(libre)

    # Reparto: una vuelta por cada grupo (en el orden del catálogo), dentro de cada grupo una
    # vuelta por subgrupo, hasta llenar el cupo.
    colas_grupo = []
    for g in seccion["groups"]:
        subs = [por_sub.get((g["slug"], s["slug"]), []) for s in g["subs"]]
        mezcla, i = [], 0
        while any(i < len(s) for s in subs):
            mezcla.extend(s[i] for s in subs if i < len(s))
            i += 1
        colas_grupo.append(mezcla)
    i = 0
    while len(elegidos) < cupo and any(i < len(c) for c in colas_grupo):
        for cola in colas_grupo:
            if i < len(cola):
                tomar(cola[i])
        i += 1
    return elegidos


def partir_descripcion(texto: str) -> tuple[list[str], list[str]]:
    """Separa la descripción en párrafos y viñetas (las líneas que empiezan por «•»)."""
    parrafos, puntos = [], []
    for linea in (texto or "").split("\n"):
        linea = linea.strip()
        if not linea:
            continue
        if linea.startswith("•"):
            punto = linea.lstrip("• ").strip()
            if punto:
                puntos.append(punto)
        else:
            parrafos.append(linea)
    return parrafos, puntos


def variantes(v: dict | None):
    if not v or not v.get("h") or not v.get("r"):
        return None
    ocultas = set(v.get("hide") or [])
    cols = [i for i in range(len(v["h"])) if i not in ocultas]
    if not cols:
        return None
    return {
        "cabeceras": [v["h"][i] for i in cols],
        "filas": [[str(fila[i]) if i < len(fila) else "" for i in cols] for fila in v["r"]],
    }


def marca(origen: Path) -> None:
    """Logo azul, logo blanco (mismo alfa, píxeles blancos) e icono con el símbolo de las gradas."""
    destino = RAIZ / "public" / "marca"
    destino.mkdir(parents=True, exist_ok=True)
    logo = Image.open(origen / "logo-blue.png").convert("RGBA")
    logo.save(destino / "grada-sports.png", optimize=True)
    alfa = logo.getchannel("A")
    blanco = Image.new("RGBA", logo.size, (255, 255, 255, 0))
    blanco.putalpha(alfa)
    blanco.save(destino / "grada-sports-blanco.png", optimize=True)

    # Icono: el símbolo (los arcos de la derecha del logo) en blanco sobre el azul de marca.
    ancho, alto = logo.size
    zona = alfa.crop((int(ancho * 0.76), 0, ancho, alto))
    caja = zona.getbbox()
    simbolo = zona.crop(caja) if caja else zona
    for nombre, lado in (("icon.png", 256), ("apple-icon.png", 180)):
        lienzo = Image.new("RGBA", (lado, lado), (28, 129, 176, 255))
        hueco = int(lado * 0.62)
        escala = min(hueco / simbolo.width, hueco / simbolo.height)
        mascara = simbolo.resize((max(1, round(simbolo.width * escala)), max(1, round(simbolo.height * escala))), Image.LANCZOS)
        capa = Image.new("RGBA", mascara.size, (255, 255, 255, 255))
        lienzo.paste(capa, ((lado - mascara.width) // 2, (lado - mascara.height) // 2), mascara)
        lienzo.convert("RGB").save(RAIZ / "src" / "app" / nombre, optimize=True)


def ts(valor) -> str:
    return json.dumps(valor, ensure_ascii=False)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--origen", required=True, type=Path, help="carpeta con cats.json, products.json, packs/scenes.json y logo-blue.png")
    ap.add_argument("--cache", type=Path, help="dónde guardar los paquetes descargados (por defecto, <origen>/packs)")
    args = ap.parse_args()
    origen: Path = args.origen
    cache: Path = args.cache or origen / "packs"
    cache.mkdir(parents=True, exist_ok=True)

    secciones = leer_json(origen / "cats.json")
    productos = leer_json(origen / "products.json")
    escenas = leer_json(origen / "packs" / "scenes.json")

    # Se regeneran desde cero las carpetas de imágenes que escribe este script.
    for carpeta in ("catalogo", "escenas"):
        shutil.rmtree(RAIZ / "public" / carpeta, ignore_errors=True)

    print("Marca")
    marca(origen)

    print("Escenas")
    datos_escenas = {}
    for clave, uri in escenas.items():
        ancho, alto = guardar_webp(uri, RAIZ / "public" / "escenas" / f"{clave}.webp")
        datos_escenas[clave] = {"src": f"/escenas/{clave}.webp", "ancho": ancho, "alto": alto}

    print("Productos")
    slugs_usados: set[str] = set()
    salida_productos = []
    salida_secciones = []
    for sec in secciones:
        elegidos = elegir(sec, productos)
        total = sum(1 for p in productos if p["c"] == sec["slug"])
        grupos_con_producto = {p["f"] for p in elegidos}
        nombres_sub = {(g["slug"], s["slug"]): s["name"] for g in sec["groups"] for s in g["subs"]}
        salida_secciones.append({
            "slug": sec["slug"],
            "nombre": sec["name"],
            "descripcion": DESCRIPCIONES.get(sec["slug"], ""),
            "imagen": datos_escenas[sec["slug"]],
            "total": total,
            "grupos": [{"slug": g["slug"], "nombre": g["name"], "enDemo": g["slug"] in grupos_con_producto} for g in sec["groups"]],
        })
        print(f"  {sec['slug']}: {len(elegidos)} de {total}")
        for orden_en_seccion, p in enumerate(elegidos):
            minis = paquete(p["tp"], cache)
            if p["id"] not in minis:
                print(f"    sin miniatura, se salta: {p['n']}")
                continue
            slug = slugificar(p["n"])
            if slug in slugs_usados:
                slug = f"{slug}-{slugificar(p['id'])}"
            slugs_usados.add(slug)
            ancho, alto = guardar_webp(minis[p["id"]], RAIZ / "public" / "catalogo" / "mini" / f"{p['id']}.webp")
            item = {
                "slug": slug,
                "id": p["id"],
                "nombre": p["n"],
                "seccion": sec["slug"],
                "grupo": p["f"],
                "subgrupo": nombres_sub.get((p["f"], p["s"]), ""),
                "resumen": (p.get("l") or "").strip(),
                "mini": {"src": f"/catalogo/mini/{p['id']}.webp", "ancho": ancho, "alto": alto},
            }
            if p.get("b"):
                item["marca"] = p["b"]
            parrafos, puntos = partir_descripcion(p.get("d", ""))
            item["parrafos"] = parrafos
            item["puntos"] = puntos
            item["especificaciones"] = [[str(a), str(b)] for a, b in (p.get("sp") or [])]
            v = variantes(p.get("v"))
            if v:
                item["variantes"] = v
            if p.get("ip"):
                grandes = paquete(p["ip"], cache)
                clave = next((k for k in (f"{p['id']}_0", f"{p['id']}_1") if k in grandes), None)
                if clave:
                    ancho, alto = guardar_webp(grandes[clave], RAIZ / "public" / "catalogo" / "foto" / f"{p['id']}.webp")
                    item["foto"] = {"src": f"/catalogo/foto/{p['id']}.webp", "ancho": ancho, "alto": alto}
            if sec["slug"] == "fitness" and p["s"] in SUBGRUPOS_BOX:
                item["box"] = True
            # Destacados de la portada: los primeros de Fitness (box) e Instalaciones, y el primero del resto.
            if (sec["slug"] in ("fitness", "instalaciones") and orden_en_seccion < 4) or orden_en_seccion == 0:
                item["destacado"] = True
            salida_productos.append(item)

    slugs_seccion = " | ".join(ts(s["slug"]) for s in salida_secciones)
    cuerpo = f"""/**
 * ARCHIVO GENERADO por scripts/generar_datos.py. No lo edites a mano: cambia el script y vuelve a
 * ejecutarlo. Sale del catálogo real de Grada Sports ({len(productos)} productos); aquí va una
 * selección de {len(salida_productos)} para la demo. No hay precios: Grada trabaja con presupuesto.
 */
export interface Imagen {{
  src: string;
  ancho: number;
  alto: number;
}}

export type SeccionSlug = {slugs_seccion};

export interface Grupo {{
  slug: string;
  nombre: string;
  /** Hay algún producto de este grupo en la selección de la demo. */
  enDemo: boolean;
}}

export interface Seccion {{
  slug: SeccionSlug;
  nombre: string;
  descripcion: string;
  imagen: Imagen;
  /** Productos que tiene esta sección en el catálogo completo de Grada. */
  total: number;
  grupos: Grupo[];
}}

export interface Producto {{
  slug: string;
  id: string;
  nombre: string;
  seccion: SeccionSlug;
  grupo: string;
  subgrupo: string;
  marca?: string;
  resumen: string;
  parrafos: string[];
  puntos: string[];
  especificaciones: [string, string][];
  variantes?: {{ cabeceras: string[]; filas: string[][] }};
  mini: Imagen;
  foto?: Imagen;
  /** Material con el que se equipa un box o gimnasio funcional. */
  box?: boolean;
  /** Sale en el carrusel de la portada. */
  destacado?: boolean;
}}

export const TOTAL_CATALOGO = {len(productos)};

export const PRECIO = "Precio bajo consulta";

export const ESCENAS: Record<"hero1" | "hero2" | "hero3", Imagen> = {ts({k: datos_escenas[k] for k in ("hero1", "hero2", "hero3")})};

export const SECCIONES: Seccion[] = {json.dumps(salida_secciones, ensure_ascii=False, indent=2)};

export const PRODUCTOS: Producto[] = {json.dumps(salida_productos, ensure_ascii=False, indent=1)} as Producto[];

export const seccionPorSlug = (slug: string) => SECCIONES.find((s) => s.slug === slug);
export const productoPorSlug = (slug: string) => PRODUCTOS.find((p) => p.slug === slug);
export const productosDe = (slug: SeccionSlug) => PRODUCTOS.filter((p) => p.seccion === slug);
"""
    (RAIZ / "src" / "data" / "catalogo.ts").write_text(cuerpo, encoding="utf-8")

    imagenes = [f for f in (RAIZ / "public").rglob("*") if f.is_file()]
    peso = sum(f.stat().st_size for f in imagenes)
    print(f"Listo: {len(salida_productos)} productos, {len(imagenes)} archivos en public/ ({peso / 1024 / 1024:.1f} MB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
