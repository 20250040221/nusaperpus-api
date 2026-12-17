import { z } from 'zod';

const dateTimeSchema = z.iso.datetime().transform((value) => new Date(value));

export const createLoanSchema = z.object({
  bookId: z.number().int().positive(),
  memberId: z.number().int().positive(),
  borrowedAt: dateTimeSchema.optional(),
  returnedAt: dateTimeSchema.nullable().optional(),
});

export const updateLoanSchema = createLoanSchema.partial();
