import { Link } from "react-router-dom";
import Icon from "./Icon";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/notices", label: "Notices" },
  { to: "/programs", label: "Programs" },
  { to: "/contact", label: "Contact" },
];

const contactItems = [
  { icon: "mail", text: "[Placeholder email]" },
  { icon: "phone", text: "[Placeholder phone]" },
  { icon: "map-pin", text: "[Placeholder address]" },
];

const socials = ["Facebook", "LinkedIn", "YouTube"];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ink-deep text-cream/80">
      <div className="pointer-events-none absolute inset-x-0 -top-16 h-16 bg-linear-to-b from-transparent to-ink-deep" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl text-white">YSSE</p>
          <p className="mt-3 text-sm leading-relaxed">
            Main Portal. Placeholder description, to be replaced with the
            official organisation information.
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg text-white">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="transition-colors hover:text-mint"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-white">Contact</h3>
          <ul className="mt-3 space-y-3 text-sm">
            {contactItems.map((item) => (
              <li key={item.icon} className="flex items-center gap-3">
                <Icon name={item.icon} className="h-4 w-4 shrink-0 text-mint" />
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-white">Follow Us</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {socials.map((name) => (
              <li key={name}>
                <a href="#" className="transition-colors hover:text-mint">
                  {name} (placeholder)
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-sm">
        © {year} YSSE. Built with React and Tailwind CSS.
      </div>
    </footer>
  );
}

export default Footer;
