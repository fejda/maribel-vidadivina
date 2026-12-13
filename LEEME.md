# Página Maribel Albarracín · Vida Divina

Página de **solo vista**: catálogo, videos, testimonios, ayuda y contacto.
No tiene usuarios, no tiene compras y **no guarda ningún dato**. Todo pedido se hace por WhatsApp (+57 316 072 6555).
Es una app instalable (PWA): en celular se agrega a la pantalla de inicio y se ve como una app.

## 1. Cómo cambiar el contenido (tu "backend")

Todo vive en un solo archivo: **`data/content.json`**. No hay que tocar código.

| Quiero cambiar… | Dónde |
|---|---|
| Teléfono, Instagram, TikTok, Facebook | `sitio` → `whatsapp`, `instagram`, `tiktok`, `facebook` |
| Textos del inicio | `hero` |
| Productos (nombre, texto, precio, foto, video) | `productos` |
| Testimonios (texto, foto, video) | `testimonios.lista` |
| Videos | `videos.lista` |
| Preguntas frecuentes | `faq.lista` |

**Producto con foto y precio:**
```json
{ "id": "tedivina", "nombre": "TeDivina®", "categoria": "Bebidas",
  "resumen": "…", "descripcion": "…", "beneficios": ["…", "…"],
  "presentacion": "Caja x 30 sobres", "precio": "$89.000",
  "imagen": "img/tedivina.jpg", "video": "https://youtu.be/XXXXXXXXXXX" }
```
- Sube las fotos a una carpeta `img/` y escribe su ruta en `imagen`. Si `imagen` está vacío se usa la ilustración.
- Si `precio` está vacío, la página muestra "Precio por WhatsApp".
- `video` acepta YouTube, TikTok (enlace de un video) o un `.mp4`.
- Los testimonios con `"ejemplo": true` muestran una marca "Ejemplo". **Bórrala cuando pongas uno real** (y pide permiso a la persona).
- Facebook: pega el enlace en `sitio.facebook` y aparece solo.

Cuidado con las comas y comillas del JSON. Si algo falla, la página avisa "No se pudo cargar el contenido".
Puedes validar el archivo en https://jsonlint.com antes de subirlo.

## 2. Publicar (gratis) para que cualquiera entre

Es una página estática, no necesita servidor. Opciones gratuitas: **Netlify**, **Cloudflare Pages** o **Vercel**.

**Más fácil (Netlify, sin instalar nada):**
1. Entra a https://app.netlify.com/drop
2. Arrastra la carpeta completa de esta página.
3. Te da un enlace público. Luego puedes conectar tu dominio propio (en el cuestionario dijiste que aún no tienes uno).

## 3. Hacer cambios sin que se caiga

Cada vez que publicas, el sitio nuevo se cambia por el anterior de golpe. **No hay tiempo caído.**
- Cambia solo `data/content.json` (o agrega fotos) y vuelve a subir/arrastrar la carpeta.
- El contenido (`content.json`) siempre se pide en vivo: tus cambios de textos y precios se ven sin hacer nada más.
- Guarda una copia de la carpeta antes de cada cambio grande.

Mejor aún: súbela a un repositorio de GitHub y conéctalo a Netlify/Cloudflare. Cada vez que cambies un archivo en GitHub, se publica sola y puedes volver a una versión anterior con un clic.

## 4. Instalarla como app
- **Android / computador (Chrome):** aparece el botón de descarga en la barra superior → "Instalar".
- **iPhone:** Safari → Compartir → "Agregar a pantalla de inicio". (El botón de descarga de la página también muestra estos pasos.)

Para publicarla en Google Play o App Store se necesita empaquetarla aparte (cuentas de desarrollador de pago). Con la versión instalable de arriba cualquiera puede usarla como app sin pasar por las tiendas.

## 5. Probar en tu computador
```
cd vida-divina-web
python3 -m http.server 8000
```
Abre http://localhost:8000 (no abras index.html con doble clic: el navegador bloquea la lectura de `content.json`).

## 6. Pendientes de contenido
- Fotos y videos reales de cada producto, descripciones, presentaciones y precios.
- Testimonios reales (con foto o video y permiso).
- Enlace de Facebook y tu logo (la página usa una "V" elegante como logo temporal; para cambiarla, reemplaza `icons/icon.svg` y los PNG de `icons/`).
- Política de tratamiento de datos (Ley 1581): como la página no recoge datos no hace falta formulario, pero si algún día agregas uno, necesitarás una.

## 7. Navidad (efectos y regalos)
Todo se controla en `data/content.json`, bloque `"navidad"`:
- `"activo": true` enciende nieve, luces, adornos, cuenta regresiva y la sección "Regalos". Ponlo en `false` para quitarlo todo.
- `"ocultarDespues": "2027-01-07"`: pasada esa fecha, los efectos se apagan solos.
- `"fechaNavidad"`, `"saludo"` y `"mensajeFinal"`: fecha de la cuenta regresiva y textos.
- Cada visitante puede apagar los efectos con el botón del arbolito (arriba, junto al sol/luna).
- Los regalos se editan en `"regalos"`: título, texto, color, productos incluidos y mensaje de WhatsApp. Son ideas de combinación, ajústalas a lo que realmente ofrece Maribel.
- Si borras el bloque `"regalos"`, la sección desaparece.

## 8. Productos y testimonios
- Los 31 productos salen del catálogo de la página de referencia, con descripciones en español. Cada uno acepta `imagen` (ruta a tu foto), `video`, `precio`, `presentacion` y `uso`.
- Testimonios: `imagen` es la foto de la tarjeta (ahora todas usan `img/testimonio-referencia.svg`, una imagen de referencia). Pon tu foto en `img/` y cambia la ruta. Pide permiso a cada persona.
- El service worker (`sw.js`) pide siempre primero la versión nueva, así que los cambios se ven al recargar. Solo sube el número de `VERSION` si cambias la lista `SHELL`.

## 9. Fotos de Maribel y galería
- Fotos en `site/img/maribel/` (ya optimizadas, sin datos de ubicación). Se editan en `site/data/content.json`, bloques `maribel` y `galeria` (título, texto y posición de cada foto).
- `og.jpg` es la imagen que se ve al compartir el enlace por WhatsApp/redes.

## 10. Fotos de productos
1. Guarda cada foto en `site/img/productos/` con el nombre del `id` del producto (lista en `site/img/productos/LEEME.txt`). Lo ideal: PNG/WebP con fondo transparente, de material oficial de Vida Divina.
2. Ejecuta `python herramientas/vincular_imagenes.py` y haz commit y push.
Los productos sin foto siguen mostrando su ilustración.

## 11. Música de ambiente
`site/js/musica.js` genera la música (Noche de paz y Jingle Bells, sonido de caja de música) en el navegador: no hay archivos de audio. Se activa con el botón 🎵 del menú (solo visible en modo Navidad). Los navegadores no permiten sonido automático, por eso empieza cuando el visitante lo toca.

## 12. Protección de imágenes e instalación
- `site/js/proteger.js` bloquea clic derecho, arrastrar, mantener presionado, Ctrl+S/U/P e impresión de imágenes/videos. Es una barrera básica: nada publicado en internet es 100 % imposible de copiar (una captura de pantalla siempre es posible).
- Se quitó el botón de "Instalar app" y el `manifest`, así que el navegador ya no ofrece instalar/descargar la página.
