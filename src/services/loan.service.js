import { prisma } from '../lib/prisma.js';
import { HttpError } from '../utils/HttpError.js';

export const listLoans = async ({ page = 1, size = 20 }) => {
  const [data, total] = await prisma.$transaction([
    prisma.loan.findMany({
      orderBy: { borrowedAt: 'desc' },
      skip: (page - 1) * size,
      take: size,
    }),
    prisma.loan.count(),
  ]);

  return {
    data,
    meta: { page, size, total },
  };
};

export const getLoan = async (id) => {
  const loan = await prisma.loan.findUnique({
    where: { id },
  });

  if (!loan) {
    throw new HttpError(404, 'Loan not found');
  }

  return loan;
};

export const createLoan = (data) => {
  return prisma.loan.create({ data });
};

export const updateLoan = (id, data) => {
  return prisma.loan.update({
    where: { id },
    data,
  });
};

export const deleteLoan = (id) => {
  return prisma.loan.delete({
    where: { id },
  });
};
