/** Returns `values` with `value` added when `on` is true, or removed when it is false. */
export function toggleValue<V>(values: readonly V[], value: V, on: boolean): V[] {
  return on ? [...values, value] : values.filter((item) => item !== value);
}
