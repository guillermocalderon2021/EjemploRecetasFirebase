import {db} from './firebase.js';
import { addDoc ,  collection, serverTimestamp, query, getDocs, getDoc, updateDoc, deleteDoc, 
    orderBy, doc
   
} from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js';


const COLLECTION_NAME='recetas';

// Funcion para crear recetas
export async function createRecipe(recipeData){
    try{
    const docId= await addDoc(collection(db,COLLECTION_NAME),{
        ...recipeData,
        createdAt: serverTimestamp(),
        updateAt: serverTimestamp()
    });
    return {success: true, id:docId.id};
}
catch(error){
    console.log('Error creando la receta');
    return {success: false, error:error.message};
}
}

//Funcion para retornar todas las recetas

export async function getAllRecipes(){
    try{
        const q = query(
            collection(db,COLLECTION_NAME),
            orderBy('createdAt','desc')
        );

        const result = await getDocs(q);
        const recipes= [];
        result.forEach(doc => {
            recipes.push({
                id: doc.id,
                ...doc.data()
            });
        });
        return {success:true, data:recipes}
    }
    catch(error){
        return {success:false, error:error.message}
    }
}

export async function getRecipeById(recipeId){
    try{
        const docRef = doc(db,COLLECTION_NAME, recipeId);
        const result = await getDoc(docRef);

        if(result.exists()){
            return {success:true, data:{id:result.id,...result.data()}};
        }
        return {success:false, error:'Receta no encontrada'};
    }
    catch(error){
        return {success:false, error:error.message};
    }
}

export async function updateRecipe(recipeId, recipeData){
    try{
        const docRef = doc(db,COLLECTION_NAME, recipeId);
        await updateDoc(docRef, {
            ...recipeData,
            updateAt:serverTimestamp()
        });
        return {success:true};
    }
    catch(error){
        return {success:false, error:error.message};
    }
}

export async function deleteRecipe(recipeId){
    try{
        const docRef = doc(db, COLLECTION_NAME,recipeId);
        await deleteDoc(docRef);
        return {success:true};
    }
    catch(error){
        return {success:false, error:error.message};

    }
}