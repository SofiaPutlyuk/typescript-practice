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
var logins = ["cat", "meow", "dog"];
function isUser(login) {
    if (logins.includes(login)) {
        console.log("\u041A\u043E\u0440\u0438\u0441\u0442\u0443\u0432\u0430\u0447 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u0438\u0439 ".concat(login));
    }
    else {
        console.log("\u041A\u043E\u0440\u0438\u0441\u0442\u0443\u0432\u0430\u0447\u0430 \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E ".concat(login));
    }
}
//# sourceMappingURL=practice.js.map