import { createClient } from '@/lib/supabase-server';

export default async function Home() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  console.log('SERVER SEES USER:', user?.id);

  const { data: reads, error } = await supabase
    .from('reads')
    .select('id, status, rating, books(title, author)');

  console.log('READS:', reads, 'ERROR:', error);

  return (
    <div>
      <h1>Booklog</h1>
      <ul>
        {reads?.map((read) => (
          <li key={read.id}>
            {read.books?.title} — {read.status} — rating {read.rating}
          </li>
        ))}
      </ul>
    </div>
  );
}
