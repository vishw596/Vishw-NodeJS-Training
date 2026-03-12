// 16. Use this starter API with POST /api/users (creates a user from req.body)
// 17. Write a helper validateUser(body) that returns an array of error strings
// 18. Return 400 if 'name' is missing from the body
// 19. Return 400 if 'email' is missing from the body
// 20. Return 422 if 'name' is present but is an empty string or only whitespace
// 21. Return 422 if 'email' is present but does not contain '@'
// 22. All error responses must follow: {  message: '...', code: <status> } }

const express = require("express");
const app = express();

app.use(express.json());

function validateUser(body) {
    const { name, email } = body;
    if (name === undefined) {
        return { message: "name is required", code: 400 };
    }
    if (name.trim() === "") {
        return { message: "name cannot be blank", code: 422 };
    }

    if (email === undefined) {
        return { message: "email is required", code: 400 };
    }

    if (!email.includes("@")) {
        return { message: "email is invalid", code: 422 };
    }
}
const users = [];
app.post("/api/users", (req, res) => {
    const error = validateUser(req.body);

    if (error) {
        res.status(error.code).json({ message: error.message, code: error.code });
        return;
    }
    const user = {
        id: users.length + 1,
        name: req.body.name.trim(),
        email: req.body.email.trim(),
    };
    users.push(user);
    res.status(201).json({ data: user });
});

app.listen(3000, () => console.log("Server is listening on port 3000"));
