function greet(): void {
  console.log("Hello TypeScript");
}

greet();

function sayHello(name: string): void {
  console.log(`Hello ${name}`);
}

sayHello("John");
sayHello("Alice");

function add(a: number, b: number): number {
  return a + b;
}

const result = add(10, 5);

console.log(result);

function multiply(a: number, b: number): number {
  return a * b;
}

console.log(multiply(4, 5));

function welcome(name: string, age?: number): void {
  console.log(`Name: ${name}`);

  if (age !== undefined) {
    console.log(`Age: ${age}`);
  }
}

welcome("John");
welcome("Alice", 25);

function createUser(name: string, role: string = "User"): void {
  console.log(`${name} - ${role}`);
}

createUser("John");
createUser("Mike", "Admin");

const subtract = (a: number, b: number): number => {
  return a - b;
};

console.log(subtract(20, 8));

const square = (num: number): number => num * num;

console.log(square(5));