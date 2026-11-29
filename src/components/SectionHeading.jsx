import Reveal from "./Reveal";

function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  const center = align === "center";

  return (
    <Reveal className={`mb-10 ${center ? "text-center" : ""}`}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-mint">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl dark:text-white">
        {title}
      </h2>
      <span
        className={`mt-4 block h-1 w-16 rounded-full bg-linear-to-r from-leaf to-sky ${
          center ? "mx-auto" : ""
        }`}
      />
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-lg text-ink/70 dark:text-cream/70 ${
            center ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export default SectionHeading;
