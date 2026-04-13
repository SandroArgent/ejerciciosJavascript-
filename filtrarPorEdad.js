


const personas = [
    {nombre: "Sandro", edad: 18},
    {nombre: "Eze", edad: 14},
    {nombre: "Pedro", edad: 24}

];
const filtrarPorEdad = (array) => {
 return array.filter(p => p.edad >= 18);

 }
 
console.log(filtrarPorEdad(personas));
