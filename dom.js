"use strict";

//accessing the DOM
//  const h1Tag = document.getElementsByTagName("h1");
//  console.log(h1Tag[0]); 

//  const h1ID = document.getElementById("test");
//  console.log(h1ID); // Original DOM element: <h1 id="main-heading">Hello, World!</h1>

// const para = document.querySelector("#para").innerHTML = "This is a paragraph.";
// console.log(para); // Original DOM element: <p id="para">This is a paragraph.</p>

// const aRefByCls = document.getElementsByClassName("acls");
// console.log(aRefByCls); // Original DOM element: <h1 class="acls">Hello, World!</h1>

// const heading = document.querySelector(".container_child");
// console.log(heading.parentNode); // Original DOM element: <h1 class="container_child">Hello!</h1>

// const container = document.querySelector(".container");
// console.log(container.innerHTML); 
// console.log(container.childNodes[1].innerHTML); // Original DOM element: <div class="container">...</div>  


 
//const q = document.querySelector("h1").textContent = "Welcome to JavaScript DOM Manipulation!";
// const q = document.querySelector(".acls");
// console.log(q); // Original DOM element: <h1 id="main-heading">Hello, World!</h1>

// const qs = document.querySelector("#test");
// console.log(qs.innerHTML); // Original DOM element: <h1 id="test">Hello, World!</h1>




//Manipulating data elements
const h1Colour = document.querySelector("h1");
h1Colour.style.color = "red";
h1Colour.style.backgroundColor = "yellow"; 
h1Colour.classList.add("highlighted");
console.log(h1Colour); // Original DOM element: <h1 id="main-heading" style="color: red;">Hello, World!</h1>

const secondH1 = document.querySelector(".container_child");
secondH1.style.color = "purple";
secondH1.style.fontSize = "54px";

//Creating a new element using JavaScript
const div = document.createElement("div");
const body = document.querySelector("body");
body.appendChild(div); 
div.innerHTML = "<h2>This is a new div element created using JavaScript!</h2>";
div.setAttribute("id", "new-div");
div.setAttribute("class", "new-div-class");
div.firstChild.setAttribute("class", "new-h2-heading");


const p = document.createElement("p");
p.innerHTML = "This is a new paragraph created using JavaScript!";
p.classList.add("new-paragraph");
p.style.color = "green";
p.setAttribute("id", "new-para");
div.appendChild(p);


//Add event listeners for listening to events such as click, mouseover, etc.
//CLICK EVENT
const button = document.querySelector(".btn");
button.addEventListener("click", function() {
    alert("Button was clicked!");
    console.log("Button was clicked!");
});

//SignUp Button submit event
const signUpButton = document.querySelector(".signup");
signUpButton.addEventListener("click", function() {
    window.location.href = "./signup.html";
});

//SUBMIT EVENT
const form = document.querySelector("form");
const log = document.querySelector("#log");

form.addEventListener("submit", (e) => {
    console.log(e); // Logs the timestamp of the event
    e.preventDefault(); // Prevent the default form submission behavior
    log.innerHTML = `Form submitted at: ${e.timeStamp}`; // Display the timestamp in the log element
});

//MOUSEOVER EVENT
// button.addEventListener("mouseover", function() {
//     button.style.backgroundColor = "lightblue";
//     console.log("Mouse is over the button!");
// });

