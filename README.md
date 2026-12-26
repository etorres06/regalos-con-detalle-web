# Regalos con Detalle — web pública QA-003B

**Estado:** preparada para revisión y despliegue, **NO publicada ni aprobada**. Base visual QA-003B. Los archivos se pueden subir a un repositorio GitHub sin instalar dependencias.

## Estructura

- `index.html` — landing y lógica de cotización múltiple.
- `catalogo.js` — fuente de datos que carga la web sin `fetch`, compatible con hosting estático y apertura local.
- `catalogo.json` — copia legible para futuras actualizaciones; **no se sincroniza automáticamente** con `catalogo.js`.
- `assets/` — fotografías WebP originales y material editorial.
- `analytics-config.js` y `analytics.js` — GA4 opcional, **apagado** hasta autorización.
- `_headers` — cabeceras básicas de seguridad en Cloudflare Pages.
- `404.html` — página de error.

## Configuración de Cloudflare Pages desde GitHub

1. Cree un repositorio GitHub (recomendado **privado** hasta aprobar los datos comerciales). Descomprima este ZIP y suba **el contenido de esta carpeta directamente a la raíz** del repositorio. El archivo `index.html` debe verse en la raíz.
2. En Cloudflare, elija **Workers & Pages → Create application → Pages → Connect to Git** (los nombres del panel pueden variar). Autorice acceso al repositorio seleccionado.
3. Configuración: **Framework preset = None**, **Build command = vacío** (si exige valor: `exit 0`), **Build output directory = `.`**, **Root directory = `/`**, **Production branch = `main`**.
4. Antes de autorizar un despliegue público, pase el checklist de `CHECKLIST_PUBLICACION.md`. **Conectar una rama de producción puede publicar inmediatamente y actualizarse al hacer push**.
5. En Pages, tras despliegue autorizado, Cloudflare dará HTTPS en `*.pages.dev`. Pruebe todos los flujos.

No hace falta Node.js, npm, instalación de frameworks ni un repositorio de CRM.

## Actualizaciones con Git

- Modifique archivos en una rama de trabajo y revise el cambio antes de fusionarlo a `main`.
- Para actualizar textos o imágenes, cambie sus archivos con nombres versionados cuando corresponda.
- Para productos, actualice `catalogo.js` **y** `catalogo.json`, conservando la misma estructura. No publique sin validar `imagenAprobada`, precio y presentación.
- Cloudflare Pages conectado por Git despliega automáticamente cambios en la rama de producción. Para evitar publicación accidental, mantenga pendiente la conexión o controle la rama designada.
- No suba archivos de clientes, conversaciones, Excel B2B, CRM ni datos privados al repositorio de la web.

## Analytics

**Cloudflare Web Analytics:** habilítelo en el proyecto desde el panel de Cloudflare cuando exista un despliegue autorizado. Cloudflare puede inyectar automáticamente su beacon en Pages; no añadimos token ficticio.

**GA4:** no está activo. Después de aprobar la política de medición y crear la propiedad de GA4, configure `analytics-config.js` con `G-...` y `enabled:true`. El sitio registrará el evento `whatsapp_click` cuando se pulse un botón, no cuando el usuario envíe un mensaje ni cuando compre. UTM en la URL ayudan a atribuir la campaña.

## Dominio propio

Desde el proyecto de Cloudflare Pages, abra **Custom domains → Set up a custom domain**. Necesitará autorización y acceso al DNS del dominio existente. No registrar ni comprar dominios en esta fase. Verifique HTTPS y redirecciones tras el cambio.

Documentación oficial: https://developers.cloudflare.com/pages/configuration/git-integration/ y https://developers.cloudflare.com/pages/how-to/web-analytics/
