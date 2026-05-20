'use client';

import React from 'react';
import { Verse } from '@/lib/bible';

interface VerseViewProps {
  bookName: string;
  chapterNum: number;
  verses: Verse[];
}

export default function VerseView({ bookName, chapterNum, verses }: VerseViewProps) {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-serif font-bold text-bible-primary mb-2">{bookName}</h1>
        <h2 className="text-2xl text-gray-600">Chapter {chapterNum}</h2>
      </header>

      <div className="space-y-6 text-lg leading-relaxed font-serif text-bible-text">
        {verses.map((verse) => (
          <div key={verse.number} className="flex gap-4 group">
            <span className="flex-shrink-0 font-bold text-bible-accent w-8 text-right">
              {verse.number}
            </span>
           <p className="group-hover:text-black transition-colors duration-200">
  {verse.text.en}
</p>
<p className="group-hover:text-black transition-colors duration-200 text-sm text-gray-600">
  {verse.text.te}
</p>
          </div>
        ))}
      </div>
    </div>
  );
}
