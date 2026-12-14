// import { useState } from "react"
import React from 'react'
import Recipe from './Claude/Recipe'
import Ingredients from './Claude/Ingredients'
import { getRecipeFromGemini } from '../ai'
//import ProfileForm from './test'

const Main = () => {
    /* Refracturing code from using onSubmit to action  */
    const[ingredients, setIngredients] = React.useState([]) 
    const[recipe, setRecipeShown] = React.useState("") 
    const[isLoading, setIsLoading] = React.useState(false)
    const inputRef = React.useRef(null)
    const buttonRef = React.useRef(null)
    const recipeSection = React.useRef(null)
    // console.log(inputRef)
    // console.log(buttonRef)
    console.log(recipeSection)
    React.useEffect(() => {
        inputRef.current.focus()
        if(recipe !== "" && recipeSection.current !== null){
            recipeSection.current.scrollIntoView({ behavior: "smooth" })
        }
        console.log(`Recipe section: ${recipeSection.current}`)
    }, [recipe])
    
    function addIngredient(formData){
        const newIngredient = formData.get("ingredient")?.trim() 

        if(!newIngredient) return

        setIngredients((prevIngredient) => {
            return [...prevIngredient, newIngredient]
        })
    }

    function removeIngredient(index){ 
        setIngredients((previousIngredients) => 
            previousIngredients.filter((_, ingredientIndex) => {
                return ingredientIndex !== index 
            })
        )
    }
    
    const handleRecipe = async function() {
        inputRef.current.disabled = true
        buttonRef.current.disabled = true
        setIsLoading(true)
        try {
            const generateRecipe = await getRecipeFromGemini(ingredients)
            setRecipeShown(generateRecipe)
            console.log(generateRecipe)
        } finally {
            setIsLoading(false)
        }
    }
    // console.log(recipe)
    
  return (
    <main>
       <form className="add-ingredient-form" action={addIngredient} >
            <label htmlFor="ingredient">
                <input 
                    type="text" 
                    name="ingredient" 
                    id="ingredient" 
                    placeholder="Enter ingredients e.g pepper, salt" 
                    ref = {inputRef}
                />
            </label>
            <button ref={buttonRef} type="submit">Add Ingredient</button>
        </form>
        {ingredients.length > 0 && <Ingredients 
            ref={recipeSection}
            ingredients = {ingredients}
            recipe = {recipe} 
            handleRecipe = {handleRecipe} 
            removeIngredient = {removeIngredient} 
            isLoading = {isLoading}
        />}

        {(recipe || isLoading) && <Recipe recipe={recipe} isLoading={isLoading} />}
    </main>
    
  )
}

export default Main
