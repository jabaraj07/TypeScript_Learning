interface obj {
  username: string;
  userage: number;
  address?: string;
  greet(): string;
}

let Exampleuser: obj = {
  username: "john",
  userage: 25,
  greet() {
    return `Hello User ${this.username} and Your Age Is ${this.userage}`;
  },
};
console.log(Exampleuser.greet());

/*-------------------------------------------------------*/

interface A {
  Brand: string;
  color: string;
  GetCar(): void;
}

interface B extends A {
  Wheels: number;
  price: number;
  GetCar: () => string;
}

let car: B = {
  Brand: "Tata",
  color: "Black",
  Wheels: 4,
  price: 3_00_000,
  GetCar() {
    return `You Choose ${this.Brand} brand And Car Color Is ${this.color} And Final Price Is ${this.price}`;
  },
};
console.log(car.GetCar());

/*-------------------------------------------------------*/
interface user1 {
  name1: string;
  age: number;
  greet(): void;
  address: string;
  [key: string]: any;
}
let object: user1 = {
  name1: "john",
  age: 20,
  greet: function (): void {},
  address: "",
};
object.greet = function (): void {
  console.log("Heloo" + " " + this.address + " " + this.country);
};
object.address = "chennai";
object.country = "India";
object.greet();

/*-------------------------------------------------------*/

type userType = {
  name: string;
  age: number;
};

let userobject: userType = {
  name: "John",
  age: 20,
};

/*-------------------------------------------------------*/

interface objType {
  name: string;
  age: number;
}

class userObject implements objType {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  public show(): string {
    return `${this.name} Your Age Is : ${this.age}`;
  }
}
let userobj = new userObject("John", 25);
console.log(userobj.show());

// interface ObjType {
//   // No 'private' here
//   name: string;
//   age: number;
//   show(): void;
// }

class ForPrivate {
  private name: string;
  private age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  public show(): void {
    console.log(this.name + " " + this.age);
  }
}

let obj2 = new ForPrivate("John", 19);
obj2.show();
