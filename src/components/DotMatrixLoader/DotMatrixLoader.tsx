const GRID_SIZE = 5;
const DOT_DELAYS_MS = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
  const diagonal = (index % GRID_SIZE) - Math.floor(index / GRID_SIZE);
  return (GRID_SIZE - 1 - diagonal) * 37.5 + (Math.abs(diagonal) % 2 === 1 ? 750 : 0);
});

/** Decorative 20px grid of dots that flash corner to corner while an AI task runs. */
export function DotMatrixLoader() {
  return (
    <svg aria-hidden="true" viewBox="0 0 27 27" className="size-5 shrink-0 fill-content-primary">
      {DOT_DELAYS_MS.map((delay, index) => (
        <circle
          // biome-ignore lint/suspicious/noArrayIndexKey: dots are positional and have no stable id
          key={index}
          cx={3.5 + (index % GRID_SIZE) * 5}
          cy={3.5 + Math.floor(index / GRID_SIZE) * 5}
          r={1.5}
          className="[animation:fv-thinking-dot_1.5s_linear_infinite_both] motion-reduce:opacity-30 motion-reduce:[animation:none]"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </svg>
  );
}
