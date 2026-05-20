import VerseView from '@/components/VerseView';
import { getVerses, getBookByChapter } from '@/lib/bible';
import { notFound } from 'next/navigation';
import AudioPlayer from '@/components/AudioPlayer';

export default async function ChapterPage({ params }: { params: Promise<{ book: string, chapter: string }> }) {
  const { book, chapter } = await params;
  const bookParam = book.replace(/-/g, ' ');
  const chapterNum = parseInt(chapter);

  const bookObj = getBookByChapter(bookParam, chapterNum);
  const verses = getVerses(bookParam, chapterNum);

  if (verses.length === 0) {
    notFound();
  }

  const displayName = bookParam.split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

  return (
    <div className="container mx-auto pt-12">
      <VerseView
        bookName={displayName}
        chapterNum={chapterNum}
        verses={verses}
      />
      <AudioPlayer verses={verses.map(v => ({ number: v.number, text: v.text.en }))} lang="en" />
    </div>
  );
}
