


const contarOcurrencias = (array, valor) => {

    let suma = 0;
    for (let i=0; i<array.length; i++) {
        
        if (array[i] === valor){
            suma += 1;
        }
    }
    return suma; 
}

console.log(contarOcurrencias([1, 2, 3, 4, 4, 4], 4));