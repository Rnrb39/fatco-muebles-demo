# Reorganización por ambientes — 28 de diciembre de 2026

Revisión: https://rnrb39.github.io/fatco-muebles-demo/
Portada por ambientes: https://rnrb39.github.io/fatco-muebles-demo/?revision=ambientes-20261228#ambientes
Despliegue: https://github.com/Rnrb39/fatco-muebles-demo/actions/runs/52389978559
Commit gh-pages: 6a14525aea85564d9b68a417536392cfc78dab7f. Estado built; ejecución completed/success.

## Resultado

Se conservaron la identidad gráfica, logotipo, contactos, preparación/revisión de consultas y material publicado. La portada enlaza cuatro ambientes mediante tarjetas reales. Cada ambiente tiene su página independiente; Proyectos a medida explica el servicio y enlaza las tres categorías a medida, sin reproducir sus galerías. Contacto tiene una página propia con el formulario existente y contexto de ambiente/proyecto.

Rutas relativas: index.html, cocinas.html, dormitorios-closets.html, quinchos.html, terrazas-jardines.html, proyectos-a-medida.html y contacto.html. fuentes.html se conserva. Los enlaces funcionan dentro de la subruta GitHub Pages y al migrar a la raíz de un dominio. El generador admite FATCO_SITE_URL para ajustar los metadatos sociales. El enlace anterior ?actualizacion=20261203#terrazas-jardines se comprobó: redirige a terrazas-jardines.html.

| Ambiente | Fotografías únicas | Videos | Agrupación |
| --- | ---: | ---: | --- |
| Cocinas | 21 | 1 | Tres proyectos, respetando cocina 1, cocina 2 y cocina 3 |
| Dormitorios y clósets | 2 | 1 | Un clóset y su recorrido |
| Quinchos | 1 | 0 | Un proyecto; sin bloque vacío de videos |
| Terrazas y jardines | 8 | 1 | Dos grupos de asientos; vistas del banco, sillones y conjunto reunidas |
| Presentación general | 0 | 1 | Conservada en la portada |
| Living y comedor | 0 | 0 | Preparada internamente y oculta hasta disponer de material |

Total: 32 fotografías, cuatro videos y logotipo oficial. Los nombres de los proyectos son descriptivos; no se incorporaron precios, medidas, materiales específicos, disponibilidad ni testimonios inventados. La ausencia de una página pública de Living y comedor es deliberada: no se publicó una galería vacía ni una imagen genérica.

## Material y rutas originales

Se inspeccionaron recursivamente los árboles reorganizados de imágenes y videos. El lote nuevo consta de 21 fotografías de cocina y IMG_6957.MOV. La autorización por WhatsApp para ese lote fue confirmada explícitamente por el solicitante durante este encargo. No se accedió a la conversación privada ni se afirmó haber leído evidencia externa.

Los originales permanecen intactos y fuera de Git. Los recursos publicados anteriores no dependían de las rutas de los originales; sí se encontraron rutas antiguas en el preparador. Se corrigieron mediante resolución recursiva inequívoca y un inventario actualizado por SHA-256. Los inventarios de noviembre/diciembre siguen siendo históricos; el vigente es MEDIA-LIBRARY.json. Se reutilizaron 14 recursos principales ya optimizados (11 fotografías y tres videos), además de sus portadas, logotipo y favicon.

Las 21 nuevas fotos pasaron de 67.431.129 a 3.283.698 bytes en WebP. Se conservan sus proporciones; las vistas del estado inicial/proceso se mantienen agrupadas y descritas como tales. El MOV original pesa 298.615.075 bytes; su copia H.264/AAC pesa 14.287.849 bytes y dura 94,7 segundos. Se respetó la orientación de presentación: el archivo 3840 × 2160 con rotación -90 grados se publica como 720 × 1280. Se eliminaron las pistas auxiliares y metadatos de la copia web, sin alterar el original. La portada proviene del mismo video. Todos los videos usan reproducción manual, controls, playsinline y preload=none.

## Mantenimiento

spaces.js centraliza categorías, proyectos y selección/orden de recursos. media.js centraliza rutas y dimensiones generadas. Las plantillas compartidas están en scripts/render-site.mjs y los fragmentos conservados en src/components. La preparación recursiva reconoce copias existentes por hash y evita recodificar innecesariamente. Las imágenes se amplían en un modal con vistas, flechas, miniaturas y enlace a la fotografía completa.

## Verificación efectivamente realizada

- Comprobación local de ocho documentos HTML, rutas relativas en una subcarpeta simulada, anclas, módulos, inventario, conservación de los 36 originales multimedia y estado interno de Living y comedor. El logotipo permanece intacto y se conserva su copia web.
- Comprobación pública de 62 archivos: HTTP 200. Documentos, módulos y recursos nuevos comparados por SHA-256; recursos reutilizados comprobados por HEAD y tamaño, sin volver a descargarlos completos.
- Navegación real de escritorio entre las cuatro categorías: títulos correctos y 3/1/1/2 grupos respectivamente, sin desbordamiento horizontal observado.
- Cambio de fotografías en cocinas: vista 2 de 5 y vista 9 de 9; miniaturas, contador y ampliación operativos.
- Consulta de Cocina Proyecto 02 identificó el ambiente y el proyecto en el enlace WhatsApp. Su enlace a Contacto preseleccionó Cocinas y preparó el texto correcto. Se completó el formulario con datos sintéticos locales y el resumen incluyó ese contexto; no se envió ningún mensaje.
- Viewport móvil 390 × 844: contenido de 375 px, sin desbordamientos; menú funcional y cerrado tras navegar a dormitorios, quinchos, terrazas y servicio a medida. Galería de nueve vistas operativa. Sin errores observados en consola local.
- Reproducción pública iniciada con el control nativo: cocina 5,56 s, clóset 6,52 s, terrazas 5,29 s y presentación general 7,94 s. Todos alcanzaron readyState 4 sin error de reproducción observado; las resoluciones verificadas fueron 720 × 1280, 478 × 850, 720 × 1280 y 720 × 1280. Las reproducciones se detuvieron al navegar; no se activó autoplay.
- Consola pública sin errores observados. Se conservaron prototipo, noindex/nofollow/noarchive y robots.txt. No se contrataron servicios ni se modificó Mi Plataforma o el receptor de Oficina Digital para Pymes.

Capturas locales excluidas de Git: ambientes-publicados.jpg, cocinas-escritorio.jpg, cocinas-movil.jpg, galeria-cocinas-movil.jpg y video-cocina-publicado.jpg, dentro de docs/qa/.

Límites: la revisión móvil fue por viewport, no en un teléfono físico. Los videos se reprodujeron parcialmente para comprobar decodificación y controles; no se escucharon ni transcribieron íntegramente. No se comprobó la entrega real de mensajes de WhatsApp o correos. La disponibilidad futura depende de GitHub Pages. Continúan pendientes datos comerciales como valores, medidas, materiales específicos y plazos. No queda un impedimento de autorización pendiente para el material de este encargo.
