import express from "express";
import mysql from "mysql";
import cors from "cors";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/images", express.static(path.join(__dirname, "images")));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "images"));
  },
  filename: (req, file, cb) => {
    cb(
      null,
      file.originalname.replace(/\s+/g, "_") +
        "_" +
        Date.now() +
        path.extname(file.originalname)
    );
  },
});

const upload = multer({ storage });

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  port: 3306,
  password: "",
  database: "Page_Turner",
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
    return;
  }
  console.log("✅ Connected to MySQL database");
});

app.get("/books", (req, res) => {
  const q = "SELECT * FROM books";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

app.post("/books", upload.single("image"), (req, res) => {
  const { title, author, category, price } = req.body;
  const image = req.file?.filename;

  console.log(req.body);
  console.log(req.file);

  const q = `
    INSERT INTO books (title, author, category, price, image)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(q, [title, author, category, price, image], (err, data) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Book added", data });
  });
});

app.delete("/books/:id", (req, res) => {
  const q = "DELETE FROM books WHERE id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Book deleted" });
  });
});

app.get("/cart", (req, res) => {
  const q = `
    SELECT c.id, b.title, b.author, b.category, b.price, b.image, c.quantity
    FROM cart c
    JOIN books b ON c.book_id = b.id
  `;

  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

app.post("/cart", (req, res) => {
  const { book_id } = req.body;

  const q = `
    INSERT INTO cart (book_id)
    VALUES (?)
  `;

  db.query(q, [book_id], (err, data) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Added to cart" });
  });
});

app.delete("/cart/:id", (req, res) => {
  const q = "DELETE FROM cart WHERE id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Removed from cart" });
  });
});

app.listen(5000, () => {
  console.log("🚀 Backend server running on port 5000");
});
