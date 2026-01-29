interface types {
  username: string;
  userage: number;
  greet(): void;
}
type user = {
  username: string;
  userage: number;
  greet?: () => string;
};
// let obj: types = {
//   username: "john",
//   userage: 20,
//   greet() {
//     console.log(
//       `Your Name Is ${this.username} and Your Age Is ${this.userage}`
//     );
//   },
// };
// obj.greet();

let obj: user = {
  username: "john",
  userage: 20,
  greet() {
    //   console.log(
    return `Your Name Is ${this.username} and Your Age Is ${this.userage}`;
    //   );
  },
};
let result = obj.greet?.();
console.log(result);

function check(a: number, b: number): void {
  console.log(a + b);
}
check(5, 5);
/*-----------------------------------------------------*/

// let arr = [
//   "a",
//   "b",
//   "c",
//   "d",
//   1,
//   true,
//   { name: "john", age: 20 },
//   [1, 2, 3, 4],
// ];
// for (const [key, value] of arr.entries()) {
//   console.log(key + " -> " + value);
// }

// let newarray = arr.flat();
// console.log(newarray);

/*-----------------------------------------------------*/

enum Direction {
  North = 1,
  South,
  West,
  East,
}
console.log(Direction);

/*-----------------------------------------------------*/

let user: [number, number, object, Function];

user = [
  10,
  100,
  {
    username: "john",
    userage: 20,
  },
  function greet() {
    console.log("Function...");
  },
];

user[3]();

function displayObject(tuple: [number, string?]) {
  console.log(tuple[0] + " " + tuple[1]);
}
let newtuple: [number, string?] = [0];
displayObject(newtuple);

/*-----------------------------------------------------*/
enum OrderStatus {
  pending,
  shipped,
  Delivered,
  Cancelled,
}

function checkOrderStatus(status: string): string {
  switch (status) {
    case "shipped":
      return "Your Order Is Shipped.";
    case "pending":
      return "Your Order Is Pending";
    case "Delivered":
      return "Your order Is Successfully Delivered.";
    default:
      return "Your Order Is Cancelled";
  }
}
let value = checkOrderStatus(OrderStatus[3]);
console.log(value);

/*-----------------------------------------------------*/

// Literal Type -> string type or Numeric type Or Combined Type

type String_Literal = "North" | "South" | "West" | "East";

function checkValue(value: String_Literal) {
  console.log(value);
}
checkValue("West");

/*-----------------------------------------------------*/

// let sym1 = Symbol("value");
// let sym2 = Symbol("value");
// console.log(sym1 == sym2);

// let uniqsymb: symbol = Symbol("str");
// console.log(typeof uniqsymb);

/*-----------------------------------------------------*/

function testfunction(a: number, b?: number, c: number = 10) {
  if (b != undefined) {
    console.log(a + b + c);
  } else {
    console.log(a + c);
  }
}
testfunction(1, 2, 10);
testfunction(1, 5);
