import { useEffect, useState } from "react";
import api from "../../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import SkeletonLoader from "../common/SkeletonLoader";
import ButtonLoader from "../common/ButtonLoader";
import "./AdminBooksPage.css";

export default function AdminBooksPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true);
        const res = await api.get("/books");
        setBooks(res.data);
      } catch (error) {
        console.error(error);
        toast.error("Some Error Occurred");
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  const handleEdit = (id) => {
    navigate(`/admin/books/${id}/edit`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) {
      return;
    }

    try {
      setDeletingId(id);
      await api.delete(`/books/${id}`);

      setBooks((currentBooks) =>
        currentBooks.filter((book) => book._id !== id),
      );

      toast.success("Book Deleted Successfully");
    } catch (error) {
      console.error(error);
      toast.error("Failed to Delete");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="admin-books-page">
      <h2>All Books List</h2>

      {loading ? (
        <div className="table-card">
          <SkeletonLoader variant="table" count={6} columns={5} />
        </div>
      ) : (
        <div className="table-card">
          <table className="admin-books-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {books.map((book) => {
                const isDeleting = deletingId === book._id;
                return (
                  <tr key={book._id}>
                    <td data-label="Image">
                      <img
                        src={book.image}
                        alt={book.title}
                        className="book-thumb"
                      />
                    </td>

                    <td data-label="Title" className="book-title-cell">
                      {book.title}
                    </td>

                    <td data-label="Price">₹ {book.price}</td>

                    <td data-label="Quantity">{book.quantity}</td>

                    <td data-label="Actions">
                      <div className="book-actions">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(book._id)}
                          disabled={isDeleting}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(book._id)}
                          disabled={isDeleting}
                        >
                          {isDeleting ? (
                            <ButtonLoader text="Deleting..." />
                          ) : (
                            "Delete"
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {books.length === 0 && (
            <p className="no-books-message">No books available.</p>
          )}
        </div>
      )}
    </div>
  );
}
