const person = {
  name: "John",
  age: 25,
  isStudent: false,
};

console.log(person);

console.log(person.name);
console.log(person.age);

const user: {
  name: string;
  age: number;
} = {
  name: "Alice",
  age: 30,
};

console.log(user);

const product = {
  id: 1,
  name: "Laptop",
  price: 1200,
  inStock: true,
};

console.log(product);

const employee = {
  name: "Bob",
  address: {
    city: "New York",
    country: "USA",
  },
};

console.log(employee.address.city);