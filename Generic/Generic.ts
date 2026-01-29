// //Generic Interface

// interface A<T extends string, U extends number> {
//   name: T;
//   age: U;
// }

// interface B<
//   V extends string,
//   W extends string,
//   T extends string,
//   U extends number
// > extends A<T, U> {
//   address: V;
//   country: W;
// }

// let obj1: B<string, string, string, number> = {
//   name: "John",
//   age: 100,
//   address: "Guindy",
//   country: "India",
// };

// console.log(obj1);
