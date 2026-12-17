import {ChatGroq} from "@langchain/groq";
import dotenv from"dotenv";
dotenv.config();

const llm=new ChatGroq({
    model:"openai/gpt-oss-120b",
    apiKey:process.env.GROQ_API_KEY
})

const aiMessage=await llm.invoke("hey how are you");
console.log(aiMessage.content);