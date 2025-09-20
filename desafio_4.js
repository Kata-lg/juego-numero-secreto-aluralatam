let listaGenerica = [];
let lenguajeDeProgramacion = ['Javascript','C','Kotlin', 'Python'];
//console.log(lenguajeDeProgramación)

lenguajeDeProgramacion.push('java','Ruby', 'GoLang');


function mostrarElementos(){
    for (let x = 0; x < lenguajeDeProgramacion.length; x++){
        console.log(lenguajeDeProgramacion[x]);
    }
}
mostrarElementos();

function mostrarElementosInverso(){
    for (let x = lenguajeDeProgramacion.length - 1; x >= 0; x--){
        console.log(lenguajeDeProgramacion[x]);
    }
}
mostrarElementosInverso();

function calcularMedia(lista){
    let suma = 0;
    for (let i = 0; i < lista.length; i++){
        suma += lista[i];
    }
return suma / lista.length;
}

let numeros = [10,20,30,40,50]
let media = calcularMedia(numeros)//paso los numeros a la función
console.log('Media: ', media)

function encontrarMayorMenor(lista){
    let mayor = lista[0];
    let menor = lista[0];

    for (let x = 1; x < lista.length; x++){
        if(lista[x]> mayor){
            mayor = lista[x];
        }
        if(lista[x]< menor){
            menor = lista[x]
        }
    }
    console.log('Mayor: ', mayor)
    console.log('Menor: ', menor)
}

let numeros2 = [15, 25, 8, 5, 12];
encontrarMayorMenor(numeros2)

function calcularSumaLista(lista){
    let suma = 0;
    for (let i = 0; i < lista.length; i++){
        suma += lista[i];
    }
return suma;
}

let sumanumeros = [20,15]
let suma = calcularSumaLista(sumanumeros)
console.log('La suma es: ', suma)


function cuadradoLista(lista) {
    return lista.map(num => num ** 2);
}

const lista = [2, 3, 4];
const resultado = cuadradoLista(lista);
console.log(resultado); 

function sumarListas(lista1, lista2) {
    return lista1.map((num, index) => num + lista2[index]);
}

const lista1 = [1, 2, 3];
const lista2 = [4, 5, 6];
const resultado2 = sumarListas(lista1, lista2);
console.log(resultado2);  