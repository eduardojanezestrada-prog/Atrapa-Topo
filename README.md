# 🔨 Atrapar el Topo

Un clásico juego web tipo *Whac-A-Mole* desarrollado con tecnologías web nativas (HTML, CSS y JavaScript), donde el objetivo es poner a prueba tus reflejos golpeando al topo tantas veces como sea posible antes de que se agote el tiempo[cite: 1, 2].

## 📋 Características

* **Tablero dinámico:** Cuadrícula de 3x3 donde el topo aparece en posiciones aleatorias sin repetir la misma casilla de forma consecutiva[cite: 1, 2].
* **Velocidad variable:** El topo cambia de posición en intervalos aleatorios de entre 500 ms y 1000 ms[cite: 2].
* **Sistema de puntuación:**
  * **Acierto:** +10 puntos[cite: 2].
  * **Fallo:** -5 puntos si haces clic en una casilla vacía[cite: 2].
* **Persistencia de récord:** Guarda automáticamente tu puntuación máxima en el navegador mediante `localStorage`[cite: 2].
* **Contrarreloj:** Partidas rápidas de 15 segundos de duración[cite: 1, 2].

## 🚀 Cómo jugar

1. Abre el archivo `atraparTopo.html` en tu navegador web favorito[cite: 1].
2. Haz clic en el botón **Iniciar juego**[cite: 1].
3. Haz clic sobre el topo cada vez que aparezca en alguna de las casillas del tablero[cite: 1, 2].
4. Al finalizar los 15 segundos, comprueba tu puntuación final e intenta superar tu propio récord[cite: 1, 2].

## 📂 Estructura del proyecto

```text
├── atraparTopo.html   # Estructura principal del tablero y marcadores
├── estilosTopo.css    # Estilos visuales, diseño del tablero y botones
├── atraparTopo.js     # Lógica del juego, temporizadores y sistema de récords
└── topo.png           # Imagen del personaje del topo
```[cite: 1, 2, 3, 4]

## 🛠️ Tecnologías utilizadas

* **HTML5:** Estructura semántica de la interfaz y tabla del tablero[cite: 1].
* **CSS3:** Diseño centrado, estilos de las casillas e interactividad visual[cite: 3].
* **JavaScript (ES6+):** Manipulación del DOM, gestión de intervalos (`setInterval` / `setTimeout`) y almacenamiento local (`localStorage`)[cite: 2].
