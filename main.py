from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel

app = FastAPI()

# Let FastAPI serve static files from the static directory
app.mount("/static", StaticFiles(directory="static"), name="static")

# Temporary data stored in memory
notes = [
    {"id": 1, "title": "Learn FastAPI", "content": "Explore GET, POST, and DELETE"},
    {"id": 2, "title": "Build the frontend", "content": "Use HTML, CSS, and JavaScript"}
]

# Data model for a new note
class NoteCreate(BaseModel):
    title: str
    content: str
# Return the main interface
@app.get("/")
def read_index():
    return FileResponse("static/index.html")

# Get all notes
@app.get("/api/notes")
def get_notes():
    return {"notes": notes}

# Add a new note
@app.post("/api/notes")
def create_note(note: NoteCreate):
    new_id = 1 if not notes else notes[-1]["id"] + 1
    new_note = {
        "id": new_id,
        "title": note.title,
        "content": note.content
    }
    notes.append(new_note)
    return {"message": "Note created successfully", "note": new_note}

# Delete a note by ID
@app.delete("/api/notes/{note_id}")
def delete_note(note_id: int):
    for index, note in enumerate(notes):
        if note["id"] == note_id:
            deleted_note = notes.pop(index)
            return {
                "message": "Note deleted successfully",
                "note": deleted_note
            }
    raise HTTPException(status_code=404, detail="Note not found")
            
