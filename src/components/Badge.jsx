function Badge({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-sky/40 px-3 py-1 text-xs font-semibold tracking-wide text-ink dark:bg-mint/15 dark:text-mint ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;
