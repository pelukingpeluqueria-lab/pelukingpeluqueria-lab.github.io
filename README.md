# Peluking · web

Sitio publicado con GitHub Pages en **https://pelukingpeluqueria-lab.github.io**

## Qué hay aquí

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La página completa: hero, servicios, la visita, el salón, primera visita y contacto |
| `assets/style.css` | Colores de marca, tipografías, tarjetas y animaciones |
| `assets/app.js` | Menú móvil, cabecera al hacer scroll y revelado de secciones |
| `assets/logo-peluking.svg` | Logo completo en color (con "Peluquería Infantil"), para el pie |
| `assets/logo-marca.svg` | Logo sin el subtítulo, para la cabecera (se lee mejor en pequeño) |
| `assets/isotipo.svg` | Solo el símbolo de la corona; también es el favicon |
| `assets/img/ilustracion-salon.jpg` | Ilustración del hero (recortada del flyer original) |
| `assets/img/og-peluking.jpg` | Imagen que aparece al compartir el enlace en WhatsApp o redes |
| `404.html` | Página de error con la marca |

## Colores

Tomados del cartel original:

- Naranja `#F1881E`
- Ocre `#A9A263`
- Teal `#3A93A9`
- Azul `#2B7FB0`
- Frambuesa `#A8455F`
- Crema de fondo `#FFF8F0`

## Tipografías

Se sirven desde el propio sitio en `assets/fonts/` (formato `woff2`, ~22 KB y ~18 KB):

- `arial-rounded-mt-bold.woff2` → familia CSS `Peluking Round` (títulos y botones)
- `kg-miss-kindergarten.woff2` → familia CSS `Peluking Hand` (palabras sueltas: "trenzas",
  "¡Hola!", el lema del pie)

Van con `preload` y `font-display: swap`, y los `@font-face` están al principio de
`assets/style.css`. El cuerpo de texto sigue usando **Nunito** de Google Fonts.

> Nota de licencias: KG Miss Kindergarten es gratis para uso personal; para uso comercial
> Kimberly Geswein pide un pago único de US$ 5. Arial Rounded MT Bold es de Monotype.
> Si prefieres una alternativa libre, **Varela Round** (OFL) es casi idéntica a Arial Rounded.

## Datos que hay que revisar

Ahora mismo la web dice:

- Dirección: **Francisco de Toledo 5630**
- WhatsApp: **+56 9 4851 9970** (`56948519970` en los enlaces `wa.me`)
- Instagram y TikTok: **@Peluking24**
- Horario: "con cita previa" (sin días ni horas concretas)
- Precios: no se muestran; se invita a preguntar por WhatsApp

Todo eso se cambia en `index.html`. Los precios, si se quieren mostrar, irían dentro de
cada `<article class="tarjeta">` en la sección `#servicios`.

## Efectos de la cabecera y el pie

- El logo es **responsivo**: en escritorio se ve el logo completo (isotipo + "Peluking ·
  Peluquería Infantil", `assets/logo-marca.svg`) con sombra cálida y destello al pasar el ratón;
  en móvil (≤ 720 px) se cambia por **solo el isotipo** dentro de un badge circular blanco con
  anillo y halo que pulsa, el símbolo se balancea y dos estrellas parpadean a sus lados.
- La barra lleva además un lavado de color (naranja → crema → teal), tres "auras" difuminadas que
  se mueven lento, confeti de puntos y una línea de degradado animada en el borde inferior.
- En móvil las auras se desactivan (rendimiento) y el menú desplegable muestra el isotipo
  como marca de agua.
- El pie tiene un **borde de nubes** que lo separa de la sección anterior, degradados de marca,
  un resplandor cálido, confeti flotante y el isotipo en grande como marca de agua.
- Todo respeta `prefers-reduced-motion`: con esa preferencia activada no se mueve nada.

## Preloader

Al abrir la web aparece una pantalla completa en crema con confeti:

- El **isotipo flota y se balancea** en el centro.
- Una **barra de degradado de marca** se llena mientras unas **tijeras SVG** la van cortando.
- Debajo, frases en manuscrita que rotan: *"Cortando el flequillo"*, *"Peinando las melenas"*,
  *"Haciendo trenzas"*, *"¡Casi listo!"*.

Se queda un mínimo de **1,4 s** y tiene un tope de **3,2 s** por si algún recurso tarda; sale
deslizándose hacia arriba. Con `prefers-reduced-motion` desaparece al instante y sin JavaScript
una animación CSS lo oculta sola a los 3,4 s.

## Menú móvil

Ocupa la pantalla completa bajo la cabecera, con fondo crema degradado y confeti de marca:

- Las cuatro secciones van como **tarjetas blancas** con punto de color, flecha y sombra dura;
  entran escalonadas con un pequeño rebote.
- En el centro aparece el lema *"Un día diferente, lleno de risas y sonrisas"* y el isotipo
  como marca de agua.
- Cierra con el **CTA de WhatsApp** y el teléfono.
- Bloquea el scroll del fondo, oculta el botón flotante mientras está abierto, se cierra al
  tocar cualquier enlace y con `Escape` (devolviendo el foco al botón del menú).

## Crédito del estudio

La línea inferior del pie enlaza a **https://edgarfdesign.github.io/** con el isologo de
Edgar F. Design incrustado como **SVG en línea** (no como `<img>`), con `fill: currentColor`:

- hereda el color del texto del crédito (blanco cálido sobre el pie oscuro);
- al pasar el ratón se tiñe de ámbar y gira un poco;
- al ser vectorial se ve nítido a cualquier tamaño.

La versión suelta del archivo está en `assets/img/edgarfdesign.svg`. Ojo: usada como `<img>`
se pinta en negro, porque `currentColor` no tiene contexto fuera del documento.

## Cómo se publica

Es un sitio estático: no hay que compilar nada. Cualquier cambio subido a la rama `main`
aparece en la web en 1–2 minutos.

```bash
git add -A
git commit -m "lo que cambies"
git push
```
