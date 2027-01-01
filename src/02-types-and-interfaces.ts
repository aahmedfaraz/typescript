// ======================================
// 1. Type Aliasis
// ======================================

type UserId = number;

type User = {
    id: UserId;
    name: string;
    age: number;
    email: string;
};

const user1: User = {
    id: 1,
    name: "Ahmed",
    age: 26,
    email: "ahmed@gmail.com"
};

const user2: User = {
    id: 2,
    name: "Ahmed",
    age: 26,
    email: "ahmed@gmail.com"
}

type Calculator = (a: number, b: number) => number;

const add: Calculator = (a, b) => a + b;

const subtract: Calculator = (a, b) => a - b;

// ======================================
// 2. Interfaces
// ======================================

// same like alias but uses in professional projects

interface Person {
    name: string;
    age: number;
    email: string;
}

const person: Person = {
    name: "Ahmed",
    age: 26,
    email: "ahmed@gmail.com"
};

// Extending

interface Admin extends Person {
    permissions: string[];
}

const admin: Admin = {
    name: "Faraz",
    age: 30,
    email: "faraz@gmail.com",
    permissions: ["read", "write"]
};

// Interfaces for function contracts

interface Calculator1 {
    (a: number, b: number): number;
}

const add1: Calculator1 = (a, b) => a + b;

// Interfaces for Classes

// An interface can define a contract that a class must implement.
interface Vehicle {
    brand: string;
    start(): void;
}

class Car implements Vehicle {
    brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }

    start(): void {
        console.log(`${this.brand} started`);
    }
}

const car = new Car("Suzuki");
car.start(); // Suzuki started

// ======================================
// 3. Optional and Readonly properties
// ======================================

interface Person1 {
    readonly id: number; // read-only, cant be changed
    name: string;
    email?: string; // optional
}

// ======================================
// 4. Union and Intersection Types
// ======================================

// Union Types |

let userId: string | number;

userId = "user101"; // valid
userId = 101; // valid
// userId = true; // error

// Union types with objects

type CashPayment = {
    method: "cash";
    amount: number;
};

type CardPayment = {
    method: "card";
    amount: number;
    cardLastFour: string;
};

type Payment = CashPayment | CardPayment; // Here "method" is discriminant

const payment1: Payment = {
    method: "cash",
    amount: 100
};

const payment2: Payment = {
    method: "card",
    amount: 500,
    cardLastFour: "1234"
}

// But how do you access cardLastFour safely?

// Type Narrowing

function processPayment(payment: Payment): void {
    if (payment.method == "card") {
        console.log(payment.cardLastFour);
    } else {
        console.log("Cash Payment");
    }
}

// Intersection Types &

type UserA = {
    name: string;
    email: string;
};

type EmployeeA = {
    employeeId: number;
    department: string;
};

type Developer = UserA & EmployeeA;

const developer: Developer = {
    name: "Ahmed",
    email: "ahmed@example.com",
    employeeId: 101,
    department: "Engineering"
};

// ======================================
// 5. Literal Types
// ======================================

type Directoin = "up" | "down" | "left" | "right";
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;
type IsAuthenticated = true | false;
type RequestStatus = "idle" | "loading" | "success" | "error";
type ButtonVariant = "primary" | "secondary" | "danger";

// ======================================
// 6. Enums
// ======================================

enum Direction {
    Up, // 0
    Down, // 1
    Left, // 2
    Right // 4
}

enum StatusCode {
    Success = 200,
    NotFound = 404,
    ServerError = 500
}
