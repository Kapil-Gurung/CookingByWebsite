const recipes = [
  {
    name: "Chicken Curry",
    cuisine: "Nepali",
    time: 45,
    difficulty: "Medium",
    price: 210,
    ingredients: ["Chicken", "Onion", "Tomato", "Ginger", "Garlic", "Spices"],
    description: "A warm, comforting curry with tender chicken and fragrant spices.",
    image: "assets/recipe.svg",
    steps: ["Season the chicken.", "Cook onion, ginger and garlic until fragrant.", "Add tomato and spices.", "Simmer chicken until cooked through."]
  },
  {
    name: "Dal Bhat",
    cuisine: "Nepali",
    time: 30,
    difficulty: "Easy",
    price: 120,
    ingredients: ["Rice", "Lentils", "Turmeric", "Onion", "Tomato"],
    description: "Nepal's comforting everyday meal of seasoned lentils and fluffy rice.",
    image: "assets/recipe.svg",
    steps: ["Cook rice until fluffy.", "Boil lentils until soft.", "Temper onion and spices.", "Serve the dal over rice."]
  },
  {
    name: "Shakshuka",
    cuisine: "Middle Eastern",
    time: 30,
    difficulty: "Easy",
    price: 170,
    ingredients: ["Eggs", "Tomato", "Pepper", "Onion", "Paprika"],
    description: "Eggs gently cooked in a rich, spiced tomato and pepper sauce.",
    image: "assets/recipe.svg",
    steps: ["Cook onion and pepper.", "Add tomatoes and paprika.", "Make wells and add eggs.", "Cover and cook until the eggs set."]
  },
  {
    name: "Veg Chow Mein",
    cuisine: "Nepali",
    time: 20,
    difficulty: "Easy",
    price: 150,
    ingredients: ["Noodles", "Cabbage", "Carrot", "Capsicum", "Soy sauce"],
    description: "Quick stir-fried noodles loaded with crunchy vegetables.",
    image: "assets/recipe.svg",
    steps: ["Cook and drain noodles.", "Stir-fry vegetables.", "Add noodles and soy sauce.", "Toss until hot and serve."]
  },
  {
    name: "Omurice",
    cuisine: "Japanese",
    time: 25,
    difficulty: "Medium",
    price: 110,
    ingredients: ["Eggs", "Rice", "Chicken", "Onion", "Ketchup"],
    description: "A savory Japanese rice omelette with a soft, golden egg.",
    image: "assets/recipe.svg",
    steps: ["Cook chicken and vegetables with rice.", "Season with ketchup.", "Cook the egg thinly.", "Fold over the rice."]
  },
  {
    name: "Pancakes",
    cuisine: "International",
    time: 20,
    difficulty: "Easy",
    price: 110,
    ingredients: ["Flour", "Egg", "Milk", "Butter", "Sugar"],
    description: "Fluffy, golden pancakes for an easy breakfast or quick treat.",
    image: "assets/recipe.svg",
    steps: ["Mix flour, egg, milk and sugar.", "Heat a buttered pan.", "Pour small rounds of batter.", "Flip when bubbly and serve."]
  }
];

const grid = document.querySelector("#recipe-grid");
const dialog = document.querySelector("#recipe-dialog");

function renderRecipes(items) {
  grid.innerHTML = items.map((recipe, index) => `
    <article class="recipe-card" data-index="${recipes.indexOf(recipe)}" tabindex="0" aria-label="View ${recipe.name} recipe">
      <img src="${recipe.image}" alt="${recipe.name}" loading="lazy">
      <div class="recipe-info">
        <small>${recipe.cuisine}</small>
        <h3>${recipe.name}</h3>
        <div class="recipe-meta">
          <span>${recipe.time} min</span>
          <span>${recipe.difficulty}</span>
          <span>Rs. ${recipe.price}</span>
        </div>
      </div>
    </article>
  `).join("");
}

function openRecipe(recipe) {
  document.querySelector("#dialog-image").src = recipe.image;
  document.querySelector("#dialog-image").alt = recipe.name;
  document.querySelector("#dialog-meta").textContent = `${recipe.cuisine} · ${recipe.time} min · Rs. ${recipe.price}`;
  document.querySelector("#dialog-title").textContent = recipe.name;
  document.querySelector("#dialog-description").textContent = recipe.description;
  document.querySelector("#dialog-ingredients").innerHTML = recipe.ingredients.map(item => `<li>${item}</li>`).join("");
  document.querySelector("#dialog-steps").innerHTML = recipe.steps.map(step => `<li>${step}</li>`).join("");
  dialog.showModal();
}

grid.addEventListener("click", event => {
  const card = event.target.closest(".recipe-card");
  if (card) openRecipe(recipes[Number(card.dataset.index)]);
});
grid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.closest(".recipe-card")) {
    event.preventDefault();
    openRecipe(recipes[Number(event.target.closest(".recipe-card").dataset.index)]);
  }
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("#surprise-button").addEventListener("click", () => {
  openRecipe(recipes[Math.floor(Math.random() * recipes.length)]);
});

document.querySelector("#recipe-form").addEventListener("submit", event => {
  event.preventDefault();
  const ingredients = document.querySelector("#ingredients").value
    .toLowerCase()
    .split(",")
    .map(item => item.trim())
    .filter(Boolean);
  const time = Number(document.querySelector("#time").value);
  const budget = Number(document.querySelector("#budget").value);

  const matches = recipes.filter(recipe =>
    recipe.time <= time &&
    recipe.price <= budget &&
    (!ingredients.length || ingredients.some(input =>
      recipe.ingredients.some(item => item.toLowerCase().includes(input))
    ))
  );

  if (!matches.length) {
    document.querySelector("#finder-result").textContent =
      "No exact match found for those settings. Try a little more time or a higher budget.";
  } else {
    const names = matches.map(recipe => recipe.name).join(", ");
    document.querySelector("#finder-result").textContent =
      `${matches.length} recipe${matches.length === 1 ? "" : "s"} match: ${names}.`;
  }

  renderRecipes(matches.length ? matches : recipes);
  document.querySelector("#recipes").scrollIntoView({ behavior: "smooth" });
});

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector("#nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.addEventListener("click", event => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

renderRecipes(recipes);
