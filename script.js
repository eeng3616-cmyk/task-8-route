let favoriteMeals = [
  {
   
    title: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables.",
    image: "images/img1.jpg",
    rating: 4.5,
    prepTime: "15 mins",
    cookTime: "15 mins",
    servings: "4 people",
    difficulty: "Easy",
    type: "Asian",

    ingredients: [
        "500g chicken breast, sliced",
        "2 bell peppers, sliced",
        "1 broccoli head, florets",
        "2 carrots, julienned",
        "3 tablespoons soy sauce",
        "2 tablespoons oyster sauce",
        "1 tablespoon sesame oil",
        "2 cloves garlic, minced",
        "Fresh ginger, grated"
    ],

    instructions: [
        "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
        "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
        "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
        "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
        "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
        "Serve immediately over steamed rice or noodles."
    ],

    nutrition: [
        "Calories: 320 kcal",
        "Protein: 34g",
        "Carbohydrates: 18g",
        "Fat: 12g",
        "Fiber: 5g",
        "Sodium: 840mg"
    ],

    tips: [
        "Cut all ingredients before starting to cook.",
        "Keep heat high for authentic stir-fry texture.",
        "Don't overcrowd the wok or vegetables will steam.",
        "Add cashews or peanuts for extra crunch."
    ]
}

  ,
  
   {
    title: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings.",
    image: "images/img2.jpg",
    rating: 4.6,
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: "4 people",
    difficulty: "Easy",
    type: "American",

    ingredients: [
        "500g ground beef (80/20)",
        "4 burger buns",
        "4 slices cheddar cheese",
        "Lettuce leaves",
        "Tomato slices",
        "Red onion, sliced",
        "Pickles",
        "Burger sauce or condiments"
    ],

    instructions: [
        "Form beef into 4 patties without over-mixing.",
        "Heat skillet or grill over medium-high heat.",
        "Cook patties 3–4 minutes per side depending on doneness.",
        "Add cheddar cheese during last minute to melt.",
        "Toast burger buns.",
        "Assemble burgers with lettuce, tomato, onion, pickles, and sauce."
    ],

    nutrition: [
        "Calories: 650 kcal",
        "Protein: 38g",
        "Carbohydrates: 42g",
        "Fat: 35g",
        "Fiber: 2g",
        "Sodium: 920mg"
    ],

    tips: [
        "Don't press down on burgers while cooking—keeps them juicy.",
        "Make an indent in the center of each patty to prevent puffing.",
        "Let patties rest for 2–3 minutes before serving.",
        "Toast buns for better texture and flavor."
    ]


  },
  
   {
    title: "Pad Thai",
    description: "Classic Thai stir-fried rice noodles with shrimp, eggs, peanuts, and tangy tamarind sauce.",
    image: "images/img3.jpg", 
    rating: 4.8,
    prepTime: "25 mins",
    cookTime: "25 mins",
    servings: "2 people",
    difficulty: "Intermediate",
    type: "Asian",

    ingredients: [
        "150g rice noodles",
        "150g shrimp or chicken (optional)",
        "2 eggs",
        "1 cup bean sprouts",
        "1/2 cup tofu cubes (optional)",
        "2 green onions, chopped",
        "1/4 cup crushed peanuts",
        "2 tablespoons oil",
        
        "Pad Thai Sauce:",
        "2 tablespoons tamarind paste",
        "1 tablespoon fish sauce",
        "1 tablespoon soy sauce",
        "1 tablespoon brown sugar",
        "1 teaspoon chili flakes (optional)"
    ],

    instructions: [
        "Soak rice noodles in warm water for 20 minutes until soft.",
        "Mix tamarind paste, fish sauce, soy sauce, brown sugar, and chili to make the sauce.",
        "Heat oil in a wok. Add shrimp or chicken and cook until done.",
        "Push protein aside, add eggs, and scramble them.",
        "Add softened noodles and pour the sauce over them.",
        "Toss everything together until noodles absorb the sauce.",
        "Add bean sprouts and green onions, stir for 1 minute.",
        "Serve hot topped with crushed peanuts and lime wedges."
    ],

    nutrition: [
        "Calories: 420 kcal",
        "Protein: 22g",
        "Carbohydrates: 55g",
        "Fat: 12g",
        "Fiber: 3g",
        "Sodium: 780mg"
    ],

    tips: [
        "Don't over-soak noodles or they'll break while cooking.",
        "Add lime juice on top for authentic flavor.",
        "Use tamarind paste for the real Pad Thai taste.",
        "Can be made with shrimp, chicken, or completely vegetarian."
    ]


  }
];
function showRecipe(recipe) {
    document.getElementById("recipeTitle").innerHTML = recipe.title;
    document.getElementById("recipeDescription").innerHTML = recipe.description;

    document.getElementById("recipe-image-container").style.backgroundImage =
        `url(${recipe.image})`;

    document.getElementById("rating-star").innerHTML = recipe.rating;


    document.getElementById("prepTime").innerHTML = recipe.prepTime;
    document.getElementById("cookTime").innerHTML = recipe.cookTime;
    document.getElementById("servings").innerHTML = recipe.servings;

    document.getElementById("difficultyTag").innerHTML = recipe.difficulty;
    document.getElementById("typeTag").innerHTML = recipe.type;

function fillListContent(id, array) {
    let container = document.getElementById(id);

    container.innerHTML = "";

    for (let i = 0; i < array.length; i++) {
        container.innerHTML += "<li>" + array[i] + "</li>";
    }
}


fillListContent("ingredientsContent", recipe.ingredients);
fillListContent("instructionsContent", recipe.instructions);
fillListContent("nutritionContent", recipe.nutrition);
fillListContent("tipsContent", recipe.tips);

       
const warning = document.getElementById("timeWarning");
const prep = parseInt(recipe.prepTime);
const cook = parseInt(recipe.cookTime);
const totalTime = prep + cook;

if (totalTime > 45) {
    warning.style.display = "block";
} else {
    warning.style.display = "none";
}

}



function getRandomMeal() {
  return favoriteMeals[Math.floor(Math.random() * favoriteMeals.length)];
}


function displayRandomMeal() {
    let meal = getRandomMeal();
   showRecipe(meal);


  document.getElementById("recipe-image-container").innerHTML =
    `<img src="${meal.image}" alt="${meal.title}">`;

  document.getElementById("rating-star").innerHTML = "⭐";
  document.getElementById("ratingText").textContent = meal.rating;

  document.getElementById("prepTime").textContent = meal.prepTime;
  document.getElementById("cookTime").textContent = meal.cookTime;
  document.getElementById("servings").textContent = meal.servings;

  document.getElementById("recipeTitle").textContent = meal.title;
  document.getElementById("recipeDescription").textContent = meal.description;

  
  document.getElementById("difficultyTag").textContent = meal.difficulty;
  document.getElementById("typeTag").textContent = meal.type;
}





window.onload = displayRandomMeal;








function openTab(tabId) {

    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".tab-content");

    
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove("active");
    }

    
    const activeTab = document.getElementById(tabId);
    if (activeTab) {
        activeTab.classList.add("active");
    }

  
    for (let i = 0; i < contents.length; i++) {
        contents[i].classList.remove("active");
    }

    
    const activeContent = document.getElementById(tabId + "Content");
    if (activeContent) {
        activeContent.classList.add("active");
    }
}

