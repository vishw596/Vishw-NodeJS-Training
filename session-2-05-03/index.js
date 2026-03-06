const http = require("http");
const path = require("path");
const fs = require("fs").promises;

const FILE_PATH = path.join(__dirname, "users.json");

(async () => {
    const data = await fs.readFile(FILE_PATH, "utf-8");
    if (data.length === 0) {
        await fs.writeFile(FILE_PATH, "[]", "utf-8");
    }
})();
async function getBody(req) {
    return new Promise((res, rej) => {
        let body = "";
        req.on("data", (chunk) => (body += chunk));
        req.on("end", () => {
            res(JSON.parse(body));
        });
        req.on("error", (err) => {
            rej(err);
        });
    });
}

function sendJSON(code, res, data) {
    res.writeHead(code, {
        "content-type": "application/json",
    });
    res.end(data ? JSON.stringify(data) : "");
}

const server = http.createServer(async (req, res) => {
    const { url, method } = req;
    const idRegex = /^\/user\/\d+$/;
    if (url.startsWith("/user") && method === "GET") {
        try {
            const data = JSON.parse(await fs.readFile(FILE_PATH, "utf-8"));
            if (idRegex.test(url)) {
                const id = parseInt(url.split("/")[2]);
                const user = data.find((user) => user.id === id);
                user
                    ? sendJSON(200, res, user)
                    : sendJSON(404, res, { message: "User with given id does not exists" });
            } else {
                sendJSON(200, res, data);
            }
        } catch (error) {
            console.error(error);
            sendJSON(500, res, { error: "Internal Server Error" });
        }
    } else if (url === "/user" && method === "POST") {
        try {
            const body = await getBody(req);
            const users = JSON.parse(await fs.readFile(FILE_PATH, "utf-8"));
            const existingUser = users.filter((user) => user.email === body.email);
            if (existingUser.length > 0) {
                sendJSON(400, res, { message: "User already exists" });
            } else {
                users.push({ id: (users.at(-1)?.id ?? 0) + 1, ...body });
                await fs.writeFile(FILE_PATH, JSON.stringify(users), "utf-8");
                sendJSON(200, res, { userId: users.at(-1).id });
            }
        } catch (error) {
            console.error(error);
            sendJSON(500, res, { error: "Internal Server Error" });
        }
    } else if (idRegex.test(url) && method === "PUT") {
        try {
            const body = await getBody(req);
            const id = parseInt(url.split("/")[2]);
            const users = JSON.parse(await fs.readFile(FILE_PATH, "utf-8"));
            const index = users.findIndex((user) => user.id === id);
            if (index !== -1) {
                const updateEmailExist = users.some(
                    (user) => user.email === body.email && users[index].id !== user.id,
                );
                if (updateEmailExist) {
                    sendJSON(403, res, { message: "Updating email already exists" });
                    return;
                }
                users[index] = { ...users[index], ...body };
                await fs.writeFile(FILE_PATH, JSON.stringify(users), "utf-8");
                sendJSON(200, res, {
                    updatedUser: users[index],
                });
            } else {
                sendJSON(404, res, { message: "User with given id does not exists" });
            }
        } catch (error) {
            console.error(error);
            sendJSON(500, res, { error: "Internal Server Error" });
        }
    } else if (idRegex.test(url) && method === "DELETE") {
        try {
            const id = parseInt(url.split("/")[2]);
            const users = JSON.parse(await fs.readFile(FILE_PATH, "utf-8"));
            const filteredUsers = users.filter((user) => user.id !== id);
            const user = users.find((user) => user.id === id);
            if (users.length !== filteredUsers.length) {
                await fs.writeFile(FILE_PATH, JSON.stringify(filteredUsers), "utf-8");
                sendJSON(200, res, {
                    deletedUser: user,
                });
            } else {
                sendJSON(404, res, { message: "User with given id does not exists" });
            }
        } catch (error) {
            console.error(error);
            sendJSON(500, res, { error: "Internal Server Error" });
        }
    } else {
        sendJSON(404, res, { message: "Endpoint not found!" });
    }
});
server.listen(3000, () => {
    console.log("SERVER IS LISTENING ON PORT 3000");
});
