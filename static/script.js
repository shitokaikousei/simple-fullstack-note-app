const notesList = document.getElementById('notesList');
const addNoteBtn = document.getElementById('addNoteBtn');
const titleInput = document.getElementById('title');
const contentInput = document.getElementById('content');

// Fetch the list of notes from the backend
async function fetchNotes() {
    try {
        const response = await fetch('/api/notes');
        const data = await response.json();

        renderNotes(data.notes);
    } catch (error) {
        console.error('Error fetching notes:', error);
    }
}

function renderNotes(notes) {
    notesList.innerHTML = '';

    if (notes.length === 0) {
        notesList.innerHTML = '<p>No notes available.</p>';
        return;
    }

    notes.forEach((note) => {
        const noteCard = document.createElement('div');
        noteCard.className = 'note-card';
        noteCard.innerHTML = `
        <h3>${note.title}</h3>
        <p>${note.content}</p>
        <button class = "delete-btn" onclick = "deleteNote(${note.id})">Delete</button>
        `;
        notesList.appendChild(noteCard);
    })
}

async function addNote() {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) {
        alert('Please enter both a title and content for the note.');
        return;
    }

    try {
        const response = await fetch('/api/notes', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                content: content
            })
        })

        if (!response.ok) {
            throw new Error('Unable to create note');
        }
        titleInput.value = '';
        contentInput.value = '';
        fetchNotes();
    } catch (error) {
        console.error('Error adding note:', error);
    }
}

async function deleteNote(noteId) {
    try {
        const response = await fetch(`/api/notes/${noteId}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error('Unable to delete note');
        }
        fetchNotes();
    } catch (error) {
        console.error('Error deleting note:', error);
    }
}

addNoteBtn.addEventListener('click', addNote);

fetchNotes();
