// Home page script

document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedBreeds();
  renderRandomFact();
});

function renderFeaturedBreeds() {
  const container = document.getElementById("featuredBreeds");
  if (!container) return;

  const featured = BREEDS.filter((b) => b.featured).slice(0, 4);
  container.innerHTML = featured.map(breedCardHTML).join("");

  container.querySelectorAll(".breed-card").forEach((card, i) => {
    card.addEventListener("click", () => {
      // On home page, navigate to breeds page (no modal needed)
      window.location.href = `breeds.html`;
    });
  });
}

function renderRandomFact() {
  const container = document.getElementById("randomFact");
  if (!container) return;

  const fact = FACTS[Math.floor(Math.random() * FACTS.length)];
  container.innerHTML = `
    <div class="fact-emoji">${fact.emoji}</div>
    <p>${fact.text}</p>
  `;
}

function breedCardHTML(breed) {
  return `
    <article class="breed-card" data-id="${breed.id}">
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
