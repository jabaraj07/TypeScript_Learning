/*
Task 1: Box Interface
🧠 Task: Create a generic Box<T> interface that holds a value of any type.

SAMPLE INPUT
const numberBox: Box<number> = { value: 123 };
const stringBox: Box<string> = { value: "TypeScript" };
*/

interface Box<T> {
  value: T;
}
const numberBox: Box<number> = { value: 100 };
const stringBox: Box<string> = { value: "TypeScript" };

function Reusable<T>(obj: Box<T>): T {
  return obj.value;
}
console.log(Reusable(numberBox));
console.log(Reusable(stringBox));

/*
 Task 2: Pair Interface
🧠 Task: Create an interface Pair<T, U> that holds two values of different types.

Sample Input:
const nameAge: Pair<string, number> = { first: "Alice", second: 25 };
const isActiveFlag: Pair<string, boolean> = { first: "active", second: true };

*/

interface pair<T, U> {
  first: T;
  second: U;
}

class pairObj<T, U> implements pair<T, U> {
  first: T;
  second: U;

  constructor(first: T, second: U) {
    this.first = first;
    this.second = second;
  }
  show(): void {
    console.log(
      `First Value Is : ${this.first}(${typeof this
        .first}) & Second Value Is : ${this.second} (${typeof this.second})`
    );
  }
}
let Obj = new pairObj<string, number>("john", 25);
let Obj1 = new pairObj<string, boolean>("Active", true);

Obj.show();
Obj1.show();

/*
 Task 3: ApiResponse Interface
🧠 Task: Design a generic API response wrapper.
*/

interface ApiResponse<T> {
  data: T;
  message: string;
  status: number;
}

class Api<T extends { id: number; name: string }> implements ApiResponse<T> {
  data: T;
  message: string;
  status: number;

  constructor(data: T, message: string, status: number) {
    this.data = data;
    this.message = message;
    this.status = status;
  }
  showData(): void {
    const { id, name } = this.data;
    console.log(
      `${JSON.stringify(this.data)} UserName : ${name} Status : ${
        this.status
      } Message : ${this.message}`
    );
  }
}
let api1 = new Api<{ id: number; name: string }>(
  { id: 1, name: "john" },
  "Success",
  200
);
api1.showData();

/*
Task 5: Result Interface
🧠 Task: Create a Result<T, E> interface that represents a successful or failed operation.

*/

interface Result<T, U> {
  success: boolean;
  data?: T;
  error?: U;
}

class ResultClass<T extends { data: string }, U extends { error: string }>
  implements Result<T, U>
{
  success: boolean;
  data?: T | undefined;
  error?: U | undefined;

  constructor(success: boolean, data?: T, error?: U) {
    this.success = success;
    this.data = data;
    this.error = error;
  }

  showResult(): void {
    if (this.success && this.data) {
      const { data } = this.data;
      console.log(`status : ${this.success} & Your Data Is : ${data}`);
    } else if (this.error) {
      const { error } = this.error;
      console.log(`status : ${this.success} & Error : ${error}`);
    } else {
      console.log(`No Data Available`);
    }
  }
}
let result1 = new ResultClass<{ data: string }, { error: string }>(true, {
  data: "Product Details",
});
result1.showResult();

/*----------------------------------------------------------------*/

//Usage of partial

interface Todo {
  title: string;
  description: string;
}

type optionalToDo = Partial<Todo>;

class list implements optionalToDo {
  title?: string | undefined;
  description?: string | undefined;

  constructor(title: string, description: string) {
    this.title = title;
    this.description = description;
  }

  show() {
    console.log(this.title);
  }
}

let listObject = new list("task1", "About Task");
listObject.show();
