const container = document.getElementById("notesContainer");
const addBtn = document.querySelector(".add-btn");

const colors = ["yellow", "pink", "blue", "green", "orange"];

function createNote(content = "") {
  const note = document.createElement("div");
  note.className = `note ${colors[Math.floor(Math.random() * colors.length)]}`;

  const textarea = document.createElement("textarea");
  textarea.value = content;

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "×";
  deleteBtn.className = "delete-btn";

  deleteBtn.addEventListener("click", () => {
    container.removeChild(note);
    saveNotes();
  });

  textarea.addEventListener("input", saveNotes);

  note.appendChild(deleteBtn);
  note.appendChild(textarea);
  container.appendChild(note);

  saveNotes();
}

function saveNotes() {
  const notes = [];
  document.querySelectorAll(".note textarea").forEach(textarea => {
    notes.push(textarea.value);
  });
  localStorage.setItem("stickyNotes", JSON.stringify(notes));
}

function loadNotes() {
  const saved = JSON.parse(localStorage.getItem("stickyNotes") || "[]");
  saved.forEach(content => createNote(content));
}

addBtn.addEventListener("click", () => createNote());

// Load saved notes on page load
loadNotes();
