// 6. Service Layer Design Challenge
// You have this controller:

// async function createUser(req, res) {
//   const user = await User.create(req.body);
//   res.json(user);
// }

// a) Why is this controller violating Separation of Concerns?
// b) Refactor the architecture using Route, Controller, and Service.
// c) Explain one advantage of the Service Layer pattern.

// a) because it is directly talking to model without service layer and also it is not validating the data that coming from the body.

// b)
// routes.js
app.post("/users", userController);

// userController.js
async function userController(req, res) {
    const { username, email, age } = req.body;
    if (username === "" || email === "" || age < 0) {
        res.status(400).json({ msg: "invalid data" });
    }
    const user = await createUser(username, email, age);
    res.status(200).json(user);
}

//userService.js
async function createUser(username, email, age) {
    const user = await User.create(username, email, age);
    return user;
}

// c) it decouples the database operations and api handling from the business logic
