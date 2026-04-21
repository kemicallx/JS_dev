"use strict"; 

let password = 100;
let oldPassword = password;
password = 200;

console.log("New Password:", password); // Output: Old Password: 200
console.log("Old Password:", oldPassword); // Output: New Password: 100

/*Object Reference*/
let user = {
    name: "John",
    age: 30
};

console.log("Before User:", user); // Output: Before User: { name: 'John', age: 30 }

let friend = user;
friend.name = "Jane";

console.log("New User:", user); // Output: New User: { name: 'Jane', age: 30 }
console.log("Friend", friend); // Output: Friend User: { name: 'Jane', age: 30 }   


