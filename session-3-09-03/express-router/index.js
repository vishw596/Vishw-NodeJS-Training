const express = require("express");
const app = express();
const homeRouter = require("./routes/home")
const apiRouter = require("./routes/api")
app.use("/",homeRouter);
app.use("/api",apiRouter)


app.listen(3000,()=>{
    console.log("SERVER IS LISTENING ON PORT 3000");
})