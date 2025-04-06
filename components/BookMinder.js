"use client"

import { useState, useEffect } from "react"
import { app } from "../firebase/config"
import { getDatabase, ref, push, onValue, remove } from "firebase/database"

function BookMinder() {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [books, setBooks] = useState([])

  useEffect(() => {
    const db = getDatabase(app)
    const booksRef = ref(db, "books")

    onValue(booksRef, (snapshot) => {
      const data = snapshot.val()
      if (data) {
        const bookList = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }))
        setBooks(bookList)
      } else {
        setBooks([])
      }
    })
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (title.trim() === "" || author.trim() === "") {
      alert("Please enter both title and author.")
      return
    }

    const db = getDatabase(app)
    const booksRef = ref(db, "books")

    push(booksRef, {
      title: title,
      author: author,
    })

    setTitle("")
    setAuthor("")
  }

  const handleDelete = (id) => {
    const db = getDatabase(app)
    const bookRef = ref(db, `books/${id}`)
    remove(bookRef)
  }

  return (
    <div className="container">
      <h1>BookMinder</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label htmlFor="author">Author:</label>
          <input type="text" id="author" value={author} onChange={(e) => setAuthor(e.target.value)} />
        </div>
        <button type="submit">Add Book</button>
      </form>

      <h2>Book List</h2>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} by {book.author}
            <button onClick={() => handleDelete(book.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BookMinder

