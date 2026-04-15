'use strict'
const card = document.querySelector('.task')
const curStatus = document.querySelector('.status-tag');
const title = document.querySelector('.todo-title');
const editbtn = document.querySelector('.edit');
const deletebtn = document.querySelector('.delete')
console.log(card);
card.addEventListener('change', function () {
    if (this.checked) {
        curStatus.classList.add('done')
        curStatus.textContent = "Done"
        title.style.textDecoration = "line-through"

    }
    else {
        curStatus.classList.remove('done')
        curStatus.textContent = "Pending"
        title.style.textDecoration = "none"
    }
})

editbtn.addEventListener('click', function () {
    console.log("edit clicked")
})

deletebtn.addEventListener('click', function () {
    alert("Delete clicked")
})