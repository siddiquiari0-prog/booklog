import { supabase } from '@/lib/supabase';

export default async function Home() {
  const { data: books } = await supabase.from('books').select();

  return (
    <div>
      <h1>Booklog</h1>
      <ul>
        {books?.map((book) => (
          <li key={book.id}>{book.title} — {book.author}</li>
        ))}
      </ul>
    </div>
  );
}