import { useState } from "react";
import PageHeader from "../components/PageHeader";
import ProgramCard from "../components/ProgramCard";
import EmptyState from "../components/EmptyState";
import FilterChip from "../components/FilterChip";
import programs from "../data/programs";

const categories = ["All", ...new Set(programs.map((program) => program.category))];

function Programs() {
  const [category, setCategory] = useState("All");

  const visiblePrograms =
    category === "All"
      ? programs
      : programs.filter((program) => program.category === category);

  return (
    <>
      <PageHeader
        title="Programs"
        subtitle="Sample programs for demonstration only"
      />

      <section className="mx-auto -mt-10 max-w-6xl px-4 pb-20 sm:px-6">
        {programs.length === 0 ? (
          <EmptyState
            title="No programs yet"
            message="No programs are available right now. Please check back later."
          />
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              {categories.map((name) => (
                <FilterChip
                  key={name}
                  active={category === name}
                  onClick={() => setCategory(name)}
                >
                  {name}
                </FilterChip>
              ))}
            </div>

            <p className="mb-6 mt-5 text-sm text-ink/60 dark:text-cream/60">
              Showing {visiblePrograms.length} of {programs.length} programs
            </p>

            {visiblePrograms.length === 0 ? (
              <EmptyState
                icon="search"
                title="No programs in this category"
                message="Try choosing a different category."
                actionLabel="Show All"
                onAction={() => setCategory("All")}
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visiblePrograms.map((program, index) => (
                  <ProgramCard
                    key={program.id}
                    program={program}
                    delay={(index % 3) * 120}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}

export default Programs;
