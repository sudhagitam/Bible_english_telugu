import bibleData from '../data/bible_bilingual.json';

export interface Verse {
  number: number;
  text: {
    en: string;
    te: string;
  };
}

export interface Chapter {
  number: number;
  verses: Verse[];
}

export interface Book {
  id: string;
  names: {
    en: string;
    te: string;
  };
  chapters: Chapter[];
}

export interface BibleData {
  books: Book[];
}

const data: BibleData = bibleData;

export function getBookList(lang: 'en' | 'te' = 'en') {
  return data.books.map(book => ({
    id: book.id,
    name: book.names[lang]
  }));
}

export function getChapters(bookId: string): number[] {
  const book = data.books.find(b => b.id === bookId);
  return book ? book.chapters.map(c => c.number) : [];
}

export function getVerses(bookId: string, chapterNum: number): Verse[] {
  const book = data.books.find(b => b.id === bookId);
  if (!book) return [];
  const chapter = book.chapters.find(c => c.number === chapterNum);
  return chapter ? chapter.verses : [];
}

export function getBookById(bookId: string): Book | undefined {
  return data.books.find(b => b.id === bookId);
}

export function searchVerses(query: string, lang: 'en' | 'te' = 'en') {
  const results: { book: string; chapter: number; verse: number; text: string }[] = [];
  const lowercaseQuery = query.toLowerCase();

  data.books.forEach(book => {
    book.chapters.forEach(chapter => {
      chapter.verses.forEach(verse => {
        if (verse.text[lang].toLowerCase().includes(lowercaseQuery)) {
          results.push({
            book: book.names[lang],
            chapter: chapter.number,
            verse: verse.number,
            text: verse.text[lang],
          });
        }
      });
    });
  });

  return results;
}
export function getBookByChapter(bookParam: string, chapter: number): Book | undefined {
  return data.books.find(b => b.id === bookParam);
}