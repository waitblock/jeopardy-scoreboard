let teams = []

function render(){
  const container = document.getElementById("teams")
  container.innerHTML = ""

  teams.forEach((team,index)=>{

    const div = document.createElement("div")
    div.className = "team"

    div.innerHTML = `
      <input value="${team.name}" onchange="editName(${index}, this.value)">
      <div class="score">${team.score}</div>

      <button onclick="changeScore(${index},100)">+100</button>
      <button onclick="changeScore(${index},-100)">-100</button>
      <button onclick="changeScore(${index},500)">+500</button>
      <button onclick="changeScore(${index},-500)">-500</button>

      <button onclick="deleteTeam(${index})">x</button>
    `

    container.appendChild(div)
  })
}

function addTeam(){
  const name = document.getElementById("teamName").value
  if(!name) return

  teams.push({name:name, score:0})
  document.getElementById("teamName").value = ""
  render()
}

function editName(index,name){
  teams[index].name = name
}

function changeScore(index,amount){
  teams[index].score += amount
  render()
}

function deleteTeam(index){
  if (confirm("Delete this team?")) {
    teams.splice(index,1)
    render()
  }
}