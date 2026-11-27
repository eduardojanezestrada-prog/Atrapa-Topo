// Variables del juego
let tiempo = 15;
let posicionTopo = -1;
let aciertos = 0;
let fallos = 0;
let puntos = 0;
let golpeado = false;
let jugando = false;

// Temporizadores
let temporizadorTopo;
let temporizadorTiempo;

let casillas = document.querySelectorAll('.casilla');

// Recuperar el récord almacenado
let record = Number(localStorage.getItem("recordPuntos")) || 0;

// Mostramos el record en la página
document.getElementById('record').innerText = record;

// Iniciar juego
function iniciarJuego() {
     // Detener el temporizador anterior
     clearInterval(temporizadorTiempo);
     clearInterval(temporizadorTopo);

     // Reiniciar variables
     tiempo = 15;
     posicionTopo = -1;
     aciertos = 0;
     fallos = 0;
     golpeado = false;
     jugando = true;

     // Actualizamos marcadores
     document.getElementById('tiempo').innerText = tiempo;
     document.getElementById('aciertos').innerText = aciertos;
     document.getElementById('mensaje').innerText = '';
     document.getElementById('fallos').innerText = fallos;

     // Mostrar el primer topo
     mostrarTopo();

     // Iniciar el contador del tiempo
     temporizadorTiempo = setInterval(actulizarTiempo, 1000)
}

// Mostrar el topo en una casilla aleatoria
function mostrarTopo() {
     // Vaciar todas las casillas
     for (let i = 0; i < casillas.length; i++) {
          casillas[i].innerHTML = '';
     }
     // Elegir una posición diferente a la anterior
     let nuevaPosicion;

     do{
          nuevaPosicion = Math.floor(Math.random() * 9);
     } while (nuevaPosicion === posicionTopo)
     
     // Guardar nueva posición
     posicionTopo = nuevaPosicion;
     golpeado = false;

     // Mostrar el topo
     casillas[posicionTopo].innerHTML = '<img src="topo.png" alt="Topo">';

     // Generar un tiempo aleatorio entre 500 y 1000 ms
     let intervalo = Math.floor(Math.random() * 501) + 500;

     // Programar el siguiente movimiento del topo
     temporizadorTopo = setTimeout(mostrarTopo, intervalo);
}

function golpear(posicion) {
     if (jugando) {
          if (posicion === posicionTopo && !golpeado) {
               aciertos++;
               golpeado = true;
               puntos += 10;
               
               document.getElementById('aciertos').innerText = aciertos;
          } else if (posicion !== posicionTopo) {
               fallos++;
               puntos -= 5;
               
               document.getElementById('fallos').innerText = fallos;
          }
          document.getElementById('puntos').innerText = puntos;
     }
}

function actulizarTiempo() {
     tiempo--;
     document.getElementById('tiempo').innerText = tiempo;

     if (tiempo === 0) {
          finalizarJuego();
     }
}

function finalizarJuego() {
     jugando = false;

     // Detener los temporizadores
     clearInterval(temporizadorTiempo);
     clearTimeout(temporizadorTopo);

     // Ocultar el topo
     casillas[posicionTopo].innerHTML = '';
     posicionTopo = -1;

     if (puntos > record) {
          record = puntos;

          // Guardamos el nuevo récord
          localStorage.setItem("recordPuntos", record);

          // Actualizar el marcador del récord
          document.getElementById('record').innerText = record;
     }

     // Mostrar mensaje final
     document.getElementById('mensaje').innerText = `¡Tiempo terminado! Has conseguido ${puntos} puntos.`; 
}