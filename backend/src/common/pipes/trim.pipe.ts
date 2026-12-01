/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable, PipeTransform, ArgumentMetadata } from '@nestjs/common';

/* ------------------------------------------------------------------------ */
/*                                 Trim Pipe                               */
/* ------------------------------------------------------------------------ */

@Injectable()
export class TrimPipe implements PipeTransform {
  /**
   * Trim whitespace from all string properties of a given object.
   * If the given object is not an object, or is null, it is returned unchanged.
   * @param value The object to be trimmed.
   * @param metadata The metadata of the decorated method parameter.
   * @returns The trimmed object.
   */
  transform(value: any, metadata: ArgumentMetadata) {
    if (metadata.type !== 'body') return value;
    return this.trimObject(value);
  }

  /**
   * Recursively trims a given object, removing whitespace from all string properties.
   * If the given object is not an object, or is null, it is returned unchanged.
   * @param obj The object to be trimmed.
   * @returns The trimmed object.
   */
  private trimObject(obj: any): any {
    if (typeof obj === 'string') return obj.trim();
    if (Array.isArray(obj)) return obj.map((item) => this.trimObject(item));
    if (typeof obj !== 'object' || obj === null) return obj;

    return Object.keys(obj).reduce((acc, key) => {
      acc[key] = this.trimObject(obj[key]);
      return acc;
    }, {} as any);
  }
}
