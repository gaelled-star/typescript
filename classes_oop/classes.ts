class User {
  id: number | string;
  name: string;

  constructor(id: number | string, name: string) {
    this.id = id;
    this.name = name;
  }

  printUser(): void {
    console.log(`User: ${this.name} (ID: ${this.id})`);
  }
}

const user1 = new User(1, "Alice");
const user2 = new User("A-200", "Bob");

user1.printUser();
user2.printUser();
