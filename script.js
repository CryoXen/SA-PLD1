let numero1 = Number(prompt("Ingresa primer numero:"));
let numero2 = Number(prompt("Ingresa segundo numero:"));
let numero3 = Number(prompt("Ingresa tercer numero:"));

const arreglo = [];

if (numero1 > numero2 && numero1 > numero3 ) {
    arreglo.push(numero1);
    if (numero2 > numero3) {
        arreglo.push(numero2);
        arreglo.push(numero3);
    } else {
        arreglo.push(numero3);
        arreglo.push(numero2);
    }
} else if (numero2 > numero1 && numero2 > numero3) {
    arreglo.push(numero2);  
    if (numero1 > numero3) {
        arreglo.push(numero1);
        arreglo.push(numero3);
    } else {
        arreglo.push(numero3);
        arreglo.push(numero1);
    }

} else if (numero3 > numero1 && numero3 > numero2) {
    arreglo.push(numero3);
    if (numero1 > numero2) {
        arreglo.push(numero1);
        arreglo.push(numero2);
    } else {
        arreglo.push(numero2);
        arreglo.push(numero1);
    }   
}

alert("Los numeros ordenados de mayor a menor son: " + arreglo);
alert("Los numeros ordenados de menor a mayor son: " + arreglo.reverse()); 