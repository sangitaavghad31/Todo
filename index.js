
function init(){
    document.addEventListener("DOMContentLoaded",()=>{
        axios.get("https://crudcrud.com/api/551229ddca7c4611a864df58bccc7d9b/ToDo")
        .then((res)=>{
            res.data.forEach(result=>{
                displayList(result._id, result.toDo, result.description);
            })
        })
    })
}
init();
function handleFormSubmit(event){
    event.preventDefault();

    let toDo = event.target.toDo.value;
    let description = event.target.description.value;

    let editID = sessionStorage.getItem("editId");
    if(editID){
        axios.put(`https://crudcrud.com/api/551229ddca7c4611a864df58bccc7d9b/ToDo/${editID}`,{
            toDo,
            description
        }).then(res=>{
            init();
            console.log(res);
             let liEle = document.getElementById(editID);
            liEle.textContent = `${toDo} ${description}`
            const doneBtn = document.createElement("button");
            doneBtn.textContent = "done";

            doneBtn.addEventListener("click", () =>deleteTodo(editID, liEle));

            const editBtn = document.createElement("button");
            editBtn.textContent = "edit";

            editBtn.addEventListener("click", (event)=>{
                sessionStorage.setItem("editId",_id);
            document.getElementById("toDo").value = toDo;
            document.getElementById("description").value = description; 
            })
            liEle.appendChild(doneBtn);
            liEle.appendChild(editBtn);
            console.log("successully updated")
            sessionStorage.removeItem(editID);
        }).catch(e=>{
            console.log("Error occurred", e);
        })
    }else{
        addToList(toDo, description);
    }
    event.target.toDo.value="";
    event.target.description.value="";
}

function addToList(toDo, description){
    axios.post("https://crudcrud.com/api/551229ddca7c4611a864df58bccc7d9b/ToDo",{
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
        sessionStorage.setItem("editId",_id);
       document.getElementById("toDo").value = toDo;
       document.getElementById("description").value = description; 
    })
    li.appendChild(doneBtn);
    li.appendChild(editBtn);
    toDoList.appendChild(li);
}

function deleteTodo(id, li){
 axios.delete(`https://crudcrud.com/api/551229ddca7c4611a864df58bccc7d9b/ToDo/${id}`)
        .then(() => {
            let doneItem = document.createElement("li");
            doneItem.textContent = `${li.textContent}`;
            li.remove();
            let doneList = document.getElementById("doneList");

            doneList.appendChild(doneItem);
        })
        .catch(err => console.log(err));
}
