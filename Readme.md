# LangChain + Groq: Generative AI from start to finish

This small JavaScript project sends a prompt to a Groq-hosted language model through LangChain and prints the model's reply in the terminal. It is a minimal end-to-end example of a generative AI request: configuration → prompt → model API → response.

## What happens when you run it

1. `dotenv` loads environment variables from a local `.env` file.
2. `ChatGroq` is configured with the model name and the Groq API key.
3. LangChain sends the prompt (`hey how are you`) to Groq.
4. The model's response is returned as an AI message, and its text is printed to the console.

The flow is:

```text
index.js → LangChain ChatGroq → Groq API/model → AI message → terminal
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

The response will appear in the terminal. Its wording will vary between requests.

## Project files

- `index.js` — loads environment configuration, creates the chat model, submits a prompt, and logs the response.
- `package.json` — declares this as an ES module project and lists `@langchain/groq`, `@langchain/core`, and `dotenv` as dependencies.
- `.env` — local secret configuration; create this yourself and do not commit it.

## Understanding the implementation

### Load the API key

`dotenv.config()` reads `.env` and makes `GROQ_API_KEY` available through `process.env`. Keeping credentials outside the source file makes it easier to configure the app safely in different environments.

### Configure the model

`new ChatGroq({ ... })` creates a LangChain chat-model client. The current example selects `openai/gpt-oss-120b` and passes the key from `process.env.GROQ_API_KEY`. The model identifier must be supported by Groq and enabled for your account; update it if Groq changes availability or naming.

### Send a prompt and read the answer

`await llm.invoke("hey how are you")` sends one user prompt and waits for the response. LangChain returns an AI message object; `aiMessage.content` contains the generated content that this example prints.

The project uses ES modules (`"type": "module"` in `package.json`) and top-level `await`, so the file can be run directly with Node.js.
