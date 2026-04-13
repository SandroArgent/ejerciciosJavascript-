const carrito = [
    { nombre: "Laptop", precio: 1000, cantidad: 2 },
    { nombre: "Mouse", precio: 50, cantidad: 3 },
    { nombre: "Teclado", precio: 80, cantidad: 1 }
];


const calcularTotal = (array) => {

    let total = 0;
    for (let i=0; i<array.length; ++i){
        
        total += (array[i].precio * array[i].cantidad);

         

    }
    return total;
}

console.log(calcularTotal(carrito));