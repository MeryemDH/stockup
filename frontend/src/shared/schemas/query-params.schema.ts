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

export {
  searchQueryParamSchema,
  pageQueryParamSchema,
  limitQueryParamSchema,
  numberQuerypParamSchema,
  booleanQuerypParamSchema,
  dateQuerypParamSchema
};
