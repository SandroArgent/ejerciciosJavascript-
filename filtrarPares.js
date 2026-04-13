

let numeros = [1,2,3,4,5,6]; 

const filterPares = (array) => {

        let par = []; // como es temporal, va adentro de la funcion
        

    for (let i = 0; i < array.length; i++) {
       if (array[i]  % 2 === 0 ) {
                par.push (array[i]);

       }
    }
    
    return par;
};

 console.log(filterPares(numeros));
