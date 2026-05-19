# Note App

A simple note-taking web application built with FastAPI, HTML, CSS, and JavaScript.

## Features

- View all notes
- Add a new note with a title and content
- Delete an existing note
- Serve a static frontend with FastAPI

## Project Structure

```text
Note-app/
+-- main.py
+-- static/
|   +-- index.html
|   +-- style.css
|   +-- script.js
+-- README.md
```

## Requirements

- Python 3
- FastAPI
- Uvicorn

## How to Run

1. Install the required packages:

```bash
pip install fastapi uvicorn
```

2. Start the server:

```bash
uvicorn main:app --reload
```

3. Open the app in your browser:

```text
http://127.0.0.1:8000
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/notes` | Get all notes |
| POST | `/api/notes` | Create a new note |
| DELETE | `/api/notes/{note_id}` | Delete a note by ID |

## Note

The notes are stored in memory, so they will reset when the server restarts.
