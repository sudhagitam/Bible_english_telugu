import ChapterGrid from '@/components/ChapterGrid';
import { getChapters } from '@/lib/bible';
import { notFound } from 'next/navigation';

export default async function BookPage({ params }: { params: Promise<{ book: string }> }) {
  const { book } = await params;
  const bookName = book.replace(/-/g, ' ');
  const chapters = getChapters(bookName);

  if (chapters.length === 0) {
    notFound();
  }

  // Correct capitalization for the display name
  const displayName = bookName.split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

  return (
    <div className="container mx-auto pt-12">
      <ChapterGrid bookName={displayName} chapters={chapters} />
    </div>
  );
}
