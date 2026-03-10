
document.addEventListener("DOMContentLoaded",()=>{
    axios.get("https://crudcrud.com/api/e1d74d2eb2ba4f619ce23b4464cfdac5/ToDo")
    .then((res)=>{
        res.data.forEach(result=>{
            displayList(result._id, result.toDo, result.description);
        })
    })
})
function handleFormSubmit(event){
    event.preventDefault();

    let toDo = event.target.toDo.value;
    let description = event.target.description.value;

    let editID = sessionStorage.getItem("editId");
    if(editID){

    }else{
        addToList(toDo, description);
    }

}
function addToList(toDo, description){
    axios.post("https://crudcrud.com/api/e1d74d2eb2ba4f619ce23b4464cfdac5/ToDo",{
        toDo,
        description
    })
    .then((res)=>{
        displayList(res.data._id, res.data.toDo, res.data.description);
    })
}

function displayList(_id, toDo, description){
    let toDoList = document.getElementsByTagName("ul")[0];
    let li = document.createElement("li");
    li.id = _id;
    li.appendChild(document.createTextNode(
        `${toDo} ${description}`
    ));
    
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "done";

     doneBtn.addEventListener("click", () =>deleteTodo(_id, li));

    const editBtn = document.createElement("button");
    editBtn.textContent = "edit";

    editBtn.addEventListener("click", (event)=>{
        sessionStorage.setItem("editId", id);
       document.getElementById("doTo").value = toDo;
       document.getElementById("description").value = description; 
    })
    li.appendChild(doneBtn);
    li.appendChild(editBtn);
    toDoList.appendChild(li);
}

function deleteTodo(id, li){
 axios.delete(`https://crudcrud.com/api/e1d74d2eb2ba4f619ce23b4464cfdac5/ToDo/${id}`)
        .then(() => {

            let doneItem = document.createElement("li");
            doneItem.textContent = `${li.textContent}`;
            li.remove();
            let doneList = document.getElementById("doneList");

            

            doneList.appendChild(doneItem);
        })
        .catch(err => console.log(err));
}