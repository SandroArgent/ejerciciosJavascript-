
let personas = [

    {nombre: "Juan", edad: 18},
    {nombre: "Ana", edad: 24},
    {nombre: "Sandro", edad: 17}

];


const filtrarPorEdad = (array) => {

    let personasMayor = [];
 for (let i=0; i<array.length; i++ ){
    if (array[i].edad >= 18) {
        personasMayor.push(array[i]);
    }
 }
 return personasMayor;
}

console.log(filtrarPorEdad(personas));