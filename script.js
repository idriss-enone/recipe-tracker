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


const recipe3 = {
  name: 'Vegetable Stir Fry',
  ingredients: ['broccoli', 'carrot', 'bell pepper'],
  cookingTime: 15,
  totalIngredients: null,
  difficultyLevel: '',
  ratings: [4, 3, 4, 5],
  averageRating: null,
};
console.log(recipe3);

console.log("========= Get Name =================");
const recipe1Name = recipe1.name;
console.log(recipe1Name);
const recipe2Name = recipe2.name;
console.log(recipe2Name);

console.log("========= Get cooking Time =================");
const recipe1CookingTime = recipe1.cookingTime;
console.log(recipe1CookingTime);
const recipe2CookingTime = recipe2.cookingTime;
console.log(recipe2CookingTime);

recipes.push(recipe1,recipe2,recipe3);

const getAverageRating = (ratings) =>{

    const averageRating = eval(ratings.join("+")) / ratings.length;
    return averageRating;
    
}
console.log("========= Average Rating =================");
const averageRating1 = getAverageRating(recipe1.ratings);
console.log(averageRating1);
const averageRating2 = getAverageRating(recipe2.ratings);
console.log(averageRating2);
const averageRating3 = getAverageRating(recipe3.ratings);
console.log(averageRating3);


const getTotalIngredients = (ingredients) => {
    return ingredients.length;
}

console.log("========= Total Ingredients =================");
const totalIngredient1 = getTotalIngredients(recipe1.ingredients);
console.log(totalIngredient1);
const totalIngredient2 = getTotalIngredients(recipe2.ingredients);
console.log(totalIngredient2);
const totalIngredient3 = getTotalIngredients(recipe3.ingredients);
console.log(totalIngredient3);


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

console.log("========= Get difficultyL level =================");
const difficultyLevel1 = getDifficultyLevel(recipe1.difficultyLevel);
console.log(difficultyLevel1);
const difficultyLevel2 = getDifficultyLevel(recipe2.difficultyLevel);
console.log(difficultyLevel2);
const difficultyLevel3 = getDifficultyLevel(recipe3.difficultyLevel);
console.log(difficultyLevel3);

console.log("========= Update recipes data =================");
recipe1.averageRating = getAverageRating(recipe1.ratings);
recipe1.totalIngredients = getTotalIngredients(recipe1.ingredients);
recipe1.difficultyLevel  = getDifficultyLevel(recipe1.cookingTime);

recipe2.averageRating = getAverageRating(recipe2.ratings);
recipe2.totalIngredients = getTotalIngredients(recipe2.ingredients);
recipe2.difficultyLevel  = getDifficultyLevel(recipe2.cookingTime);

recipe3.averageRating = getAverageRating(recipe3.ratings);
recipe3.totalIngredients = getTotalIngredients(recipe3.ingredients);
recipe3.difficultyLevel = getDifficultyLevel(recipe3.cookingTime);


console.log(recipes)