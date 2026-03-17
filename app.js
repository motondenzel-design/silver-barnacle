const facts = [
  {
    text: "A lion's roar can be heard up to 8 kilometers (5 miles) away, making it one of the loudest sounds produced by any land animal.",
    category: "biology"
  },
  {
    text: "Lions are the only cats that live in social groups called prides. A pride typically consists of 10–15 lions, including related females, their cubs, and a small number of adult males.",
    category: "behavior"
  },
  {
    text: "A male lion's mane starts growing at about one year of age and continues growing throughout its life. Darker, fuller manes are associated with higher testosterone levels and better health.",
    category: "biology"
  },
  {
    text: "Lionesses do about 85–90% of the pride's hunting, working together to take down prey much larger than themselves.",
    category: "behavior"
  },
  {
    text: "Lions can sleep up to 20 hours a day, conserving energy for hunts and territorial patrols.",
    category: "behavior"
  },
  {
    text: "Lions are the only big cats that are truly social. All other big cats (tigers, leopards, cheetahs) are largely solitary.",
    category: "biology"
  },
  {
    text: "A lion can run at speeds up to 80 km/h (50 mph) in short bursts, but can only sustain this for a few hundred meters.",
    category: "biology"
  },
  {
    text: "Lions once ranged across Africa, Europe, the Middle East, and even into India. Today, wild lions survive in sub-Saharan Africa and a small population in the Gir Forest of India.",
    category: "habitat"
  },
  {
    text: "The Asiatic lion (Panthera leo persica) is a critically endangered subspecies. Fewer than 700 individuals survive in India's Gir National Park.",
    category: "conservation"
  },
  {
    text: "Cubs are born with spots that fade as they grow older. These spots help camouflage them in the wild during their vulnerable early months.",
    category: "biology"
  },
  {
    text: "Lion populations have declined by over 43% in the past 21 years. Fewer than 25,000 lions remain in the wild today.",
    category: "conservation"
  },
  {
    text: "Lions communicate using a variety of sounds: roars, grunts, meows, hums, puffs, and snarls — each conveying different social signals.",
    category: "behavior"
  },
  {
    text: "The lion is the national animal of over a dozen countries including England, Netherlands, Belgium, Bulgaria, Ethiopia, and Sri Lanka.",
    category: "behavior"
  },
  {
    text: "A lion's tongue is covered in sharp, backward-facing spines called papillae, which help strip meat from bones and groom fur.",
    category: "biology"
  },
  {
    text: "Lions drink water every day when available, but they can obtain moisture from prey and can go up to four days without water in dry conditions.",
    category: "habitat"
  },
  {
    text: "Male lions in a coalition — often brothers or cousins — cooperate to take over and hold territories from rival males.",
    category: "behavior"
  },
  {
    text: "A lion's heart makes up less than 0.6% of its body weight, smaller relative to body size than many other mammals, which limits its cardiovascular endurance.",
    category: "biology"
  },
  {
    text: "The main threats to lions are habitat loss, human-wildlife conflict, poaching, and prey depletion. Lion conservation requires protecting both lions and their ecosystems.",
    category: "conservation"
  },
  {
    text: "Lions prefer grassy plains, savannas, and open woodlands where they can hunt large prey like wildebeest, zebra, and buffalo.",
    category: "habitat"
  },
  {
    text: "Newborn lion cubs weigh only 1–2 kg (2–4 lbs) at birth and are completely dependent on their mothers for the first few months of life.",
    category: "biology"
  },
  {
    text: "Several lion conservation programs, such as the African Lion Coalition and Ewaso Lions, work with local communities to promote coexistence and reduce conflict.",
    category: "conservation"
  },
  {
    text: "Lions are primarily nocturnal hunters, preferring to hunt at night when the temperature is cooler and darkness gives them an advantage.",
    category: "behavior"
  }
];

let currentFactIndex = -1;
let currentCategory = "all";

function getFilteredFacts() {
  if (currentCategory === "all") return facts;
  return facts.filter(f => f.category === currentCategory);
}

function showRandomFact() {
  const pool = facts;
  let next;
  do {
    next = Math.floor(Math.random() * pool.length);
  } while (next === currentFactIndex && pool.length > 1);
  currentFactIndex = next;
  const fact = pool[next];
  const el = document.getElementById("daily-fact-text");
  el.parentElement.style.animation = "none";
  el.parentElement.offsetHeight; // reflow
  el.parentElement.style.animation = "";
  el.textContent = fact.text;
}

function renderGrid() {
  const grid = document.getElementById("facts-grid");
  grid.innerHTML = "";
  const filtered = getFilteredFacts();
  filtered.forEach((fact, i) => {
    const card = document.createElement("div");
    card.className = "fact-card";
    card.style.animationDelay = `${i * 0.05}s`;
    card.innerHTML = `
      <span class="category-badge badge-${fact.category}">${fact.category}</span>
      <p>${fact.text}</p>
    `;
    grid.appendChild(card);
  });
}

document.getElementById("new-fact-btn").addEventListener("click", showRandomFact);

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentCategory = tab.dataset.category;
    renderGrid();
  });
});

// Init
showRandomFact();
renderGrid();
