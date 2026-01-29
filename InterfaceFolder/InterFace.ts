interface structure{
    name:string;
    age:number;
    address:string;
    show:Function;
}

// class obj implements structure{

// name: string;
// age: number;
// address: string;
//     constructor(name:string,age:number,address:string){
//         this.name = name;
//         this.age = age;
//         this.address = address;
//     }
//     show(){
//         console.log(`${this.name} -> ${this.age}`);
//     }
// }

// let res = new obj("john",20,"guindy");
// res.show()


let obj : structure = {
    name:"john",
    age:20,
    address:"Avadi",
    show:function(){
        console.log(`User Name : ${this.name} & User Age Is : ${this.age}`); 
    }
}
obj.show();

/*---------------------------------------------------*/

interface A{
    NAME:string;
    AGE:number;
}

let arr : A[] = [{"NAME":"JOHN","AGE":20},{"NAME":"JACK","AGE":25}];
// let set : Set<number> = new Set([...arr]);
arr.map((item)=>{
    console.log(item.NAME+" -> "+item.AGE);
})

/*---------------------------------------------------*/

let tuples : readonly [{name?:string},(()=>string),({age?:number}),number[]?] = [
    {name:"john"},
    ()=>{
        return `Helllo World`
    },
    {},
    // [1,2,3,4,5,6]
]
console.log(tuples[0]);
console.log("Tuple Name Value : "+tuples[0].name);
console.log(tuples[3]?.filter((item)=>item %2 ==0));
console.log(tuples[2]?.age);







