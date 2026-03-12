// 30. Use these data stores: let authors = [{ id:1, name:'Alice' }, { id:2, name:'Bob' }]
// 31. let books = [{ id:1, title:'Clean Code', authorId:1 }, { id:2, title:'Refactoring',
// authorId:1 }, { id:3, title:'SICP', authorId:2 }]
// 32. GET /api/authors → return all authors
// 33. GET /api/authors/:id → return one author, 404 if not found
// 34. GET /api/authors/:id/books → return all books belonging to that author, 404 if author not
// found
// 35. POST /api/authors/:id/books → add a new book for that author (body: { title }), 404 if author
// not found, 400 if title missing
// 36. GET /api/books → return all books (with authorId)
const express = require("express");
const app = express();
app.use(express.json());

let authors = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
];
let books = [
    { id: 1, title: "Clean Code", authorId: 1 },
    { id: 2, title: "Refactoring", authorId: 1 },
    { id: 3, title: "SICP", authorId: 2 },
];

app.get("/api/authors", (req, res) => {
    res.status(200).json({
        authors,
    });
});

app.get("/api/authors/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const author = authors.find((author) => author.id === id);

    if (!author) {
        res.status(404).json({ message: "Author not found" });
        return;
    }
    res.status(200).json({ ...author });
});

app.get("/api/authors/:id/books", (req, res) => {
    const id = parseInt(req.params.id);
    const author = authors.find((author) => author.id === id);

    if (!author) {
        res.status(404).json({ message: "Author not found" });
        return;
    }

    const booksByAuthor = books.filter((book) => book.authorId === author.id);
    res.status(200).json({ books: booksByAuthor });
});

app.post("/api/authors/:id/books", (req, res) => {
    const id = parseInt(req.params.id);
    const { title } = req.body;
    const author = authors.find((author) => author.id === id);
    if (!author) {
        res.status(404).json({ message: "Author not found" });
        return;
    }
    if (!title || title.trim() === "") {
        res.status(400).json({ message: "book title is missing" });
        return;
    }

    const book = { id: books.at(-1).id + 1, title: title.trim(), authorId: id };
    books.push(book);
    res.status(201).json(book);
});

app.get("/api/books", (req, res) => {
    res.status(200).json({ books });
});
app.listen(3000, () => console.log("SERVER IS LISTENING ON PORT 3000"));
