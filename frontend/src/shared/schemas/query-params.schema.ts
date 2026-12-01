/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

// Lib dependencies
import { z } from 'zod';

/* ************************************************************************** */
/*                                   Schemas                                  */
/* ************************************************************************** */

const searchQueryParamSchema = z.string().default('');

const pageQueryParamSchema = z.coerce.number().positive();

const limitQueryParamSchema = z.coerce.number().positive();

const numberQuerypParamSchema = z.coerce.number();

const booleanQuerypParamSchema = z
  .string()
  .transform((value) => value === 'true');

const dateQuerypParamSchema = z.coerce.date();

const monthYearQueryParamsSchema = z.object({
  month: numberQuerypParamSchema
    .refine((v) => v >= 1 && v <= 12)
    .default(() => new Date().getMonth() + 1),
  year: numberQuerypParamSchema.default(() => new Date().getFullYear()),
});

export {
  searchQueryParamSchema,
  pageQueryParamSchema,
  limitQueryParamSchema,
  numberQuerypParamSchema,
  booleanQuerypParamSchema,
  dateQuerypParamSchema,
  monthYearQueryParamsSchema
};
