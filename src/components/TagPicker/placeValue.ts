/**
 * Moves `value` within the full `order` so it lands before `before`, or straight after `after`
 * when nothing follows it. The picker's drag list can hide picked tags, so a move among the
 * visible rows is placed back into the full order this way.
 */
export function placeValue(
  order: readonly string[],
  value: string,
  before: string | undefined,
  after: string | undefined,
) {
  const rest = order.filter((v) => v !== value);
  const anchor = before ?? after;
  if (anchor === undefined) return [...order];
  const index = rest.indexOf(anchor) + (before === undefined ? 1 : 0);
  return [...rest.slice(0, index), value, ...rest.slice(index)];
}
