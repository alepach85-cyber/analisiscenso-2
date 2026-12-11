# Habitar · Argentina en datos

Trabajo práctico N.º 2 de **IA Generativa para Todos**, Nodo Tecnológico de Catamarca. Explorador del Censo 2022 basado en las 13 hojas temáticas de la planilla del curso.

## Sitio publicado

[Ver los tableros en Vercel](https://analisiscenso-2-publicar.vercel.app/)

Publicado y verificado en producción. La publicación se realizó mediante carga directa del archivo HTML completo. Los cambios en GitHub no se despliegan automáticamente: para preparar una nueva carga, ejecutar `node preparar-vercel.cjs` y subir el archivo generado al proyecto existente en Vercel.

## Abrir la web

Abrí `index.html` en un navegador. Los datos se cargan desde `datos.js`, sin solicitudes a servicios externos, por lo que también funciona al abrir la carpeta directamente.

Para servirla localmente, desde esta carpeta podés ejecutar `python -m http.server 8000` y visitar `http://localhost:8000`.

## Contenido

- **Panorama:** indicadores de Argentina y Catamarca, evolución censal, comparación de servicios y conectividad.
- **Provincias:** ranking por población, crecimiento o densidad; dispersión de densidad e internet; burbujas de superficie, densidad y población. Control para incluir o excluir CABA.
- **Hogares:** combustible principal para cocinar, coberturas por provincia y mapa de calor de servicios.
- **Población:** pirámide de edades, envejecimiento, cobertura de salud y sexo registrado al nacer.
- **Educación:** embudo de umbrales acumulados y máximo nivel educativo completo/incompleto.
- **Catamarca:** radar de indicadores, brechas en puntos porcentuales y ranking de los 16 departamentos.
- **Datos y fuentes:** tablas de las 13 hojas, búsqueda, CSV filtrado, JSON completo, metodología y controles.

## Publicar en GitHub y Vercel

1. Crear en tu cuenta de GitHub un repositorio **público** con el nombre `analisiscenso-2`.
2. Subir el contenido de esta carpeta. `index.html` debe estar en la raíz del repositorio, junto con `app.js`, `styles.css`, `datos.js`, `datos.json`, `favicon.svg`, `vercel.json` y este README.
3. En Vercel, importar ese repositorio. Elegir **Other** como framework. No se necesita instalación de dependencias ni comando de compilación. La raíz contiene los archivos para servir; `vercel.json` lo configura.
4. Desplegar y abrir la URL de producción devuelta por Vercel. El nombre exacto del dominio depende de su disponibilidad: no hay una URL reservada en esta carpeta.
5. Verificar la URL sin sesión iniciada para que el profesor pueda verla. Si hay protección de acceso, revisar su configuración antes de entregar.

Documentación de referencia: [crear repositorio](https://docs.github.com/en/get-started/start-your-journey/creating-a-repository-for-your-project-on-github), [configuración de compilación en Vercel](https://vercel.com/docs/builds/configure-a-build) y [configuración con vercel.json](https://vercel.com/docs/project-configuration/vercel-json).

## Datos y decisiones de análisis

Los valores se conservan según `datos_censo_2022 (1).xlsx`. Los enlaces a INDEC son las fuentes declaradas por la planilla; no se afirma haber contrastado cada cifra contra los originales oficiales.

- Las 24 jurisdicciones suman **45.892.285** habitantes.
- Los 16 departamentos de Catamarca suman **429.562** habitantes.
- Los combustibles suman los hogares de cada provincia; el agregado nacional es **15.932.302**.
- La pirámide de edades suma **45.886.580**, con una diferencia de **5.705** respecto del total nacional. Se documenta y no se corrige con supuestos.
- Salud considera población en viviendas particulares: **45.618.787** para Argentina y **427.625** para Catamarca. Sexo se refiere a población total. No se mezclan los denominadores.
- El embudo tiene etapas acumuladas: no se suman y no representan una cohorte ni abandono escolar.
- Las celdas vacías se conservan como `null` y se muestran como **Sin dato**. En nivel educativo, los casos sin desglose se representan en gris.
- Diferencias de porcentajes se expresan en **puntos porcentuales**. La correlación no demuestra causalidad.

`datos.json` conserva títulos, columnas, filas, notas, fuentes y filas de encabezado. `datos.js` contiene el mismo objeto para habilitar la apertura sin servidor. El hash SHA-256 permite identificar la versión del Excel utilizado.

## Tecnología

HTML, CSS, JavaScript y gráficos SVG propios. Sin framework, bibliotecas remotas, fuentes externas, claves, analítica ni servicios de pago requeridos por el código. Diseño adaptable y navegación por teclado, etiquetas textuales y tablas alternativas para los gráficos. En pantallas pequeñas los gráficos anchos tienen desplazamiento horizontal.

## Verificación realizada

Se verificaron las siete secciones mediante ejecución de JavaScript en un entorno de prueba, los cambios de ámbito, los 24 filtros provinciales, las 13 tablas, búsquedas con y sin acentos, los valores de correlación y la conciliación de totales. Los datos exportados se compararon con las celdas del Excel original.

Se verificó la web pública sin iniciar sesión en Vercel. Las siete secciones cargan sin errores de JavaScript. Se probaron el cambio Argentina/Catamarca, la inclusión de CABA, la búsqueda por provincia y el JSON descargable (13 hojas y 185 filas). Se revisaron los gráficos en escritorio y el diseño a 390 px de ancho, sin desbordamiento horizontal de la página.

Repositorio público: https://github.com/alepach85-cyber/analisiscenso-2.

## Entrega del curso

El enunciado exige **dos enlaces**: repositorio público de GitHub y web de producción en Vercel. El archivo ZIP y esta carpeta son materiales preparatorios; no reemplazan esos enlaces.

Enviar el correo manualmente desde la casilla de inscripción a `ingdmaldonado@gmail.com`, asunto `TP 02 - IA GENERATIVA`, con apellido, nombre completo y DNI. Plazo indicado: **11/12/2026 a las 23:59**. Los datos personales corresponden al correo y no deben incorporarse al sitio ni al repositorio público.
