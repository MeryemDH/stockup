/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

// Lib dependencies
import { z } from 'zod';

/* ************************************************************************** */
/*                                   Schemas                                  */
/* ************************************************************************** */

const paginatedResponseSchema = z.object({
  pageInfo: z.object({
    currentPage: z.number(),
    totalCount: z.number(),
    totalPages: z.number(),
    hasNextPage: z.boolean(),
    hasPreviousPage: z.boolean()
  })
});

export { paginatedResponseSchema };
