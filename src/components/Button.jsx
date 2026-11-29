import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf";

const variants = {
  primary:
    "bg-linear-to-r from-ink to-ink-soft text-mint hover:from-ink-soft hover:to-ink dark:from-mint dark:to-leaf dark:text-ink-deep",
  outline:
    "border-2 border-ink bg-transparent text-ink hover:bg-ink hover:text-mint dark:border-mint dark:text-mint dark:hover:bg-mint dark:hover:text-ink-deep",
  light: "bg-mint text-ink-deep hover:bg-white",
};

function Button({
  to,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  children,
}) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

export default Button;
