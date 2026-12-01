/*-------------------------------------------------------------------------- */
/*                             Build Cursor Result                           */
/* ------------------------------------------------------------------------- */
export function buildCursorResult<T extends { id: string }>(
  items: T[],
  limit: number,
): { nodes: T[]; hasNextPage: boolean; nextCursor: string | null } {
  const hasNextPage = items.length > limit;
  const nodes = hasNextPage ? items.slice(0, -1) : items;
  const nextCursor = hasNextPage ? nodes[nodes.length - 1].id : null;

  return { nodes, hasNextPage, nextCursor };
}
