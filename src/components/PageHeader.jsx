function PageHeader({ title, subtitle }) {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-ink via-ink-soft to-ink-deep [-webkit-mask-image:linear-gradient(to_bottom,black_62%,transparent)] [mask-image:linear-gradient(to_bottom,black_62%,transparent)]" />
      <div className="absolute -left-16 -top-16 -z-10 h-64 w-64 animate-blob rounded-full bg-leaf/25 blur-3xl" />
      <div className="absolute -bottom-10 right-0 -z-10 h-72 w-72 animate-blob rounded-full bg-sky/25 blur-3xl [animation-delay:-9s]" />
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-16 text-center sm:px-6 sm:pt-20">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cream/80">
            {subtitle}
          </p>
        )}
        <span className="mx-auto mt-6 block h-1 w-20 rounded-full bg-linear-to-r from-leaf to-sky" />
      </div>
    </section>
  );
}

export default PageHeader;
