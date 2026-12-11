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
- Si cambias `css`, `js` o `index.html`, sube el número de `VERSION` en `sw.js` (por ejemplo `vd-v2`) para que los teléfonos tomen la versión nueva.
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
