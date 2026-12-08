import { createContext, useContext, useState, useEffect } from 'react';
const ReadingListContext = createContext();
export function ReadingListProvider({ children }) {
  const [readingList, setReadingList] = useState(() => {
    try { return JSON.parse(localStorage.getItem('readingList')) || []; } catch { return []; }
  });
  useEffect(() => { localStorage.setItem('readingList', JSON.stringify(readingList)); }, [readingList]);
  const toggleBook = (book) => {
    setReadingList((prev) => prev.some((b) => b.id === book.id) ? prev.filter((b) => b.id !== book.id) : [...prev, book]);
  };
  return <ReadingListContext.Provider value={{ readingList, toggleBook }}>{children}</ReadingListContext.Provider>;
}
export const useReadingList = () => useContext(ReadingListContext);