// number
var age = 25;
// string
var pname = "Alice";
// boolean
var isStudent = true;
// array
var scores = [85, 90, 78];
// tuple
var userInfo = ["Bob", 30];
// enum
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
var favoriteColor = Color.Green;
// any
var randomValue = "Hello";
randomValue = 10; // allowed
// void (usually for functions that return nothing)
function greet() {
    console.log("Hello, World!");
}
// null and undefined
var u = undefined;
var n = null;
// OUTPUT
console.log("Name:", pname);
console.log("Age:", age);
console.log("Is Student:", isStudent);
console.log("Scores:", scores);
console.log("User Info:", userInfo);
console.log("Favorite Color:", favoriteColor);
console.log("Random Value:", randomValue);
greet();
