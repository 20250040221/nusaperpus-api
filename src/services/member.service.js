import { prisma } from '../lib/prisma.js';
import { HttpError } from '../utils/HttpError.js';

export const listMembers = async ({ page = 1, size = 20 }) => {
  const [data, total] = await prisma.$transaction([
    prisma.member.findMany({
      orderBy: { name: 'asc' },
      skip: (page - 1) * size,
      take: size,
    }),
    prisma.member.count(),
  ]);

  return {
    data,
    meta: { page, size, total },
  };
};

export const getMember = async (id) => {
  const member = await prisma.member.findUnique({
    where: { id },
  });

  if (!member) {
    throw new HttpError(404, 'Member not found');
  }

  return member;
};

export const createMember = (data) => {
  return prisma.member.create({ data });
};

export const updateMember = (id, data) => {
  return prisma.member.update({
    where: { id },
    data,
  });
};

export const deleteMember = (id) => {
  return prisma.member.delete({
    where: { id },
  });
};
