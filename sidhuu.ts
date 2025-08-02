// number
let age: number = 25;

// string
let pname: string = "Alice";

// boolean
let isStudent: boolean = true;

// array
let scores: number[] = [85, 90, 78];

// tuple
let userInfo: [string, number] = ["Bob", 30];

// enum
enum Color {
    Red,
    Green,
    Blue
}
let favoriteColor: Color = Color.Green;

// any
let randomValue: any = "Hello";
randomValue = 10; // allowed

// void (usually for functions that return nothing)
function greet(): void {
    console.log("Hello, World!");
}

// null and undefined
let u: undefined = undefined;
let n: null = null;

// OUTPUT
console.log("Name:", pname);
console.log("Age:", age);
console.log("Is Student:", isStudent);
console.log("Scores:", scores);
console.log("User Info:", userInfo);
console.log("Favorite Color:", favoriteColor);
console.log("Random Value:", randomValue);
greet();
