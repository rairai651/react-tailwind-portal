import { useState } from "react";
import Badge from "./Badge";
import Button from "./Button";
import IconBadge from "./IconBadge";
import Reveal from "./Reveal";

const accents = {
  "General Announcement": { bar: "bg-sky", icon: "megaphone" },
  "Internship Notice": { bar: "bg-leaf", icon: "briefcase" },
  "Event Announcement": { bar: "bg-amber-400", icon: "calendar" },
  "Training & Workshop": { bar: "bg-ink dark:bg-mint", icon: "book-open" },
  "Recruitment Notice": { bar: "bg-rose-400", icon: "user-plus" },
};

const fallback = { bar: "bg-sky", icon: "megaphone" };

function NoticeCard({ notice, delay = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const accent = accents[notice.category] || fallback;

  const formattedDate = new Date(notice.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Reveal delay={delay} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-white/10 dark:bg-ink-soft">
        <span
          className={`absolute inset-y-0 left-0 w-1.5 ${accent.bar}`}
          aria-hidden="true"
        />
        <div className="flex flex-1 flex-col items-start gap-3 p-6 pl-7">
          <div className="flex w-full items-center justify-between gap-3">
            <IconBadge name={accent.icon} size="sm" />
            <span className="text-sm text-ink/60 dark:text-cream/60">
              {formattedDate}
            </span>
          </div>

          <Badge>{notice.category}</Badge>

          <h3 className="font-display text-xl text-ink dark:text-white">
            {notice.title}
          </h3>
          <p className="text-ink/70 dark:text-cream/70">{notice.description}</p>

          {expanded && (
            <p className="rounded-xl bg-sky/30 p-3 text-sm italic text-ink dark:bg-white/10 dark:text-cream">
              Sample content: the full notice text would appear here.
            </p>
          )}

          <Button
            variant="outline"
            className="mt-auto"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show Less" : "Read More"}
          </Button>
        </div>
      </article>
    </Reveal>
  );
}

export default NoticeCard;
