var Exampleuser = {
    username: "john",
    userage: 25,
    greet: function () {
        return "Hello User ".concat(this.username, " and Your Age Is ").concat(this.userage);
    },
};
Exampleuser.greet();
