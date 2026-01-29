/*
Task 1: Box Interface
🧠 Task: Create a generic Box<T> interface that holds a value of any type.

SAMPLE INPUT
const numberBox: Box<number> = { value: 123 };
const stringBox: Box<string> = { value: "TypeScript" };
*/
var numberBox = { value: 100 };
var stringBox = { value: "TypeScript" };
function Reusable(obj) {
    return obj.value;
}
console.log(Reusable(numberBox));
console.log(Reusable(stringBox));
var pairObj = /** @class */ (function () {
    function pairObj(first, second) {
        this.first = first;
        this.second = second;
    }
    pairObj.prototype.show = function () {
        console.log("First Value Is : ".concat(this.first, "(").concat(typeof this
            .first, ") & Second Value Is : ").concat(this.second, " (").concat(typeof this.second, ")"));
    };
    return pairObj;
}());
var Obj = new pairObj("john", 25);
var Obj1 = new pairObj("Active", true);
Obj.show();
Obj1.show();
var Api = /** @class */ (function () {
    function Api(data, message, status) {
        this.data = data;
        this.message = message;
        this.status = status;
    }
    Api.prototype.showData = function () {
        var _a = this.data, id = _a.id, name = _a.name;
        console.log("".concat(JSON.stringify(this.data), " UserName : ").concat(name, " Status : ").concat(this.status, " Message : ").concat(this.message));
    };
    return Api;
}());
var api1 = new Api({ id: 1, name: "john" }, "Success", 200);
api1.showData();
var ResultClass = /** @class */ (function () {
    function ResultClass(success, data, error) {
        this.success = success;
        this.data = data;
        this.error = error;
    }
    ResultClass.prototype.showResult = function () {
        if (this.success && this.data) {
            var data = this.data.data;
            console.log("status : ".concat(this.success, " & Your Data Is : ").concat(data));
        }
        else if (this.error) {
            var error = this.error.error;
            console.log("status : ".concat(this.success, " & Error : ").concat(error));
        }
        else {
            console.log("No Data Available");
        }
    };
    return ResultClass;
}());
var result1 = new ResultClass(true, {
    data: "Product Details",
});
result1.showResult();
var list = /** @class */ (function () {
    function list(title, description) {
        this.title = title;
        this.description = description;
    }
    list.prototype.show = function () {
        console.log(this.title);
    };
    return list;
}());
var listObject = new list("task1", "About Task");
listObject.show();
