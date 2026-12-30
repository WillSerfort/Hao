# Plato y Pesa

App de alimentación y entrenamiento en español. Funciona como página web en el celular y en el computador.

**Qué hace**

- Ocho preguntas (edad, estatura, peso, objetivo, salud, dieta, gustos, entreno) y calcula el máximo de calorías, los macros y el agua del día.
- Registro de comidas con foto del plato, buscando en una lista de 106 alimentos o escribiendo lo que comiste. Un círculo se llena hasta el 100 %.
- Menú diario y 35 recetas que respetan dieta, alergias y gustos. También puede crear recetas nuevas con Claude.
- Rutinas para gimnasio o casa, en tres niveles y cuatro objetivos, con 63 ejercicios dibujados y animados, y reemplazos cuando falta una máquina.
- Sesión de entreno con series, descanso, tiempo, récords y calorías quemadas (con rango según la técnica).

**Cómo abrirla en tu computador**

```bash
python3 -m http.server 8000
```

Luego entra a <http://localhost:8000>. El cálculo con foto, el texto libre y la creación de recetas usan Claude y solo funcionan en la versión publicada en claude.ai. Todo lo demás funciona igual; los datos quedan en el navegador.

**Archivos**

| Archivo | Contenido |
|---|---|
| `js/datos-alimentos.js` | Alimentos por 100 g y recetas (las calorías se suman desde los ingredientes) |
| `js/datos-ejercicios.js` | Ejercicios, instrucciones y posturas |
| `js/calculos.js` | Metas, menú, rutinas, calorías quemadas y récords |
| `js/figura.js`, `js/platos.js` | Dibujos de personas, máquinas y platos |
| `js/almacen.js` | Guardado en el navegador y en el espacio privado de cada persona |
| `js/claude.js` | Preguntas a Claude (foto, texto, internet, recetas) |
| `js/app.js`, `css/app.css` | Pantallas y estilo |

**Pruebas**

```bash
node --test tests/*.test.js
```

**Fuentes de los cálculos:** Mifflin-St Jeor (1990), Henry (2005) para menores de 18 y el [Compendio de Actividad Física 2024](https://pacompendium.com/conditioning-exercise). Son estimaciones y no reemplazan a un profesional de la salud.
