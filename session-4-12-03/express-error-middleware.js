// 2. Express Error Middleware Flow
// Look at this route handler:

// app.get("/user/:id", async (req, res, next) => {
//     const user = await getUserById(req.params.id);
//     if (!user) {
//         throw new Error("User not found");
//     }
//     res.json(user);
// });

// app.listen(3000, () => {
//     console.log("listening");
// });

// a) If getUserById() throws an error, will Express automatically send it to error middleware? Why or why not?
// b) Modify the code so the error correctly reaches Express error middleware.
// c) What is the correct signature of an Express error middleware?

// Answers

// a) if getUserById() throws an error then express will not automatically sent the error to the middleware because when error is occuruing the next() function is not being invoked. so the control will not passed to the middleware and error will be sent in the response

// b)
app.get("/user/:id", async (req, res, next) => {
    try {
        const user = await getUserById(req.params.id);
        if (!user) {
            throw new Error("User not found");
        }
        res.json(user);
    } catch (error) {
        next(error);
    }
});

app.use((err, req, res, next) => {
    console.trace(err);
    res.status(500).json({
        message: "Something went wrong",
    });
});
app.listen(3000, () => {
    console.log("listening");
});

// c) (err,req,res,next)
