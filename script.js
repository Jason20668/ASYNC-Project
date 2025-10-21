const scheduleFiles = {
  "option1": "json.json",
  "option2": "ant.json",
  "option3": "wyatt.json",
  "option4": "hank.json",
  "option5": "james.json"
};

const dropdown = document.getElementById("Schedule");
const output = document.getElementById("out");
const remove = document.getElementById("remove");

async function loadSchedule(selected) {
  const Schedule = scheduleFiles[selected];
  try {
    const response = await fetch(Schedule);
    const data = await response.json();

    remove.classList.remove('d-none');
    output.innerHTML = data.map(subject => `
      <div class="card mb-3 border border-2 border-black" style="width: 100%;">
        <div class="card-body">
          <h5 class="card-title fs-1">${subject.className}</h5>
          ${subject.teacher}
          <h5 class="card-text mb-2">${subject.roomNumber}</h5>
          <h5 class="card-text mb-2">Period: ${subject.period}</h5>
          <p class="card-text">Subject Area: ${subject.subjectArea}</p>
        </div>
      </div>
    `).join("");
  } catch (err) {
    console.error(err);
  }
}

dropdown.addEventListener("change", () => {
  loadSchedule(dropdown.value);
});

window.onload = () => {
  dropdown.value = "option1"; 
  loadSchedule("option1");   
};
