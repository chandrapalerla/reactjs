java Script Basics

1. ES6 Classes: Used to create objects and encapsulate logic (React class components use this).
class Person{
    Constructor(name){
        this.name = name;
    }
    greet() {
    console.log(`Hello ${this.name}`);
  }
}
const person = new person("chandu");
person.greet();


2. Arrow Functions

const add = (a,b) => a+b;

const greet = name =>{
    return 'helo ${name}'

};
3. let / const

Block-scoped variables.

let count = 10;  // can change
count = 20;

const PI = 3.14; // cannot reassign

4. Template Strings

const name = "chandu";
const msg = 'hello ${name}, welcome';
console.log(msg);

5. Spread / Rest Operators (...)
Spread → expands elements
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];

Rest → collects elements
const sum = (...numbers) => {
  return numbers.reduce((a, b) => a + b, 0);
};

6. Destructuring (Objects & Arrays)
Object:
const user = { name: "Komali", age: 25 };
const { name, age } = user;

Array:
const nums = [10, 20];
const [a, b] = nums;

7. Map, Reduce, Filter

Map(): 
const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);

Filter():
const even = nums.filter(n => n % 2 === 0);

Reduce():
const sum = nums.reduce((acc, n) => acc + n, 0);

8. Ternary Operator

const age = 18;

const status = age>=18 ? "adult" : "Minor";

9. Import & Export (ES Modules)

export const name = "Komali";
import { name } from "./file.js";

default Export
export default function App() {}
import App from "./App.js";

10. Promises
Handle async operations.
Example: 
const promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Success"), 1000);
});
promise.then(res => console.log(res));

11. Async / Await

const fetchData = async () => {
  try {
    const res = await fetch("https://api.example.com");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error(err);
  }
};

12. Default Parameters
Set default values in functions.
const greet = (name = "Guest") => {
  console.log(`Hello ${name}`);
};

greet();        // Hello Guest
greet("Komali"); // Hello Komali
