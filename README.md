# Nutrition Book Finder – AI Connect

An AI-powered book discovery application built using **TensorPass AI Connect** and the Model Context Protocol (MCP).

Nutrition Book Finder helps users discover books across human nutrition, nutritional biochemistry, clinical nutrition, public health nutrition and food science. Users can ask questions in natural language, and the AI assistant searches a structured catalogue to find relevant books.

## Project Overview

The application combines an AI chat interface with a custom nutrition and food science book catalogue.

Users can:
- Search for books by subject.
- Find resources covering specific topics.
- Filter books by reading level.
- Set a maximum page limit.
- Combine different search criteria.

The assistant searches the catalogue before making recommendations and uses the returned results to answer users.

## Built With

- **TensorPass AI Connect:** AI chat interface and integration.
- **Model Context Protocol (MCP):** Connects the AI assistant to the book catalogue.
- **JavaScript (Node.js):** Catalogue search functionality and server.
- **HTML and CSS:** User interface.
- **OpenRouter:** AI provider connection.

## How It Works

1. A user submits a question through the Nutrition Book Finder chat interface.
2. AI Connect interprets the request and calls the `search_books` MCP tool.
3. The MCP server processes the search criteria against the nutrition catalogue.
4. Matching books are returned to the AI assistant.
5. The assistant presents relevant results to the user.

## Search Examples

Users can ask questions such as:

- Find beginner books on human nutrition.
- Recommend books on nutritional biochemistry.
- Find resources on public health nutrition.
- Show me books covering food preservation.

## Testing

The project includes automated tests covering:

- Subject-based searches.
- Topic-based searches.
- Reading-level filters.
- Maximum page limits.
- Combined search criteria.
- Invalid search inputs.
- MCP server discovery and CORS behaviour.

Run the tests with:

```bash
node --test
```

**Latest test result:** 20 tests passed, 0 failed.

Manual testing also confirmed successful searches for:
- Beginner human nutrition books.
- Public health nutrition resources.
- Food preservation.

## Running the Project

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

Open the application at:

`http://localhost:7107`

On StackBlitz, open the preview in a separate browser tab and connect an AI provider through the chat interface.

## Project Purpose

This project demonstrates how TensorPass AI Connect can connect an AI assistant to a structured, domain-specific catalogue through MCP.

It was developed as an independent practical exploration of AI-powered applications, tool integration and product functionality.

## Acknowledgements

Built using [TensorPass AI Connect](https://github.com/tensorpass/aiconnect).

Documentation: https://tensorpass.app/docs
