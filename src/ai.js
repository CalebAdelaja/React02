import Anthropic from "@anthropic-ai/sdk"
import { HfInference }  from '@huggingface/inference'
import { GoogleGenAI } from "@google/genai"

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients{make it a african recipe}. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page
`

// const anthropic = new Anthropic({
    
//     // for ANTHROPIC_API_KEY
//     apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,

//     dangerouslyAllowBrowser: true,
// })

// export async function getRecipeFromChefClaude(ingredientsArr) {
//     const ingredientsString = ingredientsArr.join(", ")

//     const msg = await anthropic.messages.create({
//         model: "claude-3-haiku-20240307",
//         max_tokens: 1024,
//         system: SYSTEM_PROMPT,
//         messages: [
//             { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
//         ],
//     });
//     return msg.content[0].text
// }

/* 
const msg = {
  id: "msg_123",
  model: "claude-3-haiku-20240307",
  role: "assistant",
  content: [
    {
      type: "text",
      text: "# Chicken and Rice\n\n## Ingredients\n\n- Chicken\n- Rice\n- Onion"
    }
  ]
}
*/


// for HF_ACCESS_TOKEN
// const hf = new HfInference(import.meta.env.VITE_HF_ACCESS_TOKEN)

// export async function getRecipeFromHuggingFace(ingredientsArr) {
//     const ingredientsString = ingredientsArr.join(", ")
//     try {
//         const response = await hf.chatCompletion({
//             model: "meta-llama/Llama-3.1-8B-Instruct",
//             messages: [
//                 { role: "system", content: SYSTEM_PROMPT },
//                 { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
//             ],
//             max_tokens: 1024,
//         })
//         return response.choices[0].message.content
//     } catch (err) {
//         console.error(err.message)
//     }
// }

const gemini = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY,
})

export async function getRecipeFromGemini(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ")

    try {
        const response = await gemini.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
            config: {
                systemInstruction: SYSTEM_PROMPT,
            },
        })

        return response.text
    } catch (error) {
        console.error("Full Gemini error:", error)
    }
}

// export async function getRecipeFromGemini(ingredientsArr) {
//     const res = await fetch("/api/recipe", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ ingredients: ingredientsArr }),
//     })
//     if (!res.ok) throw new Error("Failed to get recipe")
//     const data = await res.json()
//     return data.recipe
// }
