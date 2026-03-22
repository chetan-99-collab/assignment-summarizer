# AI Text Summarizer

## Overview

This is a simple full-stack application that takes unstructured text as input and returns a structured summary using an LLM API. The output includes a one-sentence summary, three key points, and a sentiment label.

## Tech Stack

* Frontend: React (Vite)
* Backend: Node.js, Express
* LLM: OpenAI API
* Other: dotenv, cors

## Features

* Accepts user input text
* Sends text to backend API
* Processes text using LLM
* Displays:

  * Summary
  * Key Points
  * Sentiment
* Handles API failures with fallback response

## Setup Instructions

### 1. Clone Repository

```bash
git clone <your-repo-link>
cd assignment-summarizer
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file:

```
OPENAI_API_KEY=your_api_key_here
```

Run backend:

```bash
npm run dev
```

### 3. Setup Frontend

```bash
cd client
npm install
npm run dev
```

Open:

```
http://localhost:5173
```

## API Endpoint

### POST /api/summarize

Request:

```json
{
  "text": "your input text"
}
```

Response:

```json
{
  "summary": "one sentence summary",
  "keyPoints": ["point1", "point2", "point3"],
  "sentiment": "positive"
}
```

## Prompt Design

The prompt is designed to enforce strict JSON output. It specifies:

* Exact output structure
* Constraints on summary length
* Fixed number of key points
* Allowed sentiment values

This reduces parsing errors and ensures consistent responses.

## Error Handling

* Validates empty input
* Handles API failures
* Includes fallback response when API quota is exceeded
* Prevents app crashes

## Trade-offs

* Used a simple UI to focus on core functionality
* Did not implement authentication (not required)
* Limited validation to essential checks
* Used fallback response instead of retry logic

## Future Improvements

* Add file upload support
* Support batch processing
* Improve UI/UX
* Add loading animations
* Add response validation using schema

## Example Output

Summary:
AI is transforming industries by improving efficiency.

Key Points:

* Automates repetitive tasks
* Improves productivity
* Reduces operational costs

Sentiment:
positive

---

This project demonstrates integration of an LLM into a full-stack application with a focus on simplicity, clarity, and reliability.
