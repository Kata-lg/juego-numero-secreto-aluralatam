function saludo() {
    console.log('Hola, mundo');
    return;
}
//saludo();

function saludoConNombre() { //tambien funciona colocar elemento 'nombre' y registrarlo al llamar la función el nombre
    let nombre = prompt('Dime tu nombre');
    console.log(`Hola, ${nombre}`);
    return;
}
//saludoConNombre();

function dobleDelNumero(){
    let num = parseInt(prompt('indicame un numero'))
    return console.log(num * 2);
    //num = num * 2;
    //console.log(typeof(num));
}
//dobleDelNumero();

function promedioDeTres(){
    let num1 = parseInt(prompt('ingresa un numero'));
    let num2 = parseInt(prompt('ingresa un numero'));
    let num3 = parseInt(prompt('ingresa un numero'));
    let promedio = parseFloat((num1 + num2 + num3) / 3);
    return console.log(promedio);
};
//promedioDeTres();

function mayorDeDos (numero1,numero2){
    numero1 = parseInt(prompt('ingresa primer numero:'))
    numero2 = parseInt(prompt('ingresa segundo numero:'))
  /*  if (numero1 > numero2) {
        alert(`Numero ${numero1} es mayor`);
    } else if (numero1 < numero2) {
        alert(`Numero ${numero2} es Mayor`);
    } else {
        alert('Son iguales');
    } */
return numero1 > numero2 ? numero1 : numero2;
}
alert(`El mayor es ${mayorDeDos()}`);


function multiplicarPorSiMismo() {
    let numeroing = parseInt(prompt('Dime un numero, lo multiplicaré por si mismo'))
     return numeroing * numeroing;
}
let resultado = multiplicarPorSiMismo();
//alert(resultado);