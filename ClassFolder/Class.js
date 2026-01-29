var user = /** @class */ (function () {
    function user() {
    }
    user.prototype.setuser = function (name) {
        this.name = name;
    };
    user.prototype.getuser = function () {
        return this.name;
    };
    return user;
}());
var obj1 = new user();
obj1.setuser("john");
setTimeout(function () {
    obj1.getuser();
}, 3000);
