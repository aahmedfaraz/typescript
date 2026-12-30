// ======================================
// 1. Primitive Types
// ======================================

// String

let firstname: string = "Ahmed";
let lastname: string = "Faraz";
console.log(firstname); // Ahmed
console.log(lastname); // Faraz

let message: string = "Hello";
let greeting: string = `Hello ${firstname}`;
console.log(message); // Hello
console.log(greeting); // Hello Ahmed

// Number

let age: number = 26;
let price: number = 99.99;
let temperature: number = -5;
let hexadecimal: number = 0xff;
console.log(age); // 26
console.log(price); // 99.99
console.log(temperature); // -5
console.log(hexadecimal); // 255

// Boolean

let isLoggedIn: boolean = true;
let isAdmin: boolean = false;
console.log(isLoggedIn); // true
console.log(isAdmin); // false

// ======================================
// 2. Type Inference and Type Annotations
// ======================================

// Type Annotation: explicitly define type

let username: string = "Ahmed";

// Type Inference: automatically determines

let username2 = "Faraz"; // hover to see
// username2 = 26; // Error - because typescript inferred username2 as string on its initialization

// Professional practice: Don't unnecessarily annotate every variable. Let inference do its job.

// ======================================
// 3. Null and Undefined
// ======================================

let userName: string | undefined = undefined;
let userAge: number | null = null;
userName = "Ahmed";
userAge = 26;
// but
let height: number; // declared but not assigned any value
// console.log(height); // Error - With strict TypeScript settings, you cannot use height before assigning it.

// ======================================
// 4. Arrays and Tuples
// ======================================

// Arrays

// using []

let numbers: number[] = [1, 2, 3, 4, 5];
let names: string[] = ["Ahmed", "Ali"];

// using Array<T>

let numbers2: Array<number> = [1, 2, 3, 4, 5];
let names2: Array<string> = ["Ahmed", "Ali"];

// Array operations

// Notice that TypeScript also understands the types returned by array methods.

let scores: number[] = [80, 90, 95];
scores.push(100); // Valid
// scores.push("100"); // Error
let firstScore = scores[0];
console.log(firstScore); // 80

// Tuples

// A tuple is an array with a predefined structure and specific types at each position.

let user: [string, number] = ["Ahmed", 26];

// ======================================
// 5. Objects
// ======================================

// Inline Object types

const user1: {
    readonly id: number; // read-only property
    name: string;
    age: number;
    isDeveloper: boolean;
    email?: string; // optional property
} = {
    id: 1,
    name: "Ahmed",
    age: 26,
    isDeveloper: true
};

// user1.id = 2; // Cannot assign to 'id' because it is a read-only property

// Nested Objects

const user2: {
    name: string;
    address: {
        city: string;
        country: string;
    };
} = {
    name: "Ahmed",
    address: {
        city: "Karachi",
        country: "Pakistan"
    }
};

// ======================================
// 6. Type Assertions
// ======================================

// Sometimes you know more about a value's type than TypeScript can determine automatically.

// using `as`

let value: unknown = "Hello World";
let message1 = value as string;
console.log(message1.toUpperCase()); // HELLO WORLD

// using angle bracket syntax

let message2 = <string>value;

// Type Assertion vs Type Converstion
let val: unknown = "123";
let stringVal = val as string; // Type Assertion - just telling typescript proper type
let numVal = Number(val); // Type Conversion - converting to number


