interface Vehicle{
    make : string;
    model : string;
    year : number;
    start(): void;
} 
class Car implements Vehicle{
    make: string;
    model: string;
    year: number;
    constructor(make:string,model:string,year:number){
        this.make = make
        this.model= model
        this.year=year
    }
    start():void{
        console.log("car engine started")
    }
}
const mycar = new Car("volkswagen","Golf",2026);
console.log(mycar);
mycar.start();

