//alert('Hello World');
console.log('Hello World');

let obj = 'John';
let numb = 42;

if (typeof obj === 'string') {
    console.log('Obj is a string: ' + obj);
}
obj=50

if (typeof obj === 'number') {
    console.log('Obj is a number: ' + obj); 
}

console.log(typeof null); // object

const str2 = `This is a template literal with a variable: ${obj}`;
console.log(str2);

let n = '1' + '1'; // string concatenation -> '11'
n = n - 1; // '11' - 1 -> 10 (string is coerced to number)
console.log(n);

const favourite = prompt('Enter a number');

if (favourite == 23) {
    console.log('Cool! 23 is an amazing number!');
} 
else if (favourite == 7) {
    console.log('7 is also a cool number');
} 
else {
    console.log('Number is not 23 or 7');
}