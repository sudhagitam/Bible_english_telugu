'use client';

import React from 'react';
import Link from 'next/link';

interface ChapterGridProps {
  bookName: string;
  chapters: number[];
}

export default function ChapterGrid({ bookName, chapters }: ChapterGridProps) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-serif font-bold text-bible-primary text-center mb-8">{bookName}</h1>
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 gap-4">
        {chapters.map((num) => (
          <Link
            key={num}
            href={`/bible/${bookName.toLowerCase().replace(/ /g, '-')}/${num}`}
            className="flex items-center justify-center h-16 w-16 bg-white border-2 border-bible-accent text-bible-primary font-bold rounded-lg hover:bg-bible-accent hover:text-white transition-all shadow-sm"
          >
            {num}
          </Link>
        ))}
      </div>
    </div>
  );
}
