//vars for element access in the DOM
const userTask = document.querySelector('input');
const addButton = document.querySelector('button.add-btn');
const listWhole = document.querySelector('ul');
let allListItems = document.querySelectorAll('li');

//create function for taking in task to add new to-do
const createTask = () =>{
    let input = userTask.value;
    const li = document.createElement('li');
    li.innerHTML = `<span class="item-txt"></span>
                <div class="btns">
                    <button class="check-btn">!</button>
                    <button class="delete-btn">^</button>
                </div>`;
    const spanLI = li.querySelector('li span');
    spanLI.innerText = `${input}`;
    listWhole.appendChild(li);
};
//function for checking an item off(use toggle for diferent stlyes)
function checkOff(e){
    if(e.target.matches('button.check-btn')){
        e.target.closest('li').classList.toggle('checked');
    }
    else{
        return;
    }
}
function deleteItem(e){
    if(e.target.matches('button.delete-btn')){
        let closestLI = e.target.closest('li');
    closestLI.remove();
    }
    else{
        return;
    }
}

//adding listener for add button
addButton.addEventListener('click', createTask);
window.addEventListener('load',() => {
   let li = document.querySelector('li');
   li.remove();
});
//add listener to whole list and then delete the closest li
listWhole.addEventListener('click',deleteItem);
listWhole.addEventListener('click', checkOff);