import {createRecipe, getAllRecipes, getRecipeById, updateRecipe, deleteRecipe} from './service/recipeService.js';

const receta1 = {
    name: "Pupusas de queso",
    category:"Almuerzo",
    description:"Tortilla de arroz con queso y frijoles",
    ingredients: ["Harina de arroz","Quesillo"],
    imageUrl:''
}

//Agregando una recete
//const resultado = await createRecipe(receta1);
//console.log(resultado)

//Listando todas las recetas
const {data} = await getAllRecipes();
console.log(data);

//Actualizando una receta
//await updateRecipe("HzaM0WsRQhVmlBvvWF6o",receta1);

await deleteRecipe("HzaM0WsRQhVmlBvvWF6o");


// Recuperar una receta
const recipe = await getRecipeById("HzaM0WsRQhVmlBvvWF6o");
console.log(recipe);

