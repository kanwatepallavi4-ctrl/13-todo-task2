let todoArr = [
    {
        todoItem: 'javascript',
        todoId: 'asdf122-asdf-1223-asdf'
    },

    {
        todoItem: 'js',
        todoId: '122-asdf-1223-asdf'
    },

    {
        todoItem: 'html',
        todoId: 'asdf122-a13-1223-asdf'
    }
];


const todoContainer = document.getElementById('todoContainer');
const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItemControl');
const addTodo = document.getElementById('addTodo');


function createArr(arr) {
    let res = ' '
    arr.forEach(ele => {
        res += `<li  id='${ele.todoId}'  class="list-group-item d-flex justify-content-between">
                            <strong>${ele.todoItem}</strong>
                            <div>
                               <i class="fa-solid fa-pen-to-square text-primary fa-2x"></i>  
                               <i class="fa-solid fa-trash text-danger fa-2x"></i> 
                            </div>
            
                        </li>`
    });

    todoContainer.innerHTML = res;

}
createArr(todoArr)




function ontodoSubmit(eve) {
    eve.preventDefault();

    let newObj = {
        todoItem: todoItemControl.value,
        todoId: Date.now().toString()
    }

    todoArr.push(newObj);

    let li = document.createElement('li');
    li.className = "list-group-item d-flex justify-content-between";
    li.id = newObj.todoId;
    li.innerHTML = `<strong>${newObj.todoItem}</strong>
                            <div>
                               <i class="fa-solid fa-pen-to-square text-primary fa-2x"></i>  
                               <i class="fa-solid fa-trash text-danger fa-2x"></i> 
                            </div>`

    todoContainer.append(li);
}



todoForm.addEventListener('submit', ontodoSubmit);

