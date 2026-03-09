let allIssues=[]
let currentTab="all"

window.onload=async function(){

showSpinner(true)

allIssues=await getIssues()

renderIssues(allIssues)

showSpinner(false)

updateCounts()

}

function changeTab(status){

currentTab=status

document.querySelectorAll(".tab").forEach(btn=>btn.classList.remove("active"))

document.getElementById(status+"Tab").classList.add("active")

filterIssues()

}

function filterIssues(){

let filtered

if(currentTab==="all"){

filtered=allIssues

}

else{

filtered=allIssues.filter(issue=>issue.status===currentTab)

}

renderIssues(filtered)

}

function searchIssues(){

const keyword=document.getElementById("searchInput").value.toLowerCase()

const filtered=allIssues.filter(issue=>

issue.title.toLowerCase().includes(keyword) ||

issue.author.toLowerCase().includes(keyword) ||

issue.label.toLowerCase().includes(keyword)

)

renderIssues(filtered)

}

function updateCounts(){

document.getElementById("allTab").innerText="All ("+allIssues.length+")"

const open=allIssues.filter(i=>i.status==="open").length

const closed=allIssues.filter(i=>i.status==="closed").length

document.getElementById("openTab").innerText="Open ("+open+")"

document.getElementById("closedTab").innerText="Closed ("+closed+")"

}

function showSpinner(show){

document.getElementById("spinner").style.display=show?"block":"none"

}