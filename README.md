# TypeScript Revision

A hands-on repository for revising TypeScript fundamentals and practicing concepts used in modern full-stack development (React, Next.js, and Node.js).

## 1. Prerequisites

- Node.js (LTS)
- npm
- VS Code
- Basic JavaScript knowledge

Verify installation:

```bash
node -v
npm -v
```

## 2. Initialize Project

```bash
# Create project
mkdir typescript-revision
cd typescript-revision

# Initialize npm
npm init -y

# Install dependencies
npm install -D typescript tsx @types/node

# Generate TypeScript configuration
npx tsc --init

# Create source directory
mkdir src
```

## 3. Project Structure

Keep one file per major topic to make revision simple and organized.

```text
typescript-revision/
│
├── src/
│   ├── 01-basics.ts
│   ├── 02-types-and-interfaces.ts
│   ├── 03-functions.ts
│   ├── 04-unions-and-narrowing.ts
│   ├── 05-generics.ts
│   ├── 06-utility-types.ts
│   ├── 07-advanced-types.ts
│   └── 08-practical-examples.ts
│
├── dist/                 # Compiled JavaScript (generated)
├── node_modules/         # Installed dependencies
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

Each TypeScript file contains examples and exercises related to its topic. Use comments to separate individual concepts within a file.

## 4. TypeScript Configuration

Configure `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "noEmit": false
  },
  "include": ["src/**/*.ts"],
  "exclude": ["node_modules", "dist"]
}
```

Add the following to `package.json`:

```json
"type": "module"
```

**Important compiler options:**

| Option | Purpose |
|---|---|
| `target` | JavaScript version to generate. |
| `module` | Module system. |
| `rootDir` | Source directory. |
| `outDir` | Compiled output directory. |
| `strict` | Enables strict type checking. |
| `noEmit` | Prevents JavaScript generation when `true`. |

## 5. Running TypeScript Files

Use `tsx` to execute individual files directly.

```bash
# Run individual files
npx tsx src/01-basics.ts
npx tsx src/02-types-and-interfaces.ts
npx tsx src/05-generics.ts
```

No need to compile the entire project every time you want to practice a topic.

## 6. Type Checking and Compilation

### Type checking

```bash
npx tsc --noEmit
```

Checks all included TypeScript files for type errors without generating JavaScript.

### Compile the project

```bash
npx tsc
```

Compiles all TypeScript files from `src/` into JavaScript files inside `dist/`.

### Execute compiled JavaScript

```bash
node dist/01-basics.js
```

### How TypeScript works

TypeScript is not directly executed by Node.js. Its types are checked during development and its TypeScript-specific syntax is removed during compilation.

```text
TypeScript (.ts)
      |
      v
 TypeScript Compiler
      |
      v
  Type Checking
      |
      v
JavaScript (.js)
      |
      v
  Node.js Runtime
      |
      v
   Execution
```

**Tools:**

- `tsx`: Executes TypeScript directly without a separate build step.
- `tsc`: TypeScript compiler and type checker.
- `tsc --noEmit`: Checks types without generating JavaScript.

Note: `tsx` does not replace the full type-checking process. Run `tsc --noEmit` regularly.

## 7. TypeScript Revision Checklist

Revise each topic in its corresponding file.

### 01. Basics — `01-basics.ts`

- [x] Primitive types (`string`, `number`, `boolean`)
- [x] Type inference and annotations
- [x] `null` and `undefined`
- [x] Arrays and tuples
- [x] Objects
- [x] Type assertions

### 02. Types and Interfaces — `02-types-and-interfaces.ts`

- [x] Type aliases
- [x] Interfaces
- [x] Optional and readonly properties
- [x] Union and intersection types
- [x] Literal types
- [x] Enums
- [x] Type compatibility

### 03. Functions — `03-functions.ts`

- [ ] Function parameters and return types
- [ ] Optional parameters
- [ ] Default parameters
- [ ] Rest parameters
- [ ] Function types
- [ ] Function overloads

### 04. Unions and Narrowing — `04-unions-and-narrowing.ts`

- [ ] Union and intersection types
- [ ] Type narrowing
- [ ] Type guards
- [ ] `typeof` and `instanceof`
- [ ] Discriminated unions
- [ ] `any` vs `unknown` vs `never`

### 05. Generics — `05-generics.ts`

- [ ] Generic functions
- [ ] Generic interfaces
- [ ] Generic types
- [ ] Generic constraints
- [ ] Generic classes

### 06. Utility Types — `06-utility-types.ts`

- [ ] `Partial<T>`
- [ ] `Required<T>`
- [ ] `Readonly<T>`
- [ ] `Pick<T, K>`
- [ ] `Omit<T, K>`
- [ ] `Record<K, T>`
- [ ] `Exclude<T, U>`
- [ ] `Extract<T, U>`
- [ ] `NonNullable<T>`
- [ ] `ReturnType<T>`
- [ ] `Parameters<T>`
- [ ] `Awaited<T>`

### 07. Advanced Types — `07-advanced-types.ts`

- [ ] `keyof` and `typeof`
- [ ] Indexed access types
- [ ] Conditional types
- [ ] Mapped types
- [ ] Template literal types
- [ ] `infer` keyword
- [ ] Index signatures
- [ ] Declaration files (`.d.ts`)

### 08. Practical Examples — `08-practical-examples.ts`

- [ ] User management and CRUD operations
- [ ] API response types
- [ ] Generic API responses
- [ ] Promises and async/await
- [ ] Error handling
- [ ] Type-safe data modeling

## 8. Practice Workflow

For each topic:

1. Understand the concept.
2. Write examples yourself.
3. Experiment with incorrect types and observe compiler errors.
4. Implement a small real-world example.
5. Run the individual file using `tsx`.
6. Run `npx tsc --noEmit` to check types.

## 9. Learning Resources

- [Official TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Total TypeScript](https://www.totaltypescript.com/)
- [Type Challenges](https://github.com/type-challenges/type-challenges)
- [TypeScript Playground](https://www.typescriptlang.org/play/)

---

**Goal:** Build a solid understanding of TypeScript's type system and become comfortable using it in production-grade React, Next.js, and Node.js applications.