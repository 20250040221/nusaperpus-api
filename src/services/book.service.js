import { prisma } from '../lib/prisma.js';
import { HttpError } from '../utils/HttpError.js';

export const listBooks = async ({ q = '', page = 1, size = 20 }) => {
  const search = typeof q === 'string' ? q : '';
  const where = search
    ? {
        title: {
          contains: search,
        },
      }
    : {};

  const [data, total] = await prisma.$transaction([
    prisma.book.findMany({
      where,
      orderBy: { title: 'asc' },
      skip: (page - 1) * size,
      take: size,
    }),
    prisma.book.count({ where }),
  ]);

  return {
    data,
    meta: { page, size, total },
  };
};

export const getBook = async (id) => {
  const book = await prisma.book.findUnique({
    where: { id },
  });

  if (!book) {
    throw new HttpError(404, 'Book not found');
  }

  return book;
};

export const createBook = (data) => {
  return prisma.book.create({ data });
};

export const updateBook = (id, data) => {
  return prisma.book.update({
    where: { id },
    data,
  });
};

export const deleteBook = (id) => {
  return prisma.book.delete({
    where: { id },
  });
};
