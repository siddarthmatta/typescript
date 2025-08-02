function add(x, y) {
    return x + y;
}
function printPerson(person) {
    console.log("".concat(person.name, " is ").concat(person.age, " years old"));
}
var multiplyNumbers = function (x, y) { return x * y; };
var searchString = function (source, substring) {
    return source.indexOf(substring) !== -1;
};
console.log("Functions demonstration:");
console.log(add(5, 3));
printPerson({ name: "Alice", age: 30 });
console.log(multiplyNumbers(5, 3));
