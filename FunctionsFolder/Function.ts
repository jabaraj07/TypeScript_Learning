/*
 Task 1: Basic Add Function
Write a function that takes two numbers and returns their sum.
*/

function check(a: number, b: number): number {
  return a * b;
}
let res = check(10, 10);
console.log(res);

/*
 Task 2: Optional Parameter
Create a greeting function. If the name is provided, greet the user. Otherwise, greet as "Guest".
*/

function farewell(name?: string) {
  if (name) {
    console.log(`Welcome ${name}`);
  } else {
    console.log(`Welcome Guest..`);
  }
}
farewell("john");

/*
Task 3: Function with Default Parameter
Write a function to calculate area of rectangle. Default height should be 10.
*/

function FindAOR(width: number, length: number = 10) {
  console.log(length * width);
}
FindAOR(10);

/*
 Task 4: Function with Union Types
Write a function that accepts either a string or a number and returns its string length or number of digits.
*/

function union(value: string | number): number {
  if (typeof value == "string") {
    return value.length;
  } else {
    let res = value.toString();
    return res.length;
  }
}
let output = union("john");
console.log(output);

/*
Task 5: Generic Function
Create a function that accepts an array of any type and returns the first element.
*/

function first<T>(arr: T[]): T | undefined {
  if (arr.length != 0) {
    return arr[0];
  }
}
let out = first([1, 2, 3, 4, 5]);
let out1 = first(["john", "Raj", "saran"]);

console.log("First Element Of Array : " + out);
console.log("First Element Of Array : " + out1);

/*
 Task 6: Function with Interface
Create an interface for a user and a function that prints user details.
*/

interface User {
  name: string;
  email: string;
  phone: number;
}

function user1(obj: User) {
  for (let [key, val] of Object.entries(obj)) {
    console.log(key + " -> " + val);
  }

  for (let key in obj) {
    console.log(key + " : " + obj[key as keyof User]);
  }

  console.log(obj.name + " -> " + obj.email + " -> " + obj.phone);
}
user1({ name: "john", email: "john@gmail.com", phone: 1234567899 });

/*
Write a generic function getMiddleElement<T> that accepts an array of any type and returns the middle element.
*/

function middle<T>(arr: T[]): T | undefined {
  if (arr.length % 2 == 0) {
    let index = arr.length / 2 - 1;
    return arr[index];
  } else {
    let index = Math.floor(arr.length / 2);
    return arr[index];
  }
}
let arrRes = middle([1, 2, 3, 4, 5]);
console.log(arrRes);

/*
📝 Question:
Write an async function fetchUserData() that simulates an API call using setTimeout and returns user data after 2 seconds.
Return an object: { name: "Alice", age: 25 }.
*/

async function fetchUserData() {
  try {
    let data = await fetch("https://fakestoreapi.com/products/1");
    let jsonData = await data.json();
    //  console.log(JSON.stringify(jsonData));
    return jsonData;
  } catch (error) {
    console.log(error);
  }
}
fetchUserData().then((data) => console.log(JSON.stringify(data.title)));

/*
📝 Question:
Create a function parseInput(input: string | number) that:

If the input is a string, returns it in uppercase.

If it’s a number, returns the number multiplied by 10.
*/

function parseInput(inp: string | number): string | number {
  if (typeof inp == "string") {
    return inp.toUpperCase();
  } else {
    return inp * 10;
  }
}
let parse = parseInput("johnsanraj");
let parse1 = parseInput(10);
console.log(parse + " -> " + parse1);

/*
Q: Write an async function getDelayedMessage(msg: string, delay: number): Promise<string>
It should return the message after delay milliseconds.
*/

async function getDelayedMessage(
  message: string,
  time: number
): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(message);
    }, time);
  });
}
getDelayedMessage("Welcome TO Typescript", 2000).then((data) =>
  console.log(data)
);

let fun1: (a: number, b: number) => number;
fun1 = (a = 20, b = 20) => {
  return a + b;
};
console.log("Output From Function Expression : " + fun1(10, 10));

/*

  Task: Calculator with Function Interface
🎯 Goal:
Create an interface CalculatorFunction that defines a function accepting two numbers and returning a number.

Then create 4 separate functions (add, subtract, multiply, divide) that implement this interface.
*/

interface calc {
  (condition: string, a: number, b?: number): number | undefined | string;
}

const operation: calc = (condition, a, b) => {
  if (condition == "add") {
    if (a > 0 && (b != undefined ? b > 0 : true)) {
      return a + (b ?? 0);
    }
    return "Enter Value Greater Than 0 ...";
  } else if (condition == "sub") {
    if (
      a > 0 &&
      (b != undefined ? b > 0 : true) &&
      (b != undefined ? b < a : true)
    ) {
      return a - (b ?? 0);
    } else if (b != undefined ? b < a : true) {
      return "Enter second value Less than first value to Get positive value..";
    }
    return "Enter Value Greater Than 0 ...";
  } else if (condition == "multiply") {
    if (a > 0 && (b != undefined ? b > 0 : true)) {
      return `${a} * ${b} = ` + a * (b ?? 1);
    }
    return "Enter Value Greater Than 0 ...";
  } else if (condition == "division") {
    if (a > 0 && (b != undefined ? b > 0 : true)) {
      return `${a} / ${b} = ` + a / (b ?? 1);
    }
    return "Enter Value Greater Than 0 ...";
  }
  return "Invalid operation use 'add' or 'sub' ";
};
console.log(operation("division", 10, 0));

/*
 Task: String Formatter with Multiple Modes
🎯 Goal:
Create a function-type interface for string formatting. Based on a mode input, apply different formatting operations to a string.

Implement a function formatText that supports the following modes:

upper	    Converts to uppercase	        HELLO
lower	    Converts to lowercase	        hello
capitalize	Capitalize first letter only	Hello
reverse	    Reverses the string	            olleh
length	    Returns length as string	    "5"


*/

interface formatting {
  (mode: string, value: string): string;
}

const format: formatting = function (mode, value): string {
  switch (mode) {
    case "upper": {
      return value.toUpperCase();
    }
    case "lower": {
      return value.toLowerCase();
    }
    case "capitalize": {
      return value.charAt(0).toUpperCase() + value.slice(1);
    }
    case "reverse": {
      return value.split("").reverse().join("");
    }
    case "length": {
      return value.length.toString();
    }
    default: {
      return "Invalid mode";
    }
  }
};
console.log(format("upper", "john"));

/*
Task: Filter Users by Role
🎯 Goal:
You have a list of users. Based on a role (like "admin", "user", "guest"), return only the users who match that role.

*/

interface arrData {
  id: number;
  name: string;
  role: role;
}
enum role{
    admin='admin',
    guest='guest',
    editor='editor'
}
let userArray: arrData[] = [
  { id: 1, name: "john", role: role.admin },
  { id: 2, name: "Raj", role: role.guest},
  { id: 3, name: "jack", role: role.guest },
  { id: 4, name: "karthi", role: role.admin },
  { id: 5, name: "kavi", role: role.editor },
];

interface functionType{
    (role:role,arr:arrData[]):arrData[]
}

const data : functionType = (role,arr) =>{
  const res =  arr.filter((item)=>{
        return item.role == role
    })
    return res;
}
console.log(data(role.guest,userArray));
