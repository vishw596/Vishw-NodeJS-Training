// 3. Module Export Pitfall
// Analyze the module:

// // math.js
// exports.add = (a,b) => a + b;
// exports = (a,b) => a * b;

// Another file:

const math = require("./math");
console.log(math.add(2, 3));

// a) What will be the output and why?
// b) Explain why assigning a value to exports is a problem.
// c) Rewrite the module correctly so both add and multiply functions are exported.

// a) it will log 5 becuase the exports refers to the module.exports object but in math.js after assigning add property to module.exports. we are assigning the exports to the function so now exports refer to the function not the module.exports object and when we import it in other file module.exports will {add : (a,b)=> a+b} and hence it logs 5

// b) assigning value directly to export is a problem because it refers to the module.exports object.now when we directly assign value to the exports, the exports now refer to that value which means after that we cannot access the module.exports object using exports

// c)
// // math.js
// exports.add = (a,b) => a + b;
// exports.multiply = (a,b) => a * b;
