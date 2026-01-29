/*
 Task 1: Basic Add Function
Write a function that takes two numbers and returns their sum.
*/
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
function check(a, b) {
    return a * b;
}
var res = check(10, 10);
console.log(res);
/*
 Task 2: Optional Parameter
Create a greeting function. If the name is provided, greet the user. Otherwise, greet as "Guest".
*/
function farewell(name) {
    if (name) {
        console.log("Welcome ".concat(name));
    }
    else {
        console.log("Welcome Guest..");
    }
}
farewell("john");
/*
Task 3: Function with Default Parameter
Write a function to calculate area of rectangle. Default height should be 10.
*/
function FindAOR(width, length) {
    if (length === void 0) { length = 10; }
    console.log(length * width);
}
FindAOR(10);
/*
 Task 4: Function with Union Types
Write a function that accepts either a string or a number and returns its string length or number of digits.
*/
function union(value) {
    if (typeof value == "string") {
        return value.length;
    }
    else {
        var res_1 = value.toString();
        return res_1.length;
    }
}
var output = union("john");
console.log(output);
/*
Task 5: Generic Function
Create a function that accepts an array of any type and returns the first element.
*/
function first(arr) {
    if (arr.length != 0) {
        return arr[0];
    }
}
var out = first([1, 2, 3, 4, 5]);
var out1 = first(["john", "Raj", "saran"]);
console.log("First Element Of Array : " + out);
console.log("First Element Of Array : " + out1);
function user1(obj) {
    for (var _i = 0, _a = Object.entries(obj); _i < _a.length; _i++) {
        var _b = _a[_i], key = _b[0], val = _b[1];
        console.log(key + " -> " + val);
    }
    for (var key in obj) {
        console.log(key + " : " + obj[key]);
    }
    console.log(obj.name + " -> " + obj.email + " -> " + obj.phone);
}
user1({ name: "john", email: "john@gmail.com", phone: 1234567899 });
/*
Write a generic function getMiddleElement<T> that accepts an array of any type and returns the middle element.
*/
function middle(arr) {
    if (arr.length % 2 == 0) {
        var index = arr.length / 2 - 1;
        return arr[index];
    }
    else {
        var index = Math.floor(arr.length / 2);
        return arr[index];
    }
}
var arrRes = middle([1, 2, 3, 4, 5]);
console.log(arrRes);
/*
📝 Question:
Write an async function fetchUserData() that simulates an API call using setTimeout and returns user data after 2 seconds.
Return an object: { name: "Alice", age: 25 }.
*/
function fetchUserData() {
    return __awaiter(this, void 0, void 0, function () {
        var data_1, jsonData, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    return [4 /*yield*/, fetch("https://fakestoreapi.com/products/1")];
                case 1:
                    data_1 = _a.sent();
                    return [4 /*yield*/, data_1.json()];
                case 2:
                    jsonData = _a.sent();
                    //  console.log(JSON.stringify(jsonData));
                    return [2 /*return*/, jsonData];
                case 3:
                    error_1 = _a.sent();
                    console.log(error_1);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}
fetchUserData().then(function (data) { return console.log(JSON.stringify(data.title)); });
/*
📝 Question:
Create a function parseInput(input: string | number) that:

If the input is a string, returns it in uppercase.

If it’s a number, returns the number multiplied by 10.
*/
function parseInput(inp) {
    if (typeof inp == "string") {
        return inp.toUpperCase();
    }
    else {
        return inp * 10;
    }
}
var parse = parseInput("johnsanraj");
var parse1 = parseInput(10);
console.log(parse + " -> " + parse1);
/*
Q: Write an async function getDelayedMessage(msg: string, delay: number): Promise<string>
It should return the message after delay milliseconds.
*/
function getDelayedMessage(message, time) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, new Promise(function (resolve) {
                    setTimeout(function () {
                        resolve(message);
                    }, time);
                })];
        });
    });
}
getDelayedMessage("Welcome TO Typescript", 2000).then(function (data) {
    return console.log(data);
});
var fun1;
fun1 = function (a, b) {
    if (a === void 0) { a = 20; }
    if (b === void 0) { b = 20; }
    return a + b;
};
console.log("Output From Function Expression : " + fun1(10, 10));
var operation = function (condition, a, b) {
    if (condition == "add") {
        if (a > 0 && (b != undefined ? b > 0 : true)) {
            return a + (b !== null && b !== void 0 ? b : 0);
        }
        return "Enter Value Greater Than 0 ...";
    }
    else if (condition == "sub") {
        if (a > 0 &&
            (b != undefined ? b > 0 : true) &&
            (b != undefined ? b < a : true)) {
            return a - (b !== null && b !== void 0 ? b : 0);
        }
        else if (b != undefined ? b < a : true) {
            return "Enter second value Less than first value to Get positive value..";
        }
        return "Enter Value Greater Than 0 ...";
    }
    else if (condition == "multiply") {
        if (a > 0 && (b != undefined ? b > 0 : true)) {
            return "".concat(a, " * ").concat(b, " = ") + a * (b !== null && b !== void 0 ? b : 1);
        }
        return "Enter Value Greater Than 0 ...";
    }
    else if (condition == "division") {
        if (a > 0 && (b != undefined ? b > 0 : true)) {
            return "".concat(a, " / ").concat(b, " = ") + a / (b !== null && b !== void 0 ? b : 1);
        }
        return "Enter Value Greater Than 0 ...";
    }
    return "Invalid operation use 'add' or 'sub' ";
};
console.log(operation("division", 10, 0));
var format = function (mode, value) {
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
var role;
(function (role) {
    role["admin"] = "admin";
    role["guest"] = "guest";
    role["editor"] = "editor";
})(role || (role = {}));
var userArray = [
    { id: 1, name: "john", role: role.admin },
    { id: 2, name: "Raj", role: role.guest },
    { id: 3, name: "jack", role: role.guest },
    { id: 4, name: "karthi", role: role.admin },
    { id: 5, name: "kavi", role: role.editor },
];
var data = function (role, arr) {
    var res = arr.filter(function (item) {
        return item.role == role;
    });
    return res;
};
console.log(data(role.guest, userArray));
