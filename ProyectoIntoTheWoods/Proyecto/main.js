alert("Estas a punto de entrar a una historia interactiva.");

//Le pedimos un numero para iniciar la historia al usuario, este numero entra a comparación y no 
// permite avanzar hasta que sea uno de los 3 numeros correctos
let Inicio = Number(prompt("¿Estas seguro de continuar?"));

while (Inicio !== 0 && Inicio !== 1 && Inicio !== 25) {
    Inicio = Number(prompt("Número inválido. Intenta con los números de las instrucciones...:"));
}

//Cuando se recibe un de los 3 numeros correctos, entonces se puede ejecutar una de las 3 opciones
switch(Inicio){
    case 1:
        alert("Bien, entonces diviertete.");
        break;
    case 0:
        ErrorP();
        break;
    case 25:
        alert("Revisa la consola para una pista");
        console.log("El numero ingresado en binario.");
        break;
}





/*--------------------> FUNCIONES PARA PARTES DE LA HISTORIA <--------------------*/

    //Aqui, consideramos que la historia entonces avanza, ya sea 1 o 25 la respuesta, esto es lo que continua
    //Vamos a mostrar los primeros parrafos de esta historia
    const parrafo1 = document.createElement('p');
    parrafo1.innerHTML = "Despertar en medio de un bosque sin saber cómo llegaste ahí nunca es ideal, para nadie, pero ¿Que puedes hacer cuando ya estás aquí?";

    const parrafo2 = document.createElement('p');
    parrafo2.innerHTML = "Primero que nada, quiero darte la bienvenida a esta página, es interactiva y quiero hacer una pequeña historia de opciones, y cómo entraste aquí, asumo que quieres participar.";

    const parrafo3 = document.createElement('p');
    parrafo3.innerHTML = "Entonces aquí estamos, en un bosque oscuro y sin ruido, con nada más que una rara luz blanca alumbrando tu camino. ¿Te parece si exploramos por una salida?";

    const contenedorTexto = document.querySelector('.CajaTexto');
    contenedorTexto.append(parrafo1, parrafo2, parrafo3);

crearBotones();



//Continuación en la historia
function parte1(){
    reproducirMusica()
    contenedorTexto.style.color="gray";
    document.body.style.backgroundImage = "url('./imagenes/BGpagina2.jpg')";
    escribirTexto('Hmm... El paisaje no cambió mucho, pero sí un poco. Al menos ahora hay sonido, ¿Que tal eh? Mejor, para ser honestos.Ya que elegiste la opción correcta, déjame te cuento una parte de la historia de este bosque.Hace unos años solía escuchar mucho historias de terror. Siempre me gustaron, y algo que siempre me intriga eran las historias de los bosques. Siempre llenos de animales extraños, de sonidos raros, siempre había alguna historia de la naturaleza comportándose diferente, extraña... Podemos seguir avanzando, o simplemente quedarnos aquí, depende de ti.',30);

    const botones = document.querySelectorAll('.botonBin');
 
    botones.forEach(boton => {
        if (boton.textContent.includes("SI (1)")) {
            boton.textContent ="SEGUIR ADELANTE (1)";
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte1);
            boton.addEventListener('click', parte11);
        }
        if (boton.textContent.includes("NO (0)")) {
            boton.textContent = "QUEDARSE (0)";
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', ErrorP);
            boton.addEventListener('click', Esperando);
        }  
    });
}

//parte10
function Esperando(){
    contenedorTexto.style.color="white";
    document.body.style.backgroundImage = "url('./imagenes/BGotroGFinalMalo.jpg')";
    escribirTexto('Un nuevo escenario, solo que los árboles… Ah, si, no creo que nada nos pase quedándonos un poco más, solo un poco',30);

    console.warn("sigue caminando, o se trabará la página");

    const botones = document.querySelectorAll('.botonBin');
    botones.forEach(boton => {
        if (boton.textContent.includes("QUEDARSE (0)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', Esperando);
            boton.addEventListener('click', ErrorP);
        }  
    });
}



function parte11(){
    contenedorTexto.style.color="gray";
    document.body.style.backgroundImage = "url('./imagenes/BGpagina3Prob.jpg')";
    escribirTexto('Un nuevo escenario, solo que los árboles… Cómo iba contando, a muchas personas les atrae las historias raras y de terror, ¿No? Eso causa a veces mucha curiosidad, o un tipo de adicción a este tipo de historias, pero si no tienes cuidado, puedes terminar queriendo más y más historias…',30);

    const botones = document.querySelectorAll('.botonBin');
    botones.forEach(boton => {
        if (boton.textContent.includes("SEGUIR ADELANTE (1)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte11);
            boton.addEventListener('click', parte1101);
        }

        if (boton.textContent.includes("QUEDARSE (0)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', Esperando);
            boton.removeEventListener('click', ErrorP);
            boton.addEventListener('click', parte110);
        } 
    });
}

function parte110(){
    contenedorTexto.style.color="gray";
    document.body.style.backgroundImage = "url('./imagenes/BGpagina3Prob.jpg')";
    escribirTexto('Y a veces, como toda adicción… puedes perseguirla, o puedes simplemente dejarla ir',30);

    const botones = document.querySelectorAll('.botonBin');
    botones.forEach(boton => {
        if (boton.textContent.includes("SEGUIR ADELANTE (1)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte11);
            boton.addEventListener('click', parte1101);
        }
        if (boton.textContent.includes("QUEDARSE (0)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte110);
            boton.addEventListener('click', parte1100);
        }  
    });
}


function parte1100(){
    contenedorTexto.style.color="gray";
    document.body.style.backgroundImage = "url('./imagenes/BGpagina3Continuacion.jpg')";
    escribirTexto('La curiosidad es innata en los seres humanos, no es algo de lo que podemos escapar, o apagar, pero siempre podemos… detenernos, respirar y saber cuando es suficiente. Y a veces simplemente dar la vuelta y dar un paso atrás también es suficiente.',30);

    const botones = document.querySelectorAll('.botonBin');
    botones.forEach(boton => {
        if (boton.textContent.includes("SEGUIR ADELANTE (1)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte1101);
            boton.addEventListener('click', parte11001);
        }
        if (boton.textContent.includes("QUEDARSE (0)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte1100);
            boton.addEventListener('click', parte11000);
        }   

    });
}


function parte11000(){
    contenedorTexto.style.color="white";
    document.body.style.backgroundImage = "url('./imagenes/BGpagina2.jpg')";
    escribirTexto('o siempre existe el otro camino si sabes donde buscar…',30);

    const botones = document.querySelectorAll('.botonBin');
    botones.forEach(boton => {
        if (boton.textContent.includes("SEGUIR ADELANTE (1)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte11001);
            boton.addEventListener('click', parte1101);
        }
        if (boton.textContent.includes("QUEDARSE (0)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte11000);
            boton.addEventListener('click', parte1100);
        }  
    });
}


function parte11001(){
    contenedorTexto.style.color="gray";
    cambioSuave('./Audio/NatureBGSound.mp3');
    document.body.style.backgroundImage = "url('./imagenes/BGfinalBueno.jpg')";
    escribirTexto('¡Hey! Si encontraste el final, la salida de aquí, me alegro. Ten cuidado que persigues para la próxima, ¿Vale? No todos los conejos blancos llevan a un país de las maravillas.',30);

    const botones = document.querySelectorAll('.botonBin');
    botones.forEach(boton => {
        if (boton.textContent.includes("SEGUIR ADELANTE (1)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte1101);
            boton.addEventListener('click', FinHistoria);
        }
        if (boton.textContent.includes("QUEDARSE (0)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', Esperando);
            boton.addEventListener('click', FinHistoria);
        }  
    });
}


function FinHistoria() {
    document.body.innerHTML = ""; // Borra TODO el HTML
    document.body.style.cursor = "none"; // Desaparece el mouse
    console.log("CONEXIÓN PERDIDA");
}



// ------------------------------> DESDE SQUI COMIENZA EL FINAL MALO
function parte1101(){
    contenedorTexto.style.color="white";
    document.body.style.backgroundImage = "url('./imagenes/BGcercaDeFinalMalo.jpg')";
    escribirTexto('Y a veces, como toda adicción, te acostumbras a ello, a la sensación de adrenalina que te da, a la pequeña ansiedad que mantiene tu mente activa durante la narración de estas historias, hasta que solo escucharlas ya no te provoca nada.',30);

    const botones = document.querySelectorAll('.botonBin');
    botones.forEach(boton => {
        if (boton.textContent.includes("SEGUIR ADELANTE (1)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte1101);
            boton.addEventListener('click', badEnd1);
        }

        if (boton.textContent.includes("QUEDARSE (0)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte1100);
            boton.addEventListener('click', badEnd1);
        }  
    });
}


//A partir de 111
function badEnd1(){
    document.body.style.backgroundImage = "url('./imagenes/BGsementerio.jpg')";
    escribirTexto('Y decides que sí escuchar y ver historias de terror ya no es suficiente, entonces quieres vivirlas, y sales a buscar lugares embrujados, o abandonados y vagas por ahí persiguiendo ese miedo que te tiene obsesionado,  esa sensación…',30);

    const botones = document.querySelectorAll('.botonBin');
    botones.forEach(boton => {
        if (boton.textContent.includes("SEGUIR ADELANTE (1)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', badEnd1);
            boton.addEventListener('click', badEnd2);
        }
        if (boton.textContent.includes("QUEDARSE (0)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', parte110);
            boton.addEventListener('click', badEnd2);
        }  
    });
}


function badEnd2(){
    document.body.style.backgroundImage = "url('./imagenes/pandeoDelBosque.gif')";
    escribirTexto('Hasta que un dia te pasa algo, y no sabes como llegaste ahi, a quedar atrapado dentro de un bucle, uno infinito, despertando siempre en el mismo bosque, en silencio, con colores monocromáticos, persiguiendo una salida que no vas a encontrar, porque no sabes la combinación correcta de respuestas para salir…',30);

    const botones = document.querySelectorAll('.botonBin');
    botones.forEach(boton => {
        if (boton.textContent.includes("SEGUIR ADELANTE (1)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', badEnd2);
            boton.addEventListener('click', badEnd3);
        }
        if (boton.textContent.includes("QUEDARSE (0)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', badEnd2);
            boton.addEventListener('click', badEnd3);
        }  
    });
}

function badEnd3(){
    document.body.style.backgroundImage = "url('./imagenes/distorcion.gif')";
    escribirTexto('y te quedas aquí, conmigo, vagando en el bosque infinito que diseñe especialmente para ti',30);

    const botones = document.querySelectorAll('.botonBin');
    botones.forEach(boton => {
        if (boton.textContent.includes("SEGUIR ADELANTE (1)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', badEnd3);
            boton.addEventListener('click', reiniciar);
        }
        if (boton.textContent.includes("QUEDARSE (0)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', badEnd3);
            boton.addEventListener('click', reiniciar);
        }  
    });
}

function reiniciar(){
    location.reload();
}




/*--------------------> FUNCIONES BASICAS <--------------------*/
//Primero, la funcion para hacer fallar la pagina
function ErrorP(){
    console.log("Crash imminent...");
    alert("Oh, que mal. Perdona por lo siguiente c:");
    let i=1;
    while (i>0){
        i++;
    }
}

//Funcion para cambiar el fondo
function cambioFondoBF(){
    document.body.style.backgroundImage = "url('./imagenes/BadEnding.gif')";
    const contenedor = document.querySelector('.CajaTexto');
    contenedor.style.color= "gray";
}

//Función para borrar los parrafos
function borrarParrafos() {
    contenedorTexto.removeChild(parrafo2,parrafo3);
}

//Función para ir escribiendo el texto de manera lenta
function escribirTexto(mensaje, velocidad = 50) {
    document.querySelectorAll('.botonBin').forEach(b => b.disabled = true);
    const contenedor = document.querySelector('.CajaTexto');
    
    // 1. SI YA HAY UN TEXTO ESCRIBIÉNDOSE, LO DETENEMOS DE GOLPE
    if (idIntervaloActual !== null) {
        clearInterval(idIntervaloActual);
    }

    contenedor.textContent = ""; 
    let i = 0;

    // 2. GUARDAMOS EL NUEVO INTERVALO EN LA VARIABLE GLOBAL
    idIntervaloActual = setInterval(() => {
        contenedor.textContent += mensaje.charAt(i);
        i++;
        
        if (i === mensaje.length) {
            clearInterval(idIntervaloActual);
            idIntervaloActual = null; // Limpiamos la variable al terminar
            document.querySelectorAll('.botonBin').forEach(b => b.disabled = false);
        }
    }, velocidad);
}

let idIntervaloActual = null; //  el proceso de escritura

// Creamos la variable global para el sonido
const musicaFondo = new Audio('./Audio/BosqueDeNoche.mp3');
musicaFondo.loop = true; // Para que se repita infinitamente
musicaFondo.volume = 0.5; // Volumen al 50%

function reproducirMusica() {
    musicaFondo.play().catch(error => {
        console.log("El navegador bloqueó el audio inicial, esperando interacción.");
    });
}


function cambioSuave(nuevaRuta) {
    // Bajamos el volumen poco a poco
    let bajeza = setInterval(() => {
        if (musicaFondo.volume > 0.1) {
            musicaFondo.volume -= 0.1;
        } else {
            clearInterval(bajeza);
            musicaFondo.pause();
            musicaFondo.src = nuevaRuta;
            musicaFondo.volume = 0.5; // Restauramos volumen
            musicaFondo.play();
        }
    }, 100); // Baja el volumen cada 100 milisegundos
}



//Funcion para crear los botones
function crearBotones(){
    let contBotones = document.querySelector('.divBotones');
    contBotones.innerHTML = "";

    const botonSi = document.createElement('button');
    botonSi.textContent ="SI (1)";
    botonSi.classList.add('botonBin');

    const botonNo = document.createElement('button');
    botonNo.textContent ="NO (0)";
    botonNo.classList.add('botonBin');

    contBotones.append(botonSi,botonNo);

    botonSi.addEventListener('click',parte1);
    botonNo.addEventListener('click',Comprueba);
}




//Función que comprueba si quires continuar en el juego
function Comprueba() {
    borrarParrafos();
    cambioFondoBF();
    contenedorTexto.style.color="white";
    escribirTexto("¿Seguro? Está muy solo, ¿No quieres salir de aquí?",60);

    const botones = document.querySelectorAll('.botonBin');
    botones.forEach(boton => {
        if (boton.textContent.includes("NO (0)")) {
            // Quitamos el evento anterior y ponemos el del error
            boton.removeEventListener('click', Comprueba);
            boton.addEventListener('click', ErrorP);
        } 
    });
}


