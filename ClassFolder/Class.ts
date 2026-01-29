class user {
  private name: string;

  public setuser(name: string) {
    this.name = name;
  }

  public getuser(): string {
    return this.name;
  }
}
let obj1 = new user();
obj1.setuser("john");

// setTimeout(() => {
//   console.log(obj1.getuser());
// }, 3000);

/*----------------------------------------*/
// interface usertype{
//     name:string;
//     age:number;
// }

// CONCEPT INHERITANCE

class Firstuser {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Seconduser extends Firstuser {
  country: string;
  constructor(name: string, age: number, country: string) {
    super(name, age);
    this.country = country;
  }

  greet() {
    console.log(
      `Your Name Is : ${this.name} and Your Country Is : ${this.country}`
    );
  }
}

let obj = new Seconduser("john", 20, "India");
obj.greet();
