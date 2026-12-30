const experiments = Array.from({ length: 22 }, (_, i) => {
  const num = i + 1;
  return {
    num,
    title: `Experiment ${num}`,
    file: `experiment${num}.html`,
  };
});

const grid = document.getElementById("experiment-grid");
const search = document.getElementById("search");

function render(query = "") {
  const normalized = query.trim().toLowerCase();
  const filtered = experiments.filter(
    (exp) =>
      exp.title.toLowerCase().includes(normalized) ||
      exp.file.toLowerCase().includes(normalized)
  );

  grid.innerHTML = filtered
    .map(
      (exp) => `
      <li>
        <a class="card" href="${exp.file}">
          <strong>${exp.title}</strong>
          <span>${exp.file}</span>
        </a>
      </li>`
    )
    .join("");
}

search.addEventListener("input", (event) => render(event.target.value));
render();
