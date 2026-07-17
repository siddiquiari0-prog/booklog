'use client';

import { useState } from 'react';

export default function Search () {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  async function handleSearch() {
    
   const response = await fetch(`https://openlibrary.org/search.json?q=${query}&limit=5`);
   const data = await response.json();
   setResults(data.docs);
  }
  
   return (
   <div>
      <h1>Search</h1>
 <input
        placeholder="title"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      <ul>
        {results.map((book) => (
          <li key={book.key}>
             {/* an img — src built from book.cover_i, alt from book.title */}
             <img src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`} alt={book.title} width ={80}/>
            {book.title} 
          </li>
        ))}
      </ul>
    </div>
  );}
