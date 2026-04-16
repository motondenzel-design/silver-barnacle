// Breeds page script

document.addEventListener("DOMContentLoaded", () => {
  renderBreeds(BREEDS);
  setupFilters();
  setupModal();
});

function breedCardHTML(breed) {
  return `
    <article class="breed-card" data-id="${breed.id}" data-size="${breed.size}" data-group="${breed.group}">
      <div class="breed-accent-bar" style="background:${breed.color}"></div>
      <div class="breed-card-header">
        <div class="breed-emoji">${breed.emoji}</div>
        <div>
          <h3>${breed.name}</h3>
          <div class="breed-meta">
            <span class="badge">${breed.size}</span>
            <span class="badge">${breed.group}</span>
          </div>
        </div>
      </div>
      <div class="breed-card-body">
        <p>${breed.description}</p>
      </div>
      <div class="breed-card-footer">
        <span>&#x1F30D; ${breed.origin}</span>
        <span>&#x23F3; ${breed.lifespan}</span>
      </div>
    </article>
  `;
}

function renderBreeds(breeds) {
  const container = document.getElementById("breedsGrid");
  if (!container) return;

  if (breeds.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:#999;grid-column:1/-1;padding:3rem 0;">No breeds match that filter.</p>`;
    return;
  }

  container.innerHTML = breeds.map(breedCardHTML).join("");

  container.querySelectorAll(".breed-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = parseInt(card.dataset.id, 10);
      openModal(id);
    });
  });
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      if (filter === "all") {
        renderBreeds(BREEDS);
      } else if (["small", "medium", "large"].includes(filter)) {
        renderBreeds(BREEDS.filter((b) => b.size === filter));
      } else {
        renderBreeds(BREEDS.filter((b) => b.group === filter));
      }
    });
  });
}

// ── Modal ──────────────────────────────────────────────
function openModal(id) {
  const breed = BREEDS.find((b) => b.id === id);
  if (!breed) return;

  const body = document.getElementById("modalBody");
  body.innerHTML = `
    <div class="modal-header">
      <div class="modal-emoji" style="background:${breed.color}22">${breed.emoji}</div>
      <div>
        <h2>${breed.name}</h2>
        <div class="breed-meta">
          <span class="badge">${breed.size}</span>
          <span class="badge">${breed.group}</span>
          <span class="badge">&#x1F30D; ${breed.origin}</span>
        </div>
      </div>
    </div>

    <div class="modal-stats">
      <div class="modal-stat">
        <div class="label">Lifespan</div>
        <div class="value">&#x23F3; ${breed.lifespan}</div>
      </div>
      <div class="modal-stat">
        <div class="label">Weight</div>
        <div class="value">&#x2696;&#xFE0F; ${breed.weight}</div>
      </div>
      <div class="modal-stat">
        <div class="label">Height</div>
        <div class="value">&#x1F4CF; ${breed.height}</div>
      </div>
      <div class="modal-stat">
        <div class="label">Origin</div>
        <div class="value">&#x1F30D; ${breed.origin}</div>
      </div>
    </div>

    <p class="modal-desc">${breed.description}</p>

    <div class="tags-row">
      ${breed.temperament.map((t) => `<span class="badge" style="background:${breed.color}22;border-color:${breed.color}55;color:${breed.color}">${t}</span>`).join("")}
    </div>
  `;

  document.getElementById("breedModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("breedModal").classList.remove("open");
  document.body.style.overflow = "";
}

function setupModal() {
  document.getElementById("modalClose").addEventListener("click", closeModal);

  document.getElementById("breedModal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}
