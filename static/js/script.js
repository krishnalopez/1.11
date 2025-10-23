console.log("Conexión exitosa.....")

/*
Contar numeros de 10 al 1 = Ejemplo
/* creación función bucle while */
function ejecutarWhile() {
    let = resultado = "El resultado es:";
    let count = 10;
    while (count > 0) {
        resultado += ' $(count';
        count--
    }
    alert(resultado);
}

/* creación función bucle for*/
function ejecutarFor() {
    let redultado = "El resultado es:";

    for (let i = 10; i > 0; i--) {
        resultado += ' $(1)';
    }
    alert(resultado);
}

/*ejercicios while 
1) contar hasta N*/
function contarN() {
    let resultado = "contamos: "
    let n = parseInt(prompt("Ingresar numero"));
    let contador = 1;
    while (contador <= n) {
        resultado += ` $(contador)`
        console.log(contador)//Imprimir valores individuales
        contador++;
    }
    alert(resultado)
}

/*2 */
function cuentaRegresiva() {
    let contador = parseInt(prompt("Ingresar un numero"));
    let resultado = "conteo";
    /* mientras (contador sea mayor a 0 )*/
    while (contador > 0) {
        resultado += ` ${contador}`;
        contador--;
    }
    alert(resultado)
}

/* 3 */
function sumarNumeros() {
    let numero = parseInt(prompt("Ingresa un numero"));
    let suma = 0;
    let contador = 1;
    let resultado = "Suma: 0";
    while (contador <= numero) {
        suma += contador;
        resultado += ` + ${contador}`;
        contador++;
    }
    alert(`${resultado = $suma}`);
}

/* 4 */
function imprimirMultiplos() {
    let nuero = parseInt(prompt("Ingresar número"));
    let count = 1;
    let resultado = "el resultado es: "
    while (count <= numero) {
        count++
        if (count % 2 == 0) {
            result += ` ${count}`
        }
    }
    alert(` ${result}`);
}
