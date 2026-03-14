const notes = JSON.parse(localStorage.getItem("notes")) || [];

function displayNotes(){

    const notesDetails = document.getElementById("notesList");
    notesDetails.innerHTML = "";

    notes.forEach((note, index)=>{
        notesDetails.innerHTML += `
        <li>
            ${note}
            <button onclick="deleteNote(${index})">Delete</button>
        </li>`;
    });

    const countOfNotes = notes.length;

    let count = document.getElementById("notesCount");

    count.innerHTML = `<h3>Total Notes: ${countOfNotes}</h3>`;
}

function addNote(){

    const inputText = document.getElementById("inputText");

    const note = inputText.value;

    if(note === "") return;

    notes.push(note);

    localStorage.setItem("notes", JSON.stringify(notes));

    inputText.value = "";

    displayNotes();
}

function deleteNote(index){

  notes.splice(index,1);

  localStorage.setItem("notes", JSON.stringify(notes));

  displayNotes();

}

displayNotes();