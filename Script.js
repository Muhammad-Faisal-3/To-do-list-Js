const inputBox =document.getElementById('inputBox');
const addBtn =document.getElementById('addBtn');
const todolist =document.getElementById('todolist');
//function to add todo;
const addtodo = () => {
  const inputText = inputBox.value.trim();
  if(inputText.length <= 0){
    alert("Kindly write something to add");
    return false;
  }
  // P tag inside li
   const li = document.createElement("li");
   const p = document.createElement("p");

   p.innerHTML = inputText;
   li.appendChild(p);

   todolist.appendChild(li)
   inputBox.value = "";

// Edit button
   const editBtn = document.createElement("button");
   editBtn.innerHTML = 'Edit';
   editBtn.classList.add("edit");
   li.appendChild(editBtn);

  //Delete btn ;
   const delbtn = document.createElement("button");
   delbtn.innerHTML = "Remove";
   delbtn.classList.add("del");
   li.appendChild(delbtn);

   saveLocaltodo(inputText);
}
//function to update (del, edit);
const updateTodo = (e) => {
  if(e.target.innerHTML === "Remove"){
    todolist.removeChild(e.target.parentElement);
    delLocaltodo(e.target.parentElement);
  }
  if(e.target.innerHTML === 'Edit'){
    inputBox.value = e.target.previousElementSibling.innerHTML;
    inputBox.focus();
  }
  
}

const saveLocaltodo = (todo) => {
  let todos;
  if(localStorage.getItem("Todos") == null){
    todos = [];
  }
  else{
    todos = JSON.parse(localStorage.getItem("Todos"));
  }
  todos.push(todo);
  //console.log(todos);
  localStorage.setItem("Todos" , JSON.stringify(todos));
  
}
const getLocaltodo = () => {
  let todos;
  if(localStorage.getItem("Todos") == null){
    todos = [];
  }
  else{
    todos = JSON.parse(localStorage.getItem("Todos"));
  }
  localStorage.setItem("Todos" , JSON.stringify(todos));
  todos.forEach(todo => {
    const li = document.createElement("li");
   const p = document.createElement("p");

   p.innerHTML = todo;
   li.appendChild(p);

   todolist.appendChild(li)

// Edit button
   const editBtn = document.createElement("button");
   editBtn.innerHTML = 'Edit';
   editBtn.classList.add("edit");
   li.appendChild(editBtn);

  //Delete btn ;
   const delbtn = document.createElement("button");
   delbtn.innerHTML = "Remove";
   delbtn.classList.add("del");
   li.appendChild(delbtn);

    
  });
}
const delLocaltodo = () => {

}
document.addEventListener("DOMContentLoaded" , getLocaltodo);
addBtn.addEventListener("click" , addtodo);
todolist.addEventListener('click' , updateTodo)

e.target.parentElement