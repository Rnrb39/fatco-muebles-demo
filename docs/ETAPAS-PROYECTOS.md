# Proyectos por etapas

Actualización: 28 de diciembre de 2026. Se conserva el sitio estático, su enlace de revisión, los contactos y todos los recursos anteriores.

| Proyecto de cocina | Antes | Durante | Después | Portada final |
|---|---:|---:|---:|---|
| Proyecto 01 | 1 | 2 | 4 | IMG_9454 |
| Proyecto 02 | 1 | 1 | 3 | IMG_6960 |
| Proyecto 03 | 1 | 1 | 7 | IMG_7222 |

Los tres proyectos tienen navegación cronológica. Se muestra una fotografía principal por vez y miniaturas de la etapa seleccionada. Cada fotografía puede abrirse completa. La comparación independiente de antes y después se despliega a petición del visitante.

No se activó ningún comparador superpuesto: las fotografías iniciales y finales disponibles presentan diferencias de posición, ángulo o encuadre. Se incorporaron tres comparaciones con fotografías independientes, sin deformar ni ajustar artificialmente los espacios. El componente deslizante queda implementado para futuras parejas compatibles y requiere revisión editorial explícita.

Se reutilizaron las 32 fotografías WebP y los cuatro videos MP4 ya optimizados, junto con sus portadas existentes. No hubo nuevas conversiones. El inventario `MEDIA-LIBRARY.json` registra las nuevas rutas y los hashes de los originales. Los originales permanecen excluidos de Git. Dormitorios, quinchos y terrazas conservan sus 11 fotografías y sus videos; las carpetas de etapas vacías no sustituyen sus galerías.

## Incorporar material

1. Mantener la clasificación del propietario: `imagenes-fatco/<ambiente>/<proyecto>/antes/`, `durante/`, `despues/`. Se admiten etapas ausentes o vacías. Las carpetas actuales de cocina se llaman `cocina/proyecto_cocina_1`, `cocina/proyecto_cocina_2` y `cocina/proyecto_cocina_3`.
2. Confirmar autorización antes de publicar material adicional. Añadir el proyecto a `configuredProjects` en `src/data/spaces.js`, indicando `folder` con la ruta relativa exacta dentro de `imagenes-fatco`, su ambiente, nombre y recursos de video si corresponde. Las tres carpetas actuales se asignan mediante `projectFolders` en ese mismo archivo. No reutilizar una carpeta para proyectos distintos.
3. Ejecutar `node scripts/prepare-library.mjs`. Genera `media` y `stageGroups` en `src/data/media.js`; reconoce originales por SHA-256 y reutiliza sus copias optimizadas aunque cambie la ruta. No editar ese archivo generado. El preparador no mueve ni modifica originales.
4. Seleccionar una `cover` perteneciente a `despues` en la configuración editorial. Si no se selecciona una válida, se utiliza la primera fotografía del resultado. No crear tarjetas para proyectos sin fotografías.
5. Ejecutar `npm run build` y `npm run check`. Para la clasificación actual, ejecutar también `node scripts/check-stages.mjs`; actualizar sus expectativas cuando el propietario cambie las etapas. Publicar con el mecanismo existente y comprobar el commit desplegado y `node scripts/check.mjs --public`.

Las etapas no vacías se ordenan Antes, Durante, Después. Con varias etapas se muestran sus controles; con solo resultado se conserva la galería tradicional. Si todas las carpetas de etapas están vacías, se conserva el arreglo editorial `images` anterior. Una vez que una carpeta tenga etapas con material, esas etapas representan su colección completa: clasificar todas las fotografías del proyecto antes de actualizar para evitar omisiones. Los directorios vacíos no generan controles, mensajes ni tarjetas.

## Comparador deslizante futuro

Después de verificar visualmente que ambas fotografías pertenecen al mismo proyecto y tienen encuadres compatibles, añadir al proyecto:

```js
comparison: {
  mode: 'slider',
  reviewed: true,
  before: 'identificador-de-la-foto-inicial',
  after: 'identificador-de-la-foto-final'
}
```

Los identificadores deben pertenecer a sus respectivas etapas. Además, las relaciones de aspecto deben diferir menos del 1 %. Esa validación geométrica no sustituye la revisión visual. Sin aprobación explícita o con una pareja inválida se conserva la comparación independiente. El componente utiliza imágenes completas y un control HTML nativo de rango, operable con ratón, tacto y teclado, con descripción accesible del porcentaje.

## Verificación realizada

- Comprobador local: ocho rutas, cuatro ambientes, siete proyectos, 32 fotografías, cuatro videos y hashes intactos de los originales.
- Comprobador específico: clasificación exacta de las 21 fotos de cocina, portadas finales, tres etapas, dos etapas, solo resultado, etapas vacías y rechazo de parejas de otro proyecto o de proporciones incompatibles.
- Navegador: los tres proyectos, cambio de etapa, contador, navegación entre vistas, ampliación disponible, comparación independiente desplegable y WhatsApp contextual conservado. Clóset: galería tradicional con cero controles de etapas y cero comparaciones.
- Vista móvil de 390 × 844: controles legibles y página sin desbordamiento horizontal. No se probó en un teléfono físico.
- Control deslizante: escenario local desechable con la misma foto del propietario en ambas capas, sin presentar una transformación ficticia. Verificados arrastre de ratón (76 %), teclas Inicio/Fin y flecha derecha, actualización de recorte y descripción accesible. No se publicó el escenario. El gesto táctil no se comprobó en un dispositivo físico.
- Los videos no se recodificaron ni se modificaron sus rutas. Se conserva el video general. No se repitieron pruebas extensivas de funciones ajenas a este cambio.

## Publicación verificada

GitHub Pages completó correctamente el despliegue de `5cc8f12487c776e946e9b15c398b2ce841fec8a7` en la [ejecución 52406113786](https://github.com/Rnrb39/fatco-muebles-demo/actions/runs/52406113786). `node scripts/check.mjs --public` comprobó 64 archivos con resultado correcto: HTTP 200, comparación de contenido en documentos/módulos y tamaño de recursos multimedia reutilizados. Se verificó además en navegador público el cambio Durante / Después del Proyecto 01, la ruta de ampliación final, la comparación independiente y la ausencia de errores de consola e imágenes rotas en esa vista.

Revisión: https://rnrb39.github.io/fatco-muebles-demo/cocinas.html . El enlace principal anterior permanece en https://rnrb39.github.io/fatco-muebles-demo/ . Evidencia local de la vista publicada: `docs/qa/etapas-publicado.jpg` (excluida del repositorio).
