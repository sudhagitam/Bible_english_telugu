'use client';

import React from 'react';
import Link from 'next/link';

interface Book {
  id: string;
  name: string;
}

interface BookListProps {
  books: Book[];
}

export default function BookList({ books }: BookListProps) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-serif font-bold text-bible-primary text-center mb-8">The Holy Bible (KJV)</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {books.map((book) => (
          <Link
            key={book.id}
            href={`/bible/${book.id}`}
            className="p-4 bg-white border-l-4 border-bible-accent text-bible-primary font-medium rounded-r-lg hover:bg-gray-50 transition-all shadow-sm flex justify-between items-center group"
          >
            <span>{book.name}</span>
            <span className="text-gray-400 group-hover:text-bible-accent transition-colors">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
