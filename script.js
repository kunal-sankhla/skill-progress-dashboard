let skills = JSON.parse(localStorage.getItem("skills")) || [];

function saveData() {
  localStorage.setItem("skills", JSON.stringify(skills));
}

function addSkill() {
  const name = document.getElementById("skillInput").value;
  const progress = parseInt(document.getElementById("progressInput").value);

  if (!name || progress < 0 || progress > 100) {
    alert("Enter valid data");
    return;
  }

  skills.push({ name, progress });
  saveData();
  renderSkills();

  document.getElementById("skillInput").value = "";
  document.getElementById("progressInput").value = "";
}

function deleteSkill(index) {
  skills.splice(index, 1);
  saveData();
  renderSkills();
}

function renderSkills() {
  const list = document.getElementById("skillList");
  list.innerHTML = "";

  let total = 0;

  skills.forEach((skill, index) => {
    total += skill.progress;

    list.innerHTML += `
      <div class="skill-card">
        <strong>${skill.name}</strong> (${skill.progress}%)
        <button onclick="deleteSkill(${index})">Delete</button>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${skill.progress}%"></div>
        </div>
      </div>
    `;
  });

  const avg = skills.length ? Math.round(total / skills.length) : 0;
  document.getElementById("averageText").innerText = "Overall Progress: " + avg + "%";
}

renderSkills();