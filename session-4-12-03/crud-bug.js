// 5. CRUD Logic Bug
// Look at this Express code:

// router.get('/users', (req, res) => {
//   const users = JSON.parse(fs.readFileSync('./data/users.json'));
//   res.json(users);
// });

// a) Why is readFileSync considered a bad practice in production servers?
// b) Rewrite the route using async/await with fs.promises.
// c) What will happen to the Node.js event loop if many requests call this route simultaneously?


// Answers

// a) becuase it will block the main thread when perfoming the read operation so server will unable to process request that are coming during the read operation.

// b) 

const fs = require("fs").promises
router.get('/users', async(req, res) => {
  const users = JSON.parse(await fs.readFile('./data/users.json'));
  res.json(users);
});


//c)
// when many request hit the endpoint there will be multiple callbacks in the poll phase to execute which may delay the execution of other phase callbacks like timer or setimmediate etc.