const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
    { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
    { id: 2, title: "Atomic Habits", author: "James Clear" }
];

// GET all books
app.get("/books", (req, res) => {
    res.json(books);
});

// POST a new book
app.post("/books", (req, res) => {
    const newBook = req.body;
    books.push(newBook);
    res.status(201).json(newBook);
});

// PUT update a book
app.put("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    book.title = req.body.title;
    book.author = req.body.author;

    res.json(book);
});

// DELETE a book
app.delete("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);

    books = books.filter(book => book.id !== id);

    res.json({ message: "Book deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});