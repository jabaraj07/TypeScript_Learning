// class user {
//   #name: string;
//   #age: number;

//   constructor(name: string, age: number) {
//     this.#name = name;
//     if (age > 0) {
//       this.#age = age;
//       return;
//     } else {
//       console.log("Enter Valid Age..");
//     }
//   }

//   public GetUser(): void {
//     if (this.#age != undefined) {
//       console.log(this.#name + " " + this.#age);
//     } else {
//       console.log("Something Went Wrong..");
//     }
//   }

//   setAge(age: number) {
//     if (age > 0) {
//       this.#age = age;
//     } else {
//       console.log("Enter Valid Age");
//     }
//   }

//   setName(name: string) {
//     this.#name = name.toUpperCase().trim();
//   }

//   GetName(): string {
//     return this.#name;
//   }

//   GetAge(): number {
//     return this.#age;
//   }
// }

// let obj = new user("John", 20);
// // obj.GetUser();
// obj.setName("Alice");
// obj.GetUser();
// console.log(obj.GetAge() + " -> " + obj.GetName());
