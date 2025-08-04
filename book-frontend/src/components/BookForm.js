import { useState, useEffect } from 'react'; 
import axios from 'axios'; 
import { useNavigate, useParams } from 'react-router-dom'; 
 
export default function BookForm() { 
  const [title, setTitle] = useState(''); 
  const [author, setAuthor] = useState(''); 
  const [status, setStatus] = useState(''); 
  const [review, setReview] = useState('');
  const { id } = useParams(); 
  const navigate = useNavigate(); 
 
  useEffect(() => { 
    if (id) { 
      axios.get(`http://localhost:5000/api/books/${id}`) 
        .then(res => { 
          const book = res.data; 
          setTitle(book.title); 
          setAuthor(book.author); 
          setStatus(book.status);
          setReview(book.review);

        }); 
    } 
  }, [id]); 
 
  const handleSubmit = async (e) => { 
    e.preventDefault(); 
    const data = { title, author, status, review }; 
 
    if (id) { 
      await axios.put(`http://localhost:5000/api/books/${id}`, data); 
    } else { 
      await axios.post('http://localhost:5000/api/books', data); 
    } 
 
    navigate('/'); 
  }; 
 
  return (
        <div className="container">
        <form onSubmit={handleSubmit}> 
      <h2>{id ? 'Edit Book' : 'Add New Book'}</h2> 
      <label> 
        Title: <input value={title} onChange={e => setTitle(e.target.value)} required /> 
      </label><br/> 
      <label> 
        Author: <input value={author} onChange={e => setAuthor(e.target.value)} required /> 
      </label><br/> 
      <label> 
        Status: <select value={status} onChange={e => setStatus(e.target.value)} required>
          <option value="">Select Status</option>
          <option value="Read">Read</option> 
          <option value="Reading">Reading</option>
          <option value="To-Read">To-Read</option> 
          </select> 
      </label><br/> 
      <label>
        Review:<input value={review} onChange={e => setReview(e.target.value)} placeholder="Review (optional)" required />
      </label><br/>
      <button type="submit">Save</button> 
      </form> 
    </div>
  ); 
}