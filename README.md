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

El sitio pide primero **Arial Rounded MT Bold** y **KG Miss Kindergarten**, y si no están
instaladas usa **Baloo 2** y **Gochi Hand** (Google Fonts) como reemplazo.

Para que *todos* los visitantes vean las originales hay que servirlas como webfont:

1. Deja los archivos en `assets/fonts/`, por ejemplo:
   - `assets/fonts/KGMissKindergarten.woff2`
   - `assets/fonts/ArialRoundedMTBold.woff2`
2. En `assets/style.css`, añade el `src: url(...)` dentro de los `@font-face`
   que ya están al principio del archivo.

> Ojo con la licencia: KG Miss Kindergarten es gratis para uso personal (uso comercial requiere
> licencia de Kimberly Geswein) y Arial Rounded MT Bold es de Monotype. Si no hay licencia web,
> conviene quedarse con los reemplazos.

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

## Cómo se publica

Es un sitio estático: no hay que compilar nada. Cualquier cambio subido a la rama `main`
aparece en la web en 1–2 minutos.

```bash
git add -A
git commit -m "lo que cambies"
git push
```
