import type { DialogContentAccent } from "./Dialog";

export const CHROME: Record<DialogContentAccent, { all: string; sm: string; maxSm: string }> = {
  default: {
    all: "border border-modal-stroke bg-modal-background shadow-blur-menu backdrop-blur-[4px]",
    sm: "sm:border sm:border-modal-stroke sm:bg-modal-background sm:shadow-blur-menu sm:backdrop-blur-[4px]",
    maxSm:
      "max-sm:border max-sm:border-modal-stroke max-sm:bg-modal-background max-sm:shadow-blur-menu max-sm:backdrop-blur-[4px]",
  },
  ai: {
    all: "fv-ai-modal-stroke",
    sm: "sm:fv-ai-modal-stroke",
    maxSm: "max-sm:fv-ai-modal-stroke",
  },
};
