# REACT FORMS

    /*  React Forms */
    const [details, setDetails] = React.useState([])
    console.log(details)
    const mapDetails = details.map((detail) => {
        console.log(detail)
        return (
            <div  key={`${detail.email}-${detail.password}`} className='user-details'>
                <p key={detail.email}><strong>Email:</strong> {detail.email} </p>
                <p key={detail.password}><strong>Password:</strong> {detail.password} </p>
                <strong>Description:</strong>
                <p key={detail.description} className='description'> {detail.description} </p>
                <p key={detail.state} > <strong>State:</strong> {detail.state} state </p>
                <p key={detail.language}><strong>Favourite Language</strong> {detail.language} </p>
                <h3>List of Tech Stacks:</h3>
                <ul>
                    {detail.TechStack.map((stack) => {
                        return <li key={stack}> {stack} </li>
                    })}
                </ul>
            </div>
        )
    })

    const detailLogic = details.length === 0 
    ? <small>User details will show here...</small> : mapDetails
    const handleSubmit = (formData) => {
        /* <form action={handleSubmit}> 
        We pass a function to the action prop, and we are going to receive an formData as our value of the parameter of the function 
        or formData will be passed to the function as an argument, 
        so we can access the data submitted by the users. 
        So i want to asked that is this same way how it work if we put a backend file to the action too right? 
        And also i want to ask that in this console.log(dataObject) dataObject is an object 
        {email: 'caleb0@gmail.com', password: 'React02', description: ' Hello, I am Adelaja Caleb Akindele\n\n I am a Front…build and innovative web application for clients ', language: 'React.Js', TechStack: Array(4)}
        So i want to asked that in the object how are they getting the property name in that object there i know is from the name of the input right but how?
        */
        // console.log(event)
        console.log(formData)
        // event.preventDefault()
        // const form = event.currentTarget// get the whole form node, the currentTarget is the element where the (onSubmit) event handler was attached.
        // console.log(form)
        // const formData = new FormData(form)// create a new formData and pass in the whole form node right, Create a new FormData object using this form as the source of the data. "Create a FormData object and tell it to collect the data from this particular form."
        // console.log(formData)
        // console.log(FormData)
        const email = formData.get("email")//Here we get acces to the actual data from the form and use the name property in the input to get the data from the form. FormData, give me the value associated with the name email / Give me the value belonging to the field whose name is email.
        const password =formData.get("password")
        const lang = formData.get("language")
        const techStack = formData.getAll("TechStack")
        const description = formData.get("description")
        const state = formData.get("state")
        console.log(email)
        console.log(password)
        console.log(description)
        console.log(lang)
        console.log(techStack)
        console.log(`${state} state`)
        const dataObject = Object.fromEntries(formData.entries())//Here i turn the formData to a regular javascript object
        console.log(dataObject)
        dataObject.TechStack = techStack;
        console.log(dataObject)
        setDetails((prevDetails) => {
            console.log(prevDetails)
            return [
                ...prevDetails,
                dataObject
            ]
        })
        // form.reset()
    }

    <section>
            <h1>Signup Form</h1>
            <form action={handleSubmit}>
                <label htmlFor="email">Email:</label>
                <input 
                    type="email" 
                    id='email' 
                    name='email' 
                    defaultValue="caleb0@gmail.com"
                    placeholder='email'  
                    className='signup-input' 
                    
                />
                <br />
                <label htmlFor="password">Password:</label>
                <input 
                    type="password" 
                    id='password' 
                    name='password' 
                    placeholder='password' 
                    className='signup-input' 
                    
                />
                <br />
                <label htmlFor="description"></label>
                <textarea name="description" id="description" />
                <br />
                <label htmlFor="state">What state are you from</label>
                <select name="state" id="state" defaultValue="">
                    <option value="" disabled>-- Choose your state --</option>
                    <option value="Lagos">Lagos</option>
                    <option value="Abuja">Abuja</option>
                    <option value="Port Harcourt">Port Harcourt</option>
                    <option value="Ogun">Ogun</option>
                    <option value="Osun">Osun</option>
                    <option value="Oyo">Oyo</option>
                    <option value="Ondo">Ondo</option>
                    <option value="Ekiti">Ekiti</option>
                    <option value="Kwara">Kwara</option>
                </select>

                <br />

                <fieldset>
                    <legend>Favourite language</legend>
                        <label htmlFor="language">
                            <input type="radio" name='language' value="Javascript"/>
                            Javascript
                        </label>
                        <label htmlFor="language">
                            <input type="radio" name='language' value="React.Js"/>
                            React.Js
                        </label>
                        <label htmlFor="language">
                            <input type="radio" name='language' value="Next.Js"/>
                            Next.Js
                        </label>
                </fieldset>
                <fieldset>
                    <legend> Choose programming language you're familiar with </legend>
                        <label htmlFor="html">
                            <input type="checkbox" name='TechStack' id='html' value="HTML5" />
                            HTML5
                        </label>
                        <label htmlFor="css">
                            <input type="checkbox" name='TechStack' id='css' value="CSS3" />
                            CSS3
                        </label>
                        <label htmlFor="Javascript">
                            <input type="checkbox" name='TechStack' id='Javascript' value="JavaScript"/>
                            JavaScript
                        </label>
                        <label htmlFor="Typescript">
                            <input type="checkbox" name='TechStack' id='Typescript' value="TypeScript"/>
                            TypeScript
                        </label>
                        <label htmlFor="React">
                            <input type="checkbox" name='TechStack' id='React' value="React.Js"/>
                            React.Js
                        </label>
                        <label htmlFor="Next">
                            <input type="checkbox" name='TechStack' id='Next' value="Next.Js"/>
                            Next.Js
                        </label>
                        <label htmlFor="Node">
                            <input type="checkbox" name='TechStack' id='Node' value="Node.Js"/>
                            Node.Js
                        </label>
                        <label htmlFor="python">
                            <input type="checkbox" name='TechStack' id='python' value="Python"/>
                            Python
                        </label>
                        <label htmlFor="Django">
                            <input type="checkbox" name='TechStack' id='Django' value="Django"/>
                            Django
                        </label>
                        <label htmlFor="Java">
                            <input type="checkbox" name='TechStack' id='Java' value="Java"/>
                            Java
                        </label>
                        <label htmlFor="net">
                            <input type="checkbox" name='TechStack' id='net' value=".Net"/>
                            .Net
                        </label>
                        <label htmlFor="Golang">
                            <input type="checkbox" name='TechStack' id='Golang' value="GoLang"/>
                            GoLang
                        </label>
                        <label htmlFor="TechStack">
                            <input type="checkbox" name='TechStack' id='TechStack' value="Rust"/>
                            Rust
                        </label>
                </fieldset>
                
                <button className='sign-up-btn'>Submit</button>
            </form>
            <div className='user-details-container'>
                <h2>User Details</h2>
                {detailLogic}
            </div>
            
            
        </section>

    <ProfileForm />

section {
  background-color: #2DD4BF;
  width: min(100%, 380px);
  box-sizing: border-box;
  margin: 30px auto 0;
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

section form {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
}

section ul {
  width: fit-content;
  margin: 0 auto;
  text-align: left;
}

.signup-input {
  border-radius: 100px;
  border: 1px solid black;
  display: block;
  width: 280px;
  min-width: 280px;
  height: 2rem;
  text-indent: 10px;
  box-sizing: border-box;
  flex-shrink: 0;
}

#description {
  width: 327px;
  max-width: calc(100vw - 30px);
  height: 109px;
  box-sizing: border-box;
}


input[type="submit"] {
  padding: 10px;
}

.sign-up-btn {
  border-radius: 100px;
  border: none;
  padding: 10px 30px;
  cursor: pointer;
  min-width: 120px;
  margin-top: 10px;
  margin-bottom: 10px;
  transition: all 0.1s ease-in-out;
}

.sign-up-btn:hover {
  background-color: #115E59;
  border-color: #042F2E;
  color: white;
}

fieldset {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: start;
}

.user-details-container {
  width: 100%;
  text-align: center;
  border: #141413 1px solid;
  padding: 10px;
}

.user-details{
  padding-bottom: 10px;
  border-top: #141413 1px solid;
}

.user-details > .description {
  text-align: left;
}  

# ChefClaude: 

# Main.jsx(src > Component > Main.jsx)
/// import { useState } from "react"
import React from 'react'
import Recipe from './Claude/Recipe'
import Ingredients from './Claude/Ingredients'
//import ProfileForm from './test'

//This is the main component that will be rendered in the App.jsx file. This is the parent component that will hold the state of the ingredients and the recipeShown state. It will also hold the functions to add and remove ingredients and to show the recipe. The child components (Ingredients.jsx and Recipe.jsx) will be rendered inside this component. The child components will receive props from this component to display the ingredients and the recipe. The child components will also receive functions from this component to add and remove ingredients and to show the recipe.
const Main = () => {
    /* Refracturing code from using onSubmit to action  */
    const[ingredients, setIngredients] = React.useState([]) //This is a state for the ingredient.
    const[recipeShown, setRecipeShown] = React.useState(false) //This is a state for the recipe that will be displayed.
    
    function addIngredient(formData){
        // console.log(formData)
        const newIngredient = formData.get("ingredient") //This is to access the users data from the form, we are going to get it through the formData 
        //console.log(newIngredient)
        //Below we update the state of the ingredients from empty array [] and add whatever the user input in the form and add it to the empty array
        setIngredients((prevIngredient) => {
            return [...prevIngredient, newIngredient]
        })
    }

    function removeIngredient(index){ //is the removeIngredient function pass as props to the child component (Ingredients.jsx). so when the user click on the remove button it will call this function and pass the index of the ingredient to be removed.
        setIngredients((previousIngredients) => //This is to update the state of the ingredients by filtering out the ingredient that was removed.
            previousIngredients.filter((_, ingredientIndex) => {//This is to filter out the ingredient that was removed by comparing the index of the ingredient to be removed with the index of the ingredient in the array.
                return ingredientIndex !== index //This is to return all the ingredients that are not equal to the index of the ingredient to be removed.
            })
        )
    }
    
    const handleRecipe = function() {
        setRecipeShown((prevRecipeShown) => {
            return !prevRecipeShown
        })
    }
    
  return (
    <main>
        {!recipeShown && <form className="add-ingredient-form" action={addIngredient} >
            <label htmlFor="ingredient">
                <input 
                    type="text" 
                    name="ingredient" 
                    id="ingredient" 
                    // defaultValue="Oregano"
                    placeholder="Enter ingredients e.g pepper, salt" 
                    
                />
            </label>
            <button>Add Ingredient</button>
        </form>}
        {ingredients.length > 0 && <Ingredients 
            ingredients = {ingredients} //Here i pass down the ingredients state to the child component (Ingredients.jsx) its already decalred here as <Ingredients />. This is to pass the ingredients state from the parent component (Main.jsx) to the child component (Ingredients.jsx) so that we can display the ingredients in the child component.
            recipeShown = {recipeShown} //Here i pass down the recipeShown state to the child component (Ingredients.jsx) its already decalred here as <Ingredients />. This is to pass the recipeShown state from the parent component (Main.jsx) to the child component (Ingredients.jsx) so that we can conditionally render the remove button in the child component based on the recipeShown state.
            handleRecipe = {handleRecipe} //Here we pass down the handleRecipe function to the child component (Ingredients.jsx) its already decalred here as <Ingredients />. WE pass the handleRecipe function from the parent component (Main.jsx) to the child component (Ingredients.jsx) so that we can call the handleRecipe function in the child component when the user click on the "Get a recipe" button. This is to pass the handleRecipe function from the parent component (Main.jsx) to the child component (Ingredients.jsx) so that we can call the handleRecipe function in the child component when the user click on the "Get a recipe" button.
            removeIngredient = {removeIngredient} //Here we pass down the removeIngredient function to the child component (Ingredients.jsx) its already decalred here as <Ingredients />.This is to pass the removeIngredient function from the parent component (Main.jsx) to the child component (Ingredients.jsx) so that we can call the removeIngredient function in the child component when the user click on the "Remove" button. This is to pass the removeIngredient function from the parent component (Main.jsx) to the child component (Ingredients.jsx) so that we can call the removeIngredient function in the child component when the user click on the "Remove" button. We pass the removeIngredient function from the parent component (Main.jsx) to the child component (Ingredients.jsx) so that we can call the removeIngredient function in the child component when the user click on the "Remove" button.
        />}

        {recipeShown && <Recipe />}
    </main>
    
  )
}

export default Main

# ingredients.jsx
import React from 'react'

const Ingredients = (props) => {
    console.log(props)
    const mapIngredients = props.ingredients.map((ingre, index) => { //This is to map through the ingredients array and return a list item for each ingredient. we also pass the index of the ingredient to the removeIngredient function from the parent component (Main.jsx) so that we can remove the ingredient from the array. The index is used to identify which ingredient to remove from the array. The index is passed as an argument to the removeIngredient function when the user clicks on the "Remove" button. The removeIngredient function is defined in the parent component (Main.jsx) and is passed down to the child component (Ingredients.jsx) as a prop. When the user clicks on the "Remove" button, the removeIngredient function is called with the index of the ingredient to be removed as an argument. The removeIngredient function then updates the state of the ingredients array by filtering out the ingredient at the specified index.
        console.log(`${ingre} - ${index} `)
        return(
            // <li key={ingre}>{ingre}</li>
            <li key={index}>
                <span>{ingre}</span>
                {!props.recipeShown && <button
                    className="remove-ingredient-button"
                    type="button"
                    onClick={() => props.removeIngredient(index)} //This is to call the removeIngredient function from the parent component (Main.jsx) and pass the index of the ingredient to be removed. We use an arrow function to pass the index of the ingredient to be removed to the removeIngredient function. This is because we cannot pass the index directly to the removeIngredient function because it will be called immediately when the component is rendered. We use an arrow function to create a new function that will be called when the button is clicked. This way we can pass the index of the ingredient to be removed to the removeIngredient function when the button is clicked. And we pass the index of the ingredient to be removed to the removeIngredient function when the button is clicked. This is to remove the ingredient from the list of ingredients when the user clicks on the "Remove" button.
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
            <div>
                <h3>Ready for recipe?</h3>
                <p>Generate a recipe from your list of ingredients.</p>
            </div>
            <button onClick={props.handleRecipe}>Get a recipe</button>
        </div>}
    </section>
    </>
  )
}

export default Ingredients

# Rcipe.jsx
import React from 'react'

const Recipe = () => {
    return (
        <>
            <section>
                <h2>Chef claude Recommended:</h2>
                <article className='suggested-recipe-container'>
                    <p>Based on the ingredients you have available, I would recommend making a simple a delicious <strong> Beef Bolognese Pasta.</strong> Here is the recipe:</p>
                    <h3>Beef Bolognese Pasta</h3>
                    <strong>Ingredients:</strong>
                    <ul>
                        <li>1 lb. ground beef</li>
                        <li>1 onion, diced</li>
                        <li>3 cloves garlic, minced</li>
                        <li>2 tablespoons tomato paste</li>
                        <li>1 (28 oz) can crushed tomatoes</li>
                        <li>1 cup beef broth</li>
                        <li>1 teaspoon dried oregano</li>
                        <li>1 teaspoon dried basil</li>
                        <li>Salt and pepper to taste</li>
                        <li>8 oz pasta of your choice (e.g., spaghetti, penne, or linguine)</li>
                    </ul>
                    <strong>Instructions:</strong>
                    <ol>
                        <li>Bring a large pot of salted water to a boil for the pasta.</li>
                        <li>In a large skillet or Dutch oven, cook the ground beef over medium-high heat, breaking it up with a wooden spoon, until browned and cooked through, about 5-7 minutes.</li>
                        <li>Add the diced onion and minced garlic to the skillet and cook for 2-3 minutes, until the onion is translucent.</li>
                        <li>Stir in the tomato paste and cook for 1 minute.</li>
                        <li>Add the crushed tomatoes, beef broth, oregano, and basil. Season with salt and pepper to taste</li>
                        <li>Reduce the heat to low and let the sauce simmer for 15-20 minutes, stirring occasionally, to allow the flavors to meld.</li>
                        <li>While the sauce is simmering, cook the pasta according to the package instructions. Drain the pasta and return it to the pot.</li>
                        <li>Add the Bolognese sauce to the cooked pasta and toss to combine.</li>
                        <li>Serve hot, garnished with additional fresh basil or grated Parmesan cheese if desired.</li>
                    </ol>
                </article>
            </section>
        </>
    )
}

export default Recipe



