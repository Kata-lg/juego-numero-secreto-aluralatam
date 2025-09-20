
function imc(){
    let peso = parseInt(prompt('ingresa el peso de la persona:'));
    let altura = parseFloat(prompt('Ingresa la altura de la persona en metros'));
    var imc = peso / (altura * altura);
    return alert(`El IMC es de ${imc}`);
}

//imc();

function factorial(numero){
    let resultado = 1;
    numero = parseInt(prompt('ingresa un numero para calcular su factorial'));
    if (numero === 0 || numero === 1){
        return alert(`El factorial de ${numero} es 1`);
    } else {
        for (let x = 1; x <= numero; x++) {
            resultado *= x; 
        }
        return alert(`El factorial de ${numero} es ${resultado}`);
    }

}

//factorial();

function valoradolares(){
    let peso = 0;
    let dolar = 999;
    peso = parseInt(prompt('Ingresala cantidad en pesos'));
    let resultado = peso * dolar;
    return alert(`El valor en dolares es ${resultado}`);
}

//valoradolares();

function arearectangular(altura, ancho) {
    altura = parseInt(prompt('Ingresa la altura'))
    ancho = parseInt(prompt('Ingresa el ancho'))
    let resultadoa = altura * ancho;
    let resultadop = 2 * (altura + ancho);
    alert(`El area es ${resultadoa} y el perimetro es ${resultadop}`);
}

//arearectangular();
