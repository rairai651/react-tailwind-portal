import Badge from "./Badge";
import Icon from "./Icon";
import Reveal from "./Reveal";

function EventCard({ event, delay = 0 }) {
  const date = new Date(`${event.date}T00:00:00`);
  const day = date.getDate();
  const month = date.toLocaleDateString("en-GB", { month: "short" });

  return (
    <Reveal delay={delay} className="h-full">
      <article className="group flex h-full gap-4 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-white/10 dark:bg-ink-soft">
        <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-linear-to-br from-ink to-ink-soft text-mint shadow-md transition duration-300 group-hover:scale-105 dark:from-mint dark:to-leaf dark:text-ink-deep">
          <span className="font-display text-3xl leading-none">{day}</span>
          <span className="mt-1 text-xs font-semibold uppercase tracking-wide">
            {month}
          </span>
        </div>
        <div className="flex flex-col items-start gap-2">
          <Badge>{event.category}</Badge>
          <h3 className="font-display text-lg text-ink dark:text-white">
            {event.title}
          </h3>
          <p className="flex items-center gap-2 text-sm text-ink/70 dark:text-cream/70">
            <Icon name="clock" className="h-4 w-4 shrink-0" />
            {event.time}
          </p>
          <p className="flex items-center gap-2 text-sm text-ink/70 dark:text-cream/70">
            <Icon name="map-pin" className="h-4 w-4 shrink-0" />
            {event.location}
          </p>
        </div>
      </article>
    </Reveal>
  );
}

export default EventCard;
