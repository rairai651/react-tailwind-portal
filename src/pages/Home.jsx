import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import ProgramCard from "../components/ProgramCard";
import NoticeCard from "../components/NoticeCard";
import EventCard from "../components/EventCard";
import Band from "../components/Band";
import Reveal from "../components/Reveal";
import IconBadge from "../components/IconBadge";
import programs from "../data/programs";
import notices from "../data/notices";
import events from "../data/events";
import heroImage from "../assets/hero.png";

const focusAreas = [
  { icon: "graduation-cap", label: "Training" },
  { icon: "sprout", label: "Leadership" },
  { icon: "users", label: "Community" },
  { icon: "lightbulb", label: "Innovation" },
];

function Home() {
  const featuredPrograms = programs.slice(0, 3);
  const latestNotices = notices.slice(-3).reverse();
  const upcomingEvents = events.slice(0, 3);

  const stats = [
    { value: programs.length, label: "Programs" },
    { value: notices.length, label: "Notices" },
    { value: events.length, label: "Events" },
  ];

  return (
    <>
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden">
        <div
          className="absolute inset-0 -z-10 bg-ink-deep bg-cover bg-center [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent)] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-linear-to-br from-ink-deep via-ink-deep/95 to-ink/85" />
          <div className="absolute -left-24 top-10 h-72 w-72 animate-blob rounded-full bg-leaf/20 blur-3xl" />
          <div className="absolute -right-24 bottom-10 h-80 w-80 animate-blob rounded-full bg-sky/20 blur-3xl [animation-delay:-8s]" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-36 pt-16 sm:px-6 sm:pt-20 lg:grid-cols-2 lg:pb-40 lg:pt-28">
          <Reveal variant="left">
            <p className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-mint">
              <span className="h-2 w-2 rounded-full bg-mint" />
              YSSE Main Portal
            </p>
            <h1 className="mt-6 font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              Welcome to the{" "}
              <span className="bg-linear-to-r from-mint to-sky bg-clip-text text-transparent">
                YSSE
              </span>{" "}
              Main Portal
            </h1>
            <p className="mt-5 max-w-xl text-lg text-cream/80">
              Placeholder introduction to YSSE. Replace this text with the
              official description of the organisation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/programs" variant="light">
                Explore Programs
              </Button>
              <Button
                to="/contact"
                variant="outline"
                className="border-mint text-mint hover:bg-mint hover:text-ink-deep"
              >
                Contact Us
              </Button>
            </div>
          </Reveal>

          {/* Portal preview card */}
          <Reveal variant="right" delay={150}>
            <div className="relative mx-auto w-full max-w-md animate-float">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md lg:rotate-2">
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-mint" />
                  <span className="h-3 w-3 rounded-full bg-sky" />
                  <span className="h-3 w-3 rounded-full bg-cream" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="h-24 rounded-xl bg-linear-to-br from-sky to-ink" />
                  <div className="h-24 rounded-xl bg-linear-to-br from-ink to-ink-soft" />
                  <div className="h-24 rounded-xl bg-linear-to-br from-mint to-leaf" />
                </div>
                <div className="mt-5 space-y-2.5">
                  <div className="h-3 w-full rounded-full bg-white/25" />
                  <div className="h-3 w-4/5 rounded-full bg-white/20" />
                  <div className="h-3 w-2/3 rounded-full bg-white/15" />
                </div>
              </div>
              <div className="absolute -bottom-5 -left-3 rounded-2xl border border-white/20 bg-ink-deep/70 px-4 py-3 text-cream shadow-xl backdrop-blur sm:-left-6">
                <span className="font-display text-2xl text-mint">
                  {programs.length}
                </span>{" "}
                Programs
              </div>
              <div className="absolute -right-2 -top-5 rounded-2xl border border-white/20 bg-ink-deep/70 px-4 py-3 text-cream shadow-xl backdrop-blur sm:-right-5">
                <span className="font-display text-2xl text-mint">
                  {notices.length}
                </span>{" "}
                Notices
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats strip */}
      <Reveal variant="zoom" className="relative z-10 mx-auto -mt-16 max-w-4xl px-4 sm:px-6">
        <div className="grid grid-cols-3 divide-x divide-ink/10 rounded-2xl border border-ink/10 bg-white/90 p-2 shadow-xl backdrop-blur dark:divide-white/10 dark:border-white/10 dark:bg-ink-soft/90">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2 py-4 text-center sm:py-6">
              <p className="font-display text-3xl text-ink sm:text-4xl dark:text-mint">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink/60 sm:text-sm dark:text-cream/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-ink/50 dark:text-cream/50">
          Counts come from the sample data in this project.
        </p>
      </Reveal>

      {/* 2. About preview */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
        <Reveal variant="left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-mint">
            Who we are
          </p>
          <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl dark:text-white">
            About YSSE
          </h2>
          <span className="mt-4 block h-1 w-16 rounded-full bg-linear-to-r from-leaf to-sky" />
          <p className="mb-8 mt-5 text-lg leading-relaxed text-ink/70 dark:text-cream/70">
            Placeholder text giving a short overview of YSSE's purpose and
            activities. This will be replaced with verified information.
          </p>
          <Button to="/about" variant="outline">
            Learn More
          </Button>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {focusAreas.map((area, index) => (
            <Reveal
              key={area.label}
              variant="zoom"
              delay={index * 100}
              className="even:mt-6"
            >
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-ink-soft">
                <IconBadge name={area.icon} size="lg" />
                <p className="font-display text-lg text-ink dark:text-white">
                  {area.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Programs & activities */}
      <Band>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="What we offer"
            title="Programs & Activities"
            subtitle="A few of our sample programs."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPrograms.map((program, index) => (
              <ProgramCard
                key={program.id}
                program={program}
                delay={index * 120}
              />
            ))}
          </div>
          <Reveal variant="zoom" className="mt-12 text-center">
            <Button to="/programs">View All Programs</Button>
          </Reveal>
        </div>
      </Band>

      {/* 4. Latest notices */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="Stay updated"
          title="Latest Notices"
          subtitle="Sample announcements for demonstration only."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestNotices.map((notice, index) => (
            <NoticeCard key={notice.id} notice={notice} delay={index * 120} />
          ))}
        </div>
        <Reveal variant="zoom" className="mt-12 text-center">
          <Button to="/notices">View All Notices</Button>
        </Reveal>
      </section>

      {/* 5. Upcoming events */}
      <Band>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Mark your calendar"
            title="Upcoming Events"
            subtitle="Sample events with placeholder details."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event, index) => (
              <EventCard key={event.id} event={event} delay={index * 120} />
            ))}
          </div>
        </div>
      </Band>

      {/* 6. Call to action */}
      <section className="relative isolate overflow-hidden py-28 text-center">
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-ink via-ink-soft to-ink-deep [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_40%)] [mask-image:linear-gradient(to_bottom,transparent,black_40%)]" />
        <div className="absolute -left-20 top-10 -z-10 h-64 w-64 animate-blob rounded-full bg-leaf/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 -z-10 h-72 w-72 animate-blob rounded-full bg-sky/20 blur-3xl [animation-delay:-9s]" />
        <Reveal variant="zoom" className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-display text-3xl text-white sm:text-5xl">
            Get Involved
          </h2>
          <p className="mt-4 text-lg text-cream/80">
            Explore opportunities or reach out to learn more about YSSE.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/programs" variant="light">
              Explore Programs
            </Button>
            <Button
              to="/contact"
              variant="outline"
              className="border-mint text-mint hover:bg-mint hover:text-ink-deep"
            >
              Contact Us
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}

export default Home;
