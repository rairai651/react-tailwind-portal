import Button from "./Button";
import Icon from "./Icon";
import ProgramArt from "./ProgramArt";
import Reveal from "./Reveal";

function ProgramCard({ program, delay = 0 }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-leaf/60 hover:shadow-xl dark:border-white/10 dark:bg-ink-soft dark:hover:border-mint/50">
        <div className="relative h-48 overflow-hidden">
          <div className="h-full w-full transition duration-500 group-hover:scale-105">
            {program.image ? (
              <img
                src={program.image}
                alt={program.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <ProgramArt category={program.category} />
            )}
          </div>
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur">
            {program.category}
          </span>
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink-deep/70 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            <Icon name="clock" className="h-3.5 w-3.5" />
            {program.duration}
          </span>
        </div>

        <div className="flex flex-1 flex-col items-start gap-3 p-6">
          <h3 className="font-display text-xl text-ink dark:text-white">
            {program.title}
          </h3>
          <p className="text-ink/70 dark:text-cream/70">
            {program.shortDescription}
          </p>
          <Button to={`/programs/${program.id}`} className="mt-auto">
            View Details
            <Icon
              name="arrow-right"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Button>
        </div>
      </article>
    </Reveal>
  );
}

export default ProgramCard;
