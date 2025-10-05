import { google } from "@ai-sdk/google"
import { streamObject } from "ai"
import { recipeSchema } from "./schema"

export async function POST(req: Request) {

    try{
    const {dish} = await req.json()
    
    const result = streamObject({
        model: google("gemini-2.5-flash"),
        schema: recipeSchema,
        prompt: `Generate a recipre for ${dish}`
    })

    return result.toTextStreamResponse()
}catch(error){
    console.error("Error genrating recipe: ", error);
    return new Response("Failed to generate recipe", {status: 500})
}
}