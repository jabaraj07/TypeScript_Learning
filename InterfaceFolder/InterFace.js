var obj = /** @class */ (function () {
    function obj(name, age, address) {
        this.name = name;
        this.age = age;
        this.address = address;
    }
    obj.prototype.show = function () {
        console.log("".concat(this.name, " -> ").concat(this.age));
    };
    return obj;
}());
var res = new obj("john", 20, "guindy");
res.show();
