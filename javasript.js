let myName = "Nelson";
const surName = "Bob-manuel";
// var lastName = "Daopu";
// let myNewName = myName;

myName = "bob";

let add = 2 + 2;
let subtract = 25 - 5;

let result = add + subtract;

let a = 10; // Number
let b = 5; // String
let c = true; // boolean
let d = null; // Null
let e; // Undefined
let f = Symbol; // symbol
let g = BigInt
let h = [1, 2, 3, "Joe", true, 2025, "password@123"] // Array
let infoh = h[6];
console.log(infoh);
console.log(h[3]);
console.log(h[5]);
console.log(h[2]);
console.log(h[1]);
console.log(h[3], h[1])
let i = { name: "John", age: 30 } // Object
let j = function () { return "Hello"; }; // Function
let k = new Date(); // Date 
let l = /abc/; // RegExp
let m = new Map(); // Map
let n = new Set(); // set

console.log(a); // 10
console.log(b); // '5'
console.log(c); // true
console.log(d); // null
console.log(e); // undefined
console.log(f); // symbol
console.log(g); //
console.log(h); //[1,2,3]
console.log(i); // {name: 'John', age: 30}
console.log(j); // Hello
console.log(k); // current date
console.log(l); // /abc/
console.log(m); // Map {}
console.log(n); // set {}

let myInfo0bject = {
    name: "Nelson-bob manuel",
    age: 11,
    occupation: "none",
    skills: ["JavaScript", "python", "React"],
    isEmployed: false,
    address: {
        street: "alexandra",
        city: "Lagos",
        contry: "Nigeria"
    }
};

console.log(myInfo0bject.name, myInfo0bject.age, myInfo0bject.occupation, myInfo0bject.skills, myInfo0bject.isEmployed, myInfo0bject.address);
console.log(myInfo0bject.skills[1]);

document.getElementById('name').textContent = myInfo0bject.name;
document.getElementById('age').textContent = myInfo0bject.age;
document.getElementById('occupation').textContent = myInfo0bject.occupation;
document.getElementById('skills1').textContent = myInfo0bject.skills[0];
document.getElementById('skills2').textContent = myInfo0bject.skills[1];
document.getElementById('skills3').textContent = myInfo0bject.skills[2];
document.getElementById('isEmployed').textContent = myInfo0bject.isEmployed;
document.getElementById('street').textContent = myInfo0bject.street[0];
document.getElementById('city').textContent = myInfo0bject.city[1];
document.getElementById('country').textContent = myInfo0bject.country[2];


