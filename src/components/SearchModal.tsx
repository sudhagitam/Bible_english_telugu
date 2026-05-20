'use client';

import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import Link from 'next/link';
import { searchVerses } from '@/lib/bible';

export default function SearchModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ book: string; chapter: number; verse: number; text: string }[]>([]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setResults(searchVerses(query));
    }
  };

  const formattedBook = (name: string) => name.toLowerCase().replace(/ /g, '-');

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-6 right-6 p-3 bg-bible-accent text-white rounded-full shadow-lg hover:bg-yellow-600 transition-all"
      >
        <Search size={24} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-6 border-b flex justify-between items-center bg-bible-secondary">
              <h2 className="text-2xl font-serif font-bold text-bible-primary">Search Scripture</h2>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSearch} className="p-6 flex gap-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search keywords or verses..."
                className="flex-1 p-3 border-2 border-gray-200 rounded-lg focus:border-bible-accent outline-none transition-all"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-bible-primary text-white rounded-lg font-bold hover:bg-gray-800 transition-colors"
              >
                Search
              </button>
            </form>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
              {results.length === 0 && query && (
                <p className="text-center text-gray-500 py-8">No verses found matching your query.</p>
              )}
              {results.map((res, idx) => (
                <div key={idx} className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:border-bible-accent transition-colors">
                  <Link
                    href={`/bible/${formattedBook(res.book)}/${res.chapter}`}
                    className="text-sm font-bold text-bible-accent hover:underline"
                  >
                    {res.book} {res.chapter}:{res.verse}
                  </Link>
                  <p className="text-gray-700 mt-1 italic">"{res.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
