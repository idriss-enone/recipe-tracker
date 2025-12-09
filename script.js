let recipes = [] ;

const recipe1 = new Object();
recipe1.name = "Spaghetti Carbonara";
recipe1.ingredients = ["spaghetti", "Parmesan cheese", "pancetta", "black pepper"];
recipe1.ratings = [4, 5, 4,5];
recipe1.cookingTime = 22;
recipe1.totalIngredients = null;
recipe1.difficultyLevel = "";
recipe1.averageRating = null;

console.log(recipe1);

const recipe2 = {
    name: "Chicken Curry",
    ingredients : ["chicken breast", "coconut milk", "curry powder", "onion", "garlic"],
    ratings: [4, 5, 5, 5],
    cookingTime:42,
    totalIngredients:null,
    difficultyLevel:'',
    averageRating:null
}

console.log(recipe2);

const recipe1Name = recipe1.name;
console.log(recipe1Name);
const recipe2Name = recipe2.name;
console.log(recipe2Name);

const recipe1CookingTime = recipe1.cookingTime;
console.log(recipe1CookingTime);
const recipe2CookingTime = recipe2.cookingTime;
console.log(recipe2CookingTime);

const recipe3 = {
    name: "Chicken Curry",
    ingredients : ["chicken breast", "coconut milk", "curry powder", "onion", "garlic"],
    ratings: [4, 5, 5, 5],
    cookingTime:42,
    totalIngredients:null,
    difficultyLevel:'',
    averageRating:null
}

console.log(recipe3);

const recipe4 = {
  name: 'Vegetable Stir Fry',
  ingredients: ['broccoli', 'carrot', 'bell pepper'],
  cookingTime: 15,
  totalIngredients: null,
  difficultyLevel: '',
  ratings: [4, 3, 4, 5],
  averageRating: null,
};
console.log(recipe4);

recipes.push(recipe1,recipe2,recipe3,recipe4);

const getAverageRating = (ratings) =>{

    const averageRating = eval(ratings.join("+")) / ratings.length;
    return averageRating;
    
}

const averageRating1 = getAverageRating(recipe1.ratings);
console.log(averageRating1);
const averageRating2 = getAverageRating(recipe2.ratings);
console.log(averageRating2);
const averageRating3 = getAverageRating(recipe3.ratings);
console.log(averageRating3);
const averageRating4 = getAverageRating(recipe4.ratings);
console.log(averageRating4);

const getTotalIngredients = (ingredients) => {
    return ingredients.length;
}

const totalIngredient1 = getTotalIngredients(recipe1.ingredients);
console.log(totalIngredient1);
const totalIngredient2 = getTotalIngredients(recipe2.ingredients);
console.log(totalIngredient2);
const totalIngredient3 = getTotalIngredients(recipe3.ingredients);
console.log(totalIngredient3);
const totalIngredient4 = getTotalIngredients(recipe4.ingredients);
console.log(totalIngredient4);

const getDifficultyLevel = (cookingTime) =>{
    if(cookingTime <= 30){
        return "easy";
    } else if( cookingTime <= 60){
        return "medium";
    }
    else{
        return "hard";
    }
}

const difficultyLevel1 = getDifficultyLevel(recipe1.difficultyLevel);
console.log(difficultyLevel1);
const difficultyLevel2 = getDifficultyLevel(recipe2.difficultyLevel);
console.log(difficultyLevel2);
const difficultyLevel3 = getDifficultyLevel(recipe3.difficultyLevel);
console.log(difficultyLevel3);
const difficultyLevel4 = getDifficultyLevel(recipe4.difficultyLevel);
console.log(difficultyLevel4);

