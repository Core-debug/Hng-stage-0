/* 'use strict'
const card = document.querySelector('.task')
const curStatus = document.querySelector('.status-tag');
const editbtn = document.querySelector('.edit');
const deletebtn = document.querySelector('.delete')
const dropdown = document.querySelector("#status")
const title = document.querySelector('.todo-title');
const description = document.querySelector(".description")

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
const edit = function (element, data) {
    const notedit = !element.getAttribute("contentEditable") || element.getAttribute("contentEditable") === 'false'
    if (notedit) {
        element.setAttribute("contentEditable", 'true')
        element.setAttribute('$data-testid', data)
        element.focus()
        editbtn.textContent = '💾'
        deletebtn.textContent = '❌'
    }
    else {
        element.setAttribute("contentEditable", 'false')
        editbtn.textContent = '✏️'
        deletebtn.textContent = '🗑️'
        console.log("Final text:", element.innerText);
    }
}
const cancel = function (element) {
    element.setAttribute("contentEditable", 'false')
    editbtn.textContent = '✏️'
    deletebtn.textContent = '🗑️'
}

editbtn.addEventListener('click', function () {
    edit(description, "test-todo-edit-description-input")
    edit(title, "test-todo-edit-title-input")
})



deletebtn.addEventListener('click', function () {
    if (description.getAttribute("contentEditable")) {
        cancel(description)
        cancel(title)
    }
    else {
        console.log('job');
    }
})


  */
'use strict'
const card = document.querySelector('.task')
const curStatus = document.querySelector('.status-tag');
const editbtn = document.querySelector('.edit');
const deletebtn = document.querySelector('.delete')
const dropdown = document.querySelector("#status")
const title = document.querySelector('.todo-title');
const description = document.querySelector(".description")

/* card.addEventListener('change', function () {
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
    edit(description, "test-todo-edit-description-input")
    edit(title, "test-todo-edit-title-input")
})



deletebtn.addEventListener('click', function () {
    if (description.getAttribute("contentEditable")) {
        cancel(description)
        cancel(title)
    }
    else {
        console.log('job');
    }
})
 */

