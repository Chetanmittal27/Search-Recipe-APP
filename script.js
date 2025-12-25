const searchBar = document.querySelector('.recipe-search-bar');
const searchButton = document.querySelector('.search-button');

const recipeContainer = document.querySelector('.recipe-container');

const recipeCloseBtn = document.querySelector('.recipe-close-btn');

const recipeContent = document.querySelector('.recipe-content-details');



const fetchRecipes = async (query) => {

    recipeContainer.innerHTML = `<h2>Fetching Recipes...</h2>`

    const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const response = await data.json();
    const meals = response.meals;

    recipeContainer.innerHTML = "";
    console.log(meals);
    meals.forEach((val) => {

        const recipeDiv = document.createElement('div');
        recipeDiv.classList.add('recipe');
        recipeDiv.innerHTML = `
        <img src=${val.strMealThumb}>
        <h3>${val.strMeal}</h3>
        <p>Belongs to ${val.strCategory} Category</p>
        <p>${val.strArea} Dish</p>`;

        const button = document.createElement('button');
        button.textContent = 'View Recipe';
        recipeDiv.appendChild(button);

        button.addEventListener('click' , () => {
            recipePopup(val);
        })

        recipeContainer.appendChild(recipeDiv);
    })

}


const recipePopup = (rec) => {
    recipeContent.innerHTML = `
    <h2 class="recipeName">${rec.strMeal}</h2>
    <h3 class="Ingredient-Heading">Ingredients: </h3>
    <ul class="ingredientList">${IngredientsList(rec)}</ul>
    
    <div>
        <h3 class="Instructions">Instructions: </h3>
        <p class="Instruction-content">${rec.strInstructions}</p>
    </div>`;
        
    recipeContent.parentElement.style.display = "block";
}


const IngredientsList = (rec) => {
    let ingredient = "";

    for(let i=1;i<=20;i++){

        const ingredientName = rec[`strIngredient${i}`];

        if(ingredientName){
            const ingredientMeasure = rec[`strMeasure${i}`];

            ingredient = ingredient + `<li>${ingredientName}: ${ingredientMeasure}`;
        }

        else{
            break;
        }
    }

    return ingredient;
}


recipeCloseBtn.addEventListener('click' , () => {
    recipeContent.parentElement.style.display = "none";
})


searchButton.addEventListener('click' , function(e){
    e.preventDefault();
    const searchInput = searchBar.value.trim();
    fetchRecipes(searchInput);
    // console.log("Button Clicked");
});


