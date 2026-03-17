// 1. Error Handling Logic (Async/Await Trap)
// Consider the following code:

// async function getUser() {
//   try {
//     const user = database.findById(5);
//     return user.name;
//   } catch (err) {
//     console.error("Error occurred");
//   }
// }

// getUser();

// a) Why will the catch block NOT handle database errors in this code?
// b) Rewrite the function so errors are handled correctly using async/await.
// c) What type of error is this: synchronous or asynchronous?

// ANSWERS

// a) because the try..catch handles the synchronous error ie. error that occurs within call stack but the database errors will be asynchronous errors which do not occur in the call stack.to handle the database error using try catch use await before the function call

// b)
async function getUser() {
    try {
        const user = await database.findById(5);
        return user.name;
    } catch (err) {
        console.error("Error occurred");
    }
}


// c) this is an asynchronous error 