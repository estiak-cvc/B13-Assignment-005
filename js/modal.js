function openModal(id){

const issue=allIssues.find(i=>i.id===id)

const modal=`

<div class="modal">

<div class="modal-content">

<h2>${issue.title}</h2>

<p>${issue.description}</p>

<p>Status: ${issue.status}</p>
<p>Author: ${issue.author}</p>
<p>Priority: ${issue.priority}</p>
<p>Label: ${issue.label}</p>
<p>${issue.createdAt}</p>

<button onclick="closeModal()">Close</button>

</div>

</div>

`

document.getElementById("modalContainer").innerHTML=modal

}

function closeModal(){

document.getElementById("modalContainer").innerHTML=""

}