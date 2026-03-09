function renderIssues(issues){

const grid=document.getElementById("issuesGrid")

grid.innerHTML=""

issues.forEach(issue=>{

const border=issue.status==="open"?"green":"purple"

const card=`

<div class="card" style="border-top:5px solid ${border}" onclick="openModal(${issue.id})">

<h3>${issue.title}</h3>

<p>${issue.description}</p>

<div class="meta">

<span>Status: ${issue.status}</span>
<span>Priority: ${issue.priority}</span>

</div>

<p>Author: ${issue.author}</p>
<p>Label: ${issue.label}</p>
<p>${issue.createdAt}</p>

</div>

`

grid.innerHTML+=card

})

}