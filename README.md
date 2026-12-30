# Regalos con Detalle — WEB-004

Rama de revisión sobre la base visual QA-003B. La publicación requiere aprobación del propietario técnico.

## Estructura

- `index.html` — landing y lógica de cotización múltiple.
- `catalogo.js` — fuente de datos que carga la web sin `fetch`, compatible con hosting estático y apertura local.
- `catalogo.json` — copia legible para futuras actualizaciones; **no se sincroniza automáticamente** con `catalogo.js`.
- `assets/` — fotografías WebP originales y material editorial.
- `analytics-config.js` y `analytics.js` — GA4 opcional, **apagado** hasta autorización.
- `_headers` — cabeceras básicas de seguridad en Cloudflare Pages.
- `404.html` — página de error.
- `robots.txt` y `sitemap.xml` — rastreo del sitio público de Cloudflare Workers.

## Revisión local para el Tester

Sirva la raíz con `python3 -m http.server 8000 --bind 127.0.0.1` y abra `http://127.0.0.1:8000/`. El sitio es estático y no requiere compilación. El repositorio incluye `_headers` y `404.html`. La configuración remota de Workers se administra fuera del repositorio.

1. Pruebe a 320, 390, 768, 1024 y 1440 px. Compruebe menú, enlaces, Tab, Escape, animaciones y persistencia del tema tras recargar.
2. Antes de pulsar enlaces de WhatsApp, intercepte las aperturas en la consola local con `window.open = url => console.log(decodeURIComponent(url))`. Repita después de cada recarga. Verifique el destino exclusivo `https://wa.me/573108694736` y el texto de cada consulta sin enviar mensajes.
3. Revise las cinco etapas, el aviso sobre IA y la ausencia de galería. Para mantenimiento, `renderIdeas` recibe un contenedor y una lista con `imagen`, `alt`, `titulo` y `aprobada`. Solo incorpore material autorizado para publicación.
4. Filtre por velitas, decoración y papelería. Deben aparecer 2, 2 y 1 productos respectivamente. Restablezca la vista completa, abra cada detalle y verifique que se vea la fotografía completa.
5. Combine 3 presentaciones de RCD-001 con 12 de RCD-002. Verifique el subtotal de 30.000 COP correspondiente solo a RCD-001. Edite cantidades y compruebe la primera pulsación de Quitar tras editar, el foco, el vaciado y el envío deshabilitado con la lista vacía. Los mensajes deben incluir RCD, presentación y cantidad. NAV queda en los datos de origen.
6. Confirme los precios pendientes de RCD-002, RCD-003 y RCD-005 en las preguntas frecuentes. Revise metadatos, URL canónica, sitemap y robots. Si cambia el dominio, actualice las URLs absolutas de los tres archivos.

## Actualizaciones con Git

- Modifique archivos en una rama de trabajo y revise el cambio antes de fusionarlo a `main`.
- Para actualizar textos o imágenes, cambie sus archivos con nombres versionados cuando corresponda.
- Para productos, actualice `catalogo.js` **y** `catalogo.json`, conservando la misma estructura. No publique sin validar `imagenAprobada`, precio y presentación.
- No suba archivos de clientes, conversaciones, Excel B2B, CRM ni datos privados al repositorio de la web.

## Analytics

**Cloudflare Web Analytics** está integrado en `index.html`. Evite duplicar el beacon. En pruebas locales, intercepte las solicitudes a Cloudflare Insights para evitar tráfico de prueba. La recepción de métricas se comprueba en el panel autorizado.

**GA4:** no está activo. Después de aprobar la política de medición y crear la propiedad de GA4, configure `analytics-config.js` con `G-...` y `enabled:true`. El sitio registrará el evento `whatsapp_click` cuando se pulse un botón, no cuando el usuario envíe un mensaje ni cuando compre. UTM en la URL ayudan a atribuir la campaña.

## Referencia histórica para Cloudflare Pages

Estas instrucciones de QA-003B corresponden a una configuración alternativa en Pages. El sitio vigente utiliza Workers.

### Configuración de Cloudflare Pages desde GitHub

1. Cree un repositorio GitHub (recomendado **privado** hasta aprobar los datos comerciales). Descomprima este ZIP y suba **el contenido de esta carpeta directamente a la raíz** del repositorio. El archivo `index.html` debe verse en la raíz.
2. En Cloudflare, elija **Workers & Pages → Create application → Pages → Connect to Git** (los nombres del panel pueden variar). Autorice acceso al repositorio seleccionado.
3. Configuración: **Framework preset = None**, **Build command = vacío** (si exige valor: `exit 0`), **Build output directory = `.`**, **Root directory = `/`**, **Production branch = `main`**.
4. Antes de autorizar un despliegue público, pase el checklist de `CHECKLIST_PUBLICACION.md`. **Conectar una rama de producción puede publicar inmediatamente y actualizarse al hacer push**.
5. En Pages, tras despliegue autorizado, Cloudflare dará HTTPS en `*.pages.dev`. Pruebe todos los flujos.

No hace falta Node.js, npm, instalación de frameworks ni un repositorio de CRM.

### Dominio propio

Desde el proyecto de Cloudflare Pages, abra **Custom domains → Set up a custom domain**. Necesitará autorización y acceso al DNS del dominio existente. No registrar ni comprar dominios en esta fase. Verifique HTTPS y redirecciones tras el cambio.

Documentación oficial: https://developers.cloudflare.com/pages/configuration/git-integration/ y https://developers.cloudflare.com/pages/how-to/web-analytics/
