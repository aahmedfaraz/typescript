// ======================================
// 1. Function parameters and return types
// ======================================

function add(a: number, b: number): number { return a + b; };

function greet(name: string): string { return `Hello ${name}` };

function throwError(message: string): never {
    throw new Error(message);
}

// ======================================
// 2. Optional parameters
// ======================================

function greetHello(name: string, age?: number): string {
    if (age !== undefined) {
        return `Hello ${name} you are ${age} years old.`;
    } else {
        return `Hello ${name}`;
    }
}

// ======================================
// 3. Default parameters
// ======================================

function greetGuest(name: string = "Guest"): string {
    return `Hello ${name}`;
}

// ======================================
// 4. Rest parameters
// ======================================

function sum(...numbers: number[]): number {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2)); // 3
console.log(sum(1, 2, 3, 4, 5)); // 15
console.log(sum()); // 0

// ======================================
// 5. Function types
// ======================================

// Approach 1: Function type alias

type MathOperation = (a: number, b: number) => number;

const addition: MathOperation = (a, b) => a + b;
const subtract: MathOperation = (a, b) => a - b;

// Approach 2: Function type annotation

const greet1: (name: string) => string = (name) => {
  return `Hello ${name}`;
};

// Approach 3: Function type as a parameter

function calculate(
  a: number,
  b: number,
  operation: (x: number, y: number) => number
): number {
  return operation(a, b);
}

// Approach 4: Function type with interface

interface Logger {
  (message: string): void;
}

const log: Logger = (message) => {
  console.log(message);
};

log("Server started");

// ======================================
// 6. Function overloads
// ======================================

// Overload signatures

function add1(a: number, b: number): number;
function add1(a: string, b: string): string;

// Implementation signature

function add1(a: number | string, b: number | string): number | string {
    if (typeof a === "number" && typeof b === "number") {
        return a + b;
    }

    if (typeof a === "string" && typeof b === "string") {
        return a + b;
    }

    throw new Error("Arguments must have matching types");
}

console.log(add1(10, 20)); // 30
console.log(add1("Hello ", "Ahmed")); // Hello Ahmed
