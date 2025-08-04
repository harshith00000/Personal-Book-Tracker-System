import { useEffect, useState } from 'react'; 
import axios from 'axios'; 
export default function BookList() { 
const [books, setBooks] = useState([]);
useEffect(() => {
  axios.get('http://localhost:5000/api/books')
    .then(res => setBooks(res.data));
}, []);
return ( 
<div className="container"> 
  <h2>Boks List</h2> 
  <div className="book-item">
  <ul> 
    {books.map(book => ( 
      <li key={book.id}>{book.title} ({book.status})  ({book.review})</li> 
      ))} 
      </ul> 
</div> 
</div>
      ); 
    } 

