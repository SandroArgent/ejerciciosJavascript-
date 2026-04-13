

class Circulo {
    constructor(radio) {
        this.radio = radio;
    }

    area() {
        return Math.PI * this.radio * this.radio
    }

    perimetro(){
        return 2 * Math.PI * this.radio;
    }
}

const c = new Circulo(5);

console.log(c.area());
console.log(c.perimetro());


