// 4. Debugging Execution Order
// Predict the output order of this program:

console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");

// a) What will be the exact output order?
// b) Explain why this order occurs in Node.js.
// c) Which mechanism executes first: microtasks or callbacks?

// a) Start End Promise Timeout

// b) in node.js first all the synchronous task will be executed then callbacks by promises will be executed and then the timer callback will be executed. synchronous task will have highest priority followed by microtask(promises) and then macrotask.

// c) microtask have higher priority than callback so microtasks are executed first
