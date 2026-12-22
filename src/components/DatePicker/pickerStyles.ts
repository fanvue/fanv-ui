export const pickerStyles = (grid: HTMLElement) => {
  const picker = grid.closest("[data-mode]")?.parentElement;
  if (!picker) throw new Error("No DatePicker around the grid");
  return getComputedStyle(picker);
};
