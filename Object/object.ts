type userobj = {
    id:number;
    name:string;
    email:string;
    phone:number;
}

class userValue implements userobj{
    id: number;
    name: string;
    email: string;
    phone: number;

    constructor(id:number,name:string,email:string,phone:number){
        if(!userValue.validatePhone(phone)){
            throw new Error("Enter 10 digit number");
        }
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }

    static validatePhone(phone:number):boolean{
        let phoneStr = phone.toString();
        return /^\d{10}$/.test(phoneStr);
    }

   public show():string{
        return `UserName Is : ${this.name} , UserEmail Is : ${this.email} & Number Is : ${this.phone}`
    }
}

let val = new userValue(1,"john","john@gmail.com",1234567891);
console.log(val.show());


/*
Regex Breakdown: /^\d{10}$/

Part	Meaning
^	    Start of the string
\d	    A digit (equivalent to [0-9])
{10}	Exactly 10 of the preceding character (\d in this case)
$	    End of the string

*/

/*

 /^[^\s@]+@[^\s@]+\.[^\s@]+$/

| Part      | Meaning                                                              |
| --------- | -------------------------------------------------------------------- |
| `^`       | Start of the string                                                  |
| `[^\s@]+` | One or more characters that are **not** a space (`\s`) or `@`        |
| `@`       | Literal `@` symbol                                                   |
| `[^\s@]+` | One or more characters that are **not** a space or `@` (domain part) |
| `\.`      | Literal dot `.` (escaped, since `.` is a special character in regex) |
| `[^\s@]+` | One or more characters that are **not** a space or `@` (TLD part)    |
| `$`       | End of the string                                                    |

*/


/*
Task 4: Define a Student class with properties name, marks[], and a method getAverage() to return average marks.
*/

interface student{
    name:string;
    mark:number[];
}

class GetStudent implements student{
    name: string;
    mark: number[];

    constructor(name:string,mark:number[]){
        this.name = name;
        this.mark = mark;
    }

    getAverage():number{
      const result = this.mark.reduce((item,item1)=>{
            return item+item1;
        },0)

        return result / this.mark.length;
    }
    
}

let studObj = new GetStudent('john',[10,20,30,40]);
console.log(studObj.getAverage());

/*
Task 3: Create a BankAccount class with deposit, withdraw, and getBalance methods.
*/

interface Bank{
    Amount:number;
}

class BankAccount implements Bank{
    Amount: number = 0;

    constructor(amount:number){
        this.Amount = amount;
    }

    getBalance():number{
        return this.Amount
    }

    Deposit(amount:number):number|string{
        if(amount <=0){
            return "Enter Valid Deposit Amount";
        }
        this.Amount += amount;
        return `Deposit RS. ${amount} Success , Now Balance Is : ${this.Amount}`;
    }

    Withdraw(amount:number):number| string{
        if(amount > this.Amount){
            return "InSufficient Balance";
        }
        else if(amount<=0){
            return "Enter Valid Number";
        }
        this.Amount -= amount;
        return `Your withdraw Request of RS. ${amount} Successfull & Your Balance Is ${this.Amount}`;
    }
}

let account1 = new BankAccount(100);
console.log(account1.getBalance());
console.log(account1.Deposit(10000));
console.log(account1.Withdraw(1000000));
console.log(account1.getBalance());


/*
 Task 5: TodoList Manager
✨ Description:
Create a class TodoList which allows:

Adding a task (addTask)

Removing a task by index (removeTask)

Marking a task as complete (completeTask)

Showing all tasks
*/

interface ArrayType{
    task:string;
    complete:boolean
}
// let TaskArray:{task:string,complete:boolean}[] =[]

class TaskManager {

    private TaskArray:ArrayType[] = [];

    getTask(){
        return this.TaskArray;
    }

    AddTask(task:string,complete:boolean){
        this.TaskArray.push({task:task,complete:complete})
    }

    DeleteTask(Id:number){
        if(Id <= this.TaskArray.length){
         let resultArray = this.TaskArray.filter((item,indx)=>{
            return indx != Id
            })
            this.TaskArray.splice(Id,1);
            return resultArray;
        }
    }
    updateTaskStatus(Id:number,status:boolean,task?:string){
        if(task){
            this.TaskArray[Id].task = task
        }
        this.TaskArray[Id].complete = status
    }
}
let task1 = new TaskManager();
(task1.AddTask("task1",false));
console.log(task1.getTask());
task1.updateTaskStatus(0,true);
console.log(task1.getTask());
(task1.AddTask("task2",false));
console.log(task1.getTask());
task1.updateTaskStatus(1,true,"TASK2");
console.log("After Updated : "+JSON.stringify(task1.getTask()));



// console.log(task1.DeleteTask(0));
// console.log(task1.getTask());


