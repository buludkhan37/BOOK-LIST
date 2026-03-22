export type Book = {
  id?: number;
  title: string;
  authorId: number;
  authorName?: string;
  description: string;
  pages: number;
  language: string;
  genre: string;
};

export type BookFilter = {
  search?: string;
  authorIds?: number[];
  languages?: string[];
  pagesFrom?: number;
  pagesTo?: number;
  genre?: string;
};
