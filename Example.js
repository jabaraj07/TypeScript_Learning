var _a;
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
var obj = {
    username: "john",
    userage: 20,
    greet: function () {
        //   console.log(
        return "Your Name Is ".concat(this.username, " and Your Age Is ").concat(this.userage);
        //   );
    },
};
var result = (_a = obj.greet) === null || _a === void 0 ? void 0 : _a.call(obj);
console.log(result);
function check(a, b) {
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
var Direction;
(function (Direction) {
    Direction[Direction["North"] = 1] = "North";
    Direction[Direction["South"] = 2] = "South";
    Direction[Direction["West"] = 3] = "West";
    Direction[Direction["East"] = 4] = "East";
})(Direction || (Direction = {}));
console.log(Direction);
/*-----------------------------------------------------*/
var user;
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
function displayObject(tuple) {
    console.log(tuple[0] + " " + tuple[1]);
}
var newtuple = [0];
displayObject(newtuple);
/*-----------------------------------------------------*/
var OrderStatus;
(function (OrderStatus) {
    OrderStatus[OrderStatus["pending"] = 0] = "pending";
    OrderStatus[OrderStatus["shipped"] = 1] = "shipped";
    OrderStatus[OrderStatus["Delivered"] = 2] = "Delivered";
    OrderStatus[OrderStatus["Cancelled"] = 3] = "Cancelled";
})(OrderStatus || (OrderStatus = {}));
function checkOrderStatus(status) {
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
var value = checkOrderStatus(OrderStatus[3]);
console.log(value);
function checkValue(value) {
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
function testfunction(a, b, c) {
    if (c === void 0) { c = 10; }
    if (b != undefined) {
        console.log(a + b + c);
    }
    else {
        console.log(a + c);
    }
}
testfunction(1, 2, 10);
testfunction(1, 5);
