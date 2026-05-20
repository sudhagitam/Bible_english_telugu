import BookList from '@/components/BookList';
import { getBookList } from '@/lib/bible';

export default function Home() {
  const books = getBookList();

  return (
    <div className="container mx-auto pt-12">
      <BookList books={books} />
    </div>
  );
}
