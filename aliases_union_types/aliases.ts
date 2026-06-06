
type ID = number | string;

type User = {
  id: ID;
  name: string;
  email?: string;
};

function printId(id: ID): void {
  console.log("Your ID is: " + id);
}

function getUserLabel(user: User): string {
  return `[${user.id}] ${user.name}`;
}

// Example usage
const user1: User = {
  id: 101,
  name: "Alice",
};

const user2: User = {
  id: "A-204",
  name: "Bob",
  email: "bob@example.com",
};

printId(user1.id);
printId(user2.id);

console.log(getUserLabel(user1));
console.log(getUserLabel(user2));
