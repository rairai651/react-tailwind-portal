import useInView from "../hooks/useInView";

const hidden = {
  up: "translate-y-10",
  left: "-translate-x-12",
  right: "translate-x-12",
  zoom: "scale-90",
};

function Reveal({ children, variant = "up", delay = 0, className = "" }) {
  const [ref, seen] = useInView();

  return (
    <div
      ref={ref}
      data-reveal
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 ease-out ${
        seen
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : `opacity-0 ${hidden[variant]}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default Reveal;
