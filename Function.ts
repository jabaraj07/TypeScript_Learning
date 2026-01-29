const test = (x: number, y: number): number => x + y;
console.log(test(2, 2));

/*---------------------------------------------------*/

function higherOrder(anyfun: (s: string) => void) {
  console.log(typeof fun);

  anyfun("This Is Sample String");
}
function fun(str: string) {
  console.log("called" + " " + str);
}
higherOrder(fun);

/*---------------------------------------------------*/

type reference = (x: number, y: number) => number;

let reffunction: reference = (a, b) => {
  return a + b;
};
console.log(reffunction(5, 5));

/*---------------------------------------------------*/

let ref: (x: string, y: string) => string = (a, b) => {
  return a + b;
};
let finalword = ref("hello", "world");
console.log(finalword);

/*---------------------------------------------------*/

function add(x: number = 100, y: number = 10) {
  console.log(x + y); //20
}
add();

/*---------------------------------------------------*/

let a: number = 10;
let testfunction1 = new Function("a", "b", "return a+b") as (
  a: string,
  b: number
) => number;
console.log(testfunction1("str", 10));
