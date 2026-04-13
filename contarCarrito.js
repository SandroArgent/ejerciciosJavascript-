

const carrito = [
    { nombre: "Laptop", precio: 1000, cantidad: 2 },
    { nombre: "Mouse", precio: 50, cantidad: 3 },
    { nombre: "Teclado", precio: 80, cantidad: 1 }
];


const calcularTotal = (array) => {

    
    return array.reduce((acomulador, producto) =>{
     return   acomulador + (producto.precio * producto.cantidad);
    }, 0);


    };
    


console.log(calcularTotal(carrito));