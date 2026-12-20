import { useState, useEffect } from "react";

const API_URL = "http://127.0.0.1:8000";

function Library() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [available, setAvailable] = useState(true);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const loadBooks = async (word = "") => {
    try {
      const url = word ? `${API_URL}/books/search?title=${word}` : `${API_URL}/books`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("Request failed");
      setBooks(await response.json());
      setError("");
    } catch {
      setError("Could not load books. Is the backend running?");
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const saveBook = async (event) => {
    event.preventDefault();
    const url = editingId ? `${API_URL}/books/${editingId}` : `${API_URL}/books`;
    const response = await fetch(url, {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title,
        author: author,
        price: Number(price),
        available: available,
      }),
    });
    if (response.ok) {
      setTitle("");
      setAuthor("");
      setPrice("");
      setAvailable(true);
      setEditingId(null);
      loadBooks();
    } else {
      setError("Could not save the book. Price must be greater than 0.");
    }
  };

  const editBook = (book) => {
    setEditingId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setPrice(book.price);
    setAvailable(book.available);
  };

  const deleteBook = async (id) => {
    const response = await fetch(`${API_URL}/books/${id}`, { method: "DELETE" });
    if (response.ok) loadBooks();
    else setError("Could not delete the book.");
  };

  return (
    <div>
      <h1>Library Management System</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        placeholder="Search by title"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          loadBooks(e.target.value);
        }}
      />
      <form onSubmit={saveBook}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
        <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <label>
          <input type="checkbox" checked={available} onChange={(e) => setAvailable(e.target.checked)} />
          Available
        </label>
        <button type="submit">{editingId ? "Update Book" : "Add Book"}</button>
      </form>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Price</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>Rs. {book.price}</td>
              <td>{book.available ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => editBook(book)}>Edit</button>{" "}
                <button onClick={() => deleteBook(book.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Library;