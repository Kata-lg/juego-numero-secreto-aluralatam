let listanumerossorteados = [];
let nummax = 10;
let numeroSecreto = 0;
let numeroIntentos = 0;



/*let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un número del 1 al 10';*/

//esta funcion esta siendo usado en el botón intentar del index html
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);//esto es para obtener elemento por id, desde html, el input
    //console.log(typeof(numeroDeUsuario));
    console.log(numeroSecreto);
    //console.log(numeroDeUsuario);
    console.log(numeroIntentos);
    if(numeroDeUsuario === numeroSecreto){//el triple =, significa que debe ser igual en valor e igual en tipo de dato
        asignarTextoElemento('p',`Acertaste el número en ${numeroIntentos} ${(numeroIntentos === 1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        //El usuario no asertó
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p','El número es menor');//asignar textoelemento,sirve para mensajes visuales de la pagina, y se llama desde función que fue previamente usada para el 'p'
        } else {
            asignarTextoElemento('p','El número es mayor');
        };
        numeroIntentos++;
        limpiardatos();
    }
    return;
}

function asignarTextoElemento(elemento, texto){ //la función permite dejar un bloque de texto para ser llamado posteriormente
    let elementoHTML = document.querySelector(elemento);//indicar elemento y texto, agiliza y optimiza el código para varios
    elementoHTML.innerHTML = texto; 
    return;
}

function limpiardatos(){
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*10)+1;
    console.log(numeroGenerado);
    console.log(listanumerossorteados);
    if (listanumerossorteados.length == nummax) {
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    } else {
        //si el numero generado esta incluido en la lista
        if (listanumerossorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto(); // si el numero ya existe, solicita otro y vuelve a ejecutar la función.
        } else {
            listanumerossorteados.push(numeroGenerado); //si no está, ingresa el numero en el elemento
            return numeroGenerado;
        }
    }
        //si la variable esta declarada fuera del código no es necesario "return variable", si no que solo la operación
}

function reiniciarJuego(){
    limpiardatos();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled','true')
}

function condicionesIniciales(){
asignarTextoElemento('h1','Juego del número secreto');//llamado de función
asignarTextoElemento('p',`Indica un número del 1 al ${nummax}`);//llamado desde solo una función
if (listanumerossorteados.length < nummax) {
    numeroSecreto = generarNumeroSecreto();
} else {
    asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
    numeroSecreto = null; // O cualquier otro valor que indique que no hay número secreto
}
numeroIntentos = 1;
}

condicionesIniciales();