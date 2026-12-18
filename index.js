import {ChatGroq} from "@langchain/groq";
import dotenv from"dotenv";
dotenv.config();
import rl from "readline/promises";
import { stdin,stdout } from "process";


const readline=rl.createInterface({
    input:stdin,
    output:stdout,
});

const llm=new ChatGroq({
    model:"openai/gpt-oss-120b",
    apiKey:process.env.GROQ_API_KEY
})
while(true){
    let userInput =await readline.question("Enter your message");
    const response=await llm.stream([
        {
            role:"user",
            content:userInput,
        },
    ])
    for await (const chunks of response){
      //  console.log(chunks);

      process.stdout.write(chunks.content);
    }
}
