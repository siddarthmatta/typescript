function add(x: number, y: number): number {
    return x + y;
}

function printPerson(person: { name: string; age: number }): void {
    console.log(`${person.name} is ${person.age} years old`);
}

type MathOperation = (x: number, y: number) => number;

let multiplyNumbers: MathOperation = (x, y) => x * y;

interface SearchFunc {
    (source: string, substring: string): boolean;
}

let searchString: SearchFunc = (source, substring) => {
    return source.indexOf(substring) !== -1;
};

console.log("Functions demonstration:");
console.log(add(5, 3));
printPerson({ name: "Alice", age: 30 });
console.log(multiplyNumbers(5, 3));
