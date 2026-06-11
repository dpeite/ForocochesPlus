# Capturas de pantalla

Esta carpeta es para las **capturas reales** de la extensión. Ahora mismo la landing
usa mockups hechos con HTML/CSS como placeholder; cuando tengas capturas reales,
déjalas aquí y sustituye el mockup por una `<img>` en `site/index.html`.

## Cómo sustituir un mockup por una captura real

En `site/index.html` busca los comentarios marcados con `SUSTITUIR por captura real`.
Por ejemplo, en el spotlight de la página de opciones encontrarás:

```html
<!-- SUSTITUIR por captura real: <img src="assets/screenshots/opciones.png" alt="Página de opciones"> -->
<div class="spotlight__visual">
  <div class="browser browser--app"> ... mockup ... </div>
</div>
```

Reemplaza el `<div class="browser ...">...</div>` interior por:

```html
<div class="spotlight__visual">
  <img class="shot" src="assets/screenshots/opciones.png" alt="Página de opciones de Forocoches+" />
</div>
```

Y añade esta regla a `site/styles.css` (si quieres el mismo marco redondeado):

```css
.shot { border-radius: var(--radius-lg); border: 1px solid var(--border); box-shadow: var(--shadow-lg); }
```

## Capturas sugeridas

| Archivo | Qué mostrar | Dónde se usa |
|---|---|---|
| `hero.png` | Listado de un subforo con hilos ocultos + popup abierto | Mockup del hero |
| `opciones.png` | Página de opciones — gestión de palabras filtradas | Spotlight «Filtra por subforo» |
| `modos-rapidos.png` | Popup con los modos rápidos (toggles) | Spotlight «Modos rápidos» |
| `og.png` | Imagen social 1200×630 (logo + claim) → va en `site/assets/img/og.png` | Open Graph / redes |

## Recomendaciones

- **Formato:** PNG (nítido) o WebP (más ligero).
- **Ancho:** ~1200–1600 px para que se vean bien en pantallas Retina.
- **Tema:** si la landing tiene modo claro y oscuro, idealmente captura sobre fondo neutro
  o aporta dos versiones.
- **`og.png`:** 1200×630 px exactos. Es la miniatura que aparece al compartir el enlace
  en WhatsApp, X, Telegram, etc.
