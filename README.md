# Telar

Plataforma web en español para prepararse al mismo tiempo para los exámenes de admisión de ocho universidades (Tec de Monterrey, UNAM, IPN, Oxford, Cambridge, Harvard, MIT y Stanford), enfocada en la carrera de inteligencia artificial.

## Qué hace

- 128 temas con preguntas que se generan nuevas cada vez, de lo fácil a lo difícil.
- Simulacros con las partes, el tiempo y las reglas de cada examen. Si te sales, se cancelan.
- Repasos por intervalos y ocho técnicas de estudio que cambian según los resultados.
- Calendario de exámenes, becas, papeles y una agenda que acomoda los trámites en las horas libres.
- Tutor y una mascota, Nudo, que da pistas y recordatorios.

## Cómo está hecho

HTML, CSS y JavaScript sin framework. Three.js y GSAP se cargan desde jsDelivr.

| Archivo | Qué tiene |
| --- | --- |
| `temario.js`, `temario2.js` | Temas y generadores de preguntas |
| `app.js` | Navegación, lecciones, avance y guardado |
| `rumbo.js` | Fechas, técnicas y recomendaciones de horario |
| `becas.js` | Becas, papeles, agenda, avisos, temario oficial y Memoriza |
| `real.js` | Simulacros reales |
| `metodo.js`, `nudo.js` | Método de estudio y mascota |
| `herramientas.js`, `instrumentos.js` | Taller: laboratorio, tarjetas, tablero |
| `portada.js`, `escena.js`, `tres.js`, `mapa.js`, `nudo3d.js`, `modelos.js` | Portada y escenas 3D |

## Correrlo

```
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Telar usa funciones de la plataforma donde está publicado. En tu computadora no funcionan el tutor, el guardado en la nube, Google Calendar, la voz ni el dictado.

## Límites

- Las preguntas son originales, no copias de exámenes pasados.
- Varias fechas son estimadas y la app lo indica. Confirma siempre en la página oficial.
- Telar mide qué tan cerca estás de la meta de aciertos. No puede asegurar la admisión.
- No tiene relación con las universidades mencionadas.

## Créditos

Proyecto de PyAutoSolutions. Escenas modeladas en Blender. Luz «Workshop» de Poly Haven (CC0). Three.js (MIT) y GSAP (licencia estándar sin costo).
