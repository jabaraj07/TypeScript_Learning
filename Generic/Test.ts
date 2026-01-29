function check<T extends number | string, U extends number | string>(
  a: T,
  b: U
): number | string {
  return (a as any) + (b as any);
}
let num = check<number, number>(100, 200);
console.log(num);

/*--------------------------------------------*/

interface C {
  name: string;
  age: number;
  address: string;
}

interface D {
  country: string;
  greet(): void;
}

function ToFind<T extends C, U extends D>(obj: T, obj1: U) {
  console.log({ ...obj, ...obj1 });
}

let obj = {
  name: "John",
  age: 24,
  address: "chennai",
};

let obj1 = {
  country: "India",
  greet: function () {
    console.log(`${this.country}`);
  },
};
ToFind(obj, obj1);

/*--------------------------------------------*/

function check1<T>(arr1: T[]): T[] {
  return [...arr1].reverse();
}
console.log(check1(["j", "e", "b", "a"]));

/*--------------------------------------------*/

class ForGeneric<T extends string, K extends number> {
  name: T;
  age: K;

  constructor(name: T, age: K) {
    this.name = name;
    this.age = age;
  }

  show(): string {
    return `${this.name} Your Age Is : ${this.age}`;
  }
}

let obj2 = new ForGeneric("John", 20);
console.log(obj2.show());

/*--------------------------------------------*/

class GenArr<T> {
  public arr: T[] = [];

  getArray(): T[] {
    return this.arr;
  }

  add(val: T) {
    this.arr.push(val);
  }

  Delete(): T[] {
    return this.arr.reverse();
  }
}
let arr = new GenArr();
arr.add(1);
arr.add(2);
console.log(arr.Delete());
// console.log(arr.getArray());

/*--------------------------------------------*/

function tup<T, K>(a: T, b: K): [K, T] {
  return [b, a];
}

/*--------------------------------------------*/

interface A<T, U> {
  key: T;
  Value: U;
}

let inter: A<string, string> = {
  key: "Name",
  Value: "John",
};

console.log(inter);
/*--------------------------------------------*/

function Gen<T>(data: T): T {
  return data;
}

console.log(Gen("Hello World.."));
console.log(Gen(123));
console.log([1, 2, 3]);
console.log({ name: "Johnsanraj", age: 20 });

function Gen1<T, U>(object: T, object1: U): T & U {
  console.log("Combined Object...");
  return { ...object, ...object1 };
}
console.log(Gen1({ name: "John" }, { age: 20 }));

function compare<T extends number, U extends number>(
  a: T,
  b: U
): boolean | string {
  if (a > 0 && b > 0) {
    if (a > b) {
      return true;
    } else {
      return false;
    }
  } else {
    return "Number Should be Greater than 0 for Operation";
  }
}
let result = compare(0, 5);

setTimeout(() => {
  if (typeof result == "string") {
    console.log(result);
    return;
  } else if (result) {
    console.log("Number Is greater");
  } else {
    console.log("Number Not Greater");
  }
}, 1000);
