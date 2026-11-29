import { useEffect, useState } from "react";

// Soft colour glows fixed behind the whole site. They drift and move at a
// different speed from the content, so section edges blend as you scroll.
function Backdrop() {
  const [y, setY] = useState(0);

  useEffect(() => {
    let frame = null;

    function onScroll() {
      if (frame === null) {
        frame = requestAnimationFrame(() => {
          frame = null;
          setY(window.scrollY);
        });
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute -left-40 top-16 h-[30rem] w-[30rem]"
        style={{ transform: `translate3d(0, ${y * 0.12}px, 0)` }}
      >
        <div className="h-full w-full animate-blob rounded-full bg-leaf/30 blur-3xl dark:bg-leaf/15" />
      </div>
      <div
        className="absolute -right-40 top-1/3 h-[34rem] w-[34rem]"
        style={{ transform: `translate3d(0, ${y * -0.08}px, 0)` }}
      >
        <div className="h-full w-full animate-blob rounded-full bg-sky/50 blur-3xl [animation-delay:-7s] dark:bg-sky/15" />
      </div>
      <div
        className="absolute -bottom-40 left-1/4 h-[28rem] w-[28rem]"
        style={{ transform: `translate3d(0, ${y * 0.06}px, 0)` }}
      >
        <div className="h-full w-full animate-blob rounded-full bg-mint/50 blur-3xl [animation-delay:-13s] dark:bg-mint/10" />
      </div>
    </div>
  );
}

export default Backdrop;
