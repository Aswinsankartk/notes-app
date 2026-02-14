const API_URL="http://172.23.96.201:5000/api/notes";

document.addEventListener("DOMContentLoaded",()=>{
    loadNotes();
});
//CREATE=================================================================
async function addNote(){
    const title=document.getElementById("title").value;
    const subject=document.getElementById("subject").value;
    const description=document.getElementById("description").value;

    await fetch(API_URL,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({title,subject,description})
    });
    title.value="";
    subject.value="";
    description.value="";

    loadNotes();
};

//READ===================================================================
async function loadNotes(){
    const res=await fetch(API_URL);
    const notes=await res.json();

    console.log("Notes received: ",notes);
    const notesDiv=document.getElementById("notes");
    notesDiv.innerHTML="";

    notes.forEach(note =>{
    notesDiv.innerHTML+= `
        <div>
            <h3>${note.title}</h3>
            <p>${note.subject}</p>
            <p>${note.description}</p>
            <button onclick="deleteNote('${note._id}')">Delete</button>
        </div>`;
    });
};

//DELETE================================================================
async function deleteNote(id){
    await fetch(API_URL+"/"+id,{
        method: "DELETE"
    });
    loadNotes();
};