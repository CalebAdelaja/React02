import React from 'react'

const Ingredients = (props) => {
    console.log(props)
    const mapIngredients = props.ingredients.map((ingre, index) => { 
        console.log(`${ingre} - ${index} `)
        return(
            // <li key={ingre}>{ingre}</li>
            <li key={index}>
                <span>{ingre}</span>
                {!props.recipe && <button
                    className="remove-ingredient-button"
                    type="button"
                    onClick={() => props.removeIngredient(index)} 
                    aria-label={`Remove ${ingre}`}
                >
                    Remove
                </button>}
            </li>
        )
    })
  return (
    <>
    <section>
        <h2>Ingredient on hand:</h2>
        <ul className="ingredients-list" aria-live='polite'>
            {mapIngredients}
        </ul>
        {props.ingredients.length >= 4 && <div className="get-recipe-container">
            <div ref={props.ref}>
                <h3>Ready for recipe?</h3>
                <p>Generate a recipe from your list of ingredients.</p>
            </div>
            <button onClick={props.handleRecipe} disabled={props.isLoading}>Get a recipe</button>
        </div>}
    </section>
    </>
  )
}

export default Ingredients
