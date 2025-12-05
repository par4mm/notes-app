const noteInput = document.getElementById("note-input");
const addBtn = document.getElementById("add-btn");
const notesContainer = document.getElementById("notes-container");

// Load notes from localStorage on page load
window.addEventListener("DOMContentLoaded", loadNotes);

addBtn.addEventListener("click", () => {
  const text = noteInput.value.trim();
  if (!text) {
    alert("Note cannot be empty.");
    return;
  }
  addNote(text);
  saveNote(text);
  noteInput.value = "";
});

function addNote(text, index = null) {
  const noteDiv = document.createElement("div");
  noteDiv.className = "note";

  const noteText = document.createElement("div");
  noteText.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", () => {
    deleteNote(text);
    notesContainer.removeChild(noteDiv);
  });

  noteDiv.appendChild(noteText);
  noteDiv.appendChild(deleteBtn);
  notesContainer.appendChild(noteDiv);
}

function saveNote(text) {
  const notes = JSON.parse(localStorage.getItem("notes") || "[]");
  notes.push(text);
  localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
  const notes = JSON.parse(localStorage.getItem("notes") || "[]");
  notesContainer.innerHTML = "";
  notes.forEach((noteText) => {
    addNote(noteText);
  });
}

function deleteNote(text) {
  const notes = JSON.parse(localStorage.getItem("notes") || "[]");
  const newNotes = notes.filter((n) => n !== text || notes.indexOf(n) !== notes.indexOf(text));
  localStorage.setItem("notes", JSON.stringify(newNotes));
}
