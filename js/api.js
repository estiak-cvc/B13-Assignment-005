async function getIssues(){

const res=await fetch("data/issues.json")

const data=await res.json()

return data

}