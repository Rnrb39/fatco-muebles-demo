# FATCO Muebles — prototipo por ambientes

Proyecto existente: `C:\xampp\htdocs\proyecto-fatco`. Revisión: https://rnrb39.github.io/fatco-muebles-demo/

Sitio estático sin dependencias de ejecución, analítica ni servicios de pago. Conserva la identidad, el logotipo, contactos, cotización y material anterior. No requiere modificar Mi Plataforma ni la recepción de Oficina Digital para Pymes.

## Edición y construcción

- `src/data/spaces.js`: categorías, estado enabled, proyectos, grupos de fotografías y videos. Es la única configuración editorial.
- `src/data/media.js`: biblioteca generada con rutas y dimensiones de recursos web.
- `src/data/config.js`: datos comerciales y único número de WhatsApp.
- `scripts/render-site.mjs`: plantillas compartidas de portada, ambiente, servicio y contacto.
- `src/components/*.html`: fragmentos conservados de portada, presentación, proceso y formulario.
- `src/app.js`: navegación, ampliación de fotos, contexto de consulta y validación/revisión del formulario.
- `src/styles.css`: identidad existente y adaptación de las páginas.
- `index.html`: portada generada por el build. Modificar la plantilla compartida, no el archivo generado.

`npm run build` genera siete páginas en dist: index.html, cocinas.html, dormitorios-closets.html, quinchos.html, terrazas-jardines.html, proyectos-a-medida.html y contacto.html. Las rutas relativas funcionan en la subruta de GitHub Pages y en la raíz de un dominio futuro. La variable de construcción FATCO_SITE_URL ajusta únicamente la imagen social absoluta al migrar el dominio. Living y comedor permanece desactivado: se activará con enabled:true y material representativo, sin añadir galerías vacías.

`npm run dev` sirve dist en http://127.0.0.1:4173. Los enlaces antiguos #a-medida, #terrazas-jardines, #proyectos, #catalogo y #cotizar llevan al contenido correspondiente. La página principal y el enlace de revisión se conservan.

## Originales y optimización

Los originales están excluidos de Git y se respetan las subcarpetas manuales cocina, dormitorio, quincho y terraza. `node scripts/prepare-library.mjs` recorre ambos árboles, reconoce material publicado por SHA-256, reutiliza las copias existentes y procesa únicamente recursos sin copia web. También se admite `node scripts/prepare-fatco-media.mjs --library`. El inventario actualizado es docs/MEDIA-LIBRARY.json. Los inventarios de noviembre y diciembre se conservan como evidencia histórica: sus rutas originales describen la organización de esa fecha.

Los modos históricos del preparador localizan por nombre único los archivos trasladados mediante scripts/original-path.mjs. No es necesario regenerar recursos para cambiar textos o categorías. Los comandos anteriores check-outdoor/verify-public se conservan como accesos compatibles que delegan al comprobador vigente: npm run check y node scripts/check.mjs --public.

El nuevo lote de cocinas (21 fotografías y IMG_6957.MOV) fue autorizado expresamente por el solicitante en este chat, confirmando la autorización por WhatsApp. No se accedió a esa conversación. Se preservaron los originales y sus hashes; el MOV de 298 MB se publica exclusivamente mediante una copia MP4 optimizada, sin sus pistas auxiliares ni metadatos originales.

## Comprobación y publicación

La presentación Antes / Durante / Después se genera a partir de las carpetas del propietario. Las instrucciones de incorporación, configuración de portadas, comparación y verificación están en [docs/ETAPAS-PROYECTOS.md](docs/ETAPAS-PROYECTOS.md). Las galerías anteriores se conservan cuando las nuevas carpetas de etapas están vacías.

1. npm run build
2. npm run check
3. node scripts/publish-github.mjs
4. Esperar el despliegue del commit de gh-pages y ejecutar node scripts/check.mjs --public.

main mantiene las fuentes; gh-pages publica solo dist. La herramienta existente usa Git Credential Manager sin imprimir secretos. Los recursos ya verificados y sin cambios se comprueban con HEAD; los documentos, módulos y nuevos recursos publicados se comparan por SHA-256. No se repiten pruebas de Mi Plataforma.

Antes de un lanzamiento comercial faltan precios, disponibilidad, dimensiones, materiales específicos, plazos, garantías y condiciones. Los nombres de los proyectos son descriptivos. Se mantienen prototipo, noindex/nofollow/noarchive y robots.txt. No hay testimonios incorporados sin autorización. El formulario prepara una consulta y solo el visitante decide enviarla en WhatsApp; no guarda información privada en el sitio.
