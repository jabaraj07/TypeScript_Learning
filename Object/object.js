var userValue = /** @class */ (function () {
    function userValue(id, name, email, phone) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    userValue.prototype.show = function () {
        return "UserName Is : ".concat(this.name, " , UserEmail Is : ").concat(this.email, " & Number Is : ").concat(this.phone);
    };
    return userValue;
}());
var val = new userValue(1, "john", "john@gmail.com", 1234567899);
console.log(val.show());
