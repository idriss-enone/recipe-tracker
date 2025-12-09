let recipes = [] ;
const recipe1 = new Object();
recipe1.name = "Spaghetti Carbonara";
recipe1.ingredients = ["spaghetti", "Parmesan cheese", "pancetta", "black pepper"];
recipe1.ratings = [4, 5, 4,5];
recipe1.cookingTime = 22;
recipe1.totalIngredients = null;
recipe1.difficultyLevel = "";
recipe1.averageRating = null;

const recipe2 = {
    name: "Chicken Curry",
    ingredients : ["chicken breast", "coconut milk", "curry powder", "onion", "garlic"],
    ratings: [4, 5, 5, 5],
    cookingTime:42,
    totalIngredients:null,
    difficultyLevel:'',
    averageRating:null
}

console.log(recipe1);