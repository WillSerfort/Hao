# Plato y Pesa

App de alimentación y entrenamiento en español. Funciona como página web en el celular y en el computador.

**Comida**

- Ocho preguntas (edad, estatura, peso, objetivo, salud, dieta, gustos, entreno) que calculan el máximo de calorías, los macros y el agua del día.
- Diario por desayuno, almuerzo, snack y cena, con foto del plato, foto de la etiqueta nutricional, búsqueda en 231 alimentos o texto libre. Un círculo se llena hasta el 100 %.
- Correcciones con palabras («el pollo era frito»), favoritas, recientes, alimentos propios y repetir lo del día anterior.
- Menú diario y 35 recetas que respetan dieta, alergias y gustos.

**Gimnasio**

- Rutinas para gimnasio o casa, en tres niveles y cuatro objetivos, con 63 ejercicios animados y reemplazos cuando falta una máquina. También rutinas propias, armadas a mano o pedidas a Claude.
- En cada serie se ve lo que hiciste la vez anterior, y la app sugiere cuándo subir el peso. Incluye descanso, calentamiento, discos por lado y notas.
- Otras 19 actividades (caminar, fútbol, bicicleta, baile…) con su gasto aproximado.

**Salud**

- Pregunta por pulmones (asma, EPOC, otra enfermedad), otras condiciones, señales al hacer esfuerzo y lesiones, más un espacio para escribir lo que sea.
- Reglas fijas por condición: calentamiento, más descanso, tope de nivel, comidas más parejas o permiso médico antes de entrenar. En los entrenos, quien tiene algo respiratorio ve un botón «Me falta el aire».
- Análisis con Claude: hace hasta tres preguntas y entrega cuidados para comer y entrenar. Sus ajustes pasan por `ajustesSeguros()`, que solo acepta valores conocidos y hacia más cuidado; nunca quitan una regla fija.

**Progreso**

- Resumen de 7 días, calorías por semana, mes o trimestre, calendario, mapa de músculos, récords e historial por ejercicio.
- Peso meta con fecha estimada. No se ofrece a menores de 18, en embarazo ni con historia de trastorno alimentario, y nunca bajo un peso saludable.

**Cómo abrirla en tu computador**

```bash
python3 -m http.server 8000
```

Luego entra a <http://localhost:8000>. Las fotos, el texto libre, las recetas nuevas y las rutinas a pedido usan Claude y solo funcionan en la versión publicada en claude.ai. Todo lo demás funciona igual; los datos quedan en el navegador.

**Archivos**

| Archivo | Contenido |
|---|---|
| `js/datos-alimentos.js` | Alimentos por 100 g y recetas (las calorías se suman desde los ingredientes) |
| `js/datos-ejercicios.js` | Ejercicios, instrucciones y posturas |
| `js/calculos.js` | Metas, menú, rutinas, calorías quemadas y récords |
| `js/figura.js`, `js/platos.js`, `js/cuerpo.js` | Dibujos de personas, máquinas, platos y músculos |
| `js/graficos.js` | Gráficos de barras y de línea |
| `js/almacen.js` | Guardado en el navegador y en el espacio privado de cada persona |
| `js/claude.js` | Preguntas a Claude (foto, etiqueta, texto, internet, recetas, rutinas, salud) |
| `js/app.js`, `css/app.css` | Pantallas y estilo |

**Pruebas**

```bash
node --test tests/*.test.js
```

**Fuentes de los cálculos:** Mifflin-St Jeor (1990), Henry (2005) para menores de 18 y el [Compendio de Actividad Física 2024](https://pacompendium.com/conditioning-exercise). Son estimaciones y no reemplazan a un profesional de la salud.
