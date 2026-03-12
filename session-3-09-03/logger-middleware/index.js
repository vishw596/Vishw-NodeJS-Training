// 37. Create middleware function requestLogger(req, res, next)
// 38. Capture start time with Date.now() at the top of the function
// 39. Listen to the res 'finish' event to log after the response is sent (status code is set by then)
// 40. Log format: [2024-01-15T09:00:00Z] GET /api/users 200 8ms
// 41. Use req.originalUrl (not req.path) to capture query strings in the log
// 42. Register it globally with app.use() before all routes

const express = require("express");
const app = express();
const logger = require("./middleware/logger-middleware");
app.use(express.json());
app.use(logger);
app.get("/", (req, res) => {
    res.status(200).json({ message: "logger api" });
});

app.post("/users", (req, res) => {
    res.status(200).json({ id: 1, name: "alex", email: "alex@gmail.com" });
});
app.listen(3000, () => {
    console.log("SERVER IS LISTENING ON PORT 3000");
});
