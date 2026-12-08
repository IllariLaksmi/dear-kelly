import type { ReactNode } from "react";

export function Tape({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`tape pointer-events-none absolute ${className}`} />;
}

type PaperStackProps = {
  children: ReactNode;
  className?: string;
  tape?: "left" | "right" | "none";
  /** Inclinación sutil de la hoja de papel que queda detrás. */
  backingTilt?: number;
};

/**
 * Coloca una hoja de papel recortada detrás de un bloque oscuro y le añade
 * un trozo de cinta washi. Da la sensación de collage sin tocar el contenido.
 */
export function PaperStack({
  children,
  className = "",
  tape = "left",
  backingTilt = -0.7,
}: PaperStackProps) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className="paper-sheet absolute -inset-x-2 -inset-y-2.5 rounded-[22px] sm:-inset-x-3 sm:-inset-y-3"
        style={{ transform: `rotate(${backingTilt}deg)` }}
      />
      {tape !== "none" && (
        <Tape
          className={`z-20 h-6 w-24 ${
            tape === "left"
              ? "-left-4 -top-3 -rotate-6 sm:-left-6"
              : "-right-4 -top-3 rotate-6 sm:-right-6"
          }`}
        />
      )}
      <div className="relative">{children}</div>
    </div>
  );
}
