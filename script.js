// Each meal = an Object. The collection = an Array of Objects.
// Lists (ingredients, instructions, tips) = Arrays inside each Object.
// Nutrition = a nested Object.
const meals = [
  {
    id: 1,
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    emoji: "🍖",
    image: "images/bbq-pulled-pork.jpg",
    difficulty: "Easy",
    cuisine: "American",
    rating: 4.7,
    reviews: 412,
    prepTime: 15,
    cookTime: 240,
    servings: 4,
    ingredients: ["2 kg pork shoulder", "1 cup BBQ sauce", "1 onion, sliced", "4 garlic cloves", "2 tbsp brown sugar", "1 tbsp smoked paprika", "Burger buns, to serve"],
    instructions: [
      "Rub the pork with paprika, brown sugar, salt and pepper.",
      "Place the onion and garlic in a slow cooker and set the pork on top.",
      "Pour over the BBQ sauce and cook on low for 4 hours.",
      "Shred the meat with two forks and stir it back into the sauce.",
      "Serve on buns."
    ],
    nutrition: { calories: 480, protein: 38, carbs: 32, fat: 22 },
    tips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months"
    ]
  },
  {
    id: 2,
    name: "Chicken Alfredo Pasta",
    description: "Creamy parmesan sauce over tender chicken and fettuccine",
    emoji: "🍝",
    image: "images/chicken-alfredo.jpg",
    difficulty: "Easy",
    cuisine: "Italian",
    rating: 4.6,
    reviews: 356,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    ingredients: ["350 g fettuccine", "2 chicken breasts", "1 cup heavy cream", "1 cup grated parmesan", "3 garlic cloves", "2 tbsp butter"],
    instructions: [
      "Boil the fettuccine until al dente.",
      "Pan-fry the sliced chicken until golden and cooked through.",
      "Melt the butter, add garlic, then pour in the cream.",
      "Stir in the parmesan until the sauce thickens.",
      "Toss with the pasta and chicken."
    ],
    nutrition: { calories: 640, protein: 42, carbs: 58, fat: 28 },
    tips: [
      "Save a cup of pasta water to loosen the sauce",
      "Grate the parmesan fresh so it melts smoothly",
      "Keep the heat low once the cream goes in"
    ]
  },
  {
    id: 3,
    name: "Koshari",
    description: "Egypt's favorite mix of rice, lentils, pasta and spicy tomato sauce",
    emoji: "🍛",
    image: "images/koshari.jpg",
    difficulty: "Medium",
    cuisine: "Egyptian",
    rating: 4.8,
    reviews: 289,
    prepTime: 25,
    cookTime: 40,
    servings: 4,
    ingredients: ["1 cup rice", "1 cup macaroni", "1 cup brown lentils", "1 cup chickpeas", "2 onions, thinly sliced", "Tomato sauce", "Garlic-vinegar dressing"],
    instructions: [
      "Boil the lentils and chickpeas separately.",
      "Cook the rice with the lentils, and boil the macaroni.",
      "Fry the sliced onions until crispy.",
      "Prepare the spicy tomato sauce and the garlic-vinegar dressing.",
      "Layer everything in a bowl and top with sauce and onions."
    ],
    nutrition: { calories: 560, protein: 18, carbs: 98, fat: 11 },
    tips: [
      "Fry the onions in batches so they stay crisp",
      "Add a pinch of cumin to the lentils",
      "Serve the sauces on the side so everyone can adjust"
    ]
  },
  {
    id: 4,
    name: "Beef Tacos",
    description: "Seasoned ground beef in warm tortillas with fresh toppings",
    emoji: "🌮",
    image: "images/beef-tacos.jpg",
    difficulty: "Easy",
    cuisine: "Mexican",
    rating: 4.5,
    reviews: 508,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    ingredients: ["500 g ground beef", "8 small tortillas", "1 tbsp taco seasoning", "Lettuce and tomato", "Shredded cheese", "Sour cream"],
    instructions: [
      "Brown the beef in a pan and drain the excess fat.",
      "Stir in the taco seasoning and a splash of water.",
      "Warm the tortillas for 20 seconds on each side.",
      "Fill with beef and add your toppings."
    ],
    nutrition: { calories: 450, protein: 28, carbs: 34, fat: 22 },
    tips: [
      "Warm the tortillas so they don't crack",
      "Add lime juice at the end for freshness",
      "Prep the toppings before you cook the beef"
    ]
  },
  {
    id: 5,
    name: "Grilled Salmon",
    description: "Juicy salmon fillets with lemon, garlic and herbs",
    emoji: "🐟",
    image: "images/grilled-salmon.jpg",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.6,
    reviews: 231,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: ["2 salmon fillets", "1 lemon", "2 garlic cloves, minced", "2 tbsp olive oil", "Fresh dill", "Salt and pepper"],
    instructions: [
      "Mix the olive oil, garlic, lemon juice, dill, salt and pepper.",
      "Coat the salmon and let it sit for 10 minutes.",
      "Grill skin-side down for 6 minutes.",
      "Flip and grill for another 4 to 5 minutes."
    ],
    nutrition: { calories: 420, protein: 40, carbs: 3, fat: 27 },
    tips: [
      "Pat the salmon dry for a better sear",
      "Don't move the fish while it grills",
      "Salmon is done when it flakes easily"
    ]
  },
  {
    id: 6,
    name: "Vegetable Stir Fry",
    description: "Crisp vegetables tossed in a savory garlic-soy sauce",
    emoji: "🥦",
    image: "images/vegetable-stir-fry.jpg",
    difficulty: "Easy",
    cuisine: "Asian",
    rating: 4.4,
    reviews: 197,
    prepTime: 15,
    cookTime: 10,
    servings: 3,
    ingredients: ["Broccoli", "Bell peppers", "Carrots", "3 tbsp soy sauce", "2 garlic cloves", "1 tbsp sesame oil", "Cooked rice, to serve"],
    instructions: [
      "Chop all the vegetables into similar sizes.",
      "Heat the oil in a wok on high heat.",
      "Stir-fry the carrots first, then the broccoli and peppers.",
      "Add the garlic and soy sauce and toss for 1 minute.",
      "Serve over rice."
    ],
    nutrition: { calories: 280, protein: 9, carbs: 42, fat: 9 },
    tips: [
      "Keep the heat high so the vegetables stay crisp",
      "Cut everything small so it cooks evenly",
      "Add the sauce at the very end"
    ]
  }
];

let currentMeal = null;
let currentTab = "ingredients";

const image = document.getElementById("meal-image");
const fallback = document.getElementById("image-fallback");
const panel = document.getElementById("tab-panel");

// Returns a random whole number from 0 up to (max - 1)
function getRandomIndex(max) {
  return Math.floor(Math.random() * max);
}

// Picks a random meal, never the same one twice in a row
function pickMeal() {
  let meal;
  do {
    meal = meals[getRandomIndex(meals.length)];
  } while (currentMeal && meal.id === currentMeal.id && meals.length > 1);
  return meal;
}

// Shows the meal's details on the page
function showMeal(meal) {
  currentMeal = meal;

  image.hidden = false;
  fallback.hidden = true;
  image.src = meal.image;
  image.alt = meal.name;
  fallback.textContent = meal.emoji;

  document.getElementById("meal-rating").textContent = meal.rating;
  document.getElementById("meal-reviews").textContent = "(" + meal.reviews + " reviews)";
  document.getElementById("meal-prep").textContent = meal.prepTime + " min";
  document.getElementById("meal-cook").textContent = meal.cookTime + " min";
  document.getElementById("meal-servings").textContent = meal.servings + " people";

  const difficulty = document.getElementById("meal-difficulty");
  difficulty.textContent = meal.difficulty;
  difficulty.className = "tag " + meal.difficulty.toLowerCase();
  document.getElementById("meal-cuisine").textContent = meal.cuisine;

  document.getElementById("meal-name").textContent = meal.name;
  document.getElementById("meal-description").textContent = meal.description;
  document.getElementById("save-btn").classList.remove("saved");

  // Warn when the whole recipe takes more than 45 minutes
  document.getElementById("time-warning").hidden = meal.prepTime + meal.cookTime <= 45;

  showTab(currentTab);
}

// Builds the content of the selected tab
function showTab(tabName) {
  currentTab = tabName;

  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.classList.toggle("active", tab.dataset.tab === tabName);
  });

  let html = "";

  if (tabName === "ingredients") {
    currentMeal.ingredients.forEach(function (item) {
      html += '<div class="row"><i class="fa-solid fa-circle-check"></i>' + item + "</div>";
    });
  } else if (tabName === "instructions") {
    currentMeal.instructions.forEach(function (step, index) {
      html += '<div class="row"><span class="step-num">' + (index + 1) + "</span>" + step + "</div>";
    });
  } else if (tabName === "nutrition") {
    const n = currentMeal.nutrition;
    html =
      '<div class="nutrition-grid">' +
      '<div class="nutrition-item"><strong>' + n.calories + ' kcal</strong><span>Calories</span></div>' +
      '<div class="nutrition-item"><strong>' + n.protein + ' g</strong><span>Protein</span></div>' +
      '<div class="nutrition-item"><strong>' + n.carbs + ' g</strong><span>Carbs</span></div>' +
      '<div class="nutrition-item"><strong>' + n.fat + ' g</strong><span>Fat</span></div>' +
      "</div>";
  } else {
    currentMeal.tips.forEach(function (tip) {
      html += '<div class="tip"><i class="fa-solid fa-circle-check"></i>' + tip + "</div>";
    });
  }

  panel.innerHTML = html;
}

// If the photo is missing, show a colored panel with the meal's emoji
image.addEventListener("error", function () {
  image.hidden = true;
  fallback.hidden = false;
});

document.querySelectorAll(".tab").forEach(function (tab) {
  tab.addEventListener("click", function () {
    showTab(tab.dataset.tab);
  });
});

document.getElementById("save-btn").addEventListener("click", function (event) {
  event.currentTarget.classList.toggle("saved");
});

document.getElementById("pick-btn").addEventListener("click", function () {
  showMeal(pickMeal());
});

// Show a random meal as soon as the page opens
showMeal(pickMeal());
