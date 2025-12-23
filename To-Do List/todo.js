let todoList=[{item:'Buy Milk',dueDate:'11:12:2025'},{item:'Buy Pen',dueDate:'21:12:2025'}];
displayToDoList();

function addToDo(){
    let inputElement =document.querySelector('#inputText');
      let dateElement =document.querySelector('#inputDate');
    let todoItem=inputElement.value;
    let todoDate=dateElement.value;
    todoList.push({item:todoItem,dueDate:todoDate});
    inputElement.value='';
    dateElement.value='';
    displayToDoList();
}
function displayToDoList(){
    let containerElement=document.querySelector('.to-do_container');
let newHtml='';

for(let i=0;i<todoList.length;i++){
    // let item=todoList[i].item;
    // let dueDate=todoList[i].dueDate;
    let {item,dueDate}=todoList[i];
  newHtml += `
  <div>
    <span>${item}</span>
     <span>${dueDate}</span>
    <button onclick="todoList.splice(${i},1);
                        displayToDoList();">Delete</button>
  </div>`;
}
 containerElement.innerHTML=newHtml;
}
