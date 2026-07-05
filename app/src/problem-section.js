export function initProblemStatements(
  scope = document,
  Observer = window.IntersectionObserver,
) {
  const statements = [...scope.querySelectorAll("[data-problem-statement]")];

  if (!Observer || statements.length === 0) {
    statements[0]?.classList.add("is-active");
    return () => {};
  }

  const observer = new Observer(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-active", entry.isIntersecting);
      });
    },
    {
      root: null,
      rootMargin: "-42% 0px -42% 0px",
      threshold: 0,
    },
  );

  statements.forEach((statement) => observer.observe(statement));
  return () => observer.disconnect();
}
