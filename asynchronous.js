"use strict"; 

//Asynchronous JavaScript
// console.log("Start of the script"); 

// setTimeout(() => {
//     console.log("This is an asynchronous message after 2 seconds");
// }, 2000);


// console.log("End of the script");

// setTimeout(() => {
//     console.log("This is an asynchronous message after 4 seconds");
// }, 4000);

// function fetchData() {
//     console.log("Fetching data...");
// }

// let fData = () => console.log("Data fetched successfully!");

// fetchData();
// fData();

/*Callback function example - Old way*/
// function registerUser(cb) {
//     console.log("Registering user...");

//     setTimeout(() => {
//         console.log("User registered successfully!");
//         cb();
//     }, 3000);
// }

// function sendWelcomeEmail(cb) {
//     console.log("Sending welcome email...");
    
//     setTimeout(() => {
//         console.log("Welcome email sent successfully!");
//         cb();
//     }, 3000);
// }

// registerUser(function() {
//     sendWelcomeEmail(function() {
//         console.log("All tasks completed!");
//     });
// });

/*Using Promises*/
/* pending - The initial state of a Promise, before the asynchronous operation has completed.
 fulfilled - The state of a Promise when the asynchronous operation has completed successfully, and the Promise has a resolved value.
 rejected - The state of a Promise when the asynchronous operation has failed, and the Promise has a reason for the failure (usually an error message).
 */

// function registerUser() {
//     return new Promise((resolve, reject) => {
//         console.log("Registering user...");
//         setTimeout(() => {
//             console.log("User registered successfully!");
//             resolve();
//         }, 3000);
//     });
// }
// function sendOTP() {
//     return new Promise((resolve, reject) => {
//         console.log("Sending OTP...");
//         setTimeout(() => {
//             return reject(new Error("Failed to send OTP!"));
//             console.log("OTP sent successfully!");
//             resolve();
//         }, 2000);
//     });
// }

// function sendWelcomeEmail() {
//     return new Promise((resolve, reject) => {
//         console.log("Sending welcome email...");
//         setTimeout(() => {
//             console.log("Welcome email sent successfully!");
//             resolve();
//         }, 3000);
//     }); 
// }

// registerUser()
//     .then(sendOTP)
//         .then(sendWelcomeEmail)
//             .catch((error) => {
//                 console.error("Error:", error.message);
//             });


/*Async/Await*/
function registerUser() {
    return new Promise((resolve, reject) => {
        console.log("Registering user...");
        setTimeout(() => {
            console.log("User registered successfully!");
            resolve();
        }, 3000);
    });
}
function sendOTP() {
    return new Promise((resolve, reject) => {
        console.log("Sending OTP...");
        setTimeout(() => {
            console.log("OTP sent successfully!");
            resolve();
        }, 3000);
    });
}

function sendWelcomeEmail() {
    return new Promise((resolve, reject) => {
        console.log("Sending welcome email...");
        setTimeout(() => {
            console.log("Welcome email sent successfully!");
            resolve();
        }, 3000);
    }); 
}


async function performTasks() {
    // await registerUser();
    // await sendOTP();
    // await sendWelcomeEmail();

    try {
        await registerUser();
        await sendOTP();
        await sendWelcomeEmail();
    } catch (error) {
        console.error("Error:", error.message);
    }
}

performTasks().then(() => {
    console.log("😎All tasks completed!")
});

console.log("===👇🏻Other Application Process===");
console.log("✅ Loading suggested profile to follow");
console.log("✅ Building view of a post by your artist whome you have subscribed");