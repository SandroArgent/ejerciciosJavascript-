const personas = [
    { nombre: "Juan", ciudad: "Madrid" },
    { nombre: "Ana", ciudad: "Barcelona" },
    { nombre: "Carlos", ciudad: "Madrid" },
    { nombre: "Luis", ciudad: "Sevilla" },
    { nombre: "Elena", ciudad: "Barcelona" }
];

const agruparPorCiudad = (array) => {
   return  array.reduce((acomulador, persona) => {

    // 1. si no existe la ciudad, la creamos (en un array vacio) (la ciudad se usa de clave o etiqueta)
        if (!acomulador[persona.ciudad]) {
            acomulador[persona.ciudad] = [];
        }
        // 2. agregamos el nombre (es lo que se guarda adentro)
        acomulador[persona.ciudad].push(persona.nombre);

        // 3. devolvemos el acumulador
        return acomulador;
        
    }, {});


}

console.log(agruparPorCiudad(personas));
