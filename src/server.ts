import express, { Request, Response } from 'express'
const app = express()
const port = 3000

app.use(express.json())


app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`)
})

interface Books {
    id: number;
    title: string;
    author_name: string;
    description: string;
    group: string;
}

const books: Books[] = [
    {
        id: 1,
        title: "The Last Orchard",
        author_name: "Maya Solis",
        description: "A lyrical novel about family, memory, and the secrets hidden in an old orchard.",
        group: "Fiction"
    },
    {
        id: 2,
        title: "Practical TypeScript",
        author_name: "Arun Patel",
        description: "Hands-on guide to using TypeScript in real-world JavaScript projects.",
        group: "Programming"
    },
    {
        id: 3,
        title: "Stars Over Niven",
        author_name: "L. K. Harrow",
        description: "Epic science-fiction about first contact and the cost of knowledge.",
        group: "Science Fiction"
    },
    {
        id: 4,
        title: "Mapping Human History",
        author_name: "Dr. Elena Rios",
        description: "Accessible synthesis of archaeological discoveries shaping our understanding of early civilizations.",
        group: "History"
    },
    {
        id: 5,
        title: "Mindful Habits",
        author_name: "Jonas Reeve",
        description: "Short practices to build resilience and focus in daily life.",
        group: "Self-help"
    },
    {
        id: 6,
        title: "The Alchemist's Garden",
        author_name: "Aisha Mbaye",
        description: "A fantasy tale of a young apprentice learning the ethics of creation and power.",
        group: "Fantasy"
    }
];

app.get ("/books", (req, res) => {
    if (req.query.title) {
        const title = req.query.title as string;
        const filteredTitle = books.filter(book => book.title.toLowerCase().startsWith(title.toLowerCase()));
        res.json(filteredTitle);
    } else {
        res.json(books);
    }
});

app.get("/books/:id", (req, res) => {
   if (req.params.id) {
    const bookId = req.params.id;
    const findId = books.find((b)=>b.id.toString() === bookId?.toString());
    res.json(findId);
   } else {
    res.status(404).send("Book not found");
   }
});

app.post("/books", (req, res) => {
    if (req.body.id) {
        const bookId = req.body.id;
        const bookById = books.findIndex((b) =>b.id === bookId);
        if (bookById !== -1) {
            books[bookById] = req.body;
            res.json(books[bookById]);
            return;
        }}
    const newBook: Books = req.body;
    newBook.id = books.length + 1;
    books.push(newBook);
    res.json(newBook);
});

