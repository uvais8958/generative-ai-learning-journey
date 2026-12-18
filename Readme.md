# LangChain + Groq: Generative AI from start to finish

This small JavaScript project reads prompts from the terminal with Node.js `readline`, sends them to a Groq-hosted language model through LangChain, and prints the reply as it streams in. It is a minimal end-to-end example of a generative AI request: configuration → terminal input → model API → streamed response.

## What happens when you run it

1. `dotenv` loads environment variables from a local `.env` file.
2. Node.js `readline/promises` asks for a prompt in the terminal.
3. `ChatGroq` sends the prompt to Groq using the selected model and API key.
4. LangChain streams response chunks, and the app writes each text chunk under an `AI:` label.
5. Enter `exit` to stop the prompt loop and close the readline interface.

The flow is:

```text
terminal input → readline → LangChain ChatGroq → Groq API/model → text chunks → terminal
```

## Requirements

- Node.js with npm installed (use a currently supported Node.js LTS release).
- A Groq account and an API key with access to the selected model.
- Network access to the Groq API.

## Set up

1. Open a terminal in this project directory.
2. Install the dependencies declared in `package.json`:

	```bash
	npm install
	```

3. Create a file named `.env` in the project root and add your key:

	```dotenv
	GROQ_API_KEY=your_groq_api_key_here
	```

	Replace the example value with your actual key. Do not add quotes unless required by your environment, and never commit or share the real key. Keep `.env` out of source control.

4. Run the example:

	```bash
	node index.js
	```

Enter a prompt at `You:`. The response appears incrementally at `AI:`. Type `exit` when you are done.

## Project files

- `index.js` — loads environment configuration, reads prompts with readline, streams model output, and supports exiting with `exit`.
- `package.json` — declares this as an ES module project and lists `@langchain/groq`, `@langchain/core`, and `dotenv` as dependencies.
- `.env` — local secret configuration; create this yourself and do not commit it.

## Understanding the implementation

### Load the API key

`dotenv.config()` reads `.env` and makes `GROQ_API_KEY` available through `process.env`. Keeping credentials outside the source file makes it easier to configure the app safely in different environments.

### Configure the model

`new ChatGroq({ ... })` creates a LangChain chat-model client. The current example selects `openai/gpt-oss-120b` and passes the key from `process.env.GROQ_API_KEY`. The model identifier must be supported by Groq and enabled for your account; update it if Groq changes availability or naming.

### Read prompts and stream the answer

`readline.question()` waits for each terminal prompt. The app passes the entered text to `llm.stream()` and uses `for await...of` to receive response chunks as they arrive. Each text chunk is written immediately with `stdout.write()`, so the answer appears progressively instead of waiting for the complete response. A newline separates the completed answer from the next `You:` prompt. Empty prompts are ignored, and entering `exit` ends the loop.

## Today’s practice

- Added interactive terminal input using Node.js `readline/promises`.
- Connected each entered prompt to the Groq chat model.
- Printed streamed text chunks with a clear `You:` / `AI:` distinction and a newline after each answer.
- Added an `exit` command and guaranteed readline is closed when the loop finishes.

The project uses ES modules (`"type": "module"` in `package.json`) and top-level `await`, so the file can be run directly with Node.js.
