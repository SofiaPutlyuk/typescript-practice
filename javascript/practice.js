var num = 1;
var array = ["Cat", "Dog", "Bird"];
var someData = 12345;
someData = "b";
var some = 34.2234;
var Settings;
(function (Settings) {
    Settings["light"] = "light";
    Settings["dark"] = "dark";
    Settings["grey"] = "grey";
})(Settings || (Settings = {}));
var button3 = Settings.dark;
function msg(a, b) {
    console.log("\u0421\u0443\u043C\u0430 \u0447\u0438\u0441\u0435\u043B : ".concat(a + b));
}
msg(3, 4);
msg(1, 2);
var user = [
    { name: "Alex", age: 16 },
    { name: "Viki", age: 21 },
    { name: "John", age: 20 }
];
var isUserEighteen = function () {
    var userArray = user.filter(function (u) { return u.age > 18; });
    console.log(userArray);
};
isUserEighteen();
var tweets = [
    { id: '000', likes: 5, tags: ['js', 'nodejs'] },
    { id: '001', likes: 2, tags: ['html', 'css'] },
    { id: '002', likes: 17, tags: ['html', 'js', 'nodejs'] },
    { id: '003', likes: 8, tags: ['css', 'react'] },
    { id: '004', likes: 0, tags: ['js', 'nodejs', 'react'] },
];
var tagStats = {};
var events = [
    { name: "Event 1", date: "10/02/2023" },
    { name: "Event 2", date: "12/03/2023" },
    { name: "Event 3", date: "01/01/2023" },
    { name: "Event 4", date: "01/02/2023" },
    { name: "Event 5", date: "03/03/2023" }
];
var newPassword = prompt("Введіть пароль");
var cabinet = {
    name: "Vika",
    age: 12,
    login: "vika1234",
    password: "12345",
    changePassword: function (newPassword) {
        this.password = newPassword;
        return this.password;
    }
};
cabinet.changePassword(newPassword);
console.log(cabinet.password);
//# sourceMappingURL=practice.js.map