function generic<T>(name:T):T{
    return name;
}
let res1 = generic("john");
console.log(res1);

let res2 = generic(1000);
console.log(res2 +" "+typeof res2);

/*
Generic Key-Value Object Creator
Task: Create a function that returns an object with two keys: key and value.

SAMPLE INPUT:
createKeyValue<string, number>("id", 101);
createKeyValue<string, string>("name", "Alice");
*/
interface keyValue<T,U>{
    key:T;
    value:U;
}
function createKeyValue<T,U>(key:T,value:U):keyValue<T,U>{
    return {key,value}
}
console.log(createKeyValue("id",101));
console.log(createKeyValue("name","Alice"));

/*

 Generic Array Filter
Task: Filter elements in a generic array based on a callback function.

*/

function filterArray<T>(arr:T[],callback:(item:T)=>boolean):T[]{
    return arr.filter(callback);
}
console.log(filterArray([1, 2, 3, 4], (n) => n > 2));

/*
Generic Tuple Creator
Task: Return a tuple from two generic parameters.

SAMPLE INPUT :

makeTuple<string, number>("age", 25);
makeTuple<boolean, string>(true, "active");
*/
type Tuple<T,U> = [T,U]

function tupleGenerator <T,U> (val:T,val1:U):Tuple<T,U> {
    return [val,val1];
}
console.log(tupleGenerator("AGE",25));
console.log(tupleGenerator(true,"active"));

/*
 Generic Object Merger
🧠 Task: Merge two objects of possibly different types into one.

SAMPLE INPUT :

mergeObjects({ name: "Alice" }, { age: 30 });
// Expected Output: { name: "Alice", age: 30 }
*/
type  merge<T,U>=T & U
function mergeObjects<T,U>(obj:T,obj1:U) : merge<T,U>{
    return {...obj,...obj1}
}
console.log(mergeObjects({name:"Alice"},{age:30}));


/*
Generic Type Reverser
🧠 Task: Reverse elements in an array of any type.

SAMPLE INPUT :
reverseArray([1, 2, 3]);          // Output: [3, 2, 1]
reverseArray(["a", "b", "c"]);    // Output: ["c", "b", "a"]
*/

function reverseArray<T>(arr:T[]):T[]{
    
    // return [...arr].reverse()
    return arr.reverse();
}
console.log("Reverse Array in Generic "+ reverseArray([1,2,3,4,5]));
console.log("Reverse Array in Generic "+ reverseArray(["a", "b", "c"]));

/*
 Generic Map Function
🧠 Task: Create a custom mapGeneric function similar to Array's .map() method.

*/

function mapGeneric<T>(arr:T[],callback:(item:T)=>number){
    return arr.map(callback)
}
console.log(mapGeneric([1,2,3],(x)=>x*2));


